'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown } from '@/icons'
import DownloadResume from '@/components/ui/download-resume'

export default function IntroOverlay() {
  const [isVisible, setIsVisible] = useState(true)
  const [isExiting, setIsExiting] = useState(false)
  const dismissedRef = useRef(false)
  const scrollDataRef = useRef({
    count: 0,
    lastTime: 0,
    direction: 0,
    totalDelta: 0
  })

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return
    dismissedRef.current = true
    setIsExiting(true)
    // NO restaurar el overflow aquí - mantener bloqueado durante la animación
  }, [])

  const handleTransitionEnd = useCallback(() => {
    if (isExiting) {
      setIsVisible(false)
      // Restaurar overflow solo cuando la animación termine
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''

      // Forzar scroll al inicio antes de navegar
      window.scrollTo(0, 0)

      setTimeout(() => {
        // Siempre ir al Hero primero
        const heroSection = document.getElementById('home')
        if (heroSection) {
          heroSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 50)
    }
  }, [isExiting])

  useEffect(() => {
    if (!isVisible) return

    window.scrollTo(0, 0)
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault() // Prevenir scroll del navegador

      // Mantener la página en el tope siempre
      if (window.scrollY !== 0) {
        window.scrollTo(0, 0)
      }

      const now = Date.now()
      const scrollData = scrollDataRef.current
      const timeDiff = now - scrollData.lastTime
      const currentDir = e.deltaY > 0 ? 1 : e.deltaY < 0 ? -1 : 0

      // Ignorar micro-scrolls (ruido del trackpad/hover)
      if (Math.abs(e.deltaY) < 20) return

      // Reset si pasó mucho tiempo o cambió dirección
      if (timeDiff > 600 || currentDir !== scrollData.direction) {
        scrollData.count = 0
        scrollData.totalDelta = 0
        scrollData.direction = currentDir
      }

      scrollData.lastTime = now
      scrollData.count++
      scrollData.totalDelta += Math.abs(e.deltaY)

      // Dismiss: al menos 4 scrolls significativos O scroll acumulado > 300px
      if (scrollData.count >= 4 || scrollData.totalDelta > 300) {
        dismiss()
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowDown', 'Space', 'PageDown', 'Enter'].includes(e.code)) {
        e.preventDefault()
        dismiss()
      }
    }

    let touchStartY = 0
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY
    }

    const handleTouchMove = (e: TouchEvent) => {
      const diff = touchStartY - e.touches[0].clientY
      if (Math.abs(diff) > 100) {
        dismiss()
      }
    }

    // Prevenir scroll de forma menos agresiva
    const preventScroll = () => {
      if (window.scrollY !== 0) {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    }

    // Esperar 1.5s antes de activar los listeners
    const timeoutId = setTimeout(() => {
      if (!dismissedRef.current) {
        window.addEventListener('wheel', handleWheel, { passive: false }) // passive: false para permitir preventDefault
        window.addEventListener('keydown', handleKeyDown)
        window.addEventListener('touchstart', handleTouchStart, { passive: true })
        window.addEventListener('touchmove', handleTouchMove, { passive: true })
        window.addEventListener('scroll', preventScroll, { passive: true })
      }
    }, 1500)

    return () => {
      clearTimeout(timeoutId)
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('scroll', preventScroll)
      // Solo quitar overflow: hidden cuando el componente se desmonte completamente
      if (!isVisible) {
        document.documentElement.style.overflow = ''
        document.body.style.overflow = ''
      }
    }
  }, [dismiss, isVisible])

  if (!isVisible) return null

  return (
    <div
      onTransitionEnd={handleTransitionEnd}
      className={`intro-overlay-active fixed inset-0 z-100 flex flex-col items-center justify-center bg-slate-900 text-white transition-all duration-1000 ease-[cubic-bezier(0.43,0.13,0.23,0.96)] ${
        isExiting ? 'opacity-0 -translate-y-full' : 'opacity-100 translate-y-0'
      }`}
    >
      {/* Main content */}
      <div className="text-center space-y-6 p-4 animate-intro-content">
        <p className="font-serif text-4xl md:text-6xl font-bold leading-tight tracking-tight">
          Héctor Lozano
        </p>
        <div
          className="h-1 w-20 bg-cyan-500 mx-auto rounded-full animate-intro-line"
          style={{ transformOrigin: 'left' }}
        />
        <p className="text-lg md:text-xl text-slate-400 font-mono">Full Stack Developer</p>
        <div className="pt-4">
          <DownloadResume />
        </div>
      </div>

      {/* Scroll indicator con animación mejorada */}
      <button
        onClick={dismiss}
        className="absolute bottom-12 text-slate-200 flex flex-col items-center gap-2 hover:text-white transition-colors group cursor-pointer"
        aria-label="Scroll para continuar"
      >
        <p className="text-sm tracking-widest font-medium">SCROLL PARA ENTRAR</p>
        <ArrowDown className="w-6 h-6 animate-bounce group-hover:translate-y-1 transition-transform" />
      </button>

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-cyan-500/20 rounded-full blur-[100px] -z-10 animate-intro-glow pointer-events-none" />
    </div>
  )
}
