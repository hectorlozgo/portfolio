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
    text: 'Actualmente trabajando en proyectos personales y colaborativos. Aprendiendo nuevas tecnologías.'
  },
  {
    year: '2025',
    text: 'Bootcamp de Desarrollo Full Stack Web, tecnologías.'
  },
  {
    year: '2023',
    text: 'Seguí mi camino autodidacta, aprendiendo sobre buenas prácticas y otros lenguajes como Python.'
  },
  {
    year: '2022',
    text: 'Bootcamp Aprende a programar desde cero Full Stack.'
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
    image: 'https://picsum.photos/600/400?text=Nodepop',
    link: 'https://github.com/hectorlozgo/nodepop-react-redux',
    demo: '',
    technologies: ['React', 'TailwindCSS', 'API REST', 'Docker', 'Redux'],
    production: false
  }
]
