"use client"

import { AlertTriangle, CheckCircle, AlertCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { TriageResult } from "@/lib/triage-types"
import { cn } from "@/lib/utils"

interface ResultsStepProps {
  result: TriageResult
  onContinue: () => void
}

const RISK_CONFIG = {
  low: {
    label: "Bajo",
    color: "text-success",
    bgColor: "bg-success/10",
    borderColor: "border-success/30",
    icon: CheckCircle,
    message: "Tu salud dental parece estar en buen estado",
  },
  medium: {
    label: "Moderado",
    color: "text-warning-500",
    bgColor: "bg-warning-500/10",
    borderColor: "border-warning-500/30",
    icon: AlertCircle,
    message: "Se detectaron algunos puntos que requieren atención",
  },
  high: {
    label: "Alto",
    color: "text-destructive",
    bgColor: "bg-destructive/10",
    borderColor: "border-destructive/30",
    icon: AlertTriangle,
    message: "Te recomendamos agendar una evaluación pronto",
  },
}

export function ResultsStep({ result, onContinue }: ResultsStepProps) {
  const riskConfig = RISK_CONFIG[result.overallRisk]
  const RiskIcon = riskConfig.icon

  return (
    <div className="flex-1 flex flex-col px-6 py-8 max-w-md mx-auto w-full">
      {/* Score Card */}
      <div
        className={cn(
          "rounded-2xl border-2 p-6 text-center mb-6 animate-fade-in-up",
          riskConfig.bgColor,
          riskConfig.borderColor,
        )}
      >
        <RiskIcon className={cn("w-12 h-12 mx-auto mb-4", riskConfig.color)} aria-hidden="true" />

        <div className="mb-2">
          <span className="text-sm text-muted-foreground">Nivel de riesgo</span>
          <h2 className={cn("text-3xl font-bold font-display", riskConfig.color)}>{riskConfig.label}</h2>
        </div>

        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="text-5xl font-bold text-foreground">{result.score}</span>
          <span className="text-2xl text-muted-foreground">/100</span>
        </div>

        <p className="text-muted-foreground text-sm">{riskConfig.message}</p>
      </div>

      {/* Findings */}
      <div className="mb-6">
        <h3 className="font-semibold text-foreground mb-3">Hallazgos ({result.findings.length})</h3>
        <div className="space-y-3">
          {result.findings.map((finding) => (
            <div key={finding.id} className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    "w-2 h-2 rounded-full mt-2 shrink-0",
                    finding.severity === "low" && "bg-success",
                    finding.severity === "medium" && "bg-warning-500",
                    finding.severity === "high" && "bg-destructive",
                  )}
                  aria-hidden="true"
                />
                <div>
                  <h4 className="font-medium text-foreground">{finding.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{finding.description}</p>
                  {finding.location && <p className="text-xs text-primary mt-2">Ubicación: {finding.location}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="mb-6">
        <h3 className="font-semibold text-foreground mb-3">Recomendaciones</h3>
        <ul className="space-y-2">
          {result.recommendations.map((rec, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
              <CheckCircle className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
              {rec}
            </li>
          ))}
        </ul>
      </div>

      {/* Disclaimer */}
      <div className="bg-muted/50 border border-border rounded-lg p-4 mb-6">
        <p className="text-xs text-muted-foreground leading-relaxed">
          <strong>Importante:</strong> Esta evaluación es orientativa y educacional. No constituye diagnóstico médico ni
          reemplaza la evaluación profesional presencial. Todo tratamiento requiere evaluación clínica por odontólogo
          titulado.
        </p>
      </div>

      {/* CTA */}
      <div className="mt-auto">
        <Button
          size="lg"
          onClick={onContinue}
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
        >
          Agendar Evaluación Gratuita
          <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}
