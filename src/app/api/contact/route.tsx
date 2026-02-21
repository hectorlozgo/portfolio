import { Resend } from 'resend'
import { contactSchema } from '@/schemas/contact'
import { rateLimit } from '@/lib/rate-limit'
import EmailTemplate from '@/components/email/template'

const resend = new Resend(process.env.RESEND_API_KEY)
const LIMIT_SEND_HOURS = 1
const QUANTITY_LIMIT = 1

// Función auxiliar para obtener la IP del cliente
function getClientIp(req: Request): string {
  // Intentar obtener la IP de los headers comunes
  const forwarded = req.headers.get('x-forwarded-for')
  const realIp = req.headers.get('x-real-ip')
  const cfConnectingIp = req.headers.get('cf-connecting-ip')

  if (forwarded) {
    // x-forwarded-for puede contener múltiples IPs, tomar la primera
    return forwarded.split(',')[0].trim()
  }

  if (realIp) {
    return realIp
  }

  if (cfConnectingIp) {
    return cfConnectingIp
  }

  // Fallback
  return 'unknown'
}

export async function POST(req: Request) {
  try {
    // Obtener la IP del cliente
    const clientIp = getClientIp(req)

    // Aplicar rate limiting: 1 envío por hora por IP
    const rateLimitResult = await rateLimit(
      `contact:${clientIp}`,
      QUANTITY_LIMIT, // límite de 1 solicitud por hora
      LIMIT_SEND_HOURS * 60 * 60 * 1000 // ventana de 1 hora
    )

    if (!rateLimitResult.success) {
      return Response.json(
        {
          type: 'RATE_LIMIT_EXCEEDED',
          error: 'Has alcanzado el límite de envíos permitidos.',
          message: `
            Has enviado un mensaje recientemente. 
            Pronto podrás enviar otro.`,
          resetIn: rateLimitResult.resetIn
        },
        {
          status: 429,
          headers: {
            'Retry-After': String((rateLimitResult.resetIn || 1) * 60),
            'X-RateLimit-Limit': String(QUANTITY_LIMIT),
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': String(rateLimitResult.resetIn)
          }
        }
      )
    }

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

    return Response.json(data, {
      headers: {
        'X-RateLimit-Limit': String(QUANTITY_LIMIT),
        'X-RateLimit-Remaining': String(rateLimitResult.remaining)
      }
    })
  } catch (error: Error | unknown) {
    if (error instanceof Error) {
      console.error('Error al procesar la solicitud:', error.message)
    }
    return Response.json({ error: 'Error interno del servidor' }, { status: 500 })
  }
}
