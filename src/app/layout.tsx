import type { Metadata, Viewport } from 'next'
import { lusitana, montserrat } from './fonts'
import { ThemeProvider } from '@/components/layout/theme-provider'
import { TooltipProvider } from '@/components/ui/tooltip'
import IntroOverlay from '@/components/layout/intro-overlay'
import Header from '@/components/ui/header'
import Background from '@/components/layout/background'
import Footer from '@/components/ui/footer'
import './globals.css'

const siteUrl = 'https://hectorlozgo.dev'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' }
  ]
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Héctor Lozano - Full Stack Developer',
    template: '%s | Héctor Lozano'
  },
  description:
    'Portfolio de Héctor Lozano, desarrollador full stack con experiencia en webs usando tecnologías como TypeScript, React, Next, Node, entre otras.',
  keywords: [
    'Héctor Lozano',
    'Portfolio',
    'Desarrollo Frontend',
    'Desarrollo Backend',
    'Desarrollador Full Stack',
    'Desarrollo de Software',
    'Desarrollo de Aplicaciones',
    'Desarrollo de Sitios Web',
    'Desarrollo de Aplicaciones Web',
    'Desarrollo de Aplicaciones Móviles',
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'Desarrollo Web',
    'MERN Stack',
    'PERN Stack',
    'Programación',
    'Tecnologías Web',
    'Redux',
    'GraphQL',
    'REST API',
    'MongoDB',
    'PostgreSQL',
    'Express.js',
    'CSS',
    'HTML',
    'Git',
    'Vercel',
    'Docker'
  ],
  authors: [{ name: 'Héctor Lozano', url: siteUrl }],
  creator: 'Héctor Lozano',
  publisher: 'Héctor Lozano',
  formatDetection: {
    email: false,
    address: false,
    telephone: false
  },
  alternates: {
    canonical: siteUrl
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  openGraph: {
    title: 'Héctor Lozano - Full Stack Developer',
    description:
      'Portfolio de Héctor Lozano, desarrollador full stack con experiencia en desarrollo web usando tecnologías modernas como TypeScript, React, Next.js, Node.js y más.',
    url: siteUrl,
    siteName: 'Héctor Lozano Portfolio',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Héctor Lozano - Full Stack Developer Portfolio'
      }
    ],
    locale: 'es_ES',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Héctor Lozano - Full Stack Developer',
    description:
      'Portfolio de Héctor Lozano, desarrollador full stack con experiencia en desarrollo web usando tecnologías modernas.',
    images: ['/images/og-image.png'],
    creator: '@hectorlozgo'
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' }
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    other: [
      { rel: 'icon', url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { rel: 'icon', url: '/icon-512.png', sizes: '512x512', type: 'image/png' }
    ]
  },
  manifest: '/manifest.json',
  verification: {
    google: '8Neta87Cgp80hMGkZQSazt55WlvGlAuhDPDQq5NnRtc'
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`font-sans ${montserrat.variable} ${lusitana.variable} antialiased`}>
        <TooltipProvider delayDuration={200}>
          <IntroOverlay />
          <ThemeProvider>
            <Background />
            <Header />
            {children}
            <Footer />
          </ThemeProvider>
        </TooltipProvider>
      </body>
    </html>
  )
}
