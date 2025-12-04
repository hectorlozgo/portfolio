'use client'

import { clsx } from 'clsx'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Moon, Sun } from '@/icons'
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip'

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0)
    return () => clearInterval(timer)
  }, [])

  if (!mounted) {
    return (
      <button
        className="relative group p-2.5 rounded-full backdrop-blur-sm border border-none hover:border-accent/50 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-accent/20"
        aria-label="Toggle Theme"
      >
        <div className="relative w-5 h-5">
          <Sun className="absolute inset-0 text-main opacity-0" />
        </div>
      </button>
    )
  }
  const handleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark')
  const isDark = theme === 'dark'

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          className="relative group p-2.5 rounded-full backdrop-blur-sm border border-none hover:border-accent/50 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-accent/20"
          onClick={handleTheme}
          aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
        >
          <div className="relative w-5 h-5">
            <Sun
              className={clsx(
                'absolute inset-0 transition-transform duration-500',
                isDark
                  ? 'rotate-90 scale-0 opacity-0'
                  : 'rotate-0 scale-100 opacity-100',
                'text-main'
              )}
            />
            <Moon
              className={clsx(
                'absolute inset-0 transition-transform duration-500',
                isDark
                  ? 'rotate-0 scale-100 opacity-100'
                  : '-rotate-90 scale-0 opacity-0',
                'text-gray'
              )}
            />
          </div>
        </button>
      </TooltipTrigger>
      <TooltipContent>
        <p>{isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}</p>
      </TooltipContent>
    </Tooltip>
  )
}
