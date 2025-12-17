"use client"

import { useState, useRef, useCallback, useEffect } from "react"

interface UseCameraOptions {
  facingMode?: "user" | "environment"
  onError?: (error: Error) => void
}

interface CameraState {
  isReady: boolean
  isLoading: boolean
  error: string | null
  qualityScore: number
}

export function useCamera(options: UseCameraOptions = {}) {
  const { facingMode = "user", onError } = options

  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const qualityIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const [cameraState, setCameraState] = useState<CameraState>({
    isReady: false,
    isLoading: false,
    error: null,
    qualityScore: 0,
  })

  const assessQuality = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return 0

    const video = videoRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return 0

    // Set canvas size to match video
    canvas.width = video.videoWidth || 640
    canvas.height = video.videoHeight || 480

    // Draw current frame
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)

    // Analyze image quality
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const data = imageData.data

    // Calculate brightness
    let totalBrightness = 0
    for (let i = 0; i < data.length; i += 4) {
      const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3
      totalBrightness += brightness
    }
    const avgBrightness = totalBrightness / (data.length / 4)

    // Score based on brightness (optimal range: 100-180)
    let brightnessScore = 0
    if (avgBrightness >= 100 && avgBrightness <= 180) {
      brightnessScore = 100
    } else if (avgBrightness < 100) {
      brightnessScore = Math.max(0, (avgBrightness / 100) * 100)
    } else {
      brightnessScore = Math.max(0, 100 - ((avgBrightness - 180) / 75) * 100)
    }

    // Calculate contrast (variance in brightness)
    let variance = 0
    for (let i = 0; i < data.length; i += 4) {
      const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3
      variance += Math.pow(brightness - avgBrightness, 2)
    }
    variance = variance / (data.length / 4)
    const contrastScore = Math.min(100, Math.sqrt(variance) * 2)

    // Combined score
    return Math.round(brightnessScore * 0.6 + contrastScore * 0.4)
  }, [])

  const startCamera = useCallback(async () => {
    setCameraState((prev) => ({ ...prev, isLoading: true, error: null }))

    try {
      // Stop any existing stream first
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      })

      streamRef.current = stream

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()

        // Start quality monitoring
        qualityIntervalRef.current = setInterval(() => {
          const score = assessQuality()
          setCameraState((prev) => ({ ...prev, qualityScore: score }))
        }, 500)

        setCameraState({
          isReady: true,
          isLoading: false,
          error: null,
          qualityScore: 0,
        })
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Error al acceder a la cámara"
      setCameraState({
        isReady: false,
        isLoading: false,
        error: errorMessage,
        qualityScore: 0,
      })
      onError?.(error instanceof Error ? error : new Error(errorMessage))
    }
  }, [facingMode, assessQuality, onError])

  const stopCamera = useCallback(() => {
    if (qualityIntervalRef.current) {
      clearInterval(qualityIntervalRef.current)
      qualityIntervalRef.current = null
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null
    }

    setCameraState({
      isReady: false,
      isLoading: false,
      error: null,
      qualityScore: 0,
    })
  }, [])

  const capturePhoto = useCallback((): string | null => {
    if (!videoRef.current || !canvasRef.current) return null

    const video = videoRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return null

    canvas.width = video.videoWidth || 640
    canvas.height = video.videoHeight || 480
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)

    return canvas.toDataURL("image/jpeg", 0.9)
  }, [])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [stopCamera])

  return {
    videoRef,
    canvasRef,
    cameraState,
    startCamera,
    stopCamera,
    capturePhoto,
    assessQuality,
  }
}
