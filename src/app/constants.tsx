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
