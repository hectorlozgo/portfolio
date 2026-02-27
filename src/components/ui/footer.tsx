'use client'
import Socials from '@/components/ui/socials'
import { useCurrentYear } from '@/hooks/use-current-year'

const Footer = () => {
  const currentYear = useCurrentYear()
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative z-10 border-t border-white/5 bg-primary/20 backdrop-blur-xl">
      {/* Gradient Line */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-cyan-500/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <h3 className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-white to-white/70">
              <button onClick={scrollToTop} className="cursor-pointer">
                hectorlozgo<span className="text-cyan-400">.dev</span>
              </button>
            </h3>
            <p className="text-text-muted text-sm">Si se puede imaginar, se puede construir.</p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <Socials />
            <p className="text-text-muted/60 text-xs font-medium">
              &copy; {currentYear} Héctor Lozano. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
