'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip'
import DownloadResume from '@/components/ui/download-resume'

export default function IntroOverlay() {
  const [mounted, setMounted] = useState(true)
  const [exiting, setExiting] = useState(false)
  const dismissedRef = useRef(false)

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return
    dismissedRef.current = true
    document.body.style.overflow = ''
    setExiting(true)
  }, [])

  const handleTransitionEnd = useCallback(() => {
    setMounted(false)
    setTimeout(() => {
      document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
    document.body.style.overflow = 'hidden'

    const onWheel = (e: WheelEvent) => Math.abs(e.deltaY) > 10 && dismiss()
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'Space', 'PageDown'].includes(e.code)) {
        e.preventDefault()
        dismiss()
      }
    }

    let touchY = 0
    const onTouchStart = (e: TouchEvent) => (touchY = e.touches[0].clientY)
    const onTouchMove = (e: TouchEvent) => {
      if (Math.abs(touchY - e.touches[0].clientY) > 30) dismiss()
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      document.body.style.overflow = ''
    }
  }, [dismiss])

  if (!mounted) return null

  return (
    <div
      onTransitionEnd={handleTransitionEnd}
      className={`fixed inset-0 z-100 flex flex-col items-center justify-center bg-slate-900 text-white will-change-transform transition-[opacity,transform] duration-1000 ease-[cubic-bezier(0.43,0.13,0.23,0.96)] ${
        exiting ? 'opacity-0 -translate-y-full' : 'opacity-100 translate-y-0'
      }`}
    >
      {/* Main content */}
      <div className="text-center space-y-4 p-4 animate-intro-content">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Héctor Lozano</h1>
        <div
          className="h-1 w-20 bg-cyan-500 mx-auto rounded-full animate-intro-line"
          style={{ transformOrigin: 'left' }}
        />
        <p className="text-lg md:text-xl text-slate-400 font-mono">Full Stack Developer</p>
        <Tooltip>
          <TooltipTrigger asChild>
            <DownloadResume className="mt-4" />
          </TooltipTrigger>
          <TooltipContent side="bottom" className="text-white" sideOffset={6}>
            <p>Descargar CV</p>
          </TooltipContent>
        </Tooltip>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-10 text-slate-500 animate-pulse">
        <p className="text-sm tracking-widest">SCROLL PARA ENTRAR</p>
      </div>

      {/* Background glow — opacity-only animation avoids transform conflicts */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-cyan-500/20 rounded-full blur-[100px] -z-10 animate-intro-glow" />
    </div>
  )
}
