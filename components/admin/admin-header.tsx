"use client"

import { Button } from "@/components/ui/button"
import { LogOut, User } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface AdminHeaderProps {
  currentUser: {
    name: string
    role: string
  }
}

export function AdminHeader({ currentUser }: AdminHeaderProps) {
  const handleLogout = () => {
    // Clear session and redirect
    window.location.href = "/admin/login"
  }

  return (
    <header className="border-b border-border bg-card">
      <div className="px-6 py-4">
        <div className="flex justify-center mb-4">
          <img
            src="/images/logo-pc-ssp-2023.png"
            alt="Polícia Civil - Governo do Maranhão"
            className="h-16 object-contain"
          />
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>
              <h1 className="text-xl font-bold text-foreground">Painel Administrativo</h1>
              <p className="text-sm text-muted-foreground">Polícia Civil de São Raimundo das Mangabeiras - MA</p>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2 bg-transparent">
                <User className="h-4 w-4" />
                {currentUser.name}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <User className="h-4 w-4 mr-2" />
                Perfil
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                <LogOut className="h-4 w-4 mr-2" />
                Sair
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
