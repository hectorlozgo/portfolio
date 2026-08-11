import type { Metadata, Viewport } from 'next'
import { lusitana, montserrat } from './fonts'
import { ThemeProvider } from '@/components/layout/theme-provider'
import { TooltipProvider } from '@/components/ui/tooltip'
import Header from '@/components/ui/header'
import Background from '@/components/layout/background'
import Footer from '@/components/ui/footer'
import './globals.css'

export const siteUrl = 'https://hectorlozgo.dev'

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
    default: 'Héctor Lozano - Desarrollador Full Stack React, Node.js',
    template: '%s | Héctor Lozano'
  },
  description:
    'Desarrollador Full Stack (React, Next.js, Node.js, TypeScript). Proyectos en producción, dashboards y APIs. Madrid / remoto. Abierto a oportunidades.',
  keywords: [
    'Héctor Lozano',
    'Hector Lozano',
    'Full Stack Developer',
    'Portfolio',
    'Desarrollador Full Stack',
    'Desarrollo Frontend',
    'Desarrollo Backend',
    'JavaScript',
    'TypeScript',
    'Node.js',
    'React',
    'Next.js',
    'TailwindCSS',
    'Express.js',
    'REST API',
    'MongoDB',
    'PostgreSQL',
    'Docker',
    'Vercel',
    'Sanity CMS',
    'RabbitMQ',
    'Sentry',
    'Madrid',
    'Remoto'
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
    title: 'Héctor Lozano - Desarrollador Full Stack React, Node.js',
    description:
      'Desarrollador Full Stack (React, Next.js, Node.js, TypeScript). Proyectos en producción, dashboards y APIs. Madrid / remoto.',
    url: siteUrl,
    siteName: 'Héctor Lozano - Portfolio',
    images: [
      {
        url: `${siteUrl}/images/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'Héctor Lozano - Desarrollador Full Stack React, Node.js'
      }
    ],
    locale: 'es_ES',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Héctor Lozano - Desarrollador Full Stack React, Node.js',
    description:
      'Desarrollador Full Stack (React, Next.js, Node.js, TypeScript). Proyectos en producción, dashboards y APIs. Madrid / remoto.',
    images: [`${siteUrl}/images/og-image.png`],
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
  manifest: '/manifest.json'
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`font-sans ${montserrat.variable} ${lusitana.variable} antialiased`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-6 focus:py-3 focus:bg-accent focus:text-white focus:rounded-lg focus:shadow-lg focus:outline-none"
        >
          Saltar al contenido principal
        </a>
        <TooltipProvider delayDuration={200}>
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
