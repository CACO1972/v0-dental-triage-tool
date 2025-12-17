import { generateObject } from "ai"
import { z } from "zod"

// Schema for AI response validation
const DentalAnalysisSchema = z.object({
  overallRisk: z.enum(["low", "medium", "high"]).describe("Overall risk level based on dental health assessment"),
  score: z.number().min(0).max(100).describe("Overall dental health score from 0-100, higher is better"),
  findings: z
    .array(
      z.object({
        id: z.string().describe("Unique identifier for the finding"),
        title: z.string().describe("Short title of the dental finding in Spanish"),
        description: z.string().describe("Detailed description of the finding and its implications in Spanish"),
        severity: z.enum(["low", "medium", "high"]).describe("Severity level of this finding"),
        location: z.string().optional().describe("Location in the mouth where this was observed"),
      }),
    )
    .describe("List of dental findings observed in the images"),
  recommendations: z.array(z.string()).describe("List of personalized recommendations in Spanish based on findings"),
})

export async function POST(request: Request) {
  try {
    const { photos } = await request.json()

    if (!photos || !Array.isArray(photos) || photos.length === 0) {
      return Response.json({ error: "No photos provided" }, { status: 400 })
    }

    // Prepare images for the AI model
    const imageContents = photos.map((photo: { type: string; dataUrl: string }) => ({
      type: "image" as const,
      image: photo.dataUrl,
    }))

    const { object: analysis } = await generateObject({
      model: "openai/gpt-4o",
      schema: DentalAnalysisSchema,
      messages: [
        {
          role: "system",
          content: `Eres un asistente de triaje dental de IA para Clínica Miró en Chile. Tu rol es proporcionar una evaluación preliminar de salud dental basada en fotos, NO proporcionar un diagnóstico médico.

IMPORTANTE:
- Esta es una herramienta de TRIAJE, no un diagnóstico definitivo
- Siempre recomienda consulta profesional para confirmación
- Sé conservador en tus evaluaciones - es mejor referir que pasar algo por alto
- Responde SIEMPRE en español chileno
- Menciona a "Clínica Miró" y al "Dr. Montoya" en las recomendaciones cuando sea apropiado

Criterios de evaluación:
- LOW risk: Buena higiene general, sin problemas visibles obvios
- MEDIUM risk: Algunos signos de placa, leve inflamación de encías, o apiñamiento menor
- HIGH risk: Signos visibles de caries, inflamación significativa, o problemas que requieren atención pronto

El score debe reflejar la salud dental general (100 = excelente, 0 = necesita atención urgente).

Siempre incluye al menos una recomendación para agendar una evaluación gratuita en Clínica Miró.`,
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Analiza estas ${photos.length} fotos dentales y proporciona una evaluación de triaje. Las fotos incluyen: ${photos.map((p: { type: string }) => (p.type === "front" ? "vista frontal" : p.type === "upper" ? "arcada superior" : "arcada inferior")).join(", ")}.

Evalúa:
1. Estado general de los dientes (color, alineación, posibles caries visibles)
2. Salud de las encías (color, inflamación, recesión)
3. Higiene dental (acumulación de placa/sarro visible)
4. Cualquier otro hallazgo relevante

Proporciona hallazgos específicos, nivel de riesgo general, puntuación de salud y recomendaciones personalizadas.`,
            },
            ...imageContents,
          ],
        },
      ],
    })

    return Response.json(analysis)
  } catch (error) {
    console.error("Dental analysis error:", error)
    return Response.json({ error: "Error analyzing dental images. Please try again." }, { status: 500 })
  }
}
