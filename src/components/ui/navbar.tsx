'use client'

import { useState, useEffect } from 'react'
import { Close, Code, Menu } from '@/icons'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import Socials from './socials'
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'contact']

    // Navbar background logic (scroll)
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)

    // Observer para detectar sección activa
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        root: null,
        threshold: 0.3 // El navbar cambia de sección antes (mejor UX)
      }
    )

    sections.forEach((section) => {
      const element = document.getElementById(section)
      if (element) observer.observe(element)
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      sections.forEach((section) => {
        const element = document.getElementById(section)
        if (element) observer.unobserve(element)
      })
    }
  }, [])

  const navLinks = [
    { name: 'Inicio', href: '#home', id: 'home' },
    { name: 'Sobre mí', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Proyectos', href: '#projects', id: 'projects' },
    { name: 'Contacto', href: '#contact', id: 'contact' }
  ]

  return (
    <header>
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-primary/30 backdrop-blur-md shadow-lg py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <Tooltip>
            <TooltipTrigger>
              <a
                href="#"
                className="flex items-center gap-2 text-2xl font-bold font-heading text-text-main"
              >
                <Code className="text-accent" width={32} />
                <h1>
                  hectorlozgo.<span className="text-accent">dev</span>
                </h1>
              </a>
            </TooltipTrigger>
            <TooltipContent>
              <p>Inicio</p>
            </TooltipContent>
          </Tooltip>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-medium transition-colors ${
                  activeSection === link.id
                    ? 'text-cyan-400'
                    : 'text-text-main hover:text-accent-hover'
                }`}
              >
                {link.name}
              </a>
            ))}
            <Socials />
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-8">
            <ThemeToggle />

            <button
              className="text-text-main hover:text-accent transition-colors"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <Close width={24} /> : <Menu width={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-secondary border-t border-slate-800 shadow-xl">
            <div className="flex flex-col p-4 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`font-medium py-2 px-4 rounded-lg transition-colors ${
                    activeSection === link.id
                      ? 'bg-primary text-accent'
                      : 'text-text-muted hover:text-accent hover:bg-primary'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <Socials />
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar
