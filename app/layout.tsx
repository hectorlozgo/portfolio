import type { Metadata } from 'next'
import { lusitanaSerif, montserratSans } from './fonts'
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
    <html lang="en">
      <body
        className={`bg-background text-foreground font-sans ${montserratSans.variable} ${lusitanaSerif.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
