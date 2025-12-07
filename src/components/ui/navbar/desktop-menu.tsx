import Link from 'next/link'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import Socials from '../socials'

interface DesktopMenuProps {
  navLinks: { name: string; href: string; id: string }[]
  activeSection: string
}

export const DesktopMenu = ({ navLinks, activeSection }: DesktopMenuProps) => {
  return (
    <div className="hidden lg:flex items-center gap-8">
      {navLinks.map((link) => (
        <Link
          key={link.name}
          href={link.href}
          className={`font-medium transition-colors ${
            activeSection === link.id
              ? 'text-cyan-400'
              : 'text-text-main hover:text-accent-hover'
          }`}
        >
          {link.name}
        </Link>
      ))}
      <Socials />
      <ThemeToggle />
    </div>
  )
}
