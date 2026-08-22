import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { SITE_CONFIG } from '@/lib/config'

// axes: ['opsz'] pulls in Inter's optical-size axis (Google's variable Inter
// only ships 'wght' by default), which is what lets the .heading-* utilities
// in globals.css render as "Inter Display" via font-variation-settings.
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  axes: ['opsz'],
})

export const metadata: Metadata = {
  title: 'Novo Trade | Trade Marketing Inteligente',
  description: SITE_CONFIG.description,
  metadataBase: new URL(SITE_CONFIG.url),
  alternates: { canonical: '/' },
  keywords: [
    'trade marketing',
    'execução no PDV',
    'promotores',
    'gestão de trade marketing',
    'inteligência de campo',
    'ponto de venda',
    'operação de trade marketing',
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: 'Novo Trade | Trade Marketing Inteligente',
    description: SITE_CONFIG.description,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Novo Trade — Onde a Gôndola vira Inteligência',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Novo Trade | Trade Marketing Inteligente',
    description: SITE_CONFIG.description,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Novo Trade',
              description: SITE_CONFIG.description,
              url: SITE_CONFIG.url,
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'commercial',
                availableLanguage: 'Portuguese',
              },
            }),
          }}
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  )
}
