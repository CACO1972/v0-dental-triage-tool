"use client"

import { useState, useCallback } from "react"
import type { TriageStep, CapturedPhoto, TriageResult, LeadData, TriageState } from "@/lib/triage-types"

const STEP_ORDER: TriageStep[] = [
  "welcome",
  "tutorial",
  "capture-front",
  "capture-upper",
  "capture-lower",
  "analyzing",
  "results",
  "lead-capture",
  "confirmation",
]

export function useTriageState() {
  const [state, setState] = useState<TriageState>({
    currentStep: "welcome",
    photos: [],
    result: null,
    leadData: null,
  })

  const goToStep = useCallback((step: TriageStep) => {
    setState((prev) => ({ ...prev, currentStep: step }))
  }, [])

  const nextStep = useCallback(() => {
    setState((prev) => {
      const currentIndex = STEP_ORDER.indexOf(prev.currentStep)
      const nextIndex = Math.min(currentIndex + 1, STEP_ORDER.length - 1)
      return { ...prev, currentStep: STEP_ORDER[nextIndex] }
    })
  }, [])

  const prevStep = useCallback(() => {
    setState((prev) => {
      const currentIndex = STEP_ORDER.indexOf(prev.currentStep)
      const prevIndex = Math.max(currentIndex - 1, 0)
      return { ...prev, currentStep: STEP_ORDER[prevIndex] }
    })
  }, [])

  const addPhoto = useCallback((photo: CapturedPhoto) => {
    setState((prev) => ({
      ...prev,
      photos: [...prev.photos.filter((p) => p.type !== photo.type), photo],
    }))
  }, [])

  const setResult = useCallback((result: TriageResult) => {
    setState((prev) => ({ ...prev, result }))
  }, [])

  const setLeadData = useCallback((leadData: LeadData) => {
    setState((prev) => ({ ...prev, leadData }))
  }, [])

  const reset = useCallback(() => {
    setState({
      currentStep: "welcome",
      photos: [],
      result: null,
      leadData: null,
    })
  }, [])

  const getStepProgress = useCallback(() => {
    const currentIndex = STEP_ORDER.indexOf(state.currentStep)
    return {
      current: currentIndex + 1,
      total: STEP_ORDER.length,
      percentage: ((currentIndex + 1) / STEP_ORDER.length) * 100,
    }
  }, [state.currentStep])

  return {
    state,
    goToStep,
    nextStep,
    prevStep,
    addPhoto,
    setResult,
    setLeadData,
    reset,
    getStepProgress,
  }
}
