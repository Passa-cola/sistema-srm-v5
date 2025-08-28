"use client"

import { Button } from "@/components/ui/button"
import { LayoutDashboard, Users, FileText, Shield, Calendar, ClipboardList, Newspaper } from "lucide-react"
import { cn } from "@/lib/utils"

interface AdminSidebarProps {
  activeSection: string
  onSectionChange: (section: any) => void
  userRole: string
}

export function AdminSidebar({ activeSection, onSectionChange, userRole }: AdminSidebarProps) {
  const menuItems = [
    {
      id: "overview",
      label: "Dashboard",
      icon: LayoutDashboard,
      permissions: ["all", "view_dashboard"],
    },
    {
      id: "denuncias",
      label: "Denúncias",
      icon: FileText,
      permissions: ["all", "view_reports"],
    },
    {
      id: "medidas",
      label: "Medidas Protetivas",
      icon: Shield,
      permissions: ["all", "view_protective_measures"],
    },
    {
      id: "agendamentos",
      label: "Agendamentos",
      icon: Calendar,
      permissions: ["all", "view_appointments"],
    },
    {
      id: "news",
      label: "Notícias",
      icon: Newspaper,
      permissions: ["all", "manage_news"],
    },
    {
      id: "reports",
      label: "Relatórios",
      icon: ClipboardList,
      permissions: ["all", "view_reports"],
    },
    {
      id: "users",
      label: "Gestão de Usuários",
      icon: Users,
      permissions: ["master"], // Only master can see this
    },
    // {
    //   id: "audit",
    //   label: "Logs de Auditoria",
    //   icon: History,
    //   permissions: ["all", "view_audit"],
    // },
  ]

  const canAccess = (permissions: string[]) => {
    if (userRole === "master") return true
    return permissions.includes("all") || permissions.some((p) => p !== "master")
  }

  return (
    <aside className="w-64 bg-card border-r border-border">
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          if (!canAccess(item.permissions)) return null

          return (
            <Button
              key={item.id}
              variant={activeSection === item.id ? "default" : "ghost"}
              className={cn(
                "w-full justify-start gap-3",
                activeSection === item.id && "bg-primary text-primary-foreground",
              )}
              onClick={() => onSectionChange(item.id)}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Button>
          )
        })}
      </nav>
    </aside>
  )
}
