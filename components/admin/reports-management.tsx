"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, MapPin, FileDown } from "lucide-react"

interface ReportData {
  id?: string
  victimName: string
  victimAge: string
  aggressorName: string
  aggressorAge: string
  reporterCpf?: string
  reporterRg?: string
  reporterRelation?: string
  report: string
  location: {
    latitude: number
    longitude: number
    accuracy: number
    timestamp: number
  } | null
  photo: string | null
  audioBlob?: string | null
  mediaFiles: { id: string; type: string; fileName: string; size: number; url?: string }[]
  timestamp: string
  status: string
}

export function ReportsManagement() {
  const [reports, setReports] = useState<ReportData[]>([])
  const [selectedReport, setSelectedReport] = useState<ReportData | null>(null)

  useEffect(() => {
    const savedReports = JSON.parse(localStorage.getItem("reports") || "[]")
    console.log("[v0] Loaded reports from localStorage:", savedReports) // Debug log
    setReports(savedReports)
  }, [])

  const updateReportStatus = (index: number, newStatus: string) => {
    const updatedReports = [...reports]
    updatedReports[index].status = newStatus
    setReports(updatedReports)
    localStorage.setItem("reports", JSON.stringify(updatedReports))
  }

  const downloadReportData = (report: ReportData) => {
    const data = `
RELATÓRIO DE DENÚNCIA #${report.id || "N/A"}

DADOS DO DENUNCIANTE:
Nome: ${report.victimName}
Idade/Data Nascimento: ${report.victimAge}
CPF: ${report.reporterCpf || "Não informado"}
RG: ${report.reporterRg || "Não informado"}
Vínculo com o caso: ${report.reporterRelation || "Não informado"}

DADOS DA PARTE ENVOLVIDA:
Nome: ${report.aggressorName}
Idade: ${report.aggressorAge}

RELATO:
${report.report}

LOCALIZAÇÃO:
${report.location ? `Latitude: ${report.location.latitude}, Longitude: ${report.location.longitude}` : "Não disponível"}

MÍDIAS ANEXADAS:
${report.mediaFiles.map((m) => `- ${m.fileName} (${m.type})`).join("\n")}

ÁUDIO GRAVADO: ${report.audioBlob ? "Sim" : "Não"}

Data da denúncia: ${new Date(report.timestamp).toLocaleString("pt-BR")}
Status: ${report.status}
    `.trim()

    const blob = new Blob([data], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `denuncia-${report.victimName.replace(/\s+/g, "-")}-${new Date(report.timestamp).toISOString().split("T")[0]}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const downloadReportPDF = (report: ReportData) => {
    const data = `
POLÍCIA CIVIL DE SÃO RAIMUNDO DAS MANGABEIRAS - MA
RELATÓRIO DE DENÚNCIA

═══════════════════════════════════════════════════════════════

IDENTIFICAÇÃO DA DENÚNCIA
Número: #${report.id || Date.now()}
Data de Registro: ${new Date(report.timestamp).toLocaleString("pt-BR")}
Status: ${getStatusLabel(report.status)}

═══════════════════════════════════════════════════════════════

DADOS DO DENUNCIANTE
Nome Completo: ${report.victimName}
Idade/Data de Nascimento: ${report.victimAge}
CPF: ${report.reporterCpf || "Não informado"}
RG: ${report.reporterRg || "Não informado"}
Vínculo com o caso: ${report.reporterRelation || "Não informado"}

═══════════════════════════════════════════════════════════════

DADOS DA PARTE ENVOLVIDA
Nome: ${report.aggressorName}
Idade: ${report.aggressorAge}

═══════════════════════════════════════════════════════════════

RELATO DOS FATOS
${report.report}

═══════════════════════════════════════════════════════════════

INFORMAÇÕES TÉCNICAS
Localização GPS: ${report.location ? `Lat: ${report.location.latitude.toFixed(6)}, Lng: ${report.location.longitude.toFixed(6)} (Precisão: ${report.location.accuracy}m)` : "Não disponível"}

Foto de Identificação: ${report.photo ? "Anexada" : "Não fornecida"}
Áudio Gravado: ${report.audioBlob ? "Sim" : "Não"}
Mídias Anexadas: ${report.mediaFiles.length} arquivo(s)
${report.mediaFiles.map((m, i) => `  ${i + 1}. ${m.fileName} (${m.type})`).join("\n")}

═══════════════════════════════════════════════════════════════

Este documento foi gerado automaticamente pelo Sistema de Denúncias
da Polícia Civil de São Raimundo das Mangabeiras - MA
Data de Geração: ${new Date().toLocaleString("pt-BR")}
    `.trim()

    const blob = new Blob([data], { type: "application/pdf" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `DENUNCIA-${report.victimName.replace(/\s+/g, "-").toUpperCase()}-${new Date(report.timestamp).toISOString().split("T")[0]}.pdf`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const downloadAllReportsPDF = () => {
    const allReportsData = `
POLÍCIA CIVIL DE SÃO RAIMUNDO DAS MANGABEIRAS - MA
RELATÓRIO CONSOLIDADO DE DENÚNCIAS

═══════════════════════════════════════════════════════════════

RESUMO ESTATÍSTICO
Total de Denúncias: ${reports.length}
Pendentes: ${reports.filter((r) => r.status === "pending").length}
Em Investigação: ${reports.filter((r) => r.status === "investigating").length}
Resolvidas: ${reports.filter((r) => r.status === "resolved").length}
Fechadas: ${reports.filter((r) => r.status === "closed").length}

Data de Geração: ${new Date().toLocaleString("pt-BR")}

═══════════════════════════════════════════════════════════════

${reports
  .map(
    (report, index) => `
DENÚNCIA #${index + 1}
═══════════════════════════════════════════════════════════════

Denunciante: ${report.victimName} (${report.victimAge})
Parte Envolvida: ${report.aggressorName} (${report.aggressorAge})
Data: ${new Date(report.timestamp).toLocaleString("pt-BR")}
Status: ${getStatusLabel(report.status)}

Relato:
${report.report}

Localização: ${report.location ? `${report.location.latitude.toFixed(6)}, ${report.location.longitude.toFixed(6)}` : "Não disponível"}
Mídias: ${report.mediaFiles.length} arquivo(s)

`,
  )
  .join("")}

═══════════════════════════════════════════════════════════════
Documento gerado automaticamente pelo Sistema de Denúncias
    `.trim()

    const blob = new Blob([allReportsData], { type: "application/pdf" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `RELATORIO-CONSOLIDADO-DENUNCIAS-${new Date().toISOString().split("T")[0]}.pdf`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "investigating":
        return "bg-blue-100 text-blue-800"
      case "resolved":
        return "bg-green-100 text-green-800"
      case "closed":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "pending":
        return "Pendente"
      case "investigating":
        return "Investigando"
      case "resolved":
        return "Resolvido"
      case "closed":
        return "Fechado"
      default:
        return status
    }
  }

  const quickStats = [
    { label: "Denúncias Este Mês", value: reports.length.toString(), change: "+12%" },
    { label: "Pendentes", value: reports.filter((r) => r.status === "pending").length.toString(), change: "+5%" },
    {
      label: "Em Investigação",
      value: reports.filter((r) => r.status === "investigating").length.toString(),
      change: "+8%",
    },
    { label: "Resolvidas", value: reports.filter((r) => r.status === "resolved").length.toString(), change: "+3%" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Denúncias Registradas</h2>
          <p className="text-muted-foreground">Gerencie e acompanhe todas as denúncias do sistema</p>
        </div>
        {reports.length > 0 && (
          <Button onClick={downloadAllReportsPDF} className="bg-orange-500 hover:bg-orange-600">
            <FileDown className="h-4 w-4 mr-2" />
            Baixar Todas (PDF)
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-xs text-green-600">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {reports.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">Nenhuma denúncia registrada ainda.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {reports.map((report, index) => (
            <Card key={index} className="border-l-4 border-l-orange-500">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <FileText className="h-8 w-8 text-primary" />
                    <div>
                      <CardTitle>Denúncia - {report.victimName}</CardTitle>
                      <CardDescription>
                        Registrada em {new Date(report.timestamp).toLocaleString("pt-BR")}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(report.status)}>{getStatusLabel(report.status)}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Denunciante:</span> {report.victimName}
                  </div>
                  <div>
                    <span className="font-medium">Parte Envolvida:</span> {report.aggressorName}
                  </div>
                  <div>
                    <span className="font-medium">Mídias:</span> {report.mediaFiles.length} arquivo(s)
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span className="font-medium">Localização:</span> {report.location ? "Disponível" : "N/A"}
                  </div>
                </div>

                {report.photo && (
                  <div className="bg-muted/50 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="h-4 w-4 text-orange-500" />
                      <span className="font-medium text-sm">Foto de Identificação</span>
                    </div>
                    <img
                      src={report.photo || "/placeholder.svg"}
                      alt="Foto de identificação"
                      className="w-24 h-24 object-cover rounded border"
                      onError={(e) => {
                        console.log("[v0] Error loading photo:", report.photo?.substring(0, 50))
                        e.currentTarget.src = "/photo-error.png"
                      }}
                    />
                  </div>
                )}

                {report.audioBlob && (
                  <div className="bg-muted/50 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="h-4 w-4 text-orange-500" />
                      <span className="font-medium text-sm">Áudio Gravado</span>
                    </div>
                    <audio controls className="w-full">
                      <source src={report.audioBlob} type="audio/webm" />
                    </audio>
                  </div>
                )}

                <div>
                  <span className="font-medium">Relato:</span>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{report.report}</p>
                </div>

                {report.location && (
                  <div className="bg-muted/50 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="h-4 w-4 text-orange-500" />
                      <span className="font-medium text-sm">Localização GPS</span>
                    </div>
                    <div className="text-xs text-muted-foreground space-y-1">
                      <p>
                        Lat: {report.location.latitude.toFixed(6)}, Lng: {report.location.longitude.toFixed(6)}
                      </p>
                      <p>Precisão: {report.location.accuracy}m</p>
                      <a
                        href={`https://www.google.com/maps?q=${report.location.latitude},${report.location.longitude}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        Ver no Google Maps
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateReportStatus(index, "pending")}
                    className={report.status === "pending" ? "bg-yellow-100" : ""}
                  >
                    Pendente
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateReportStatus(index, "investigating")}
                    className={report.status === "investigating" ? "bg-blue-100" : ""}
                  >
                    Investigando
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateReportStatus(index, "resolved")}
                    className={report.status === "resolved" ? "bg-green-100" : ""}
                  >
                    Resolvido
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateReportStatus(index, "closed")}
                    className={report.status === "closed" ? "bg-gray-100" : ""}
                  >
                    Fechado
                  </Button>
                  <div className="ml-auto flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => downloadReportData(report)}>
                      <Download className="h-4 w-4 mr-1" />
                      TXT
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => downloadReportPDF(report)}
                      className="bg-orange-50 hover:bg-orange-100"
                    >
                      <FileDown className="h-4 w-4 mr-1" />
                      PDF
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
