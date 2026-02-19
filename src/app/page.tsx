import About from '@/components/pages/About'
import Contact from '@/components/pages/Contact'
import Hero from '@/components/pages/Hero'
import Projects from '@/components/pages/Projects'

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Contact />
    </main>
  )
}
