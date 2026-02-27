import dynamic from 'next/dynamic'
import { Suspense } from 'react'
import Hero from '@/components/pages/Hero'
import IntroOverlay from '@/components/layout/intro-overlay'

// Lazy load components below the fold
const About = dynamic(() => import('@/components/pages/About'), {
  loading: () => (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
    </div>
  )
})

const Projects = dynamic(() => import('@/components/pages/Projects'), {
  loading: () => (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
    </div>
  )
})

const Contact = dynamic(() => import('@/components/pages/Contact'), {
  loading: () => (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
    </div>
  )
})

export default function Home() {
  return (
    <>
      <IntroOverlay />
      <main id="main-content">
        <Hero />
        <Suspense fallback={<div className="min-h-screen" />}>
          <About />
        </Suspense>
        <Suspense fallback={<div className="min-h-screen" />}>
          <Projects />
        </Suspense>
        <Suspense fallback={<div className="min-h-screen" />}>
          <Contact />
        </Suspense>
      </main>
    </>
  )
}
