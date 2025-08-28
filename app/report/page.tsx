"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Camera, Upload, AlertCircle, CheckCircle, Shield, User, FileText, Mic, MicOff } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface LocationData {
  latitude: number
  longitude: number
  accuracy: number
  timestamp: number
}

interface MediaFile {
  id: string
  file: File
  type: "image" | "video" | "audio"
  url: string
}

export default function ReportPage() {
  const [step, setStep] = useState(1)
  const [location, setLocation] = useState<LocationData | null>(null)
  const [photo, setPhoto] = useState<string | null>(null)
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([])
  const [isRecording, setIsRecording] = useState(false)
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null)
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null)
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null)

  const [formData, setFormData] = useState({
    // Etapa 1 - Dados pessoais
    reporterName: "",
    reporterAge: "",
    reporterCpf: "",
    reporterRg: "",
    reporterRelation: "",
    involvedName: "",
    involvedAge: "",
    report: "",
  })

  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const renderStep1 = () => (
    <div className="min-h-screen bg-background p-2 sm:p-4">
      <div className="container mx-auto max-w-2xl">
        <Card>
          <CardHeader className="text-center pb-4">
            <CardTitle className="flex items-center justify-center gap-2 text-lg sm:text-xl">
              <User className="h-5 w-5 sm:h-6 sm:w-6 text-orange-500" />
              Registrar Denúncia - Etapa 1 de 3
            </CardTitle>
            <p className="text-sm text-muted-foreground">Informações Pessoais</p>
          </CardHeader>
          <CardContent className="space-y-4 sm:space-y-6 px-4 sm:px-6">
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-sm">
                Preencha seus dados pessoais. Todas as informações são confidenciais e protegidas por lei.
              </AlertDescription>
            </Alert>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="reporterName" className="text-sm font-medium">
                  Nome Completo *
                </Label>
                <Input
                  id="reporterName"
                  value={formData.reporterName}
                  onChange={(e) => setFormData((prev) => ({ ...prev, reporterName: e.target.value }))}
                  placeholder="Digite seu nome completo"
                  required
                  className="w-full border-2 border-orange-200 focus:border-orange-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="reporterAge" className="text-sm font-medium">
                    Data de Nascimento *
                  </Label>
                  <Input
                    id="reporterAge"
                    type="date"
                    value={formData.reporterAge}
                    onChange={(e) => setFormData((prev) => ({ ...prev, reporterAge: e.target.value }))}
                    required
                    className="w-full border-2 border-orange-200 focus:border-orange-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reporterCpf" className="text-sm font-medium">
                    CPF *
                  </Label>
                  <Input
                    id="reporterCpf"
                    value={formData.reporterCpf}
                    onChange={(e) => setFormData((prev) => ({ ...prev, reporterCpf: e.target.value }))}
                    placeholder="000.000.000-00"
                    required
                    className="w-full border-2 border-orange-200 focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="reporterRg" className="text-sm font-medium">
                    RG (Opcional)
                  </Label>
                  <Input
                    id="reporterRg"
                    value={formData.reporterRg}
                    onChange={(e) => setFormData((prev) => ({ ...prev, reporterRg: e.target.value }))}
                    placeholder="00.000.000-0"
                    className="w-full border-2 border-gray-200 focus:border-gray-400"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reporterRelation" className="text-sm font-medium">
                    Vínculo com o Caso *
                  </Label>
                  <Input
                    id="reporterRelation"
                    value={formData.reporterRelation}
                    onChange={(e) => setFormData((prev) => ({ ...prev, reporterRelation: e.target.value }))}
                    placeholder="Ex: Vítima, Testemunha, Familiar"
                    required
                    className="w-full border-2 border-orange-200 focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="border-t pt-4 space-y-4">
                <h3 className="font-medium text-sm sm:text-base">Dados da Parte Envolvida</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="involvedName" className="text-sm font-medium">
                      Nome da Parte Envolvida
                    </Label>
                    <Input
                      id="involvedName"
                      value={formData.involvedName}
                      onChange={(e) => setFormData((prev) => ({ ...prev, involvedName: e.target.value }))}
                      placeholder="Nome completo"
                      className="w-full border-2 border-gray-200 focus:border-gray-400"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="involvedAge" className="text-sm font-medium">
                      Idade Aproximada
                    </Label>
                    <Input
                      id="involvedAge"
                      type="number"
                      value={formData.involvedAge}
                      onChange={(e) => setFormData((prev) => ({ ...prev, involvedAge: e.target.value }))}
                      placeholder="Idade"
                      className="w-full border-2 border-gray-200 focus:border-gray-400"
                    />
                  </div>
                </div>
              </div>
            </div>

            <Button
              onClick={() => {
                if (
                  !formData.reporterName ||
                  !formData.reporterAge ||
                  !formData.reporterCpf ||
                  !formData.reporterRelation
                ) {
                  alert("Por favor, preencha todos os campos obrigatórios")
                  return
                }
                setStep(2)
              }}
              className="w-full bg-orange-500 hover:bg-orange-600 text-black"
              size="lg"
            >
              Continuar para Verificação de Identidade
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderStep2 = () => (
    <div className="min-h-screen bg-background p-2 sm:p-4">
      <div className="container mx-auto max-w-2xl">
        <Card>
          <CardHeader className="text-center pb-4">
            <CardTitle className="flex items-center justify-center gap-2 text-lg sm:text-xl">
              <Shield className="h-5 w-5 sm:h-6 sm:w-6 text-orange-500" />
              Registrar Denúncia - Etapa 2 de 3
            </CardTitle>
            <p className="text-sm text-muted-foreground">Verificação de Identidade</p>
          </CardHeader>
          <CardContent className="space-y-4 sm:space-y-6 px-4 sm:px-6">
            <Alert className="border-orange-200 bg-orange-50">
              <Shield className="h-4 w-4 text-orange-600" />
              <AlertDescription className="text-orange-800 text-sm">
                <strong>Verificação de Segurança</strong>
                <br />
                Para garantir a autenticidade da denúncia, precisamos:
                <ul className="mt-2 space-y-1 text-xs sm:text-sm">
                  <li>• Sua localização atual (GPS)</li>
                  <li>• Uma foto sua para identificação</li>
                  <li>• Estes dados são criptografados e protegidos</li>
                </ul>
              </AlertDescription>
            </Alert>

            {!location && (
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-orange-100 rounded-full flex items-center justify-center">
                    <MapPin className="h-6 w-6 sm:h-8 sm:w-8 text-orange-600" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground px-4">
                  Clique no botão abaixo para permitir acesso à localização
                </p>
                <Button
                  onClick={requestPermissions}
                  className="bg-orange-500 hover:bg-orange-600 text-black w-full sm:w-auto"
                  size="lg"
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  Permitir Localização
                </Button>
              </div>
            )}

            {location && !photo && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-green-600 justify-center">
                  <CheckCircle className="h-5 w-5" />
                  <span className="text-sm">Localização capturada com segurança</span>
                </div>

                <div className="text-center space-y-4">
                  <div className="flex justify-center">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-orange-100 rounded-full flex items-center justify-center">
                      <Camera className="h-6 w-6 sm:h-8 sm:w-8 text-orange-600" />
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground px-4">
                    Agora tire uma foto sua para verificação de identidade
                  </p>

                  {cameraStream && (
                    <div className="space-y-4">
                      <video ref={videoRef} autoPlay muted className="w-full max-w-sm mx-auto rounded-lg border" />
                      <canvas ref={canvasRef} style={{ display: "none" }} />
                      <Button
                        onClick={takePhoto}
                        className="bg-orange-500 hover:bg-orange-600 text-black w-full sm:w-auto"
                        size="lg"
                      >
                        <Camera className="h-4 w-4 mr-2" />
                        Capturar Foto
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {location && photo && (
              <div className="text-center space-y-4">
                <div className="flex items-center gap-2 text-green-600 justify-center">
                  <CheckCircle className="h-5 w-5" />
                  <span className="text-sm">Verificação de identidade concluída</span>
                </div>
                <p className="text-sm text-muted-foreground px-4">
                  Dados coletados com segurança. Prossiga para o relato.
                </p>
                <Button
                  onClick={() => setStep(3)}
                  className="bg-orange-500 hover:bg-orange-600 text-black w-full sm:w-auto"
                  size="lg"
                >
                  Continuar para o Relato
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderStep3 = () => (
    <div className="min-h-screen bg-background p-2 sm:p-4">
      <div className="container mx-auto max-w-2xl">
        <Card>
          <CardHeader className="text-center pb-4">
            <CardTitle className="flex items-center justify-center gap-2 text-lg sm:text-xl">
              <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-orange-500" />
              Registrar Denúncia - Etapa 3 de 3
            </CardTitle>
            <p className="text-sm text-muted-foreground">Relato do Ocorrido</p>
          </CardHeader>
          <CardContent className="space-y-4 sm:space-y-6 px-4 sm:px-6">
            <Alert>
              <FileText className="h-4 w-4" />
              <AlertDescription className="text-sm">
                Descreva detalhadamente o que aconteceu. Seja o mais específico possível sobre datas, horários e locais.
              </AlertDescription>
            </Alert>

            <div className="space-y-2">
              <Label htmlFor="report" className="text-sm font-medium">
                Relato Detalhado *
              </Label>
              <Textarea
                id="report"
                rows={6}
                value={formData.report}
                onChange={(e) => setFormData((prev) => ({ ...prev, report: e.target.value }))}
                placeholder="Descreva o que aconteceu, quando, onde, quem estava presente, etc..."
                required
                className="w-full resize-none border-2 border-orange-200 focus:border-orange-500"
              />
            </div>

            <div className="space-y-4">
              <Label className="text-sm font-medium">Gravação de Áudio (Opcional)</Label>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <Button
                  type="button"
                  variant={isRecording ? "destructive" : "outline"}
                  onClick={isRecording ? stopRecording : startRecording}
                  className="flex-1"
                  size="sm"
                >
                  {isRecording ? (
                    <>
                      <MicOff className="h-4 w-4 mr-2" />
                      Parar Gravação
                    </>
                  ) : (
                    <>
                      <Mic className="h-4 w-4 mr-2" />
                      Gravar Áudio
                    </>
                  )}
                </Button>
              </div>

              {audioBlob && (
                <div className="p-3 border rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground mb-2">Áudio gravado:</p>
                  <audio controls className="w-full">
                    <source src={URL.createObjectURL(audioBlob)} type="audio/webm" />
                  </audio>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <Label className="text-sm font-medium">Anexar Mídias (Opcional)</Label>
              <p className="text-xs text-muted-foreground">
                Anexe fotos, vídeos ou documentos que possam ajudar na investigação
              </p>

              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="w-full"
                size="sm"
              >
                <Upload className="h-4 w-4 mr-2" />
                Selecionar Arquivos
              </Button>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*,video/*,audio/*,.pdf,.doc,.docx"
                onChange={handleFileUpload}
                className="hidden"
              />

              {mediaFiles.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-medium">Arquivos anexados:</p>
                  <div className="space-y-2">
                    {mediaFiles.map((media) => (
                      <div key={media.id} className="flex items-center justify-between p-2 border rounded-lg text-sm">
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                          <Upload className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          <span className="truncate">{media.file.name}</span>
                          <span className="text-xs text-muted-foreground flex-shrink-0">
                            ({(media.file.size / 1024 / 1024).toFixed(1)} MB)
                          </span>
                        </div>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => removeMedia(media.id)}
                          className="ml-2 flex-shrink-0"
                        >
                          Remover
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Button onClick={submitReport} className="w-full bg-orange-500 hover:bg-orange-600 text-black" size="lg">
              Enviar Denúncia
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100,
        },
      })

      const recorder = new MediaRecorder(stream, {
        mimeType: "audio/webm;codecs=opus",
      })
      const chunks: BlobPart[] = []

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunks.push(e.data)
        }
      }

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/webm;codecs=opus" })
        setAudioBlob(blob)
        stream.getTracks().forEach((track) => track.stop())
      }

      recorder.start(1000) // Record in 1-second chunks
      setMediaRecorder(recorder)
      setIsRecording(true)
    } catch (error) {
      console.error("Error starting recording:", error)
      alert("Erro ao acessar microfone. Verifique as permissões do navegador.")
    }
  }

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop()
      setIsRecording(false)
      setMediaRecorder(null)
    }
  }

  const requestPermissions = async () => {
    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        })
      })

      setLocation({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
        timestamp: Date.now(),
      })

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      })

      setCameraStream(stream)
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
    } catch (error) {
      console.error("Permission error:", error)
      alert("Permissões de localização e câmera são necessárias para continuar.")
    }
  }

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current
      const video = videoRef.current
      const context = canvas.getContext("2d")

      canvas.width = video.videoWidth || 640
      canvas.height = video.videoHeight || 480

      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height)
        const photoData = canvas.toDataURL("image/jpeg", 0.8)
        setPhoto(photoData)

        if (cameraStream) {
          cameraStream.getTracks().forEach((track) => track.stop())
          setCameraStream(null)
        }
      }
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files) {
      Array.from(files).forEach((file) => {
        const url = URL.createObjectURL(file)
        let type: "image" | "video" | "audio" = "image"

        if (file.type.startsWith("video/")) type = "video"
        else if (file.type.startsWith("audio/")) type = "audio"

        const newMedia: MediaFile = {
          id: Date.now().toString() + Math.random(),
          file,
          type,
          url,
        }

        setMediaFiles((prev) => [...prev, newMedia])
      })
    }
  }

  const removeMedia = (id: string) => {
    setMediaFiles((prev) => prev.filter((media) => media.id !== id))
  }

  const submitReport = async () => {
    if (!photo) {
      alert("Foto de identificação é obrigatória para prosseguir")
      return
    }

    if (!location) {
      alert("Localização GPS é obrigatória para registrar a denúncia")
      return
    }

    if (!formData.report.trim()) {
      alert("Relato detalhado do ocorrido é obrigatório")
      return
    }

    if (!formData.reporterName.trim()) {
      alert("Nome completo é obrigatório")
      return
    }

    let audioData = null
    if (audioBlob) {
      const reader = new FileReader()
      audioData = await new Promise((resolve) => {
        reader.onload = () => resolve(reader.result)
        reader.readAsDataURL(audioBlob)
      })
    }

    const reportData = {
      id: Date.now().toString(),
      victimName: formData.reporterName,
      victimAge: formData.reporterAge,
      aggressorName: formData.involvedName || "Não informado",
      aggressorAge: formData.involvedAge || "Não informado",
      reporterCpf: formData.reporterCpf,
      reporterRg: formData.reporterRg,
      reporterRelation: formData.reporterRelation,
      report: formData.report,
      location,
      photo: photo, // This is already base64 from canvas.toDataURL()
      audioData: audioData, // Store as base64
      mediaFiles: mediaFiles.map((m) => ({
        id: m.id,
        type: m.type,
        fileName: m.file.name,
        size: m.file.size,
        url: m.url,
      })),
      timestamp: new Date().toISOString(),
      status: "pending",
    }

    const existingReports = JSON.parse(localStorage.getItem("reports") || "[]")
    existingReports.push(reportData)
    localStorage.setItem("reports", JSON.stringify(existingReports))

    const auditLogs = JSON.parse(localStorage.getItem("audit_logs") || "[]")
    auditLogs.push({
      id: Date.now().toString(),
      action: "Nova denúncia registrada",
      user: "Sistema Público",
      timestamp: new Date().toISOString(),
      details: `Denúncia #${reportData.id} registrada por ${formData.reporterName} - ${formData.reporterRelation}`,
    })
    localStorage.setItem("audit_logs", JSON.stringify(auditLogs))

    alert("Denúncia registrada com sucesso! Você receberá atualizações sobre o andamento.")
    window.location.href = "/public"
  }

  if (step === 1) return renderStep1()
  if (step === 2) return renderStep2()
  if (step === 3) return renderStep3()

  return null
}
