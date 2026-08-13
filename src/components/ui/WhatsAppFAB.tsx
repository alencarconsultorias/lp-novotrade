'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { WHATSAPP_URL } from '@/lib/config'
import { WhatsAppIcon } from './CTAButton'

export function WhatsAppFAB() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar no WhatsApp"
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full bg-novo-navy px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-novo-graphite hover:shadow-xl focus-brand"
          style={{ minHeight: '3rem' }}
        >
          <WhatsAppIcon className="w-5 h-5 text-novo-orange flex-shrink-0" />
          <span className="hidden sm:block">Falar no WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
