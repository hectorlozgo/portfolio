import { Redis } from '@upstash/redis'

// Inicializar cliente de Redis
// Si las variables de entorno no están configuradas, usar una implementación en memoria
let redis: Redis | null = null

if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
  redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN
  })
}

// Fallback: implementación en memoria
type RateLimitEntry = {
  count: number
  resetAt: number
}

const rateLimitStore = new Map<string, RateLimitEntry>()

// Limpiar entradas expiradas cada 10 minutos (solo para fallback en memoria)
if (!redis) {
  setInterval(
    () => {
      const now = Date.now()
      for (const [key, entry] of rateLimitStore.entries()) {
        if (now > entry.resetAt) {
          rateLimitStore.delete(key)
        }
      }
    },
    10 * 60 * 1000
  )
}

// Rate limiter con Redis
export async function rateLimit(
  identifier: string,
  limit: number = 2,
  windowMs: number = 60 * 60 * 1000
): Promise<{
  success: boolean
  remaining: number
  resetIn?: number
}> {
  const now = Date.now()
  const key = `ratelimit:${identifier}`

  // Si Redis está configurado, usarlo
  if (redis) {
    try {
      const windowSeconds = Math.ceil(windowMs / 1000)

      // Obtener el contador actual
      const current = await redis.get<number>(key)

      if (current === null) {
        // Primera solicitud en esta ventana de tiempo
        await redis.set(key, 1, { ex: windowSeconds })
        return { success: true, remaining: limit - 1 }
      }

      if (current >= limit) {
        // Obtener TTL para saber cuándo se reinicia
        const ttl = await redis.ttl(key)
        const resetIn = ttl > 0 ? Math.ceil(ttl / 60) : 1 // en minutos

        return {
          success: false,
          remaining: 0,
          resetIn
        }
      }

      // Incrementar contador
      await redis.incr(key)

      return { success: true, remaining: limit - current }
    } catch (error) {
      console.error('Error con Redis, usando fallback en memoria:', error)
      // Si falla Redis, usar implementación en memoria
    }
  }

  // Fallback: implementación en memoria
  const entry = rateLimitStore.get(identifier)

  // Si no existe o expiró, crear nueva entrada
  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(identifier, {
      count: 1,
      resetAt: now + windowMs
    })
    return { success: true, remaining: limit - 1 }
  }

  // Si ya alcanzó el límite
  if (entry.count >= limit) {
    const resetIn = Math.ceil((entry.resetAt - now) / 1000 / 60) // minutos
    return {
      success: false,
      remaining: 0,
      resetIn
    }
  }

  // Incrementar contador
  entry.count++
  rateLimitStore.set(identifier, entry)

  return { success: true, remaining: limit - entry.count }
}
