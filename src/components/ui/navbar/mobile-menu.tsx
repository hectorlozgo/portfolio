import Link from 'next/link'
import { MouseEvent } from 'react'
import Socials from '@/components/ui/socials'

interface MobileMenuProps {
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
  navLinks: { name: string; href: string; id: string }[]
  activeSection: string
}

export const MobileMenu = ({ isOpen, setIsOpen, navLinks, activeSection }: MobileMenuProps) => {
  const handleSectionNavigation = (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault()

    const targetSection = document.getElementById(sectionId)
    if (!targetSection) return

    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
    setIsOpen(false)
  }

  if (!isOpen) return null

  return (
    <div className="lg:hidden absolute top-full left-0 w-full bg-secondary border-t border-slate-800 shadow-xl">
      <div className="flex flex-col p-4 space-y-4">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className={`font-medium py-2 px-4 rounded-lg transition-colors ${
              activeSection === link.id
                ? 'bg-primary text-accent'
                : 'text-text-muted hover:text-accent hover:bg-primary'
            }`}
            onClick={(event) => handleSectionNavigation(event, link.id)}
          >
            {link.name}
          </Link>
        ))}
        <Socials />
      </div>
    </div>
  )
}
