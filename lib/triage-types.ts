export type TriageStep =
  | "welcome"
  | "tutorial"
  | "capture-front"
  | "capture-upper"
  | "capture-lower"
  | "analyzing"
  | "results"
  | "lead-capture"
  | "confirmation"

export type PhotoType = "front" | "upper" | "lower"

export interface CapturedPhoto {
  type: PhotoType
  dataUrl: string
  timestamp: Date
  qualityScore: number
}

export interface TriageResult {
  overallRisk: "low" | "medium" | "high"
  score: number
  findings: Finding[]
  recommendations: string[]
}

export interface Finding {
  id: string
  title: string
  description: string
  severity: "low" | "medium" | "high"
  location?: string
}

export interface LeadData {
  name: string
  email: string
  phone: string
  preferredContact: "email" | "phone" | "whatsapp"
  acceptedTerms: boolean
}

export interface TriageState {
  currentStep: TriageStep
  photos: CapturedPhoto[]
  result: TriageResult | null
  leadData: LeadData | null
}

// Photo instructions for each capture type
export const PHOTO_INSTRUCTIONS: Record<
  PhotoType,
  {
    title: string
    description: string
    tips: string[]
  }
> = {
  front: {
    title: "Vista Frontal",
    description: "Sonríe mostrando todos tus dientes frontales",
    tips: [
      "Separa los labios completamente",
      "Muestra los dientes superiores e inferiores",
      "Mantén la cabeza recta mirando a la cámara",
    ],
  },
  upper: {
    title: "Arcada Superior",
    description: "Inclina la cabeza hacia atrás y abre la boca",
    tips: [
      "Abre la boca lo más que puedas",
      "Inclina la cabeza hacia atrás",
      "La cámara debe ver toda la arcada superior",
    ],
  },
  lower: {
    title: "Arcada Inferior",
    description: "Inclina la cabeza hacia adelante y abre la boca",
    tips: ["Abre la boca ampliamente", "Inclina la cabeza hacia adelante", "La lengua debe estar abajo"],
  },
}
