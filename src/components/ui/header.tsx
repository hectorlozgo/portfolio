'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Navbar from '@/components/ui/navbar'
import Socials from '@/components/ui/socials'
import { Logo } from './navbar/logo'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    // Check initial scroll
    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <header>
      <div
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-primary/30 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'
        }`}
      >
        {isHome ? (
          <Navbar />
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <Logo />
            <div>
              <Socials />
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
