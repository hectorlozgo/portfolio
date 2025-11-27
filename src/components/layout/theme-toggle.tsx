'use client'

import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'

type ThemeLabelInfo = 'Cambiar a tema claro' | 'Cambiar a tema oscuro'

export function ThemeToggle() {
  const { theme, systemTheme, setTheme } = useTheme()

  const current = theme === 'system' ? systemTheme : theme
  if (!current) return null

  const isDark = current === 'dark'
  const label: ThemeLabelInfo = isDark
    ? 'Cambiar a tema claro'
    : 'Cambiar a tema oscuro'
  const handleTheme = () => {
    setTheme(isDark ? 'light' : 'dark')
  }

  return (
    <button onClick={handleTheme} title={label} aria-label={label}>
      {isDark ? (
        <Sun className="h-5 w-5" color="yellow" />
      ) : (
        <Moon className="h5 w-5" />
      )}
    </button>
  )
}
