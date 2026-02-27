'use client'
import { ChangeEvent, SubmitEvent, useState, useEffect, useRef } from 'react'
import { ContactFormData, contactSchema, contactInitialData } from '@/schemas/contact'
import { formatZodErrors } from '@/lib/utils'
import { FormContact } from '@/components/ui/form'
import Socials from '@/components/ui/socials'

export default function Contact() {
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({})
  const [validFields, setValidFields] = useState<Partial<Record<keyof ContactFormData, boolean>>>(
    {}
  )
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [rateLimitError, setRateLimitError] = useState<string | null>(null)

  const [formData, setFormData] = useState<ContactFormData>(contactInitialData)
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null)

  const isFormIncomplete = Object.values(formData).some((value) => !value.trim())

  // Validar el MX del dominio
  const validateEmailMX = async (email: string) => {
    const domain = email.split('@')[1]
    if (!domain) return

    try {
      const response = await fetch(`/api/check-mx?domain=${encodeURIComponent(domain)}`)
      const data = await response.json()

      setValidFields((prev) => ({ ...prev, email: data.valid }))

      if (!data.valid) {
        setErrors((prev) => ({
          ...prev,
          email: 'El dominio del email no es válido o no puede recibir correos'
        }))
      } else {
        setErrors((prev) => ({ ...prev, email: undefined }))
      }
    } catch (error) {
      console.error('Error al verificar MX:', error)
    }
  }

  // Verificar MX del dominio con debounce
  useEffect(() => {
    const email = formData.email

    if (!email.includes('@')) return

    // Validar primero con el schema
    const result = contactSchema.shape.email.safeParse(email)
    if (!result.success) return

    // Limpiar el timer anterior y crear uno nuevo
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current)
    }

    debounceTimerRef.current = setTimeout(() => validateEmailMX(email), 800)

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
    }
  }, [formData.email])

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    const fieldName = name as keyof ContactFormData
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Validar campo individual (validaciones síncronas)
    const fieldSchema = contactSchema.shape[fieldName]
    const result = fieldSchema.safeParse(value)

    if (result.success) {
      // Campo válido según el schema
      // Para email, la validación de MX se hace en el useEffect con debounce
      if (fieldName !== 'email') {
        setValidFields((prev) => ({ ...prev, [fieldName]: true }))
      }
      setErrors((prev) => ({ ...prev, [fieldName]: undefined }))
    } else {
      // Campo inválido
      setValidFields((prev) => ({ ...prev, [fieldName]: false }))
      if (value.trim()) {
        // Solo mostrar error si hay contenido
        setErrors((prev) => ({ ...prev, [fieldName]: result.error.issues[0]?.message }))
      } else {
        setErrors((prev) => ({ ...prev, [fieldName]: undefined }))
      }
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
      setValidFields({})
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
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-3 md:mb-4">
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
            validFields={validFields}
            isSubmitting={isSubmitting}
            submitSuccess={submitSuccess}
            rateLimitError={rateLimitError}
            isFormIncomplete={isFormIncomplete}
          />
        </div>

        <div className="mt-16 text-center animate-fade-in-up">
          <h3 className="text-xl sm:text-xl md:text-2xl lg:text-3xl mb-4">
            ¿Listo para llevar tu proyecto al siguiente nivel?
          </h3>
          <p className="text-text-muted text-sm md:text-base lg:text-lg max-w-2xl mx-auto mt-2 opacity-90">
            Estoy aquí para ayudarte a transformar tus ideas en realidad. <br />
            <span>¡Hablemos de tu próximo proyecto!</span>
          </p>
          <span className="pt-8 flex justify-center">
            <Socials />
          </span>
        </div>
      </div>
    </section>
  )
}
