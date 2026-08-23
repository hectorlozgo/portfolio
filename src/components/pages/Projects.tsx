'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import { ExternalLink, Github, ArrowLeft, ArrowRight, ArrowDown } from '@/icons'
import { PROJECTS } from '@/app/constants'
import { cn } from '@/lib/utils'

import 'swiper/css'
import 'swiper/css/pagination'

function ExpandableText({
  text,
  className,
  collapsedClassName,
  wrapperClassName,
  onToggle
}: {
  text: string
  className: string
  collapsedClassName: string
  wrapperClassName?: string
  onToggle?: () => void
}) {
  const ref = useRef<HTMLParagraphElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [truncated, setTruncated] = useState(false)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    const measure = () => {
      if (expanded) return
      setTruncated(el.scrollHeight - el.clientHeight > 1)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [text, expanded, collapsedClassName])

  return (
    <div className={wrapperClassName}>
      <p ref={ref} className={cn(className, !expanded && collapsedClassName)}>
        {text}
      </p>
      {(truncated || expanded) && (
        <button
          type="button"
          className="mt-1 text-xs font-semibold text-accent hover:underline cursor-pointer"
          onClick={() => {
            setExpanded((current) => !current)
            onToggle?.()
          }}
          aria-expanded={expanded}
        >
          {expanded ? 'Ver menos' : 'Ver más'}
        </button>
      )}
    </div>
  )
}

