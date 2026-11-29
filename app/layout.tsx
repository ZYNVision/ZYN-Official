import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter_Tight, Syne } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-syne',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'ZYN — The Future Is Gold',
    template: '%s · ZYN',
  },
  description:
    'ZYN is an independent conceptual project exploring blockchain technology, digital infrastructure, and community-driven innovation.',
  keywords: ['ZYN', 'blockchain', 'conceptual project', 'digital infrastructure', 'whitepaper'],
  openGraph: {
    title: 'ZYN — The Future Is Gold',
    description: 'A new vision for digital technology. Built around transparency, innovation, and a community-driven future.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ZYN — The Future Is Gold',
    description: 'A conceptual blockchain technology project.',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#080808',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${interTight.variable} ${syne.variable} bg-ink`}>
      <body className="antialiased">{children}</body>
    </html>
  )
}
