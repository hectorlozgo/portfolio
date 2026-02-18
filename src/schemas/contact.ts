import z from 'zod'

export const contactSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres').trim(),
  email: z.email('El email debe ser válido').trim(),
  subject: z
    .string()
    .min(4, 'El asunto debe tener al menos 4 caracteres')
    .max(20, 'El asunto no debe exceder los 20 caracteres')
    .trim(),
  message: z
    .string()
    .min(15, 'El mensaje debe tener al menos 15 caracteres')
    .max(2500, 'El mensaje no debe exceder los 2500 caracteres')
    .trim()
})

export type ContactFormData = z.infer<typeof contactSchema>

export const contactInitialData: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  message: ''
}
