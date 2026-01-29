import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// Fuentes optimizadas para legibilidad
const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter'
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-mono'
});

// Metadatos SEO optimizados
export const metadata: Metadata = {
  title: 'Universidad UISEK Ecuador - Educación Superior Internacional',
  description: 'Universidad Internacional SEK Ecuador. Ofrecemos programas de pregrado, posgrado e investigación con estándares WCAG 2.1 de accesibilidad web.',
  keywords: ['UISEK', 'universidad', 'Ecuador', 'educación internacional', 'accesibilidad', 'WCAG', 'pregrado', 'posgrado'],
  authors: [{ name: 'Universidad UISEK' }],
  generator: 'Next.js',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

// Viewport optimizado para accesibilidad
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5, // Permite zoom hasta 500% - WCAG 1.4.4
  userScalable: true, // Nunca deshabilitar zoom
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0b3d91' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
