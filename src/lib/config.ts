// ⚠️  VALIDAR NÚMERO ANTES DO DEPLOY — número pendente de confirmação
const WHATSAPP_RAW = '5514998881015'

const WHATSAPP_MESSAGE = encodeURIComponent(
  'Olá! Conheci a Novo Trade pelo site e gostaria de entender como vocês podem estruturar uma operação de Trade Marketing para nossa empresa.'
)

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_RAW}?text=${WHATSAPP_MESSAGE}`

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
