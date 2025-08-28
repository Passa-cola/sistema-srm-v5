"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Shield, Calendar, Phone, AlertTriangle } from "lucide-react"

const services = [
  {
    icon: FileText,
    title: "Registrar Denúncia",
    description: "Faça sua denúncia de forma segura e anônima",
    action: "Denunciar",
    onClick: () => {
      window.location.href = "/report"
    },
  },
  {
    icon: Shield,
    title: "Medida Protetiva",
    description: "Solicite proteção legal contra violência",
    action: "Solicitar",
    onClick: () => {
      window.open("https://medidasprotetivas.tjma.jus.br/mulher", "_blank")
    },
  },
  {
    icon: Calendar,
    title: "Agendar Audiência",
    description: "Marque um horário com o delegado",
    action: "Agendar",
    onClick: () => {
      window.location.href = "/schedule"
    },
  },
  {
    icon: Phone,
    title: "Ocorrência sem Violência",
    description: "Registre ocorrências menores",
    action: "Registrar",
    onClick: () => {
      window.open("https://delegaciavirtual.sinesp.gov.br/portal/home/novaocorrencia", "_blank")
    },
  },
  {
    icon: AlertTriangle,
    title: "Ocorrência com Violência",
    description: "Para casos graves e urgentes",
    action: "Registrar",
    onClick: () => {
      window.open("https://delegaciavirtual.sinesp.gov.br/portal/home/novaocorrencia", "_blank")
    },
  },
]

export function PublicServices() {
  return (
    <section className="py-8 md:py-16 px-4 bg-muted/20">
      <div className="container mx-auto max-w-6xl">
        <h3 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-8 md:mb-12">Nossos Serviços</h3>

        <div className="space-y-6 md:space-y-8">
          {/* Top row - 3 cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {services.slice(0, 3).map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow h-full">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3 mb-2">
                    <service.icon className="h-6 w-6 md:h-8 md:w-8 text-primary flex-shrink-0" />
                    <CardTitle className="text-base md:text-lg leading-tight">{service.title}</CardTitle>
                  </div>
                  <CardDescription className="text-sm leading-relaxed">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Button
                    className="w-full bg-orange-500 hover:bg-orange-600 text-black font-medium"
                    onClick={service.onClick}
                  >
                    {service.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Bottom row - 2 cards centered */}
          <div className="flex justify-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 max-w-2xl w-full">
              {services.slice(3, 5).map((service, index) => (
                <Card key={index + 3} className="hover:shadow-lg transition-shadow h-full">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3 mb-2">
                      <service.icon className="h-6 w-6 md:h-8 md:w-8 text-primary flex-shrink-0" />
                      <CardTitle className="text-base md:text-lg leading-tight">{service.title}</CardTitle>
                    </div>
                    <CardDescription className="text-sm leading-relaxed">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Button
                      className="w-full bg-orange-500 hover:bg-orange-600 text-black font-medium"
                      onClick={service.onClick}
                    >
                      {service.action}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
