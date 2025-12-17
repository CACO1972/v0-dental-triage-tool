"use client"

import type React from "react"

import { Camera, Shield, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

interface WelcomeStepProps {
  onStart: () => void
}

export function WelcomeStep({ onStart }: WelcomeStepProps) {
  return (
    <div className="flex-1 flex flex-col px-6 py-8 max-w-md mx-auto w-full">
      {/* Logo and Title */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 mb-6">
          <svg viewBox="0 0 24 24" className="w-10 h-10 text-primary" fill="currentColor" aria-hidden="true">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-foreground font-display mb-2 text-balance">SAFEI Triage</h1>
        <p className="text-lg text-primary font-medium mb-2">Clínica Miró</p>
        <p className="text-muted-foreground text-balance">Evaluación dental con inteligencia artificial</p>
      </div>

      {/* Features */}
      <div className="space-y-4 mb-8">
        <FeatureItem
          icon={<Camera className="h-5 w-5" />}
          title="3 fotos simples"
          description="Captura frontal y ambas arcadas dentales"
        />
        <FeatureItem
          icon={<Shield className="h-5 w-5" />}
          title="Análisis con IA"
          description="Identificamos posibles problemas dentales"
        />
        <FeatureItem
          icon={<Clock className="h-5 w-5" />}
          title="Solo 2 minutos"
          description="Resultados inmediatos sin salir de casa"
        />
      </div>

      {/* CTA */}
      <div className="mt-auto space-y-4">
        <Button
          onClick={onStart}
          size="lg"
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg py-6"
        >
          Comenzar Evaluación
        </Button>

        <p className="text-xs text-center text-muted-foreground leading-relaxed">
          Al continuar, aceptas nuestros términos de servicio. Esta evaluación es orientativa y no reemplaza el
          diagnóstico profesional.
        </p>
      </div>
    </div>
  )
}

function FeatureItem({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border">
      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary shrink-0">
        {icon}
      </div>
      <div>
        <h3 className="font-semibold text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}
