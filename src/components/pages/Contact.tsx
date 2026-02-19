'use client'
import { ChangeEvent, SubmitEvent, useState } from 'react'
import { ContactFormData, contactSchema, contactInitialData } from '@/schemas/contact'
import { formatZodErrors } from '@/lib/utils'
import { FormContact } from '../ui/form'

export default function Contact() {
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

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
  }

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrors({})
    setIsSubmitting(true)
    setSubmitSuccess(false)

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
    <section id="contact" className="min-h-screen flex items-center justify-center py-12 md:py-20">
      <div className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl pb-4 sm:text-3xl md:text-4xl font-bold text-center mb-8">
            Conecta <span className="text-accent">Conmigo</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FormContact
            onSubmit={handleSubmit}
            onChange={handleChange}
            formData={formData}
            errors={errors}
            isSubmitting={isSubmitting}
            submitSuccess={submitSuccess}
            isFormIncomplete={isFormIncomplete}
          />
        </div>
      </div>
    </section>
  )
}
