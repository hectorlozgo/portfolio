import z from 'zod'

export const regexEmail = new RegExp(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
const excludeDomains = [
  'tempmail.com',
  '10minutemail.com',
  'mailinator.com',
  'guerrillamail.com',
  'yopmail.com',
  'dispostable.com',
  'maildrop.cc',
  'fakeinbox.com',
  'trashmail.com',
  'demo.com',
  'demo.co',
  'example.com',
  'test.com',
  'invalid.com',
  'mail.com'
]

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .transform((val) => val.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase())),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, 'El email es obligatorio')
    .refine((email) => regexEmail.test(email), { message: 'El email debe ser válido' })
    .refine((email) => {
      const domain = email.split('@')[1]
      if (!domain) return false
      return !excludeDomains.includes(domain)
    }, 'Por favor, introduzca un email válido'),
  subject: z
    .string()
    .trim()
    .min(4, 'El asunto debe tener al menos 4 caracteres')
    .max(20, 'El asunto no debe exceder los 20 caracteres'),
  message: z
    .string()
    .trim()
    .min(15, 'El mensaje debe tener al menos 15 caracteres')
    .max(2500, 'El mensaje no debe exceder los 2500 caracteres')
})

export type ContactFormData = z.infer<typeof contactSchema>

export const contactInitialData: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  message: ''
}
