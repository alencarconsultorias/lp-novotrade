const WHATSAPP_RAW = '5514998881015'

const WHATSAPP_MESSAGE = encodeURIComponent(
  'Olá! Conheci a Novo Trade pelo site e gostaria de entender como vocês podem estruturar uma operação de Trade Marketing para nossa empresa.'
)

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_RAW}?text=${WHATSAPP_MESSAGE}`

export interface QuoteData {
  company: string
  stores: string
  regions?: string
  skus?: string
}

// Monta o link de WhatsApp com a mensagem de cotação preenchida.
// Campos opcionais vazios ficam de fora da mensagem.
export function buildQuoteUrl({ company, stores, regions, skus }: QuoteData) {
  const lines = [
    'Olá! Gostaria de solicitar uma cotação com a Novo Trade.',
    '',
    `*Indústria/Rede:* ${company}`,
    `*Quantidade de lojas:* ${stores}`,
    regions ? `*Regiões de atendimento:* ${regions}` : null,
    skus ? `*Quantidade de SKUs:* ${skus}` : null,
  ].filter((l): l is string => l !== null)
  return `https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent(lines.join('\n'))}`
}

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
  | 'quote-form'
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
