"use client"

import { CheckCircle, Calendar, Phone, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ConfirmationStepProps {
  onRestart: () => void
}

export function ConfirmationStep({ onRestart }: ConfirmationStepProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 py-8 max-w-md mx-auto w-full text-center">
      {/* Success Animation */}
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-full bg-success/20 flex items-center justify-center animate-fade-in-up">
          <CheckCircle className="w-12 h-12 text-success" aria-hidden="true" />
        </div>
        <div className="absolute inset-0 rounded-full border-4 border-success/30 animate-ping" />
      </div>

      <h2 className="text-2xl font-bold text-foreground font-display mb-2">Solicitud Enviada</h2>

      <p className="text-muted-foreground mb-8 text-balance">
        Hemos recibido tu información. El equipo de Clínica Miró te contactará pronto.
      </p>

      {/* Next Steps */}
      <div className="w-full space-y-4 mb-8">
        <div className="bg-card border border-border rounded-xl p-4 flex items-start gap-4 text-left">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5 text-primary" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Te contactaremos</h3>
            <p className="text-sm text-muted-foreground">
              En las próximas 24 horas hábiles para agendar tu evaluación gratuita
            </p>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-4 flex items-start gap-4 text-left">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <Phone className="w-5 h-5 text-primary" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Contáctanos directamente</h3>
            <p className="text-sm text-muted-foreground">
              Si prefieres, llámanos al{" "}
              <a href="tel:+56912345678" className="text-primary hover:underline">
                +56 9 1234 5678
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="w-full space-y-3">
        <Button variant="outline" size="lg" onClick={onRestart} className="w-full bg-transparent">
          <RotateCcw className="w-5 h-5 mr-2" aria-hidden="true" />
          Realizar otra evaluación
        </Button>

        <p className="text-xs text-muted-foreground">Clínica Miró - Mitad humana, mitad IA</p>
      </div>
    </div>
  )
}
