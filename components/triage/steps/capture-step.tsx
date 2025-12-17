"use client"

import { useEffect, useState, useCallback } from "react"
import { Camera, RotateCcw, AlertCircle, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCamera } from "@/hooks/use-camera"
import { PHOTO_INSTRUCTIONS, type PhotoType, type CapturedPhoto } from "@/lib/triage-types"
import { cn } from "@/lib/utils"

interface CaptureStepProps {
  photoType: PhotoType
  onCapture: (photo: CapturedPhoto) => void
  onSkip: () => void
}

export function CaptureStep({ photoType, onCapture, onSkip }: CaptureStepProps) {
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [lastQualityScore, setLastQualityScore] = useState(0)

  const { videoRef, canvasRef, cameraState, startCamera, stopCamera, capturePhoto } = useCamera({ facingMode: "user" })

  const instructions = PHOTO_INSTRUCTIONS[photoType]

  // Start camera on mount
  useEffect(() => {
    startCamera()
    return () => stopCamera()
  }, [startCamera, stopCamera])

  const handleCapture = useCallback(() => {
    const dataUrl = capturePhoto()
    if (dataUrl) {
      setCapturedImage(dataUrl)
      setLastQualityScore(cameraState.qualityScore)
    }
  }, [capturePhoto, cameraState.qualityScore])

  const handleRetake = useCallback(() => {
    setCapturedImage(null)
    startCamera()
  }, [startCamera])

  const handleConfirm = useCallback(() => {
    if (capturedImage) {
      onCapture({
        type: photoType,
        dataUrl: capturedImage,
        timestamp: new Date(),
        qualityScore: lastQualityScore,
      })
    }
  }, [capturedImage, photoType, lastQualityScore, onCapture])

  // Quality indicator color and text
  const getQualityInfo = (score: number) => {
    if (score >= 70) return { color: "bg-success", text: "Excelente", textColor: "text-success" }
    if (score >= 40) return { color: "bg-warning-500", text: "Aceptable", textColor: "text-warning-500" }
    return { color: "bg-destructive", text: "Baja calidad", textColor: "text-destructive" }
  }

  const qualityInfo = getQualityInfo(capturedImage ? lastQualityScore : cameraState.qualityScore)

  return (
    <div className="flex-1 flex flex-col max-w-md mx-auto w-full">
      {/* Instructions Header */}
      <div className="px-6 py-4 text-center">
        <h2 className="text-xl font-bold text-foreground font-display mb-1">{instructions.title}</h2>
        <p className="text-muted-foreground text-sm">{instructions.description}</p>
      </div>

      {/* Camera/Preview Area */}
      <div className="relative aspect-[3/4] bg-gray-900 mx-4 rounded-2xl overflow-hidden">
        {/* Hidden canvas for capturing */}
        <canvas ref={canvasRef} className="hidden" aria-hidden="true" />

        {cameraState.error ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <AlertCircle className="w-12 h-12 text-destructive mb-4" aria-hidden="true" />
            <p className="text-white font-medium mb-2">Error de cámara</p>
            <p className="text-gray-400 text-sm mb-4">{cameraState.error}</p>
            <Button onClick={startCamera} variant="secondary">
              Reintentar
            </Button>
          </div>
        ) : capturedImage ? (
          // Show captured image
          <img
            src={capturedImage || "/placeholder.svg"}
            alt={`Foto capturada: ${instructions.title}`}
            className="w-full h-full object-cover"
          />
        ) : (
          // Live camera feed
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
            aria-label="Vista previa de la cámara"
          />
        )}

        {/* Quality Indicator */}
        {!cameraState.error && (
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <div className="bg-black/60 backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center gap-2">
              <div className={cn("w-2 h-2 rounded-full", qualityInfo.color)} aria-hidden="true" />
              <span className="text-white text-xs font-medium">{qualityInfo.text}</span>
            </div>

            {cameraState.isReady && !capturedImage && (
              <div className="bg-black/60 backdrop-blur-sm rounded-full px-3 py-1.5">
                <span className="text-white text-xs">Calidad: {cameraState.qualityScore}%</span>
              </div>
            )}
          </div>
        )}

        {/* Capture guide overlay */}
        {!capturedImage && cameraState.isReady && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-8 border-2 border-white/30 rounded-xl" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 border-2 border-white/50 rounded-full animate-pulse-ring" />
            </div>
          </div>
        )}

        {/* Loading state */}
        {cameraState.isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>

      {/* Tips */}
      {!capturedImage && (
        <div className="px-6 py-4">
          <ul className="space-y-2" aria-label="Consejos para la foto">
            {instructions.tips.map((tip, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Action Buttons */}
      <div className="px-6 py-4 mt-auto space-y-3">
        {capturedImage ? (
          <>
            <Button
              size="lg"
              onClick={handleConfirm}
              className="w-full bg-success hover:bg-success/90 text-success-foreground font-semibold"
            >
              <CheckCircle className="w-5 h-5 mr-2" aria-hidden="true" />
              Confirmar Foto
            </Button>
            <Button variant="outline" size="lg" onClick={handleRetake} className="w-full bg-transparent">
              <RotateCcw className="w-5 h-5 mr-2" aria-hidden="true" />
              Tomar Otra
            </Button>
          </>
        ) : (
          <>
            <Button
              size="lg"
              onClick={handleCapture}
              disabled={!cameraState.isReady}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
            >
              <Camera className="w-5 h-5 mr-2" aria-hidden="true" />
              Capturar Foto
            </Button>
            <button
              onClick={onSkip}
              className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
            >
              Saltar esta foto
            </button>
          </>
        )}
      </div>
    </div>
  )
}
