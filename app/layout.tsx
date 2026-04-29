import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair'
})

export const metadata: Metadata = {
  title: 'WordVerse | AI-Powered Storytelling',
  description: 'Transform any word into a beautiful, personalized story. Experience the magic of AI-powered storytelling with stunning narratives crafted just for you.',
  keywords: ['AI storytelling', 'story generator', 'creative writing', 'personalized stories', 'narrative AI'],
  authors: [{ name: 'WordVerse' }],
  openGraph: {
    title: 'WordVerse | AI-Powered Storytelling',
    description: 'Transform any word into a beautiful, personalized story.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a12',
  width: 'device-width',
  initialScale: 1,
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
