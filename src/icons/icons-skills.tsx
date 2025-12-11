import { Icon } from '@iconify/react'
import type { IconProps } from '@iconify/react'

type IconWithoutName = Omit<IconProps, 'icon'>

// Skills
export const JavaScriptIcon = (props: IconWithoutName) => (
  <Icon icon="devicon:javascript" {...props} />
)
export const TypeScriptIcon = (props: IconWithoutName) => (
  <Icon icon="devicon:typescript" {...props} />
)
export const ReactIcon = (props: IconWithoutName) => (
  <Icon icon="logos:react" {...props} />
)
export const NextIcon = (props: IconWithoutName) => (
  <Icon icon="devicon:nextjs" {...props} />
)
export const TailwindCSSIcon = (props: IconWithoutName) => (
  <Icon icon="logos:tailwindcss-icon" {...props} />
)
export const NodeIcon = (props: IconWithoutName) => (
  <Icon icon="logos:nodejs-icon" {...props} />
)
export const ExpressIcon = (props: IconWithoutName) => (
  <Icon icon="devicon:express" {...props} />
)
export const MongoIcon = (props: IconWithoutName) => (
  <Icon icon="devicon:mongodb" {...props} />
)
export const PostgreSQLIcon = (props: IconWithoutName) => (
  <Icon icon="devicon:postgresql" {...props} />
)
// export const AstroIcon = (props: IconWithoutName) => (
//   <Icon icon="devicon:astro" {...props} />
// )
// export const ReduxIcon = (props: IconWithoutName) => (
//   <Icon icon="devicon:redux" {...props} />
// )
// export const PythonIcon = (props: IconWithoutName) => (
//   <Icon icon="devicon:python" {...props} />
// )
// export const JWTIcon = (props: IconWithoutName) => (
//   <Icon icon="logos:jwt-icon" {...props} />
// )
// export const PrismaIcon = (props: IconWithoutName) => (
//   <Icon icon="devicon:prisma" {...props} />
// )

// Tools
export const GitIcon = (props: IconWithoutName) => (
  <Icon icon="devicon:git" {...props} />
)
export const GithubIcon = (props: IconWithoutName) => (
  <Icon icon="bi:github" {...props} />
)
export const PostmanIcon = (props: IconWithoutName) => (
  <Icon icon="devicon:postman" {...props} />
)
export const DockerIcon = (props: IconWithoutName) => (
  <Icon icon="devicon:docker" {...props} />
)
export const VSCodeIcon = (props: IconWithoutName) => (
  <Icon icon="devicon:vscode" {...props} />
)
export const SentryIcon = (props: IconWithoutName) => (
  <Icon icon="skill-icons:sentry" {...props} />
)
export const CommitlintIcon = (props: IconWithoutName) => (
  <Icon icon="material-icon-theme:commitlint" {...props} />
)
export const VercelIcon = (props: IconWithoutName) => (
  <Icon icon="simple-icons:vercel" {...props} />
)
export const RabbitMQIcon = (props: IconWithoutName) => (
  <Icon icon="devicon:rabbitmq" {...props} />
)

export const iconsMap = {
  JavaScript: JavaScriptIcon,
  TailwindCSS: TailwindCSSIcon,
  React: ReactIcon,
  'Next.js': NextIcon,
  TypeScript: TypeScriptIcon,
  'Node.js': NodeIcon,
  Express: ExpressIcon,
  MongoDB: MongoIcon,
  PostgreSQL: PostgreSQLIcon,
  Git: GitIcon,
  Github: GithubIcon,
  'VS Code': VSCodeIcon,
  Postman: PostmanIcon,
  Docker: DockerIcon,
  Sentry: SentryIcon,
  Commitlint: CommitlintIcon,
  Vercel: VercelIcon,
  RabbitMQ: RabbitMQIcon
  // Astro: AstroIcon,
  // Redux: ReduxIcon,
  // 'Prisma ORM': PrismaIcon,
  // Python: PythonIcon,
  // JWT: JWTIcon,
} as const
