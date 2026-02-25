'use client'

import { useMemo, useState } from 'react'
import { useActiveSection } from '@/hooks/use-active-section'
import { NAV_LINKS } from '@/components/ui/navbar/navigation-data'
import { Logo } from '@/components/ui/navbar/logo'
import { DesktopMenu } from '@/components/ui/navbar/desktop-menu'
import { MenuToggle } from '@/components/ui/navbar/menu-toggle'
import { MobileMenu } from '@/components/ui/navbar/mobile-menu'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const sectionIds = useMemo(() => NAV_LINKS.map((link) => link.id), [])
  const observedSection = useActiveSection(sectionIds)
  const activeSection = observedSection || sectionIds[0]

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
