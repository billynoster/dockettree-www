import type { Metadata } from 'next'
import { Inter, Manrope } from 'next/font/google'

import { JsonLd } from '@/components/marketing/JsonLd'
import { SITE_DESCRIPTION, SITE_URL } from '@/lib/site'

import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Docket Tree | Vendor Readiness Software for Property Operations',
  description: SITE_DESCRIPTION,
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  openGraph: {
    title: 'Docket Tree | Vendor readiness, in one place.',
    description:
      'Track documents, expirations, and next steps across every property. Everything connected. Nothing lost.',
    url: SITE_URL,
    siteName: 'Docket Tree',
    images: [
      {
        url: '/share/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Docket Tree — Vendor readiness, in one place.',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Docket Tree | Vendor readiness, in one place.',
    description:
      'Track documents, expirations, and next steps across every property. Everything connected. Nothing lost.',
    images: ['/share/og-default.png'],
  },
  alternates: {
    canonical: SITE_URL,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full overflow-x-clip antialiased`}
    >
      <body className="min-h-full overflow-x-clip bg-ivory font-sans text-charcoal">
        <JsonLd />
        {children}
      </body>
    </html>
  )
}
