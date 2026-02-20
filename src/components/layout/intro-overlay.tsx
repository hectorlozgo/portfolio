'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip'
import DownloadResume from '@/components/ui/download-resume'

export default function IntroOverlay() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    if (!isVisible) return

    // Force scroll to top and disable scrolling
    window.scrollTo(0, 0)
    document.body.style.overflow = 'hidden'

    const dismiss = () => {
      setIsVisible(false)
      document.body.style.overflow = ''

      // Navigate to home section
      setTimeout(() => {
        document.querySelector('#home')!.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }

    // Dismiss on any scroll attempt (wheel, touch, or keyboard)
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
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      Math.abs(touchY - e.touches[0].clientY) > 30 && dismiss()
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      document.body.style.overflow = ''
    }
  }, [isVisible])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 1, ease: [0.43, 0.13, 0.23, 0.96] }}
          className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-slate-900 text-white"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-center space-y-4 p-4"
          >
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Héctor Lozano</h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="h-1 w-20 bg-cyan-500 mx-auto rounded-full"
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
          </motion.div>

          <motion.div
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-10 text-slate-500"
          >
            <p className="text-sm tracking-widest">SCROLL PARA ENTRAR</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: [0.8, 1.1, 0.8] }}
            transition={{
              delay: 0.3,
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-cyan-500/20 rounded-full blur-[100px] -z-10"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
