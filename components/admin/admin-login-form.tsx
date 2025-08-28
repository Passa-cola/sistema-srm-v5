"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Eye, EyeOff, Lock, User } from "lucide-react"

export function AdminLoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  })
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    setTimeout(() => {
      let users = JSON.parse(localStorage.getItem("admin_users") || "[]")

      if (users.length === 0) {
        const defaultUsers = [
          {
            id: "1",
            name: "Administrador Master",
            username: "master",
            email: "master@policia.gov.br",
            password: "admin123",
            role: "master",
            permissions: ["all"],
            active: true,
            lastLogin: new Date().toLocaleString("pt-BR"),
            createdAt: "2024-01-01 00:00",
          },
        ]
        users = defaultUsers
        localStorage.setItem("admin_users", JSON.stringify(defaultUsers))
      }

      const user = users.find(
        (u: any) => u.username === formData.username && u.password === formData.password && u.active,
      )

      if (user) {
        localStorage.setItem("admin_logged_in", "true")
        localStorage.setItem("current_admin_user", JSON.stringify(user))

        const updatedUsers = users.map((u: any) =>
          u.id === user.id ? { ...u, lastLogin: new Date().toLocaleString("pt-BR") } : u,
        )
        localStorage.setItem("admin_users", JSON.stringify(updatedUsers))

        const auditLogs = JSON.parse(localStorage.getItem("audit_logs") || "[]")
        auditLogs.push({
          id: Date.now().toString(),
          action: "Login administrativo realizado",
          user: user.name,
          timestamp: new Date().toISOString(),
          details: `Usuário ${user.username} (${user.role}) acessou o sistema administrativo`,
        })
        localStorage.setItem("audit_logs", JSON.stringify(auditLogs))

        window.location.href = "/admin/dashboard"
      } else {
        const userExists = users.find((u: any) => u.username === formData.username)
        if (userExists && !userExists.active) {
          setError("Usuário desativado. Entre em contato com o administrador.")
        } else if (userExists) {
          setError("Senha incorreta. Verifique suas credenciais.")
        } else {
          setError("Usuário não encontrado. Verifique o nome de usuário.")
        }
      }
      setIsLoading(false)
    }, 1000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center">Login Administrativo</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Usuário</Label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="username"
                type="text"
                placeholder="Digite seu usuário"
                className="pl-10"
                value={formData.username}
                onChange={(e) => setFormData((prev) => ({ ...prev, username: e.target.value }))}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Senha</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Digite sua senha"
                className="pl-10 pr-10"
                value={formData.password}
                onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
                required
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <Eye className="h-4 w-4 text-muted-foreground" />
                )}
              </Button>
            </div>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Entrando..." : "Entrar"}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          <p>Acesso apenas para usuários autorizados</p>
          <p className="mt-1">Em caso de problemas, contate o administrador</p>
        </div>
      </CardContent>
    </Card>
  )
}
