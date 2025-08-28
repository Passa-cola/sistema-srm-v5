"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Shield, Calendar, Users } from "lucide-react"

export function DashboardOverview() {
  const [realStats, setRealStats] = useState({
    reports: 0,
    appointments: 0,
    users: 0,
    news: 0,
  })

  const [activities, setActivities] = useState<any[]>([])

  useEffect(() => {
    const reports = JSON.parse(localStorage.getItem("police_reports") || "[]")
    const appointments = JSON.parse(localStorage.getItem("appointments") || "[]")
    const users = JSON.parse(localStorage.getItem("admin_users") || "[]")
    const news = JSON.parse(localStorage.getItem("news_articles") || "[]")
    const auditLogs = JSON.parse(localStorage.getItem("audit_logs") || "[]")

    setRealStats({
      reports: reports.length,
      appointments: appointments.length,
      users: users.length,
      news: news.length,
    })

    // Get recent activities from audit logs
    const recentActivities = auditLogs
      .sort((a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 4)
      .map((log: any) => ({
        action: log.action,
        time: new Date(log.timestamp).toLocaleString("pt-BR"),
        user: log.user,
      }))

    setActivities(recentActivities)
  }, [])

  const stats = [
    {
      title: "Denúncias Registradas",
      value: realStats.reports.toString(),
      change: `${realStats.reports} no total`,
      icon: FileText,
      color: "text-blue-500",
    },
    {
      title: "Agendamentos",
      value: realStats.appointments.toString(),
      change: `${realStats.appointments} no total`,
      icon: Calendar,
      color: "text-purple-500",
    },
    {
      title: "Usuários Cadastrados",
      value: realStats.users.toString(),
      change: `${realStats.users} no sistema`,
      icon: Users,
      color: "text-orange-500",
    },
    {
      title: "Notícias Publicadas",
      value: realStats.news.toString(),
      change: `${realStats.news} artigos`,
      icon: Shield,
      color: "text-green-500",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Dashboard Geral</h2>
        <p className="text-muted-foreground">Visão geral das atividades do sistema</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Atividades Recentes</CardTitle>
            <CardDescription>Últimas ações registradas no sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activities.length > 0 ? (
                activities.map((activity, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-2 border-b border-border last:border-0"
                  >
                    <div>
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">por {activity.user}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">Nenhuma atividade registrada ainda</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Status do Sistema</CardTitle>
            <CardDescription>Informações importantes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-border">
                <div>
                  <p className="text-sm font-medium">Sistema operacional</p>
                  <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-800">Online</span>
                </div>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-border">
                <div>
                  <p className="text-sm font-medium">Backup automático</p>
                  <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-800">Ativo</span>
                </div>
              </div>
              <div className="flex justify-between items-center py-2">
                <div>
                  <p className="text-sm font-medium">Última atualização</p>
                  <span className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-800">
                    {new Date().toLocaleString("pt-BR")}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
