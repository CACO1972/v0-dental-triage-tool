"use client"

import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ProgressHeaderProps {
  progress: {
    current: number
    total: number
    percentage: number
  }
  onBack: () => void
  canGoBack: boolean
}

export function ProgressHeader({ progress, onBack, canGoBack }: ProgressHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border px-4 py-3">
      <div className="max-w-md mx-auto flex items-center gap-3">
        {canGoBack && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            aria-label="Volver al paso anterior"
            className="shrink-0"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
        )}

        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-medium text-foreground">SAFEI Triage</span>
            <span className="text-xs text-muted-foreground">
              {progress.current} de {progress.total}
            </span>
          </div>

          <div
            className="h-1.5 bg-muted rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={progress.percentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Progreso: ${Math.round(progress.percentage)}%`}
          >
            <div
              className="h-full bg-primary transition-all duration-300 ease-out rounded-full"
              style={{ width: `${progress.percentage}%` }}
            />
          </div>
        </div>
      </div>
    </header>
  )
}
