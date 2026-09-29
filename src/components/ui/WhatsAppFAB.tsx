'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { WHATSAPP_URL } from '@/lib/config'
import { WhatsAppIcon } from './CTAButton'
import { trackWhatsAppClick } from '@/lib/analytics'

export function WhatsAppFAB() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        setVisible(window.scrollY > 600)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <Link
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
      data-visible={visible || undefined}
      onClick={() => trackWhatsAppClick('fab')}
      className="fab-whatsapp fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full bg-novo-navy px-5 py-3.5 text-sm font-semibold text-white ring-1 ring-novo-white/15 shadow-lg transition-all duration-300 hover:bg-novo-graphite hover:shadow-xl focus-brand"
      style={{ minHeight: '3rem' }}
    >
      <WhatsAppIcon className="w-5 h-5 text-novo-orange flex-shrink-0" />
      <span className="hidden sm:block">Falar no WhatsApp</span>
    </Link>
  )
}
