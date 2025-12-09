'use client'

import { Briefcase, Map } from '@/icons'
import Timeline from './ui/timeline'

export default function About() {
  return (
    <section id="about" className="py-12 md:py-20 bg-primary min-h-screen">
      <div className="relative z-10 pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl pb-4 sm:text-3xl md:text-4xl font-bold text-center mb-12">
            Sobre <span className="text-accent">Mí</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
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

              <div className="grid grid-cols-2 mx-auto gap-4 pt-4 content-between">
                <div className="flex  mx-4 items-center gap-3">
                  <div className="p-2 bg-secondary rounded-lg text-accent">
                    <Briefcase />
                  </div>
                  <div>
                    <p className="text-md text-text-main">Experiencia</p>
                    <p className="font-semibold">2 Años</p>
                  </div>
                </div>

                <div className="flex mx-4 items-center gap-3">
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
        </div>
      </div>
    </section>
  )
}
