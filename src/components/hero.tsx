'use client'
import Link from 'next/link'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Badge } from './ui/badge'
import Socials from './ui/socials'
import DownloadResume from './ui/download-resume'

export default function Hero() {
  return (
    <section
      id="home"
      className="p-4 min-h-screen w-full flex items-center pt-20 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        <div className="relative flex justify-center md:block">
          <div className="relative w-30 h-30 md:w-60 md:h-60 bg-linear-to-tr from-cyan-500 to-blue-600 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg shadow-cyan-500/30 transition-transform duration-500">
            <Link href={'#about'}>
              <Avatar className="h-28 w-28 md:h-56 md:w-56">
                <AvatarImage src="avatar.webp" alt="Avatar" loading="lazy" />
                <AvatarFallback>Avatar</AvatarFallback>
              </Avatar>
            </Link>

            {/* Badge */}
            <Badge className="absolute bottom-2 right-4 md:bottom-4 md:right-10 bg-emerald-500 h-3 md:h-4.5 aspect-square rounded-full p-0 border border-white/20" />
          </div>

          <div className="md:block flex justify-center w-full">
            <DownloadResume />
          </div>
        </div>

        <div className="space-y-6 animate-fade-in-up">
          <h1 className="text-4xl sm:text-4xl md:text-5xl font-bold leading-tight">
            Hector Lozano <br />
            <span className="text-transparent text-3xl sm:text-4xl bg-clip-text bg-linear-to-r from-cyan-400 to-blue-600">
              Desarrollador Web Full Stack
            </span>
          </h1>
          <p className="text-xl max-w-lg">
            Transformo ideas en experiencias digitales excepcionales. Creación
            de aplicaciones web modernas, escalables y de alto rendimiento.
            Apasionado por la optimización y la mejora continua.
          </p>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-3 font-mono">
            {['React', 'Node.js', 'TypeScript', 'Next.js', 'Tailwind'].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50 text-slate-300 text-sm font-medium hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-300"
                >
                  {tech}
                </span>
              )
            )}
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              href="#projects"
              className="inline-flex items-center px-6 py-3 text-base font-medium rounded-2xl shadow-sm text-white bg-linear-to-r from-cyan-500 to-blue-500 transition-all duration-300 hover:from-cyan-600 hover:to-blue-600 hover:-translate-y-1 focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500"
            >
              Ver Proyectos
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center px-6 py-3 border border-slate-600 text-base font-medium rounded-2xl text-text-muted bg-transparent transition-all duration-300 hover:bg-secondary hover:text-text-main"
            >
              Contactar
            </Link>
          </div>
          <div className="flex items-center pt-8">
            <Socials />
          </div>
        </div>
      </div>
    </section>
  )
}
