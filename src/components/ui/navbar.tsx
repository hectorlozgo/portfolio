'use client'

import { useState } from 'react'
import { useActiveSection } from '@/hooks/use-active-section'
import { NAV_LINKS } from './navbar/navigation-data'
import { Logo } from './navbar/logo'
import { DesktopMenu } from './navbar/desktop-menu'
import { MenuToggle } from './navbar/menu-toggle'
import { MobileMenu } from './navbar/mobile-menu'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const activeSection = useActiveSection(NAV_LINKS.map((link) => link.id))

  return (
    <nav className="w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <Logo />

        <DesktopMenu navLinks={NAV_LINKS} activeSection={activeSection} />

        <MenuToggle isOpen={isOpen} setIsOpen={setIsOpen} />
      </div>

      <MobileMenu
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        navLinks={NAV_LINKS}
        activeSection={activeSection}
      />
    </nav>
  )
}
