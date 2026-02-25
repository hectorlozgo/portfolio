import { MouseEvent } from 'react'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import Socials from '@/components/ui/socials'

interface DesktopMenuProps {
  navLinks: { name: string; href: string; id: string }[]
  activeSection: string
}

export const DesktopMenu = ({ navLinks, activeSection }: DesktopMenuProps) => {
  const handleSectionNavigation = (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault()

    const targetSection = document.getElementById(sectionId)
    if (!targetSection) return

    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
  }

  return (
    <div className="hidden lg:flex items-center gap-8">
      {navLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          onClick={(event) => handleSectionNavigation(event, link.id)}
          className={`font-medium transition-colors ${
            activeSection === link.id ? 'text-cyan-400' : 'text-text-main hover:text-accent-hover'
          }`}
        >
          {link.name}
        </a>
      ))}
      <Socials />
      <ThemeToggle />
    </div>
  )
}
