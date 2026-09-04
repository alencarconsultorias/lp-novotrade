import type { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/lib/config'

export default function robots(): MetadataRoute.Robots {
  return {
    // As páginas legais são stubs com `noindex` na própria metadata — não
    // bloqueadas aqui para que os crawlers vejam o noindex e as removam do índice.
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
    host: SITE_CONFIG.url,
  }
}
