import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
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
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Novo Trade | Trade Marketing Inteligente',
    description: SITE_CONFIG.description,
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

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  url: SITE_CONFIG.url,
  logo: `${SITE_CONFIG.url}/nt-extensive.png`,
  slogan: SITE_CONFIG.tagline,
  areaServed: 'BR',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'commercial',
    telephone: '+55-14-99888-1015',
    availableLanguage: 'Portuguese',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
