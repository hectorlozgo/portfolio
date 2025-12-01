import { Github, Linkedin, Mail } from 'lucide-react'
/**
 *
 * TODO: Install a new lib for icons officials (Linkedin, Github, etc...)
 */
export default function Socials() {
  return (
    <div className="flex gap-6 justify-end">
      <a
        href="https://github.com/hectorlozgo"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enlace a Github"
        className="text-text-muted hover:text-accent transition-colors"
      >
        <Github size={20} />
      </a>
      <a
        href="https://www.linkedin.com/in/hectorlozgo/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enlace a Linkedin"
        className="text-text-muted hover:text-accent transition-colors"
      >
        <Linkedin size={20} />
      </a>
      <a
        href="mailto:hectorlozgo@gmail.com"
        className="text-text-muted hover:text-accent transition-colors"
        aria-label="Enviar email"
      >
        <Mail size={20} />
      </a>
    </div>
  )
}
