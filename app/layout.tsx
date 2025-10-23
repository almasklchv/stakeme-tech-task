import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geist = Geist({ 
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-geist-sans'
})

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-geist-mono'
})

export const metadata: Metadata = {
  title: 'Node Data Center Dashboard',
  description: 'Real-time blockchain network monitoring dashboard showing node distribution and network status',
  keywords: ['blockchain', 'nodes', 'network', 'monitoring', 'dashboard', 'cosmos', 'evm'],
  authors: [{ name: 'StakeMe' }],
  robots: 'index, follow',
  openGraph: {
    title: 'Node Data Center Dashboard',
    description: 'Real-time blockchain network monitoring dashboard',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
