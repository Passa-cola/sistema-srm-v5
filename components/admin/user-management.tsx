"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Plus, Edit, Trash2, Shield, Eye } from "lucide-react"

interface AdminUser {
  id: string
  name: string
  username: string
  email: string
  password: string
  role: "master" | "admin" | "operator" | "viewer"
  permissions: string[]
  active: boolean
  lastLogin: string
  createdAt: string
}

interface UserManagementProps {
  currentUser: {
    role: string
  }
}

export function UserManagement({ currentUser }: UserManagementProps) {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null)
  const [newUser, setNewUser] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    role: "viewer" as AdminUser["role"],
    permissions: [] as string[],
  })

  useEffect(() => {
    const savedUsers = localStorage.getItem("admin_users")
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers))
    } else {
      // Initialize with default master user
      const defaultUsers = [
        {
          id: "1",
          name: "Administrador Master",
          username: "master",
          email: "master@policia.gov.br",
          password: "admin123",
          role: "master" as const,
          permissions: ["all"],
          active: true,
          lastLogin: new Date().toLocaleString("pt-BR"),
          createdAt: "2024-01-01 00:00",
        },
      ]
      setUsers(defaultUsers)
      localStorage.setItem("admin_users", JSON.stringify(defaultUsers))
    }
  }, [])

  useEffect(() => {
    if (users.length > 0) {
      localStorage.setItem("admin_users", JSON.stringify(users))
    }
  }, [users])

  const availablePermissions = [
    { id: "view_dashboard", label: "Ver Dashboard" },
    { id: "view_reports", label: "Ver Denúncias" },
    { id: "manage_cases", label: "Gerenciar Casos" },
    { id: "view_protective_measures", label: "Ver Medidas Protetivas" },
    { id: "manage_protective_measures", label: "Gerenciar Medidas Protetivas" },
    { id: "view_appointments", label: "Ver Agendamentos" },
    { id: "manage_appointments", label: "Gerenciar Agendamentos" },
    { id: "view_audit", label: "Ver Logs de Auditoria" },
    { id: "export_data", label: "Exportar Dados" },
  ]

  const roleLabels = {
    master: "Master",
    admin: "Administrador",
    operator: "Operador",
    viewer: "Visualizador",
  }

  const roleColors = {
    master: "bg-red-100 text-red-800",
    admin: "bg-blue-100 text-blue-800",
    operator: "bg-green-100 text-green-800",
    viewer: "bg-gray-100 text-gray-800",
  }

  const handleCreateUser = () => {
    if (!newUser.name || !newUser.username || !newUser.email || !newUser.password) {
      alert("Por favor, preencha todos os campos obrigatórios.")
      return
    }

    // Check if username already exists
    if (users.some((user) => user.username === newUser.username)) {
      alert("Nome de usuário já existe. Escolha outro.")
      return
    }

    const user: AdminUser = {
      id: Date.now().toString(),
      name: newUser.name,
      username: newUser.username,
      email: newUser.email,
      password: newUser.password,
      role: newUser.role,
      permissions: newUser.permissions,
      active: true,
      lastLogin: "Nunca",
      createdAt: new Date().toLocaleString("pt-BR"),
    }

    const updatedUsers = [...users, user]
    setUsers(updatedUsers)

    setNewUser({
      name: "",
      username: "",
      email: "",
      password: "",
      role: "viewer",
      permissions: [],
    })
    setIsCreateDialogOpen(false)

    alert("Usuário criado com sucesso!")
  }

  const handleToggleUserStatus = (userId: string) => {
    const updatedUsers = users.map((user) => (user.id === userId ? { ...user, active: !user.active } : user))
    setUsers(updatedUsers)
  }

  const handleDeleteUser = (userId: string) => {
    if (confirm("Tem certeza que deseja excluir este usuário?")) {
      const updatedUsers = users.filter((user) => user.id !== userId)
      setUsers(updatedUsers)
    }
  }

  const handlePermissionChange = (permission: string, checked: boolean) => {
    if (checked) {
      setNewUser((prev) => ({
        ...prev,
        permissions: [...prev.permissions, permission],
      }))
    } else {
      setNewUser((prev) => ({
        ...prev,
        permissions: prev.permissions.filter((p) => p !== permission),
      }))
    }
  }

  // Only master users can access user management
  if (currentUser.role !== "master") {
    return (
      <div className="text-center py-12">
        <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">Acesso Restrito</h3>
        <p className="text-muted-foreground">Apenas usuários Master podem gerenciar usuários.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Gestão de Usuários</h2>
          <p className="text-muted-foreground">Gerencie usuários e suas permissões</p>
        </div>

        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Criar Usuário
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Criar Novo Usuário</DialogTitle>
              <DialogDescription>Preencha os dados do novo usuário e defina suas permissões</DialogDescription>
            </DialogHeader>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome Completo *</Label>
                <Input
                  id="name"
                  value={newUser.name}
                  onChange={(e) => setNewUser((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Digite o nome completo"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="username">Nome de Usuário *</Label>
                <Input
                  id="username"
                  value={newUser.username}
                  onChange={(e) => setNewUser((prev) => ({ ...prev, username: e.target.value }))}
                  placeholder="Digite o nome de usuário"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">E-mail *</Label>
                <Input
                  id="email"
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="Digite o e-mail"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Senha *</Label>
                <Input
                  id="password"
                  type="password"
                  value={newUser.password}
                  onChange={(e) => setNewUser((prev) => ({ ...prev, password: e.target.value }))}
                  placeholder="Digite a senha"
                  required
                />
              </div>

              <div className="space-y-2 col-span-2">
                <Label htmlFor="role">Função</Label>
                <Select
                  value={newUser.role}
                  onValueChange={(value: AdminUser["role"]) => setNewUser((prev) => ({ ...prev, role: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a função" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="viewer">Visualizador</SelectItem>
                    <SelectItem value="operator">Operador</SelectItem>
                    <SelectItem value="admin">Administrador</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              <Label>Permissões</Label>
              <div className="grid grid-cols-2 gap-2">
                {availablePermissions.map((permission) => (
                  <div key={permission.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={permission.id}
                      checked={newUser.permissions.includes(permission.id)}
                      onCheckedChange={(checked) => handlePermissionChange(permission.id, checked as boolean)}
                    />
                    <Label htmlFor={permission.id} className="text-sm">
                      {permission.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleCreateUser}>Criar Usuário</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {users.map((user) => (
          <Card key={user.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-muted rounded-full">
                    {user.role === "master" ? (
                      <Shield className="h-4 w-4 text-primary" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{user.name}</CardTitle>
                    <CardDescription>
                      @{user.username} • {user.email}
                    </CardDescription>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Badge className={roleColors[user.role]}>{roleLabels[user.role]}</Badge>
                  <Switch
                    checked={user.active}
                    onCheckedChange={() => handleToggleUserStatus(user.id)}
                    disabled={user.role === "master"}
                  />
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">Permissões:</Label>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {user.role === "master" ? (
                      <Badge variant="secondary">Todas as permissões</Badge>
                    ) : (
                      user.permissions.map((permission) => {
                        const permissionLabel =
                          availablePermissions.find((p) => p.id === permission)?.label || permission
                        return (
                          <Badge key={permission} variant="outline" className="text-xs">
                            {permissionLabel}
                          </Badge>
                        )
                      })
                    )}
                  </div>
                </div>

                <div className="flex justify-between items-center text-sm text-muted-foreground">
                  <span>Último login: {user.lastLogin}</span>
                  <span>Criado em: {user.createdAt}</span>
                </div>

                {user.role !== "master" && (
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                      <Edit className="h-3 w-3" />
                      Editar
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 text-destructive hover:text-destructive bg-transparent"
                      onClick={() => handleDeleteUser(user.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                      Excluir
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