export default function Projects() {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null)
  const [showSolutions, setShowSolutions] = useState<number | null>(null)
  const [showMoreTechnologies, setShowMoreTechnologies] = useState<number | null>(null)

  const toggleSolutions = (index: number) => {
    setShowSolutions((prevIndex) => (prevIndex === index ? null : index))
  }

  const toggleMoreTechnologies = (index: number) => {
    setShowMoreTechnologies((prevIndex) => (prevIndex === index ? null : index))
  }

  return (
    <section
      id="projects"
      className="relative py-16 md:py-24 lg:py-32 min-h-screen overflow-hidden"
    >
      <div className="relative z-10 pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16 lg:mb-20 animate-fade-in-up">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-3 md:mb-4">
              Mis{' '}
              <span className="relative inline-block">
                <span className="bg-linear-to-r from-accent via-accent-hover to-accent bg-clip-text text-transparent animate-pulse">
                  Proyectos
                </span>
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-linear-to-r from-transparent via-accent to-transparent rounded-full animate-scale-x" />
              </span>
            </h2>
            <p className="text-text-muted text-sm md:text-base lg:text-lg max-w-3xl mx-auto mt-4">
              Productos y piezas técnicas con el problema, el impacto y el stack a la vista.
            </p>
          </div>

          <div className="relative group/swiper">
            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={20}
              slidesPerView={1}
              centeredSlides={false}
              loop={true}
              speed={800}
              onSwiper={(swiper) => {
                setSwiperInstance(swiper)
              }}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
              }}
              pagination={{
                clickable: true,
                dynamicBullets: true
              }}
              breakpoints={{
                320: {
                  slidesPerView: 1,
                  spaceBetween: 16
                },
                640: {
                  slidesPerView: 1.2,
                  spaceBetween: 20
                },
                768: {
                  slidesPerView: 2,
                  spaceBetween: 24
                },
                1024: {
                  slidesPerView: 2.5,
                  spaceBetween: 28
                },
                1280: {
                  slidesPerView: 3,
                  spaceBetween: 32
                }
              }}
              className="projects-swiper pb-16!"
            >
              {PROJECTS.map((project, index) => (
                <SwiperSlide key={index} className="flex! h-auto! pb-4">
                  <div
                    className="group/card relative overflow-hidden h-full w-full mt-2 flex flex-col rounded-2xl bg-secondary/40 backdrop-blur-md border border-accent/10 hover:border-accent/30 shadow-xl hover:shadow-2xl hover:shadow-accent/20 transition-all duration-500 hover:-translate-y-2 animate-fade-in-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="absolute inset-0 bg-linear-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />

                    <div className="absolute inset-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-700 pointer-events-none">
                      <div className="absolute top-0 -left-full w-1/2 h-full bg-linear-to-r from-transparent via-white/10 to-transparent skew-x-12 group-hover/card:animate-shine" />
                    </div>

                    <div className="relative h-52 sm:h-56 md:h-60 lg:h-64 overflow-hidden rounded-t-2xl bg-secondary/50">
                      <div className="absolute inset-0 z-10 bg-linear-to-t from-secondary via-secondary/50 to-transparent opacity-10 group-hover/card:opacity-20 transition-opacity duration-500" />

                      <div className="absolute inset-0 z-20 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500">
                        <div className="absolute inset-0 border-2 border-accent/30 rounded-t-2xl" />
                      </div>

                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-all duration-700 group-hover/card:scale-110"
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 40vw, 33vw"
                        priority={index < 3}
                      />
                    </div>

                    <div className="flex-1 flex flex-col p-5 md:p-6 lg:p-7">
                      <h3 className="text-xl sm:text-xl md:text-2xl font-bold text-text-main mb-2 line-clamp-1 group-hover/card:text-accent transition-colors duration-300">
                        {project.title}
                      </h3>

                      {project.impact && (
                        <ExpandableText
                          text={project.impact}
                          className="text-sm font-medium text-accent leading-5"
                          collapsedClassName="line-clamp-3 h-15 overflow-hidden"
                          wrapperClassName="mb-3"
                          onToggle={() => {
                            requestAnimationFrame(() => swiperInstance?.update())
                          }}
                        />
                      )}

                      <ExpandableText
                        text={project.description}
                        className="text-sm md:text-base text-text-muted leading-5"
                        collapsedClassName="line-clamp-2 h-10 overflow-hidden"
                        wrapperClassName="mb-5"
                        onToggle={() => {
                          requestAnimationFrame(() => swiperInstance?.update())
                        }}
                      />

                      {project.solutions && (
                        <div className="mb-5">
                          <button
                            type="button"
                            className="text-sm font-semibold text-accent mb-2 cursor-pointer"
                            onClick={() => toggleSolutions(index)}
                            aria-expanded={showSolutions === index}
                          >
                            {showSolutions === index ? (
                              <span className="flex items-center gap-1">
                                <ArrowLeft /> Ocultar detalle técnico
                              </span>
                            ) : (
                              <span className="flex items-center gap-1">
                                Detalle técnico <ArrowDown />
                              </span>
                            )}
                          </button>
                          {showSolutions === index && (
                            <p className="text-sm text-text-muted leading-relaxed max-h-24 overflow-y-auto pr-1">
                              {project.solutions}
                            </p>
                          )}
                        </div>
                      )}

                      <div className="mb-5 mt-auto">
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.slice(0, 4).map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className="inline-flex items-center justify-center px-3 py-1.5 rounded-full text-xs font-semibold bg-accent/10 text-accent border border-accent/20 hover:bg-accent hover:text-white hover:scale-105 transition-all duration-300 cursor-default shadow-sm"
                              style={{ animationDelay: `${index * 100 + techIndex * 50}ms` }}
                            >
                              {tech}
                            </span>
                          ))}
                          {showMoreTechnologies === index && (
                            <div className="flex flex-wrap gap-2">
                              {project.technologies.slice(4).map((tech, techIndex) => (
                                <span
                                  key={techIndex}
                                  className="inline-flex items-center justify-center px-3 py-1.5 rounded-full text-xs font-semibold bg-accent/10 text-accent border border-accent/20 hover:bg-accent hover:text-white hover:scale-105 transition-all duration-300 cursor-default shadow-sm"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}
                          {project.technologies.length > 4 && (
                            <button
                              onClick={() => toggleMoreTechnologies(index)}
                              className="inline-flex items-center justify-center px-3 py-1.5 rounded-full text-xs font-semibold bg-accent/10 text-accent border border-accent/20 hover:bg-accent hover:text-white hover:scale-105 transition-all duration-300 cursor-pointer shadow-sm"
                            >
                              {showMoreTechnologies === index
                                ? `Volver a ocultar ${project.technologies.length - 4}`
                                : `+ ${project.technologies.length - 4}`}
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="flex gap-3 mt-auto pt-4 border-t border-accent/10">
                        {project.link ? (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/btn flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl border-2 border-text-muted/30 text-text-muted hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-300 hover:scale-105 hover:shadow-lg relative overflow-hidden"
                            aria-label={`Ver código de ${project.title} en GitHub`}
                          >
                            <span className="absolute inset-0 bg-accent/5 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
                            <span className="relative z-10 group-hover/btn:rotate-12 transition-transform duration-300">
                              <Github width={16} />
                            </span>
                            <span className="relative z-10">Código</span>
                          </a>
                        ) : null}

                        {project.production && project.demo ? (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/btn flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl bg-accent hover:bg-accent-hover text-white transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent/50 relative overflow-hidden"
                            aria-label={`Ver demo de ${project.title}`}
                          >
                            <span className="absolute inset-0 bg-white/20 translate-x-full group-hover/btn:translate-x-0 transition-transform duration-300" />
                            <span className="relative z-10 group-hover/btn:rotate-12 transition-transform duration-300">
                              <ExternalLink width={16} />
                            </span>
                            <span className="relative z-10">Demo</span>
                          </a>
                        ) : null}

                        {!project.link && !(project.production && project.demo) ? (
                          <p className="flex-1 text-center text-xs text-text-muted py-2.5">
                            Repo privado · Disponible bajo petición
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <button
              onClick={() => swiperInstance?.slidePrev()}
              className="hidden lg:flex absolute left-2 xl:left-0 top-1/2 -translate-y-1/2 xl:-translate-x-16 2xl:-translate-x-20 z-20 items-center justify-center w-11 h-11 xl:w-12 xl:h-12 rounded-full bg-linear-to-br from-accent to-accent-hover text-white border-2 border-accent shadow-lg shadow-accent/30 opacity-0 group-hover/swiper:opacity-100 transition-all duration-400 hover:scale-110 hover:shadow-xl hover:shadow-accent/50 hover:border-white group/btn"
              aria-label="Proyecto anterior"
            >
              <span className="group-hover/btn:-translate-x-0.5 transition-transform inline-block">
                <ArrowLeft width={22} />
              </span>
            </button>

            <button
              onClick={() => swiperInstance?.slideNext()}
              className="hidden lg:flex absolute right-2 xl:right-0 top-1/2 -translate-y-1/2 xl:translate-x-16 2xl:translate-x-20 z-20 items-center justify-center w-11 h-11 xl:w-12 xl:h-12 rounded-full bg-linear-to-br from-accent to-accent-hover text-white border-2 border-accent shadow-lg shadow-accent/30 opacity-0 group-hover/swiper:opacity-100 transition-all duration-400 hover:scale-110 hover:shadow-xl hover:shadow-accent/50 hover:border-white group/btn"
              aria-label="Proyecto siguiente"
            >
              <span className="group-hover/btn:translate-x-0.5 transition-transform inline-block">
                <ArrowRight width={22} />
              </span>
            </button>
          </div>
        </div>

        <div className="mt-16 text-center animate-fade-in-up">
          <h3 className="flex justify-center pb-4 mx-auto text-text-muted text-sm md:text-base lg:text-lg mt-4">
            ¿Quieres ver más código?
          </h3>
          <p className="text-text-muted text-sm md:text-base lg:text-lg mb-6 max-w-2xl mx-auto">
            En GitHub tienes el historial de commits, PRs y el resto de proyectos.
          </p>
          <a
            href="https://github.com/hectorlozgo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 text-sm font-semibold rounded-xl bg-accent hover:bg-accent-hover text-white transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent/50"
            aria-label="Ver más proyectos en GitHub"
          >
            Ver GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
