"use client"

import type React from "react"

import { useState } from "react"
import { User, Mail, Phone, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { LeadData } from "@/lib/triage-types"
import { cn } from "@/lib/utils"

interface LeadCaptureStepProps {
  onSubmit: (data: LeadData) => void
}

interface FormErrors {
  name?: string
  email?: string
  phone?: string
  terms?: string
}

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

function isValidPhone(phone: string): boolean {
  // Remove spaces and dashes
  const cleaned = phone.replace(/[\s-]/g, "")
  // Chilean phone: +56 9 XXXX XXXX or 9 XXXX XXXX
  const phoneRegex = /^(\+?56)?9\d{8}$/
  return phoneRegex.test(cleaned)
}

export function LeadCaptureStep({ onSubmit }: LeadCaptureStepProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredContact: "whatsapp" as "email" | "phone" | "whatsapp",
    acceptedTerms: false,
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = "Por favor ingresa tu nombre completo"
    }

    if (!isValidEmail(formData.email)) {
      newErrors.email = "Por favor ingresa un email válido"
    }

    if (!isValidPhone(formData.phone)) {
      newErrors.phone = "Por favor ingresa un teléfono válido (ej: 9 1234 5678)"
    }

    if (!formData.acceptedTerms) {
      newErrors.terms = "Debes aceptar los términos para continuar"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    onSubmit(formData)
  }

  const handleChange = (field: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value
    setFormData((prev) => ({ ...prev, [field]: value }))

    // Clear error when user starts typing
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const contactOptions = [
    { value: "whatsapp", label: "WhatsApp" },
    { value: "phone", label: "Llamada" },
    { value: "email", label: "Email" },
  ] as const

  return (
    <div className="flex-1 flex flex-col px-6 py-8 max-w-md mx-auto w-full">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground font-display mb-2">Agenda tu evaluación</h2>
        <p className="text-muted-foreground">Completa tus datos para que el Dr. Montoya te contacte</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 flex-1">
        {/* Name */}
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm font-medium">
            Nombre completo
          </Label>
          <div className="relative">
            <User
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="name"
              type="text"
              placeholder="Tu nombre"
              value={formData.name}
              onChange={handleChange("name")}
              className={cn("pl-10", errors.name && "border-destructive")}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
          </div>
          {errors.name && (
            <p id="name-error" className="text-sm text-destructive">
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium">
            Correo electrónico
          </Label>
          <div className="relative">
            <Mail
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="email"
              type="email"
              placeholder="tu@email.com"
              value={formData.email}
              onChange={handleChange("email")}
              className={cn("pl-10", errors.email && "border-destructive")}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
          </div>
          {errors.email && (
            <p id="email-error" className="text-sm text-destructive">
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-sm font-medium">
            Teléfono
          </Label>
          <div className="relative">
            <Phone
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="phone"
              type="tel"
              placeholder="9 1234 5678"
              value={formData.phone}
              onChange={handleChange("phone")}
              className={cn("pl-10", errors.phone && "border-destructive")}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
          </div>
          {errors.phone && (
            <p id="phone-error" className="text-sm text-destructive">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Preferred Contact */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Prefiero ser contactado por</Label>
          <div className="flex gap-2">
            {contactOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setFormData((prev) => ({ ...prev, preferredContact: option.value }))}
                className={cn(
                  "flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors border",
                  formData.preferredContact === option.value
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-foreground border-border hover:border-primary/50",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Terms */}
        <div className="space-y-2">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.acceptedTerms}
              onChange={handleChange("acceptedTerms")}
              className="mt-1 w-4 h-4 rounded border-border text-primary focus:ring-primary"
              aria-describedby={errors.terms ? "terms-error" : undefined}
            />
            <span className="text-sm text-muted-foreground leading-relaxed">
              Acepto los{" "}
              <a href="#" className="text-primary hover:underline">
                términos de servicio
              </a>{" "}
              y la{" "}
              <a href="#" className="text-primary hover:underline">
                política de privacidad
              </a>
            </span>
          </label>
          {errors.terms && (
            <p id="terms-error" className="text-sm text-destructive">
              {errors.terms}
            </p>
          )}
        </div>

        {/* Submit */}
        <div className="pt-4">
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                Enviando...
              </>
            ) : (
              <>
                <Send className="w-5 h-5 mr-2" aria-hidden="true" />
                Enviar y Agendar
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
