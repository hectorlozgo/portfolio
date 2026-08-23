'use client'
import Image from 'next/image'
import DownloadResume from '@/components/ui/download-resume'

export default function Hero() {
  const handleScrollTo = (sectionId: string) => {
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      id="home"
      className="p-4 min-h-screen w-full flex flex-col items-center justify-center pt-20 relative overflow-hidden scroll-mt-28"
    >
      {/* Background Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center mb-14 md:mb-18">
        <div className="relative flex flex-col items-center">
          <div className="relative w-38 h-38 sm:w-48 sm:h-48 md:w-56 md:h-56 lg:w-60 lg:h-60 bg-linear-to-tr from-cyan-500 to-blue-600 rounded-full mb-6 flex items-center justify-center shadow-lg shadow-cyan-500/30 transition-transform duration-500 overflow-hidden shrink-0">
            <button
              onClick={() => handleScrollTo('about')}
              className="relative block w-full h-full cursor-pointer"
              aria-label="Ir a sección sobre mí"
            >
              <Image
                src="/images/avatar.webp"
                alt="Héctor Lozano - Full Stack Developer"
                width={716}
                height={764}
                priority
                sizes="(max-width: 640px) 152px, (max-width: 768px) 192px, (max-width: 1024px) 224px, 256px"
                className="object-cover w-full h-full rounded-full"
              />
            </button>
          </div>

          <div className="flex justify-center w-full">
            <DownloadResume />
          </div>
        </div>

        <div className="space-y-6 animate-fade-in-up">
          <p className="text-sm font-medium tracking-wide text-accent uppercase">
            Abierto a oportunidades · Madrid / Remoto
          </p>
          <h1 className="text-4xl sm:text-4xl md:text-5xl font-bold leading-tight">
            Héctor Lozano <br />
            <span className="text-transparent text-3xl sm:text-4xl bg-clip-text bg-linear-to-r from-cyan-400 to-blue-600">
              Desarrollador Full Stack
            </span>
          </h1>
          <p className="text-xl max-w-lg">
            Construyo aplicaciones web con React, Next.js y Node.js: desde landings en producción
            hasta paneles y APIs con PostgreSQL, Docker y buenas prácticas de producto.
          </p>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-3 font-mono">
            {['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL'].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-lg bg-secondary/45 border-2 border-accent/30 text-text-main text-sm font-medium hover:border-accent hover:bg-accent/10 transition-all duration-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up text-center mt-8 md:mt-0">
        <h2 className="flex justify-center pb-2 mx-auto text-text-muted text-sm md:text-base lg:text-lg xl:text-xl">
          ¿Buscas un perfil Full Stack para tu equipo?
        </h2>
        <p className="text-text-muted text-sm md:text-base lg:text-lg mb-6 max-w-2xl mx-auto">
          Revisa proyectos reales o escríbeme: respondo rápido a propuestas de empleo y colaboración.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => handleScrollTo('projects')}
            aria-label="Ver proyectos destacados"
            className="inline-flex items-center px-6 py-3 text-base font-medium rounded-2xl shadow-sm text-white bg-linear-to-r from-cyan-500 to-blue-500 transition-all duration-300 hover:from-cyan-600 hover:to-blue-600 hover:-translate-y-1 focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500"
          >
            Ver proyectos
          </button>
          <button
            onClick={() => handleScrollTo('contact')}
            aria-label="Ir a formulario de contacto"
            className="inline-flex items-center px-6 py-3 border-2 border-text-muted/30 text-base font-medium rounded-2xl text-text-muted bg-transparent transition-all duration-300 hover:bg-secondary hover:text-text-main hover:border-text-main/50"
          >
            Contactar
          </button>
        </div>
      </div>
    </section>
  )
}
