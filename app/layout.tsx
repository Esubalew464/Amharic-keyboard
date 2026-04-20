import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import { Noto_Sans_Ethiopic } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
})

const notoSansEthiopic = Noto_Sans_Ethiopic({
  subsets: ['ethiopic'],
  variable: '--font-ethiopic',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Amharic Keyboard — የአማርኛ ፊደል',
  description: 'Type Amharic (Ethiopic/Ge\'ez) script with a virtual keyboard and AI-powered translation assistant. Supports all fidel characters, numbers, and punctuation.',
  generator: 'v0.app',
  keywords: ['Amharic', 'Ethiopian', 'Ge\'ez', 'Fidel', 'keyboard', 'translation', 'አማርኛ'],
}

export const viewport: Viewport = {
  themeColor: '#8b1a1a',
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${notoSansEthiopic.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
