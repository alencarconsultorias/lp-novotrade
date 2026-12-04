const WHATSAPP_RAW = '5514998881015'

const WHATSAPP_MESSAGE = encodeURIComponent(
  'Olá! Conheci a Novo Trade pelo site e gostaria de entender como vocês podem estruturar uma operação de Trade Marketing para nossa empresa.'
)

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_RAW}?text=${WHATSAPP_MESSAGE}`

// Rótulo de origem de cada CTA de WhatsApp — usado no evento de analytics
// (`whatsapp_click`) para saber qual seção converteu.
export type CTASource =
  | 'hero'
  | 'header-desktop'
  | 'header-mobile'
  | 'footer'
  | 'operation-models'
  | 'partner-store'
  | 'final-cta'
  | 'fab'

export const NAV_LINKS = [
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Tecnologia', href: '#tecnologia' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Contato', href: '#contato' },
] as const

export const SITE_CONFIG = {
  name: 'Novo Trade',
  tagline: 'Onde a Gôndola vira Inteligência',
  description:
    'Tecnologia, gestão e execução de campo conectadas para transformar Trade Marketing em inteligência para a indústria.',
  url: 'https://novotrade.com.br',
} as const
