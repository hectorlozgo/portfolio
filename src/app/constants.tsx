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
      'Website entrenador personal Sergio Fuentes, con información sobre servicios, testimonios y contacto.',
    image: 'https://res.cloudinary.com/duyt3hkuw/image/upload/v1771528130/sft_r5ktdf.png',
    link: 'https://github.com/hectorlozgo',
    demo: 'https://sergiofuentes-trainer.vercel.app',
    technologies: ['Next.js', 'TypeScript', 'TailwindCSS', 'Sanity CMS']
  },
  {
    title: 'Flowkan',
    description:
      'Aplicación de gestión de tareas con drag & drop, notificaciones en tiempo real, colaboración en equipo y generación de tareas con IA.',
    image: 'https://picsum.photos/600/400?text=Flowkan',
    link: 'https://github.com/hectorlozgo/flowkan',
    demo: '',
    technologies: ['API REST', 'React', 'Express', 'PostgreSQL', 'Docker', 'Sentry', 'RabbitMQ']
  },
  {
    title: 'Nodepop',
    description:
      'SPA de tipo e-commerce para la venta de productos, con funcionalidades de búsqueda, filtrado, autenticación y gestión de usuarios.',
    image: 'https://picsum.photos/600/400?text=Nodepop',
    link: 'https://github.com/hectorlozgo',
    demo: '',
    technologies: ['React', 'TailwindCSS', 'API REST', 'Docker', 'Redux']
  },
  {
    title: 'Boilerplate Full Stack',
    description:
      'Boilerplate para proyectos Full Stack, con configuración inicial de tecnologías y herramientas comunes.',
    image: 'https://picsum.photos/600/400?text=Boilerplate+Full+Stack',
    link: 'https://github.com/hectorlozgo',
    demo: '',
    technologies: ['Node.js', 'Express', 'React', 'TypeScript', 'Docker', 'Commitlint']
  }
]
