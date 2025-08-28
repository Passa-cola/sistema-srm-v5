"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function PublicHeader() {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/5599984107569", "_blank")
  }

  const handleEmergencyClick = () => {
    window.open("tel:190", "_self")
  }

  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-center mb-4">
          <img
            src="/images/logo-pc-ssp-2023.png"
            alt="Polícia Civil - Governo do Maranhão"
            className="h-16 md:h-20 object-contain"
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h1 className="text-lg md:text-xl font-bold text-foreground leading-tight">
              Polícia Civil de São Raimundo das Mangabeiras - MA
            </h1>
            <p className="text-sm text-muted-foreground">Proteção e Segurança</p>
          </div>

          <div className="flex gap-2 flex-shrink-0">
            <Button
              onClick={handleWhatsAppClick}
              className="gap-2 bg-green-600 hover:bg-green-700 text-white text-xs md:text-sm"
              size="sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="hidden xs:inline">WhatsApp</span>
              <span className="xs:hidden">WA</span>
            </Button>
            <Button
              onClick={handleEmergencyClick}
              className="bg-orange-500 hover:bg-orange-600 text-black text-xs md:text-sm"
              size="sm"
            >
              <span className="hidden sm:inline">Emergência</span> 190
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
