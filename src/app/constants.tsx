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
    text: 'Desarrollador Full Stack independiente',
    description:
      'Creación independiente de aplicaciones web modernas para problemas reales: landings, dashboards de gestión de negocio, registro de horas y liquidación, entre otras.'
  },
  {
    year: '2025',
    text: 'Desarrollo Web Full Stack (React, Next.js, TypeScript, Node.js, PostgreSQL, MongoDB, Docker, RabbitMQ, Sentry)',
    description:
      'Profundicé en TypeScript, React y Node.js con foco en arquitectura escalable: Docker, despliegues en AWS, colas con RabbitMQ, PostgreSQL/MongoDB y monitoreo con Sentry en proyectos reales de equipo.'
  },
  {
    year: '2022',
    text: 'Formación intensiva desde cero en Desarrollo Full Stack',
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
    title: 'Jobtivo',
    description: 'App de control de horas y liquidación para autónomos.',
    impact: 'Multi-usuario, datos aislados por cuenta y estimación de bruto/neto.',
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
    description: 'Web para entrenador personal: servicios, testimonios y captación.',
    impact: 'El cliente actualiza el contenido sin depender de un desarrollador.',
    solutions:
      'Landing con Next.js y TailwindCSS, SEO y conversión. Sanity CMS para que el cliente gestione servicios, testimonios y promociones sin conocimientos técnicos.',
    image: 'https://res.cloudinary.com/duyt3hkuw/image/upload/v1771528130/sft_r5ktdf.png',
    link: '',
    demo: 'https://sergiofuentes-trainer.vercel.app',
    technologies: ['Next.js', 'TypeScript', 'TailwindCSS', 'Sanity CMS'],
    production: true
  },
  {
    title: 'Flowkan',
    description: 'Kanban de equipo con drag & drop, tiempo real e IA.',
    impact: 'Tablero colaborativo con notificaciones y tareas generadas por IA.',
    solutions:
      'Frontend en React y backend en Express con PostgreSQL. Docker para entornos reproducibles, OpenRouter para IA generativa, RabbitMQ para colas asíncronas y Sentry para errores en producción.',
    image: 'https://res.cloudinary.com/duyt3hkuw/image/upload/v1771708268/flowkan_c5u1rc.png',
    link: 'https://github.com/hectorlozgo/flowkan',
    demo: '',
    technologies: ['React', 'Express', 'PostgreSQL', 'Docker', 'RabbitMQ', 'Sentry'],
    production: false
  },
  {
    title: 'Dashboard SusNails',
    description: 'Panel interno de citas, clientes y servicios a domicilio.',
    impact: 'Operación diaria con autenticación y datos casi en tiempo real.',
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
    description: 'Starter Full Stack en monorepo para arrancar proyectos.',
    impact: 'Menos setup, mismas convenciones de código y CI.',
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
