'use client'
import { Briefcase, Map } from '@/icons'
import Timeline from '@/components/ui/timeline'
import Skills from '@/components/pages/Skills'
import { SKILLS_ITEMS, SKILLS_TOOLS } from '@/app/constants'
import { useCurrentYear } from '@/hooks/use-current-year'

const EXPERIENCE_INITIAL_YEAR = 2024

export default function About() {
  const currentYear = useCurrentYear()
  const yearsOfExperience = Math.max(currentYear - EXPERIENCE_INITIAL_YEAR, 1)

  return (
    <section id="about" className="relative py-16 md:py-24 lg:py-32 min-h-screen overflow-hidden scroll-mt-28">
      <div className="relative z-10 pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16 lg:mb-20 animate-fade-in-up">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-3 md:mb-4">
              Sobre{' '}
              <span className="relative inline-block">
                <span className="bg-linear-to-r from-accent via-accent-hover to-accent bg-clip-text text-transparent animate-pulse">
                  mí
                </span>
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-linear-to-r from-transparent via-accent to-transparent rounded-full animate-scale-x" />
              </span>
            </h2>
            <p className="text-text-muted text-sm md:text-base lg:text-lg max-w-3xl mx-auto mt-4">
              Full Stack con foco en producto usable, código mantenible y entrega en producción.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div className="space-y-10">
              <h3 className="pt-4 md:pt-16 text-xl md:text-2xl font-bold">
                React, Next.js y Node.js para productos web reales
              </h3>
              <p className="text-md max-w-xl leading-relaxed">
                Me especializo en el stack moderno de JavaScript/TypeScript: interfaces con{' '}
                <span className="font-bold">React</span> y <span className="font-bold">Next.js</span>
                , APIs con <span className="font-bold">Node.js</span> y datos en PostgreSQL o
                MongoDB. Priorizo UX clara, código limpio y despliegues que el equipo pueda
                mantener.
              </p>
              <p className="text-md max-w-xl leading-relaxed">
                He trabajado en landings con CMS (Sanity), dashboards operativos y apps de equipo con
                Docker, colas (RabbitMQ) y monitoreo (Sentry). Me adapto rápido a código existente y
                a flujos de colaboración con Git.
              </p>
              <p className="text-md max-w-xl leading-relaxed">
                Busco un rol Full Stack (o Frontend fuerte) en equipo producto/ingeniería. Abierto a
                remoto o híbrido desde Madrid. Si encajo con lo que necesitáis, hablemos.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-secondary rounded-lg text-accent">
                    <Briefcase />
                  </div>
                  <div>
                    <p className="text-md text-text-main">Experiencia</p>
                    <p className="font-semibold">
                      {yearsOfExperience}+ {yearsOfExperience === 1 ? 'año' : 'años'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 bg-secondary rounded-lg text-accent">
                    <Map />
                  </div>
                  <div>
                    <p className="text-md text-text-main">Ubicación</p>
                    <p className="font-semibold">Madrid / Remoto</p>
                  </div>
                </div>
              </div>
            </div>

            <Timeline />
          </div>
          {/* Skills */}
          <aside className="mt-10 grid grid-cols-1">
            <Skills title="Tech" titleSpan="Skills" skills={SKILLS_ITEMS} />
          </aside>
          <aside className="mt-10 grid grid-cols-1">
            <Skills title="Tech" titleSpan="Tools" skills={SKILLS_TOOLS} />
          </aside>
        </div>
      </div>
    </section>
  )
}
