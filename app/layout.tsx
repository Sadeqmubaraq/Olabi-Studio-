import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// Inter for body text - clean, modern sans-serif
const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

// Playfair Display for headings - elegant serif
const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'OLABI Studio | Cinematic Photography & Videography',
    template: '%s | OLABI Studio'
  },
  description: 'Premium photography and videography studio specializing in cinematic portraits, fashion, events, and creative storytelling. Transform your vision into timeless art.',
  keywords: ['photography', 'videography', 'cinematic', 'portrait', 'fashion', 'events', 'wedding', 'creative studio'],
  authors: [{ name: 'OLABI Studio' }],
  creator: 'OLABI Studio',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'OLABI Studio',
    title: 'OLABI Studio | Cinematic Photography & Videography',
    description: 'Premium photography and videography studio specializing in cinematic portraits, fashion, events, and creative storytelling.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OLABI Studio | Cinematic Photography & Videography',
    description: 'Premium photography and videography studio specializing in cinematic portraits, fashion, events, and creative storytelling.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
