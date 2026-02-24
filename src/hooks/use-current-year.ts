import { useEffect, useState } from 'react'

export function useCurrentYear(): number {
  const [currentYear, setCurrentYear] = useState<number>(() => new Date().getFullYear())

  useEffect(() => {
    const now = new Date()
    const currentYear = now.getFullYear()
    const nextYear = new Date(currentYear + 1, 0, 1) // 1 de enero del próximo año
    const msUntilNextYear = nextYear.getTime() - now.getTime()

    const yearUpdateTimer = setTimeout(() => {
      setCurrentYear(new Date().getFullYear())
    }, msUntilNextYear)

    return () => clearTimeout(yearUpdateTimer)
  }, [currentYear])

  return currentYear
}
