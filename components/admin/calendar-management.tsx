"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar, Clock, Plus, Trash2, Download, ChevronLeft, ChevronRight } from "lucide-react"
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

export function CalendarManagement() {
  const [availableDates, setAvailableDates] = useState<AvailableDate[]>([])
  const [schedules, setSchedules] = useState<ScheduleData[]>([])
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedTimes, setSelectedTimes] = useState<string[]>([])
  const [showTimeInput, setShowTimeInput] = useState(false)
  const [newTimes, setNewTimes] = useState("")
  const [newDate, setNewDate] = useState("") // Declare newDate variable

  useEffect(() => {
    loadData()
    requestNotificationPermission()
  }, [])

  const requestNotificationPermission = () => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission()
    }
  }

  const showNotification = (title: string, body: string) => {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(title, {
        body,
        icon: "/images/logo-pc-ssp-2023.png",
        badge: "/images/logo-pc-ssp-2023.png",
      })
    }
  }

  useEffect(() => {
    const checkForNewActivities = () => {
      const currentSchedules = JSON.parse(localStorage.getItem("appointments") || "[]")
      const currentReports = JSON.parse(localStorage.getItem("reports") || "[]")

      // Check for new appointments
      if (currentSchedules.length > schedules.length) {
        const newAppointments = currentSchedules.length - schedules.length
        showNotification("Novo Agendamento", `${newAppointments} novo(s) agendamento(s) foi(ram) registrado(s)`)
      }

      // Check for new reports
      const lastReportCheck = localStorage.getItem("last_report_count") || "0"
      const lastCount = Number.parseInt(lastReportCheck)
      if (currentReports.length > lastCount) {
        const newReports = currentReports.length - lastCount
        showNotification("Nova Denúncia", `${newReports} nova(s) denúncia(s) foi(ram) registrada(s)`)
        localStorage.setItem("last_report_count", currentReports.length.toString())
      }

      setSchedules(currentSchedules)
    }

    // Check every 5 seconds for new activities
    const interval = setInterval(checkForNewActivities, 5000)
    return () => clearInterval(interval)
  }, [schedules.length])

  const loadData = () => {
    const dates = JSON.parse(localStorage.getItem("availableDates") || "[]")
    const schedulesData = JSON.parse(localStorage.getItem("appointments") || "[]")
    setAvailableDates(dates)
    setSchedules(schedulesData)
  }

  const navigateMonth = (direction: "prev" | "next") => {
    const newDate = new Date(currentDate)
    if (direction === "prev") {
      newDate.setMonth(newDate.getMonth() - 1)
    } else {
      newDate.setMonth(newDate.getMonth() + 1)
    }
    setCurrentDate(newDate)
  }

  const getCalendarDays = () => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startDate = new Date(firstDay)
    startDate.setDate(startDate.getDate() - firstDay.getDay())

    const days = []
    const currentDateObj = new Date(startDate)

    for (let i = 0; i < 42; i++) {
      days.push(new Date(currentDateObj))
      currentDateObj.setDate(currentDateObj.getDate() + 1)
    }

    return days
  }

  const isDateAvailable = (date: Date) => {
    const dateString = date.toISOString().split("T")[0]
    return availableDates.some((d) => d.date === dateString)
  }

  const handleDateClick = (date: Date) => {
    const dateString = date.toISOString().split("T")[0]
    const existingDate = availableDates.find((d) => d.date === dateString)

    if (existingDate) {
      // Remove date if it exists
      const updatedDates = availableDates.filter((d) => d.date !== dateString)
      setAvailableDates(updatedDates)
      localStorage.setItem("availableDates", JSON.stringify(updatedDates))
    } else {
      // Show time input for new date
      setCurrentDate(date)
      setShowTimeInput(true)
    }
  }

  const addTimesToDate = () => {
    if (!newTimes) return

    const dateString = currentDate.toISOString().split("T")[0]
    const times = newTimes.split(",").map((time) => time.trim())
    const newDateObj: AvailableDate = {
      date: dateString,
      times,
    }

    const updatedDates = [...availableDates, newDateObj]
    setAvailableDates(updatedDates)
    localStorage.setItem("availableDates", JSON.stringify(updatedDates))

    setNewTimes("")
    setShowTimeInput(false)
  }

  const addAvailableDate = () => {
    if (!newDate || !newTimes) return

    const times = newTimes.split(",").map((time) => time.trim())
    const newDateObj: AvailableDate = {
      date: newDate,
      times,
    }

    const updatedDates = [...availableDates, newDateObj]
    setAvailableDates(updatedDates)
    localStorage.setItem("availableDates", JSON.stringify(updatedDates))

    setNewDate("")
    setNewTimes("")
  }

  const removeDate = (dateToRemove: string) => {
    const updatedDates = availableDates.filter((date) => date.date !== dateToRemove)
    setAvailableDates(updatedDates)
    localStorage.setItem("availableDates", JSON.stringify(updatedDates))
  }

  const updateScheduleStatus = (index: number, newStatus: string) => {
    const updatedSchedules = [...schedules]
    updatedSchedules[index].status = newStatus
    setSchedules(updatedSchedules)
    localStorage.setItem("appointments", JSON.stringify(updatedSchedules))

    const auditLogs = JSON.parse(localStorage.getItem("audit_logs") || "[]")
    auditLogs.push({
      id: Date.now().toString(),
      action: `Status do agendamento atualizado para: ${newStatus}`,
      user: "Admin",
      timestamp: new Date().toISOString(),
      details: `Agendamento de ${updatedSchedules[index].name} - ${newStatus}`,
    })
    localStorage.setItem("audit_logs", JSON.stringify(auditLogs))
  }

  const downloadScheduleData = (schedule: ScheduleData) => {
    const data = `
DADOS DO AGENDAMENTO

Nome: ${schedule.name}
Idade: ${schedule.age}
CPF: ${schedule.cpf}
Identidade: ${schedule.identity || "Não informado"}
Data: ${new Date(schedule.selectedDate).toLocaleDateString("pt-BR")}
Horário: ${schedule.selectedTime}
Status: ${schedule.status}

RESUMO DO RELATO:
${schedule.summary}

Data do agendamento: ${new Date(schedule.timestamp).toLocaleString("pt-BR")}
    `.trim()

    const blob = new Blob([data], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `agendamento-${schedule.name.replace(/\s+/g, "-")}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const downloadSchedulePDF = (schedule: ScheduleData) => {
    const data = `
DADOS DO AGENDAMENTO

Nome: ${schedule.name}
Idade: ${schedule.age}
CPF: ${schedule.cpf}
Identidade: ${schedule.identity || "N/A"}
Data: ${new Date(schedule.selectedDate).toLocaleDateString("pt-BR")}
Horário: ${schedule.selectedTime}
Status: ${schedule.status}

RESUMO DO RELATO:
${schedule.summary}

Data do agendamento: ${new Date(schedule.timestamp).toLocaleString("pt-BR")}
    `.trim()

    const blob = new Blob([data], { type: "application/pdf" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `agendamento-${schedule.name.replace(/\s+/g, "-")}.pdf`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "aguardando":
        return "bg-yellow-100 text-yellow-800"
      case "concluido":
        return "bg-green-100 text-green-800"
      case "faltou":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getAvailableTimesForDate = (date: string) => {
    const dateObj = availableDates.find((d) => d.date === date)
    if (!dateObj) return { total: 0, available: 0, booked: 0 }

    const bookedTimes = schedules
      .filter((schedule) => schedule.selectedDate === date)
      .map((schedule) => schedule.selectedTime)

    return {
      total: dateObj.times.length,
      available: dateObj.times.filter((time) => !bookedTimes.includes(time)).length,
      booked: bookedTimes.length,
    }
  }

  const calendarDays = getCalendarDays()
  const monthNames = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ]

  return (
    <div className="space-y-6">
      {/* Notification Status */}
      <Card>
        <CardHeader>
          <CardTitle>Status das Notificações</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            {Notification.permission === "granted" ? (
              <div className="flex items-center gap-2 text-green-600">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Notificações ativadas</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span>Notificações desativadas</span>
                <Button size="sm" onClick={requestNotificationPermission}>
                  Ativar
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Add Available Dates */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Gerenciar Datas Disponíveis
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="newDate">Data</Label>
              <Input id="newDate" type="date" value={newDate} onChange={(e) => setNewDate(e.target.value)} />{" "}
              {/* Use newDate variable */}
            </div>
            <div>
              <Label htmlFor="newTimes">Horários (separados por vírgula)</Label>
              <Input
                id="newTimes"
                value={newTimes}
                onChange={(e) => setNewTimes(e.target.value)}
                placeholder="09:00, 10:00, 14:00, 15:00"
              />
            </div>
            <div className="flex items-end">
              <Button onClick={addAvailableDate} className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Adicionar
              </Button>
            </div>
          </div>

          {availableDates.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-semibold">Datas Configuradas:</h4>
              {availableDates.map((dateObj) => {
                const timeStats = getAvailableTimesForDate(dateObj.date)
                return (
                  <div key={dateObj.date} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{formatDate(dateObj.date)}</p>
                      <p className="text-sm text-muted-foreground">
                        Horários: {timeStats.available}/{timeStats.total} disponíveis
                        {timeStats.booked > 0 && (
                          <span className="text-orange-600"> ({timeStats.booked} ocupados)</span>
                        )}
                      </p>
                    </div>
                    <Button variant="destructive" size="sm" onClick={() => removeDate(dateObj.date)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Calendário Interativo - Clique nas datas para disponibilizar
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Calendar Header */}
          <div className="flex items-center justify-between">
            <Button variant="outline" size="sm" onClick={() => navigateMonth("prev")}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <h3 className="text-lg font-semibold">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h3>
            <Button variant="outline" size="sm" onClick={() => navigateMonth("next")}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Day headers */}
            {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((day) => (
              <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
                {day}
              </div>
            ))}

            {/* Calendar days */}
            {calendarDays.map((date, index) => {
              const isCurrentMonth = date.getMonth() === currentDate.getMonth()
              const isToday = date.toDateString() === new Date().toDateString()
              const isAvailable = isDateAvailable(date)
              const isPast = date < new Date(new Date().setHours(0, 0, 0, 0))

              return (
                <Button
                  key={index}
                  variant={isAvailable ? "default" : "ghost"}
                  size="sm"
                  className={`
                    h-10 p-1 text-xs
                    ${!isCurrentMonth ? "text-muted-foreground opacity-50" : ""}
                    ${isToday ? "ring-2 ring-orange-500" : ""}
                    ${isAvailable ? "bg-orange-500 text-white hover:bg-orange-600" : ""}
                    ${isPast && !isAvailable ? "opacity-30 cursor-not-allowed" : ""}
                  `}
                  onClick={() => !isPast && handleDateClick(date)}
                  disabled={isPast && !isAvailable}
                >
                  {date.getDate()}
                </Button>
              )
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-orange-500 rounded"></div>
              <span>Data disponível</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border border-gray-300 rounded"></div>
              <span>Data não disponível</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-orange-500 rounded"></div>
              <span>Hoje</span>
            </div>
          </div>

          {/* Time Input Modal */}
          {showTimeInput && (
            <Card className="border-orange-500">
              <CardHeader>
                <CardTitle className="text-lg">
                  Definir horários para {currentDate.toLocaleDateString("pt-BR")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="times">Horários disponíveis (separados por vírgula)</Label>
                  <Input
                    id="times"
                    value={newTimes}
                    onChange={(e) => setNewTimes(e.target.value)}
                    placeholder="09:00, 10:00, 14:00, 15:00, 16:00"
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={addTimesToDate} className="bg-orange-500 hover:bg-orange-600">
                    Confirmar Horários
                  </Button>
                  <Button variant="outline" onClick={() => setShowTimeInput(false)}>
                    Cancelar
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Available Dates Summary */}
          {availableDates.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-semibold">Datas Configuradas ({availableDates.length}):</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {availableDates.map((dateObj) => {
                  const timeStats = getAvailableTimesForDate(dateObj.date)
                  return (
                    <div key={dateObj.date} className="flex items-center justify-between p-2 border rounded-lg text-sm">
                      <div>
                        <p className="font-medium">{new Date(dateObj.date).toLocaleDateString("pt-BR")}</p>
                        <p className="text-muted-foreground">
                          {timeStats.available}/{timeStats.total} disponíveis
                        </p>
                      </div>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => {
                          const updatedDates = availableDates.filter((d) => d.date !== dateObj.date)
                          setAvailableDates(updatedDates)
                          localStorage.setItem("availableDates", JSON.stringify(updatedDates))
                        }}
                      >
                        Remover
                      </Button>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Scheduled Appointments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Agendamentos ({schedules.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {schedules.length === 0 ? (
            <Alert>
              <AlertDescription>Nenhum agendamento encontrado.</AlertDescription>
            </Alert>
          ) : (
            <div className="space-y-4">
              {schedules.map((schedule, index) => (
                <Card key={index} className="border-l-4 border-l-orange-500">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold">{schedule.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(schedule.selectedDate)} às {schedule.selectedTime}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(schedule.status)}`}
                        >
                          {schedule.status}
                        </span>
                        <Button size="sm" variant="outline" onClick={() => downloadSchedulePDF(schedule)}>
                          <Download className="h-4 w-4 mr-1" />
                          PDF
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-3">
                      <div>
                        <span className="font-medium">Idade:</span> {schedule.age}
                      </div>
                      <div>
                        <span className="font-medium">CPF:</span> {schedule.cpf}
                      </div>
                      <div>
                        <span className="font-medium">Identidade:</span> {schedule.identity || "N/A"}
                      </div>
                      <div>
                        <span className="font-medium">Agendado em:</span>{" "}
                        {new Date(schedule.timestamp).toLocaleDateString("pt-BR")}
                      </div>
                    </div>

                    <div className="mb-3">
                      <span className="font-medium">Resumo:</span>
                      <p className="text-sm text-muted-foreground mt-1">{schedule.summary}</p>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateScheduleStatus(index, "aguardando")}
                        className={schedule.status === "aguardando" ? "bg-yellow-100" : ""}
                      >
                        Aguardando
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateScheduleStatus(index, "concluido")}
                        className={schedule.status === "concluido" ? "bg-green-100" : ""}
                      >
                        Concluído
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateScheduleStatus(index, "faltou")}
                        className={schedule.status === "faltou" ? "bg-red-100" : ""}
                      >
                        Faltou
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
