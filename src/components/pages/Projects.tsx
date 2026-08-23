'use client'

import { useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import { Close, ExternalLink, Github, ArrowLeft, ArrowRight } from '@/icons'
import { PROJECTS } from '@/app/constants'

import 'swiper/css'
import 'swiper/css/pagination'

type Project = (typeof PROJECTS)[number]

function getProjectHref(project: Project) {
  if (project.production && project.demo) return project.demo
  return project.link || ''
}

function ProjectCard({
  project,
  priority = false,
  onOpenDetails
}: {
  project: Project
  priority?: boolean
  onOpenDetails: (project: Project) => void
}) {
  const href = getProjectHref(project)

  return (
    <article className="group/card relative overflow-hidden h-full w-full flex flex-col rounded-2xl bg-secondary/40 backdrop-blur-md border border-accent/10 hover:border-accent/30 shadow-xl hover:shadow-2xl hover:shadow-accent/20 transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-2 transform-gpu motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="absolute inset-0 bg-linear-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />

      <div className="relative aspect-16/10 overflow-hidden bg-secondary">
        {project.production ? (
          <span className="absolute top-3 left-3 z-30 inline-flex items-center rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-white shadow-lg">
            En producción
          </span>
        ) : null}

        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 z-10"
            aria-label={`Abrir ${project.title}`}
          >
            <span className="sr-only">Abrir {project.title}</span>
          </a>
        ) : null}

        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover object-top scale-[1.03] backface-hidden will-change-transform transition-transform duration-700 group-hover/card:scale-105 motion-reduce:transition-none motion-reduce:group-hover/card:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          priority={priority}
        />
      </div>

      <div className="relative z-20 flex-1 flex flex-col p-5 md:p-6">
        <h3 className="text-xl md:text-2xl font-bold text-text-main mb-2 group-hover/card:text-accent transition-colors duration-300">
          {project.title}
        </h3>

        <p className="text-sm md:text-base text-text-muted leading-relaxed mb-2">
          {project.description}
        </p>

        <p className="text-sm font-medium text-accent leading-relaxed mb-4">{project.impact}</p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center justify-center px-3 py-1.5 rounded-full text-xs font-semibold bg-accent/10 text-accent border border-accent/20"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mt-auto pt-4 border-t border-accent/10">
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="flex-1 min-w-28 inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold rounded-xl border-2 border-accent/30 text-accent hover:bg-accent/10 transition-all duration-300 cursor-pointer"
          >
            Más detalle
          </button>

          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-24 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl border-2 border-text-muted/30 text-text-muted hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-300"
              aria-label={`Ver código de ${project.title} en GitHub`}
            >
              <Github width={16} />
              Código
            </a>
          ) : null}

          {project.production && project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-24 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl bg-accent hover:bg-accent-hover text-white transition-all duration-300"
              aria-label={`Ver demo de ${project.title}`}
            >
              <ExternalLink width={16} />
              Demo
            </a>
          ) : null}

          {!project.link && !(project.production && project.demo) ? (
            <p className="flex-1 text-center text-xs text-text-muted py-2.5">
              Repo privado · Disponible bajo petición
            </p>
          ) : null}
        </div>
      </div>
    </article>
  )
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const titleId = useId()

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  return createPortal(
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
        onClick={onClose}
        aria-label="Cerrar detalle del proyecto"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-secondary border border-accent/20 shadow-2xl p-5 sm:p-7"
      >
        <div className="relative aspect-16/10 overflow-hidden rounded-xl mb-5 bg-secondary">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 672px"
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/60 text-white shadow-lg backdrop-blur-sm ring-1 ring-white/25 hover:bg-black/80 transition-colors cursor-pointer"
            aria-label="Cerrar"
          >
            <Close />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-3">
          <h3 id={titleId} className="text-2xl font-bold text-text-main">
            {project.title}
          </h3>
          {project.production ? (
            <span className="inline-flex items-center rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-white">
              En producción
            </span>
          ) : null}
        </div>

        <p className="text-text-muted mb-3">{project.description}</p>
        <p className="text-sm font-medium text-accent mb-5">{project.impact}</p>

        <h4 className="text-sm font-semibold text-text-main mb-2">Detalle técnico</h4>
        <p className="text-sm text-text-muted leading-relaxed mb-5">{project.solutions}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center justify-center px-3 py-1.5 rounded-full text-xs font-semibold bg-accent/10 text-accent border border-accent/20"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl border-2 border-text-muted/30 text-text-muted hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-300"
            >
              <Github width={16} />
              Código
            </a>
          ) : null}

          {project.production && project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl bg-accent hover:bg-accent-hover text-white transition-all duration-300"
            >
              <ExternalLink width={16} />
              Demo
            </a>
          ) : null}

          {!project.link && !(project.production && project.demo) ? (
            <p className="text-xs text-text-muted py-2.5">Repo privado · Disponible bajo petición</p>
          ) : null}
        </div>
      </div>
    </div>,
    document.body
  )
}

export default function Projects() {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  useEffect(() => {
    if (!swiperInstance?.autoplay) return
    if (selectedProject) {
      swiperInstance.autoplay.stop()
      return
    }
    swiperInstance.autoplay.start()
  }, [selectedProject, swiperInstance])

  return (
    <section
      id="projects"
      className="relative py-16 md:py-24 lg:py-32 min-h-screen overflow-hidden scroll-mt-28"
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
              Productos en producción y piezas técnicas, con el problema y el stack a la vista.
            </p>
          </div>

          <div className="relative group/swiper md:px-14">
            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={16}
              slidesPerView={1}
              loop={PROJECTS.length > 3}
              speed={800}
              watchOverflow
              onSwiper={setSwiperInstance}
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
                640: {
                  slidesPerView: 1.2,
                  spaceBetween: 20
                },
                768: {
                  slidesPerView: 2,
                  spaceBetween: 24
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 28
                }
              }}
              className="projects-swiper pb-16!"
            >
              {PROJECTS.map((project, index) => (
                <SwiperSlide key={project.title} className="flex! h-auto! pb-4">
                  <ProjectCard
                    project={project}
                    priority={index < 3}
                    onOpenDetails={setSelectedProject}
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            <button
              type="button"
              onClick={() => swiperInstance?.slidePrev()}
              className="hidden md:flex absolute left-1.5 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-11 h-11 rounded-full bg-accent text-white border-2 border-accent shadow-lg shadow-accent/30 opacity-80 hover:opacity-100 hover:scale-110 transition-all duration-300"
              aria-label="Proyecto anterior"
            >
              <ArrowLeft width={22} />
            </button>
            <button
              type="button"
              onClick={() => swiperInstance?.slideNext()}
              className="hidden md:flex absolute right-1.5 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-11 h-11 rounded-full bg-accent text-white border-2 border-accent shadow-lg shadow-accent/30 opacity-80 hover:opacity-100 hover:scale-110 transition-all duration-300"
              aria-label="Proyecto siguiente"
            >
              <ArrowRight width={22} />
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

      {selectedProject ? (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      ) : null}
    </section>
  )
}
