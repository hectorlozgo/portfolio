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
  title: 'Héctor Lozano - Full Stack Developer',
  description:
    'Portfolio de Héctor Lozano, desarrollador full stack con experiencia en webs usando tecnologías como TypeScript, React, Next, Node, entre otras.',
  openGraph: {
    title: 'Portfolio de Héctor Lozano',
    description:
      'Portfolio de Héctor Lozano, desarrollador full stack con experiencia en webs usando tecnologías como TypeScript, React, Next, Node, entre otras.',
    url: 'https://hectorlozgo.vercel.app',
    siteName: 'hectorlozgo.vercel.app',
    images: [
      {
        url: 'https://hectorlozgo.vercel.app/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Héctor Lozano Portfolio'
      }
    ],
    locale: 'es_ES',
    type: 'website'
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
