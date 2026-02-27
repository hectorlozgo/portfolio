import { hasMX } from '@/lib/hasMX'

export const runtime = 'nodejs'

export async function GET(req: Request) {
  const url = new URL(req.url)
  const domain = url.searchParams.get('domain')

  if (!domain) {
    return new Response(JSON.stringify({ error: 'No se proporcionó dominio' }), { status: 400 })
  }

  const valid = await hasMX(domain)

  return new Response(JSON.stringify({ domain, valid }), { status: 200 })
}
