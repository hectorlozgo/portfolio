import type { Metadata } from 'next'
import { lusitana, montserrat } from './fonts'
import { ThemeProvider } from '@/components/layout/theme-provider'
import { TooltipProvider } from '@/components/ui/tooltip'
import IntroOverlay from '@/components/layout/intro-overlay'
import Header from '@/components/ui/header'
import Background from '@/components/layout/background'
import Footer from '@/components/ui/footer'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hector Lozano - Full Stack Developer',
  description:
    'Portfolio de Hector Lozano, desarrollador full stack con experiencia en webs usando tecnologías como TypeScript, React, Next, Node, entre otras.',
  openGraph: {
    title: 'Portfolio de Hector Lozano',
    description:
      'Portfolio de Hector Lozano, desarrollador full stack con experiencia en webs usando tecnologías como TypeScript, React, Next, Node, entre otras.'
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <TooltipProvider delayDuration={200}>
        <body className={`font-sans ${montserrat.variable} ${lusitana.variable} antialiased`}>
          <IntroOverlay />
          <ThemeProvider>
            <Background />
            <Header />
            {children}
            <Footer />
          </ThemeProvider>
        </body>
      </TooltipProvider>
    </html>
  )
}
