import { Github, Linkedin, Mail } from '@/icons'
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip'

export default function Socials() {
  return (
    <div className="flex gap-6 justify-end">
      <Tooltip>
        <TooltipTrigger asChild>
          <a
            href="https://github.com/hectorlozgo"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enlace a Github"
            className="text-text-muted hover:text-accent transition-colors"
          >
            <Github />
          </a>
        </TooltipTrigger>
        <TooltipContent>
          <p>Github</p>
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <a
            href="https://www.linkedin.com/in/hectorlozgo/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enlace a Linkedin"
            className="text-text-muted hover:text-accent transition-colors"
          >
            <Linkedin />
          </a>
        </TooltipTrigger>
        <TooltipContent>
          <p>Linkedin</p>
        </TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <a
            href="mailto:hectorlozgo@gmail.com"
            className="text-text-muted hover:text-accent transition-colors"
            aria-label="Enviar email"
          >
            <Mail />
          </a>
        </TooltipTrigger>
        <TooltipContent>
          <p>Enviar email</p>
        </TooltipContent>
      </Tooltip>
    </div>
  )
}
