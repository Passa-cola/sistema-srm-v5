"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, Clock, User, FileText } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface AvailableDate {
  date: string
  times: string[]
}

interface ScheduleData {
  name: string
  age: string
  cpf: string
  identity: string
  summary: string
  selectedDate: string
  selectedTime: string
  timestamp: string
  status: string
}

export default function SchedulePage() {
  const [step, setStep] = useState(1)
  const [availableDates, setAvailableDates] = useState<AvailableDate[]>([])
  const [existingSchedules, setExistingSchedules] = useState<ScheduleData[]>([])
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    cpf: "",
    identity: "",
    summary: "",
  })

  useEffect(() => {
    // Load available dates and existing schedules from localStorage
    const dates = JSON.parse(localStorage.getItem("availableDates") || "[]")
    const schedules = JSON.parse(localStorage.getItem("appointments") || "[]")
    setAvailableDates(dates)
    setExistingSchedules(schedules)
  }, [])

  const getAvailableTimesForDate = (date: string) => {
    const dateObj = availableDates.find((d) => d.date === date)
    if (!dateObj) return []

    // Filter out times that are already booked
    const bookedTimes = existingSchedules
      .filter((schedule) => schedule.selectedDate === date)
      .map((schedule) => schedule.selectedTime)

    return dateObj.times.filter((time) => !bookedTimes.includes(time))
  }

  const getCurrentMonth = () => {
    const now = new Date()
    return now.toLocaleDateString("pt-BR", { month: "long", year: "numeric" })
  }

  const getDatesForCurrentMonth = () => {
    const now = new Date()
    const currentMonth = now.getMonth()
    const currentYear = now.getFullYear()

    return availableDates.filter((dateObj) => {
      const date = new Date(dateObj.date)
      const hasAvailableTimes = getAvailableTimesForDate(dateObj.date).length > 0
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear && hasAvailableTimes
    })
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    })
  }

  const handleDateSelect = (date: string) => {
    setSelectedDate(date)
    setStep(2)
  }

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time)
    setStep(3)
  }

  const handleSubmit = () => {
    const scheduleData: ScheduleData = {
      ...formData,
      selectedDate,
      selectedTime,
      timestamp: new Date().toISOString(),
      status: "aguardando",
    }

    // Save to localStorage
    const existingSchedules = JSON.parse(localStorage.getItem("appointments") || "[]")
    existingSchedules.push(scheduleData)
    localStorage.setItem("appointments", JSON.stringify(existingSchedules))

    const auditLogs = JSON.parse(localStorage.getItem("audit_logs") || "[]")
    auditLogs.push({
      id: Date.now().toString(),
      action: "Novo agendamento realizado",
      user: "Sistema",
      timestamp: new Date().toISOString(),
      details: `Agendamento para ${formData.name} em ${formatDate(selectedDate)} às ${selectedTime}`,
    })
    localStorage.setItem("audit_logs", JSON.stringify(auditLogs))

    alert("Audiência agendada com sucesso!")
    window.location.href = "/public"
  }

  const monthDates = getDatesForCurrentMonth()

  if (step === 1) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="container mx-auto max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-6 w-6 text-orange-500" />
                Agendar Audiência - {getCurrentMonth()}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {monthDates.length === 0 ? (
                <Alert>
                  <AlertDescription>
                    Não há datas disponíveis para este mês. Entre em contato com a delegacia.
                  </AlertDescription>
                </Alert>
              ) : (
                <div className="space-y-4">
                  <p className="text-muted-foreground">Selecione uma data disponível:</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {monthDates.map((dateObj) => {
                      const availableTimes = getAvailableTimesForDate(dateObj.date)
                      return (
                        <Card
                          key={dateObj.date}
                          className="cursor-pointer hover:shadow-md transition-shadow border-2 hover:border-orange-500"
                          onClick={() => handleDateSelect(dateObj.date)}
                        >
                          <CardContent className="p-4 text-center">
                            <Calendar className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                            <p className="font-semibold">{formatDate(dateObj.date)}</p>
                            <p className="text-sm text-muted-foreground">
                              {availableTimes.length} horários disponíveis
                            </p>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (step === 2) {
    const availableTimes = getAvailableTimesForDate(selectedDate)

    return (
      <div className="min-h-screen bg-background p-4">
        <div className="container mx-auto max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-6 w-6 text-orange-500" />
                Selecionar Horário - {formatDate(selectedDate)}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button variant="outline" onClick={() => setStep(1)} className="mb-4">
                  ← Voltar às datas
                </Button>

                <p className="text-muted-foreground">Selecione um horário disponível:</p>
                {availableTimes.length === 0 ? (
                  <Alert>
                    <AlertDescription>Todos os horários desta data já foram ocupados.</AlertDescription>
                  </Alert>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {availableTimes.map((time) => (
                      <Card
                        key={time}
                        className="cursor-pointer hover:shadow-md transition-shadow border-2 hover:border-orange-500"
                        onClick={() => handleTimeSelect(time)}
                      >
                        <CardContent className="p-4 text-center">
                          <Clock className="h-6 w-6 text-orange-500 mx-auto mb-2" />
                          <p className="font-semibold">{time}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-6 w-6 text-orange-500" />
              Dados Pessoais
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <Alert>
              <AlertDescription>
                <strong>Agendamento:</strong> {formatDate(selectedDate)} às {selectedTime}
              </AlertDescription>
            </Alert>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Nome Completo *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>
              <div>
                <Label htmlFor="age">Idade *</Label>
                <Input
                  id="age"
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData((prev) => ({ ...prev, age: e.target.value }))}
                  required
                />
              </div>
              <div>
                <Label htmlFor="cpf">CPF *</Label>
                <Input
                  id="cpf"
                  value={formData.cpf}
                  onChange={(e) => setFormData((prev) => ({ ...prev, cpf: e.target.value }))}
                  placeholder="000.000.000-00"
                  required
                />
              </div>
              <div>
                <Label htmlFor="identity">Identidade (opcional)</Label>
                <Input
                  id="identity"
                  value={formData.identity}
                  onChange={(e) => setFormData((prev) => ({ ...prev, identity: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="summary">Resumo do Relato *</Label>
              <Textarea
                id="summary"
                rows={6}
                value={formData.summary}
                onChange={(e) => setFormData((prev) => ({ ...prev, summary: e.target.value }))}
                placeholder="Descreva brevemente o motivo da audiência..."
                required
              />
            </div>

            <div className="flex gap-4">
              <Button variant="outline" onClick={() => setStep(2)}>
                ← Voltar
              </Button>
              <Button
                onClick={handleSubmit}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-black"
                disabled={!formData.name || !formData.age || !formData.cpf || !formData.summary}
              >
                <FileText className="h-4 w-4 mr-2" />
                Confirmar Agendamento
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
