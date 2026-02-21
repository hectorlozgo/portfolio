'use client'
import { ChangeEvent, SubmitEvent, useState } from 'react'
import { ContactFormData, contactSchema, contactInitialData } from '@/schemas/contact'
import { formatZodErrors } from '@/lib/utils'
import { FormContact } from '../ui/form'

export default function Contact() {
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [rateLimitError, setRateLimitError] = useState<string | null>(null)

  const [formData, setFormData] = useState<ContactFormData>(contactInitialData)

  const isFormIncomplete = Object.values(formData).some((value) => !value.trim())

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
    setSubmitSuccess(false)
    setRateLimitError(null)
  }

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrors({})
    setIsSubmitting(true)
    setSubmitSuccess(false)
    setRateLimitError(null)

    try {
      const parsed = contactSchema.safeParse(formData)

      if (!parsed.success) {
        setErrors(formatZodErrors<ContactFormData>(parsed.error))
        return
      }

      const validatedData = parsed.data

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(validatedData)
      })

      if (!response.ok) {
        // Manejar específicamente el error de rate limiting
        if (response.status === 429) {
          const errorData = await response.json()
          if (errorData.type === 'RATE_LIMIT_EXCEEDED') {
            setRateLimitError(
              errorData.message || 'Has alcanzado el límite de envíos. Intenta más tarde.'
            )
            return
          }
        }
        throw new Error('Error al enviar el mensaje')
      }

      // Éxito: limpiar formulario y mostrar mensaje
      setFormData(contactInitialData)
      setSubmitSuccess(true)
    } catch (error) {
      console.error('Error al enviar el formulario:', error)
      setErrors((prev) => ({
        ...prev,
        message: 'No se pudo enviar el mensaje. Inténtalo más tarde.'
      }))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="relative py-16 md:py-24 lg:py-32 min-h-screen overflow-hidden">
      <div className="relative z-10 pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16 lg:mb-20 animate-fade-in-up">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading mb-3 md:mb-4">
              Conecta{' '}
              <span className="relative inline-block">
                <span className="bg-linear-to-r from-accent via-accent-hover to-accent bg-clip-text text-transparent animate-pulse">
                  Conmigo
                </span>
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-linear-to-r from-transparent via-accent to-transparent rounded-full animate-scale-x" />
              </span>
            </h2>
            <p className="text-text-muted text-sm md:text-base lg:text-lg max-w-3xl mx-auto mt-4 opacity-90">
              No dudes en contactarme. Estoy seguro que podemos impulsar el proyecto que tienes en
              mente.
            </p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FormContact
            onSubmit={handleSubmit}
            onChange={handleChange}
            formData={formData}
            errors={errors}
            isSubmitting={isSubmitting}
            submitSuccess={submitSuccess}
            rateLimitError={rateLimitError}
            isFormIncomplete={isFormIncomplete}
          />
        </div>
      </div>
    </section>
  )
}
