"use client"

import { useEffect, useState, useRef } from "react"
import { Loader2, AlertCircle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { CapturedPhoto, TriageResult } from "@/lib/triage-types"

interface AnalyzingStepProps {
  photos: CapturedPhoto[]
  onComplete: (result: TriageResult) => void
}

const ANALYSIS_STEPS = [
  "Procesando imágenes...",
  "Detectando estructuras dentales...",
  "Analizando salud de encías...",
  "Identificando posibles problemas...",
  "Generando recomendaciones personalizadas...",
]

export function AnalyzingStep({ photos, onComplete }: AnalyzingStepProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [isRetrying, setIsRetrying] = useState(false)
  const hasStartedAnalysis = useRef(false)

  const analyzePhotos = async () => {
    setError(null)
    setProgress(0)
    setCurrentStepIndex(0)

    try {
      // Start progress animation
      const progressInterval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 1, 90)) // Cap at 90% until complete
      }, 100)

      const stepInterval = setInterval(() => {
        setCurrentStepIndex((prev) => (prev < ANALYSIS_STEPS.length - 1 ? prev + 1 : prev))
      }, 1500)

      // Call the AI analysis API
      const response = await fetch("/api/analyze-dental", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          photos: photos.map((p) => ({
            type: p.type,
            dataUrl: p.dataUrl,
          })),
        }),
      })

      clearInterval(progressInterval)
      clearInterval(stepInterval)

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Error en el análisis")
      }

      const result: TriageResult = await response.json()

      // Complete progress animation
      setProgress(100)
      setCurrentStepIndex(ANALYSIS_STEPS.length - 1)

      // Short delay to show completion
      setTimeout(() => {
        onComplete(result)
      }, 500)
    } catch (err) {
      console.error("Analysis error:", err)
      setError(
        err instanceof Error ? err.message : "Hubo un problema al analizar las fotos. Por favor, intenta de nuevo.",
      )
      setIsRetrying(false)
    }
  }

  useEffect(() => {
    // Prevent double execution in strict mode
    if (hasStartedAnalysis.current) return
    hasStartedAnalysis.current = true

    analyzePhotos()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const handleRetry = () => {
    setIsRetrying(true)
    hasStartedAnalysis.current = false
    analyzePhotos()
  }

  // Error state
  if (error) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8 max-w-md mx-auto w-full">
        <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mb-6">
          <AlertCircle className="w-10 h-10 text-destructive" />
        </div>

        <h2 className="text-xl font-bold text-foreground font-display mb-2 text-center">Error en el análisis</h2>

        <p className="text-muted-foreground text-center mb-6">{error}</p>

        <Button onClick={handleRetry} disabled={isRetrying} className="gap-2">
          <RefreshCw className={`w-4 h-4 ${isRetrying ? "animate-spin" : ""}`} />
          {isRetrying ? "Reintentando..." : "Intentar de nuevo"}
        </Button>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 py-8 max-w-md mx-auto w-full">
      {/* AI Animation */}
      <div className="relative mb-8">
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center animate-pulse">
          <div className="w-24 h-24 rounded-full bg-card flex items-center justify-center">
            <Loader2 className="w-12 h-12 text-primary animate-spin" aria-hidden="true" />
          </div>
        </div>

        {/* Orbiting dots */}
        <div className="absolute inset-0 animate-spin" style={{ animationDuration: "3s" }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary" />
        </div>
        <div
          className="absolute inset-0 animate-spin"
          style={{ animationDuration: "4s", animationDirection: "reverse" }}
        >
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-accent" />
        </div>
      </div>

      {/* Status Text */}
      <h2 className="text-xl font-bold text-foreground font-display mb-2 text-center">IA analizando tus fotos</h2>

      <p className="text-muted-foreground text-center mb-8 h-6 transition-all duration-300" aria-live="polite">
        {ANALYSIS_STEPS[currentStepIndex]}
      </p>

      {/* Progress Bar */}
      <div className="w-full max-w-xs">
        <div
          className="h-2 bg-muted rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progreso del análisis"
        >
          <div
            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground text-center mt-2">{progress}% completado</p>
      </div>

      {/* Photos being analyzed */}
      {photos.length > 0 && (
        <div className="flex gap-2 mt-8">
          {photos.map((photo, index) => (
            <div
              key={photo.type}
              className="w-16 h-16 rounded-lg overflow-hidden border-2 border-primary/30 animate-pulse"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <img
                src={photo.dataUrl || "/placeholder.svg"}
                alt={`Foto ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      )}

      {/* Disclaimer */}
      <p className="text-xs text-muted-foreground text-center mt-8 max-w-xs">
        Análisis potenciado por inteligencia artificial. Los resultados son orientativos y no reemplazan una evaluación
        profesional.
      </p>
    </div>
  )
}
