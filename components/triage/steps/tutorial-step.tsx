"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Sun, Smartphone, Droplets } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface TutorialStepProps {
  onComplete: () => void
}

const TUTORIAL_SLIDES = [
  {
    icon: Sun,
    title: "Buena iluminación",
    description: "Busca un lugar con luz natural o artificial clara. Evita sombras en tu rostro.",
    tip: "Colócate frente a una ventana o lámpara",
  },
  {
    icon: Smartphone,
    title: "Posición correcta",
    description: "Sostén el teléfono a la altura de tu boca, a unos 20-30 cm de distancia.",
    tip: "Usa la cámara frontal para mayor comodidad",
  },
  {
    icon: Droplets,
    title: "Dientes limpios",
    description: "Si es posible, enjuaga tu boca antes de las fotos para mejores resultados.",
    tip: "No es obligatorio, pero ayuda al análisis",
  },
]

export function TutorialStep({ onComplete }: TutorialStepProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const isLastSlide = currentSlide === TUTORIAL_SLIDES.length - 1

  const handleNext = () => {
    if (isLastSlide) {
      onComplete()
    } else {
      setCurrentSlide((prev) => prev + 1)
    }
  }

  const handlePrev = () => {
    setCurrentSlide((prev) => Math.max(0, prev - 1))
  }

  const slide = TUTORIAL_SLIDES[currentSlide]
  const Icon = slide.icon

  return (
    <div className="flex-1 flex flex-col px-6 py-8 max-w-md mx-auto w-full">
      {/* Slide Indicators */}
      <div className="flex justify-center gap-2 mb-8" role="tablist" aria-label="Tutorial slides">
        {TUTORIAL_SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={cn(
              "w-2 h-2 rounded-full transition-all duration-200",
              index === currentSlide ? "w-6 bg-primary" : "bg-muted-foreground/30",
            )}
            role="tab"
            aria-selected={index === currentSlide}
            aria-label={`Ir al paso ${index + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center text-center animate-fade-in-up" key={currentSlide}>
        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-8">
          <Icon className="w-12 h-12 text-primary" aria-hidden="true" />
        </div>

        <h2 className="text-2xl font-bold text-foreground mb-4 font-display">{slide.title}</h2>

        <p className="text-muted-foreground mb-6 text-balance leading-relaxed">{slide.description}</p>

        <div className="bg-primary-50 border border-primary/20 rounded-lg px-4 py-3 w-full">
          <p className="text-sm text-primary-900 font-medium">Consejo: {slide.tip}</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-4 mt-8">
        {currentSlide > 0 && (
          <Button variant="outline" size="lg" onClick={handlePrev} className="flex-1 bg-transparent">
            <ChevronLeft className="w-4 h-4 mr-2" aria-hidden="true" />
            Anterior
          </Button>
        )}

        <Button
          size="lg"
          onClick={handleNext}
          className={cn(
            "flex-1",
            isLastSlide ? "bg-accent hover:bg-accent/90 text-accent-foreground" : "bg-primary hover:bg-primary-700",
          )}
        >
          {isLastSlide ? "Comenzar Captura" : "Siguiente"}
          {!isLastSlide && <ChevronRight className="w-4 h-4 ml-2" aria-hidden="true" />}
        </Button>
      </div>

      {/* Skip option */}
      <button
        onClick={onComplete}
        className="mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        Saltar tutorial
      </button>
    </div>
  )
}
