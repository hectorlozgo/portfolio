import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { ZodError } from 'zod'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Convierte los errores de Zod en un objeto de errores por campo.
 */
export function formatZodErrors<T>(error: ZodError): Partial<Record<keyof T, string>> {
  const fieldErrors: Partial<Record<keyof T, string>> = {}
  error.issues.forEach((err) => {
    if (err.path.at(0)) {
      fieldErrors[err.path.at(0) as keyof T] = err.message
    }
  })
  return fieldErrors
}
