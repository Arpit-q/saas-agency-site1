import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: '--font-space-grotesk'
});

export const metadata: Metadata = {
  title: 'Nexus Digital | Premium SaaS Development Agency',
  description: 'We build high-converting SaaS products that scale. From MVP to enterprise, our team delivers exceptional digital experiences that drive growth.',
  keywords: ['SaaS development', 'web application', 'digital agency', 'software development', 'MVP development'],
  authors: [{ name: 'Nexus Digital' }],
  openGraph: {
    title: 'Nexus Digital | Premium SaaS Development Agency',
    description: 'We build high-converting SaaS products that scale.',
    type: 'website',
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: '#0f172a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
