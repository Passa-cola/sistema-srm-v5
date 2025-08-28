"use client"

import { useState } from "react"
import { AdminSidebar } from "./admin-sidebar"
import { AdminHeader } from "./admin-header"
import { DashboardOverview } from "./dashboard-overview"
import { UserManagement } from "./user-management"
import { ReportsManagement } from "./reports-management"
import { CalendarManagement } from "./calendar-management"
import { NewsManagement } from "./news-management"
// import { AuditLogs } from "./audit-logs"

type ActiveSection = "overview" | "users" | "reports" | "denuncias" | "medidas" | "agendamentos" | "news" // | "audit"

export function AdminDashboard() {
  const [activeSection, setActiveSection] = useState<ActiveSection>("overview")
  const [currentUser] = useState({
    id: "1",
    name: "Administrador Master",
    role: "master",
    permissions: ["all"],
  })

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return <DashboardOverview />
      case "users":
        return <UserManagement currentUser={currentUser} />
      case "reports":
        return <ReportsManagement />
      case "denuncias":
        return <ReportsManagement />
      case "agendamentos":
        return <CalendarManagement />
      case "news":
        return <NewsManagement />
      // case "audit":
      //   return <AuditLogs />
      default:
        return <DashboardOverview />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminHeader currentUser={currentUser} />
      <div className="flex">
        <AdminSidebar activeSection={activeSection} onSectionChange={setActiveSection} userRole={currentUser.role} />
        <main className="flex-1 p-6">{renderContent()}</main>
      </div>
    </div>
  )
}
