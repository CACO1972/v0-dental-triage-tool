"use client"

import { useTriageState } from "@/hooks/use-triage-state"
import { WelcomeStep } from "./steps/welcome-step"
import { TutorialStep } from "./steps/tutorial-step"
import { CaptureStep } from "./steps/capture-step"
import { AnalyzingStep } from "./steps/analyzing-step"
import { ResultsStep } from "./steps/results-step"
import { LeadCaptureStep } from "./steps/lead-capture-step"
import { ConfirmationStep } from "./steps/confirmation-step"
import { ProgressHeader } from "./progress-header"
import type { PhotoType } from "@/lib/triage-types"

export function TriageApp() {
  const { state, goToStep, nextStep, prevStep, addPhoto, setResult, setLeadData, reset, getStepProgress } =
    useTriageState()

  const { currentStep, photos, result } = state
  const progress = getStepProgress()

  // Map capture steps to photo types
  const getPhotoType = (): PhotoType | null => {
    if (currentStep === "capture-front") return "front"
    if (currentStep === "capture-upper") return "upper"
    if (currentStep === "capture-lower") return "lower"
    return null
  }

  const showHeader = !["welcome", "confirmation"].includes(currentStep)

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {showHeader && <ProgressHeader progress={progress} onBack={prevStep} canGoBack={currentStep !== "tutorial"} />}

      <main className="flex-1 flex flex-col">
        {currentStep === "welcome" && <WelcomeStep onStart={() => goToStep("tutorial")} />}

        {currentStep === "tutorial" && <TutorialStep onComplete={nextStep} />}

        {["capture-front", "capture-upper", "capture-lower"].includes(currentStep) && (
          <CaptureStep
            photoType={getPhotoType()!}
            onCapture={(photo) => {
              addPhoto(photo)
              nextStep()
            }}
            onSkip={nextStep}
          />
        )}

        {currentStep === "analyzing" && (
          <AnalyzingStep
            photos={photos}
            onComplete={(analysisResult) => {
              setResult(analysisResult)
              nextStep()
            }}
          />
        )}

        {currentStep === "results" && result && <ResultsStep result={result} onContinue={nextStep} />}

        {currentStep === "lead-capture" && (
          <LeadCaptureStep
            onSubmit={(data) => {
              setLeadData(data)
              nextStep()
            }}
          />
        )}

        {currentStep === "confirmation" && <ConfirmationStep onRestart={reset} />}
      </main>
    </div>
  )
}
