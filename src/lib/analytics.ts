import { track } from '@vercel/analytics'
import type { CTASource } from './config'

// Dispara um evento por clique em CTA de WhatsApp, carregando a origem para
// atribuição por seção. `track` é cookieless e vira no-op fora de produção.
export function trackWhatsAppClick(source: CTASource) {
  track('whatsapp_click', { source })
}
