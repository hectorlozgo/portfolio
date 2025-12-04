import type { Metadata } from 'next'
import { lusitana, montserrat } from './fonts'
import { ThemeProvider } from '@/components/layout/theme-provider'
import './globals.css'
import Footer from '@/components/ui/footer'
import Navbar from '@/components/ui/navbar'
import { TooltipProvider } from '@/components/ui/tooltip'

export const metadata: Metadata = {
  title: 'Hector Lozano - Full Stack Developer',
  description:
    'Portfolio de Hector Lozano, desarrollador full stack con experiencia en crear webs haciendo uso de TypeScript, React, Next, Node, entre otras tecnologías.'
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <TooltipProvider delayDuration={200}>
        <body
          className={`font-sans ${montserrat.variable} ${lusitana.variable} antialiased`}
        >
          <ThemeProvider>
            <Navbar />
            {children}
            <Footer />
          </ThemeProvider>
        </body>
      </TooltipProvider>
    </html>
  )
}
