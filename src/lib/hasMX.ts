import { resolveMx } from 'dns/promises'

export const hasMX = async (domain: string): Promise<boolean> => {
  try {
    const resolveDomain = await resolveMx(domain)
    return resolveDomain.length > 0
  } catch {
    return false
  }
}
