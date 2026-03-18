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
    text: 'Desarrollador Web Freelance especializado en Soluciones de Negocio.',
    description:
      'Lidero la digitalización de servicios profesionales (fitness, estética y retail) mediante el desarrollo de landing pages de alta conversión y plataformas personalizadas que optimizan la captación de clientes.'
  },
  {
    year: '2025',
    text: 'Especialización Senior en Ecosistema Full Stack Moderno.',
    description:
      'Perfeccioné la arquitectura de aplicaciones escalables utilizando TypeScript, React y Node.js. Implementé flujos de trabajo avanzados con Docker, despliegues en AWS, microservicios con RabbitMQ y gestión de bases de datos relacionales y NoSQL.'
  },
  {
    year: '2022',
    text: 'Inmersión en Desarrollo Full Stack y Fundamentos de Ingeniería.',
    description:
      'Inicié mi trayectoria técnica dominando los pilares del desarrollo web. Este periodo marcó la transición hacia la resolución de problemas complejos mediante código, sentando las bases de mi lógica de programación actual.'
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
    title: 'Sergio Fuentes Trainer',
    description:
      'Freelance Website para entrenador personal Sergio Fuentes, con información sobre servicios, testimonios y contacto.',
    solutions:
      'Creación de una landing page personalizada con Next.js y TailwindCSS, optimizada para SEO y conversiones. Integración de Sanity CMS para gestión de contenido dinámico, permitiendo al cliente actualizar fácilmente servicios, testimonios y promociones sin necesidad de conocimientos técnicos.',
    image: 'https://res.cloudinary.com/duyt3hkuw/image/upload/v1771528130/sft_r5ktdf.png',
    link: 'https://github.com/hectorlozgo',
    demo: 'https://sergiofuentes-trainer.vercel.app',
    technologies: ['Next.js', 'TypeScript', 'TailwindCSS', 'Sanity CMS'],
    production: true
  },
  {
    title: 'Flowkan',
    description:
      'Colaboración en equipo para el desarrollo de una aplicación de gestión de tareas con drag & drop, notificaciones en tiempo real y generación de tareas con IA.',
    solutions:
      'Implementación de una arquitectura Full Stack con React en el frontend y Express en el backend. Integración de PostgreSQL para almacenamiento de datos, Docker para contenedorización, Openrouter para modelos de IA generativa de tareas y RabbitMQ para gestión de colas de tareas. Implementación de Sentry para monitoreo de errores y optimización del rendimiento.',
    image: 'https://res.cloudinary.com/duyt3hkuw/image/upload/v1771708268/flowkan_c5u1rc.png',
    link: 'https://github.com/Flowkan/flowkan',
    demo: '',
    technologies: ['API REST', 'React', 'Express', 'PostgreSQL', 'Docker', 'Sentry', 'RabbitMQ'],
    production: false
  },
  {
    title: 'Dashboard SusNails',
    description:
      'Dashboard de gestión de citas, para servicios de manicura profesional a domicilio. Porque para lucir unas uñas perfectas no hay que salir de casa.',
    solutions:
      'Desarrollo de un dashboard personalizado con Next.js y TailwindCSS, optimizado para la gestión eficiente de citas y clientes. Integración de PostgreSQL para almacenamiento de datos, Docker para contenedorización y TanStack Query para manejo eficiente del estado y sincronización con el backend. Implementación de autenticación segura y funcionalidades CRUD para la gestión de servicios, clientes y citas.',
    image: 'https://res.cloudinary.com/duyt3hkuw/image/upload/v1773446599/dashboard_iuhjjt.png',
    link: 'https://github.com/hectorlozgo',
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
      'Template para proyectos Full Stack, con configuración inicial de tecnologías y herramientas comunes.',
    solutions:
      'Creación de un boilerplate MonoRepo para proyectos Full Stack, con configuración inicial de tecnologías y herramientas comunes, facilitando el inicio rápido de nuevos proyectos y la estandarización de buenas prácticas.',
    image:
      'https://res.cloudinary.com/duyt3hkuw/image/upload/v1771714305/monorepo-starter_1_xpuum8.png',
    link: 'https://github.com/hectorlozgo/monorepo-starter',
    demo: '',
    technologies: ['Node.js', 'Express', 'React', 'TypeScript', 'Docker', 'Commitlint'],
    production: false
  },
  {
    title: 'Nodepop',
    description:
      'SPA de tipo e-commerce para la venta de productos, con funcionalidades de búsqueda, filtrado, autenticación y gestión de usuarios.',
    solutions:
      'Desarrollo de una SPA de e-commerce con React y Redux, integrando funcionalidades de búsqueda, filtrado, autenticación y gestión de usuarios. Implementación de Docker para contenedorización y TailwindCSS para un diseño responsivo y moderno.',
    image: 'https://picsum.photos/600/400?text=Nodepop',
    link: 'https://github.com/hectorlozgo/nodepop-react-redux',
    demo: '',
    technologies: ['React', 'TailwindCSS', 'API REST', 'Docker', 'Redux'],
    production: false
  }
]
