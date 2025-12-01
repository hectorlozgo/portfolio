'use client'

import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  const isDark = theme === 'dark'

  const handleTheme = () => {
    setTheme(isDark ? 'light' : 'dark')
  }

  return (
    <button
      className="relative group p-2.5 rounded-full bg-secondary/80 backdrop-blur-sm border border-none hover:border-accent/50 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-accent/20"
      onClick={handleTheme}
      aria-label="Cambiar tema"
    >
      <div className="relative w-5 h-5">
        <Sun
          className={`absolute inset-0 text-accent transition-all duration-500 ${
            theme === 'dark'
              ? 'rotate-90 scale-0 opacity-0'
              : 'rotate-0 scale-100 opacity-100'
          }`}
          size={20}
        />
        <Moon
          className={`absolute inset-0 text-gray transition-all duration-500 ${
            theme === 'dark'
              ? 'rotate-0 scale-100 opacity-100'
              : '-rotate-90 scale-0 opacity-0'
          }`}
          size={20}
        />
      </div>
    </button>
  )
}
