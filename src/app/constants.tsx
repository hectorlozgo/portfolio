import { Github, Linkedin, Mail } from '@/icons'
import { SkillsKey } from '@/types/types'

export const SOCIALS_ITEMS = [
  {
    name: 'Github',
    href: 'https://github.com/hectorlozgo',
    label: 'Github',
    icon: <Github />,
    aria: 'Enlace a Github'
  },
  {
    name: 'Linkedin',
    href: 'https://www.linkedin.com/in/hectorlozgo/',
    label: 'Linkedin',
    icon: <Linkedin />,
    aria: 'Enlace a Linkedin'
  },
  {
    name: 'Email',
    href: 'mailto:hectorlozgo@gmail.com',
    label: 'Email',
    icon: <Mail />,
    aria: 'Enviar email'
  }
]

export const TIMELINE = [
  {
    year: new Date().getFullYear().toString(),
    text: 'Desarrollador Full Stack freelance',
    description:
      'Entrego webs y paneles a medida para clientes de fitness, estética y retail: landing pages orientadas a conversión, CMS para autonomía del cliente y dashboards de gestión operativa.'
  },
  {
    year: '2025',
    text: 'Profundización Full Stack (React, Node, cloud)',
    description:
      'Profundicé en TypeScript, React y Node.js con foco en arquitectura escalable: Docker, despliegues en AWS, colas con RabbitMQ, PostgreSQL/MongoDB y monitoreo con Sentry en proyectos reales de equipo.'
  },
  {
    year: '2022',
    text: 'Formación intensiva Full Stack',
    description:
      'Bases sólidas de ingeniería web: JavaScript/TypeScript, APIs REST, bases de datos y buenas prácticas de colaboración con Git. Punto de partida de mi carrera como desarrollador.'
  }
]

export const SKILLS_ITEMS: SkillsKey[] = [
  'JavaScript',
  'TypeScript',
  'React',
  'TailwindCSS',
  'Next.js',
  'Node.js',
  'Express',
  'MongoDB',
  'PostgreSQL'
]
export const SKILLS_TOOLS: SkillsKey[] = [
  'Git',
  'Github',
  'VS Code',
  'Postman',
  'Sentry',
  'Vercel',
  'RabbitMQ',
  'Docker',
  'Commitlint'
]

export const PROJECTS = [
  {
    title: 'Flowkan',
    description:
      'App de gestión de tareas en equipo (Kanban) con drag & drop, notificaciones en tiempo real y generación de tareas con IA.',
    impact: 'Arquitectura Full Stack con colas, IA y monitoreo en un producto colaborativo.',
    solutions:
      'Frontend en React y backend en Express con PostgreSQL. Docker para entornos reproducibles, OpenRouter para IA generativa, RabbitMQ para colas asíncronas y Sentry para errores en producción.',
    image: 'https://res.cloudinary.com/duyt3hkuw/image/upload/v1771708268/flowkan_c5u1rc.png',
    link: 'https://github.com/hectorlozgo/flowkan',
    demo: '',
    technologies: ['React', 'Express', 'PostgreSQL', 'Docker', 'RabbitMQ', 'Sentry'],
    production: false
  },
  {
    title: 'Jobtivo',
    description:
      'App de control de horas: actividades y tipos de hora configurables, tarifas, retención, SS estimada y exportación CSV/PDF.',
    impact:
      'Producto full-stack multi-usuario con aislamiento de datos por cuenta, validación en servidor y estimación de bruto/neto a partir de horas y tarifas.',
    solutions:
      'Next.js App Router, Prisma y PostgreSQL, Auth.js (email/contraseña y Google) y SWR con mutaciones optimistas. Calendario mes/semana/día, panel de liquidación orientativo, PWA y gestión de actividades y tarifas configurables por el usuario.',
    image:
      'https://res.cloudinary.com/duyt3hkuw/image/upload/v1787485964/6caf7e2f-927e-420d-9f3c-8cac418f6427.png',
    link: 'https://github.com/hectorlozgo/jobtivo',
    demo: 'https://jobtivo.vercel.app',
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Auth.js'],
    production: true
  },
  {
    title: 'Sergio Fuentes Trainer',
    description:
      'Web profesional para entrenador personal: servicios, testimonios y captación de clientes, con CMS editable.',
    impact: 'El cliente actualiza contenido sin depender de un desarrollador; web en producción.',
    solutions:
      'Landing con Next.js y TailwindCSS, SEO y conversión. Sanity CMS para que el cliente gestione servicios, testimonios y promociones sin conocimientos técnicos.',
    image: 'https://res.cloudinary.com/duyt3hkuw/image/upload/v1771528130/sft_r5ktdf.png',
    link: '',
    demo: 'https://sergiofuentes-trainer.vercel.app',
    technologies: ['Next.js', 'TypeScript', 'TailwindCSS', 'Sanity CMS'],
    production: true
  },
  {
    title: 'Dashboard SusNails',
    description:
      'Panel interno para gestionar citas, clientes y servicios de manicura a domicilio.',
    impact: 'CRUD completo con auth y datos en tiempo casi real para operación diaria.',
    solutions:
      'Dashboard con Next.js, PostgreSQL, Docker y TanStack Query para sincronizar estado con el backend. Autenticación segura y flujos CRUD de servicios, clientes y citas.',
    image: 'https://res.cloudinary.com/duyt3hkuw/image/upload/v1773446599/dashboard_iuhjjt.png',
    link: '',
    demo: '',
    technologies: [
      'Next.js',
      'TypeScript',
      'TailwindCSS',
      'TanStack Query',
      'PostgreSQL',
      'Docker'
    ],
    production: false
  },
  {
    title: 'Boilerplate MonoRepo',
    description:
      'Starter Full Stack en monorepo para arrancar proyectos con la misma base de tooling y estructura.',
    impact: 'Estandariza arranque de apps: menos setup, mismas convenciones de código y CI.',
    solutions:
      'Workspaces con Node.js, Express, React y TypeScript. Docker, Commitlint y configuración inicial para buenas prácticas desde el día uno.',
    image:
      'https://res.cloudinary.com/duyt3hkuw/image/upload/v1771714305/monorepo-starter_1_xpuum8.png',
    link: 'https://github.com/hectorlozgo/monorepo-starter',
    demo: '',
    technologies: ['Node.js', 'Express', 'React', 'TypeScript', 'Docker', 'Commitlint'],
    production: false
  }
]
