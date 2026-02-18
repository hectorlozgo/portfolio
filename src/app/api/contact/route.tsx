import { Resend } from 'resend'
import { contactSchema } from '@/schemas/contact'
import EmailTemplate from '@/components/email/template'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = contactSchema.safeParse(body)

    if (!parsed.success) {
      return Response.json({ error: parsed.error.issues }, { status: 400 })
    }

    const { name, email, subject, message } = parsed.data

    const { data, error } = await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to: [process.env.EMAIL_TO || 'delivered@resend.dev'],
      replyTo: email,
      subject: subject,
      react: EmailTemplate({
        firstName: name,
        subject,
        message
      })
    })

    if (error) {
      return Response.json({ error }, { status: 500 })
    }

    return Response.json(data)
  } catch (error: Error | unknown) {
    if (error instanceof Error) {
      console.error('Error al procesar la solicitud:', error.message)
    }
    return Response.json({ error: 'Error interno del servidor' }, { status: 500 })
  }
}
