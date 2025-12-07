'use client'

import { useState, useEffect } from 'react'
import Navbar from './navbar'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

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
          scrolled
            ? 'bg-primary/30 backdrop-blur-md shadow-lg py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <Navbar />
      </div>
    </header>
  )
}
