import type { Metadata } from 'next'
import { lusitana, montserrat } from './fonts'
import { ThemeProvider } from '@/components/layout/theme-provider'
import './globals.css'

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
      <body
        className={`font-sans ${montserrat.variable} ${lusitana.variable} antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
