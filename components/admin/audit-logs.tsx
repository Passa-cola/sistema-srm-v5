import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Download, User, FileText, Settings, Shield, AlertTriangle } from "lucide-react"

export function AuditLogs() {
  const logs = [
    {
      id: "1",
      timestamp: "2024-01-15 14:30:25",
      user: "Administrador Master",
      action: "Criou usuário",
      details: 'Usuário "Operador João" foi criado com permissões de operador',
      category: "user_management",
      severity: "info",
      ip: "192.168.1.100",
    },
    {
      id: "2",
      timestamp: "2024-01-15 14:25:10",
      user: "Delegado Silva",
      action: "Visualizou denúncia",
      details: "Acessou denúncia #D2024-001 - Violência doméstica",
      category: "data_access",
      severity: "info",
      ip: "192.168.1.105",
    },
    {
      id: "3",
      timestamp: "2024-01-15 14:20:45",
      user: "Sistema",
      action: "Backup automático",
      details: "Backup diário realizado com sucesso - 2.3GB",
      category: "system",
      severity: "success",
      ip: "localhost",
    },
    {
      id: "4",
      timestamp: "2024-01-15 14:15:30",
      user: "Operador João",
      action: "Editou agendamento",
      details: "Alterou horário do agendamento #A2024-015 de 15:00 para 16:00",
      category: "data_modification",
      severity: "warning",
      ip: "192.168.1.110",
    },
    {
      id: "5",
      timestamp: "2024-01-15 14:10:15",
      user: "Usuário Desconhecido",
      action: "Tentativa de login inválida",
      details: 'Tentativa de acesso com credenciais inválidas para usuário "admin"',
      category: "security",
      severity: "error",
      ip: "203.0.113.45",
    },
    {
      id: "6",
      timestamp: "2024-01-15 14:05:00",
      user: "Analista Maria",
      action: "Exportou relatório",
      details: "Download do relatório mensal de denúncias (PDF)",
      category: "data_export",
      severity: "info",
      ip: "192.168.1.115",
    },
  ]

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "user_management":
        return <User className="h-4 w-4" />
      case "data_access":
      case "data_modification":
      case "data_export":
        return <FileText className="h-4 w-4" />
      case "system":
        return <Settings className="h-4 w-4" />
      case "security":
        return <Shield className="h-4 w-4" />
      default:
        return <AlertTriangle className="h-4 w-4" />
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "success":
        return "bg-green-100 text-green-800"
      case "info":
        return "bg-blue-100 text-blue-800"
      case "warning":
        return "bg-yellow-100 text-yellow-800"
      case "error":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCategoryLabel = (category: string) => {
    const labels = {
      user_management: "Gestão de Usuários",
      data_access: "Acesso a Dados",
      data_modification: "Modificação de Dados",
      data_export: "Exportação de Dados",
      system: "Sistema",
      security: "Segurança",
    }
    return labels[category as keyof typeof labels] || category
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Logs de Auditoria</h2>
        <p className="text-muted-foreground">Histórico completo de atividades do sistema</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filtros e Busca</CardTitle>
          <CardDescription>Encontre logs específicos usando os filtros abaixo</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar por usuário, ação ou detalhes..." className="pl-10" />
              </div>
            </div>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Filter className="h-4 w-4" />
              Filtros Avançados
            </Button>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Exportar Logs
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {logs.map((log) => (
          <Card key={log.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-muted rounded-full mt-1">{getCategoryIcon(log.category)}</div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold">{log.action}</h4>
                      <Badge className={getSeverityColor(log.severity)}>{log.severity}</Badge>
                      <Badge variant="outline">{getCategoryLabel(log.category)}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{log.details}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>
                        <strong>Usuário:</strong> {log.user}
                      </span>
                      <span>
                        <strong>IP:</strong> {log.ip}
                      </span>
                      <span>
                        <strong>Data/Hora:</strong> {log.timestamp}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex justify-center">
        <Button variant="outline">Carregar Mais Logs</Button>
      </div>
    </div>
  )
}
