import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Briefcase, Download, Map } from '@/icons'

export default function About() {
  return (
    <section id="about" className="py-12 md:py-20 bg-primary min-h-screen">
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12">
            Sobre <span className="text-accent">Mí</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative w-60 h-60 bg-linear-to-tr from-cyan-500 to-blue-600 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg shadow-cyan-500/30 group-hover:scale-110 transition-transform duration-500">
                <Avatar className="h-58 w-58">
                  <AvatarImage src="avatar.webp" alt="Avatar" loading="lazy" />
                  <AvatarFallback></AvatarFallback>
                </Avatar>
              </div>
              <div className="flex col justify-center pt-6">
                <a
                  href="cv.pdf"
                  download={'hector-lozgo-cv.pdf'}
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-linear-to-r from-cyan-500 to-blue-500 transition-all duration-300 hover:from-cyan-600 hover:to-blue-600 hover:-translate-y-1 focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500"
                >
                  Descargar CV{' '}
                  <Download className="animate-bounce duration-300" />
                </a>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold">
                Desarrollador apasionado por crear soluciones digitales
              </h3>
              <p className="text-md leading-relaxed">
                Con más de 2 años de experiencia en el desarrollo web, me he
                enfocado en crear aplicaciones modernas y escalables. Mi enfoque
                combina la excelencia técnica con un diseño centrado en el
                usuario.
              </p>
              <p className="text-md leading-relaxed">
                Me encanta enfrentar nuevos desafíos y mantenerme actualizado
                con las últimas tecnologías del ecosistema tecnológico. Cuando
                no estoy programando, probablemente me encuentres aprendiendo
                sobre arquitectura de software o refactorizando código.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-secondary rounded-lg text-accent">
                    <Briefcase />
                  </div>
                  <div>
                    <p className="text-md text-text-main">Experiencia</p>
                    <p className="font-semibold">2 Años</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-secondary rounded-lg text-accent">
                    <Map />
                  </div>
                  <div>
                    <p className="text-md">Ubicación</p>
                    <p className="font-semibold">Madrid</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
