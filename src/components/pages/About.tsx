'use client'
import { Briefcase, Map } from '@/icons'
import Timeline from '@/components/ui/timeline'
import Skills from '@/components/pages/Skills'
import { SKILLS_ITEMS, SKILLS_TOOLS } from '@/app/constants'
import { useCurrentYear } from '@/hooks/use-current-year'

const EXPERIENCE_INITIAL_YEAR = 2024

export default function About() {
  const currentYear = useCurrentYear()
  const yearsOfExperience = currentYear - EXPERIENCE_INITIAL_YEAR

  return (
    <section id="about" className="relative py-16 md:py-24 lg:py-32 min-h-screen overflow-hidden">
      <div className="relative z-10 pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16 lg:mb-20 animate-fade-in-up">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-3 md:mb-4">
              Sobre{' '}
              <span className="relative inline-block">
                <span className="bg-linear-to-r from-accent via-accent-hover to-accent bg-clip-text text-transparent animate-pulse">
                  Mí
                </span>
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-linear-to-r from-transparent via-accent to-transparent rounded-full animate-scale-x" />
              </span>
            </h2>
            <p className="text-text-muted text-sm md:text-base lg:text-lg max-w-3xl mx-auto mt-4">
              No todo es código, son experiencias digitales que resuelven problemas reales.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div className="space-y-10">
              <h3 className="pt-16 text-xl md:text-2xl font-bold">
                Desarrollador apasionado por crear soluciones digitales
              </h3>
              <p className="text-md max-w-xl leading-relaxed">
                Especializado en el desarrollo de soluciones digitales de alto impacto, mi enfoque
                se centra en la convergencia entre la{' '}
                <span className="font-bold">robustez técnica</span> y una{' '}
                <span className="font-bold">experiencia de usuario intuitiva</span>. No solo
                construyo aplicaciones; diseño herramientas escalables que optimizan procesos y
                potencian el crecimiento de cada proyecto.
              </p>
              <p className="text-md max-w-xl leading-relaxed">
                Mi metodología de trabajo prioriza el código limpio y arquitecturas sostenibles,
                garantizando que cada línea de software sea una inversión a largo plazo. Me motiva
                la resolución de desafíos complejos y la evolución constante dentro de un ecosistema
                tecnológico en perpetua transformación.
              </p>
              <p className="text-md max-w-xl leading-relaxed">
                Actualmente me encuentro abierto a nuevas oportunidades laborales y colaboraciones
                que me permitan seguir creciendo profesionalmente y aportar valor a proyectos
                innovadores con impacto real. Si estás buscando un desarrollador comprometido, con
                una visión estratégica y pasión por la excelencia técnica, no dudes en contactarme.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-secondary rounded-lg text-accent">
                    <Briefcase />
                  </div>
                  <div>
                    <p className="text-md text-text-main">Experiencia</p>
                    <p className="font-semibold">{yearsOfExperience} Años</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 bg-secondary rounded-lg text-accent">
                    <Map />
                  </div>
                  <div>
                    <p className="text-md text-text-main">Ubicación</p>
                    <p className="font-semibold">Madrid</p>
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
