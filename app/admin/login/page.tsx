import { AdminLoginForm } from "@/components/admin/admin-login-form"
import { Shield } from "lucide-react"

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-foreground">Área Administrativa</h1>
          <p className="text-muted-foreground">Acesso restrito - Login necessário</p>
        </div>
        <AdminLoginForm />
      </div>
    </div>
  )
}
