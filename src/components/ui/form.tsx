import { ChangeEvent, SubmitEvent } from 'react'
import { ContactFormData } from '@/schemas/contact'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

interface FormProps {
  formData: ContactFormData
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  onSubmit: (e: SubmitEvent<HTMLFormElement>) => void
  errors: Record<string, string>
  validFields: Partial<Record<keyof ContactFormData, boolean>>
  isSubmitting: boolean
  submitSuccess: boolean
  rateLimitError: string | null
  isFormIncomplete: boolean
}

const charCounter = (current: number, max: number) => `${current}/${max}`

const getInputBorderClass = (error?: string, isValid?: boolean) => {
  if (error) return 'border-red-500 focus:ring-red-500'
  if (isValid) return 'border-green-500 focus:ring-green-500'
  return 'border-accent/30 focus:ring-accent'
}

const getCounterClass = (current: number, max: number, isValid?: boolean) => {
  if (current > max) return 'text-red-700'
  if (isValid) return 'text-green-500 font-semibold'
  return 'text-text-muted'
}

export const FormContact = ({
  formData,
  onChange,
  onSubmit,
  errors,
  validFields,
  isSubmitting,
  submitSuccess,
  rateLimitError,
  isFormIncomplete
}: FormProps) => {
  const inputClass = (error?: string, isValid?: boolean) => `
    w-full px-4 py-3 rounded-lg border bg-secondary/50 text-text-main 
    focus:outline-none focus:ring-2 transition-all duration-300
    ${getInputBorderClass(error, isValid)}
  `
  const MAX_MESSAGE_LENGTH = 2500

  return (
    <form onSubmit={onSubmit} className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="sr-only">
            Nombre o Empresa
          </label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Nombre o Empresa"
            value={formData.name}
            onChange={onChange}
            className={inputClass(errors.name, validFields.name)}
          />
          {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="sr-only">
            Email de contacto
          </label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Email de contacto"
            value={formData.email}
            onChange={onChange}
            className={inputClass(errors.email, validFields.email)}
          />
          {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="sr-only">
          Asunto del mensaje
        </label>
        <input
          id="subject"
          type="text"
          name="subject"
          placeholder="Asunto del mensaje"
          value={formData.subject}
          onChange={onChange}
          className={inputClass(errors.subject, validFields.subject)}
        />
        {errors.subject && <p className="mt-1 text-sm text-red-500">{errors.subject}</p>}
      </div>

      <div>
        <div className="flex justify-end mb-1">
          <span
            className={`text-sm transition-colors duration-300 ${getCounterClass(
              formData.message.length,
              MAX_MESSAGE_LENGTH,
              validFields.message
            )}`}
          >
            {charCounter(formData.message.length, MAX_MESSAGE_LENGTH)}
          </span>
        </div>
        <label htmlFor="message" className="sr-only">
          Mensaje
        </label>
        <textarea
          id="message"
          name="message"
          placeholder={'Mensaje'}
          rows={6}
          value={formData.message}
          onChange={onChange}
          className={inputClass(errors.message) + ' resize-none'}
        ></textarea>
        {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
      </div>

      <Tooltip>
        <TooltipTrigger asChild>
          <div className="w-fit cursor-default">
            <button
              type="submit"
              aria-label="Enviar formulario"
              disabled={isSubmitting || isFormIncomplete}
              className="inline-flex items-center px-6 py-3 text-base font-medium rounded-2xl shadow-sm text-white bg-linear-to-r from-cyan-500 to-blue-500 transition-all duration-300 hover:from-cyan-600 hover:to-blue-600 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
            </button>
          </div>
        </TooltipTrigger>
        <TooltipContent side="top" sideOffset={4} className="ml-10">
          {isFormIncomplete ? 'Completa todos los campos' : 'Enviar'}
        </TooltipContent>
      </Tooltip>

      {submitSuccess && (
        <div className="p-4 text-center font-semibold text-emerald-800 dark:text-green-400">
          <p>¡Mensaje enviado correctamente!</p>
          <p>Gracias por contactar, pronto recibirás una respuesta.</p>
        </div>
      )}

      {rateLimitError && (
        <div className="p-4 text-center font-bold text-red-800">
          <p>{rateLimitError}</p>
        </div>
      )}
    </form>
  )
}
