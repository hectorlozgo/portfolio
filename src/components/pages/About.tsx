'use client'

import { Briefcase, Map } from '@/icons'
import Timeline from '@/components/ui/timeline'
import Skills from '@/components/pages/Skills'
import { SKILLS_ITEMS, SKILLS_TOOLS } from '@/app/constants'

export default function About() {
  return (
    <section id="about" className="py-12 md:py-20 min-h-screen">
      <div className="relative z-10 pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl pb-4 sm:text-3xl md:text-4xl font-bold text-center mb-8">
            Sobre <span className="text-accent">Mí</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div className="space-y-10">
              <h3 className="pt-16 text-lg font-bold">
                Desarrollador apasionado por crear soluciones digitales
              </h3>
              <p className="text-md max-w-xl leading-relaxed">
                Experiencia en desarrollo web, me he enfocado en crear aplicaciones modernas y
                escalables. Mi enfoque combina la excelencia técnica con un diseño centrado en el
                usuario.
              </p>
              <p className="text-md max-w-xl leading-relaxed">
                Me encanta enfrentar nuevos desafíos y mantenerme actualizado con las últimas
                tecnologías del ecosistema tecnológico. Cuando no estoy programando, probablemente
                me encuentres aprendiendo sobre arquitectura de software o refactorizando código.
              </p>

              {/* Iconos */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-secondary rounded-lg text-accent">
                    <Briefcase />
                  </div>
                  <div>
                    <p className="text-md text-text-main">Experiencia</p>
                    <p className="font-semibold">1 Año</p>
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

            {/* Right Side — Timeline */}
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
