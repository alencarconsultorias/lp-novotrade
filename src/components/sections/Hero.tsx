'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { WhatsAppIcon } from '@/components/ui/CTAButton'
import { WHATSAPP_URL } from '@/lib/config'

function HeroVisual() {
  return (
    <div className="relative w-full h-full min-h-[380px] lg:min-h-0 flex items-center justify-center" aria-hidden="true">
      <svg
        viewBox="0 0 480 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[480px] mx-auto"
      >
        {/* Círculo externo — representa território/cobertura */}
        <circle cx="240" cy="210" r="160" stroke="#24324A" strokeWidth="1" />
        <circle cx="240" cy="210" r="120" stroke="#24324A" strokeWidth="0.5" strokeDasharray="4 6" />

        {/* Linhas de conexão — campo para dados */}
        <motion.line
          x1="120" y1="155" x2="240" y2="210"
          stroke="#FF6400" strokeWidth="1" strokeOpacity="0.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.6, ease: 'easeOut' }}
        />
        <motion.line
          x1="340" y1="130" x2="240" y2="210"
          stroke="#FF6400" strokeWidth="1" strokeOpacity="0.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.8, ease: 'easeOut' }}
        />
        <motion.line
          x1="370" y1="280" x2="240" y2="210"
          stroke="#FF6400" strokeWidth="1" strokeOpacity="0.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.0, ease: 'easeOut' }}
        />
        <motion.line
          x1="155" y1="290" x2="240" y2="210"
          stroke="#FF6400" strokeWidth="1" strokeOpacity="0.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.2, ease: 'easeOut' }}
        />
        <motion.line
          x1="230" y1="80" x2="240" y2="210"
          stroke="#FF6400" strokeWidth="1" strokeOpacity="0.3"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.4, ease: 'easeOut' }}
        />

        {/* Hub central */}
        <motion.circle
          cx="240" cy="210" r="16"
          fill="#24324A" stroke="#FF6400" strokeWidth="1.5"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        />
        <motion.circle
          cx="240" cy="210" r="8"
          fill="#FF6400"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        />
        <motion.circle
          cx="240" cy="210" r="28"
          fill="none" stroke="#FF6400" strokeWidth="0.5" strokeOpacity="0.3"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 3, delay: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Nós de campo — PDVs */}
        {[
          { cx: 120, cy: 155, delay: 0.9 },
          { cx: 340, cy: 130, delay: 1.1 },
          { cx: 370, cy: 280, delay: 1.3 },
          { cx: 155, cy: 290, delay: 1.5 },
          { cx: 230, cy: 80, delay: 1.7 },
        ].map(({ cx, cy, delay }, i) => (
          <motion.g key={i} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay, duration: 0.35 }}>
            <circle cx={cx} cy={cy} r="7" fill="#24324A" stroke="#687280" strokeWidth="1" />
            <circle cx={cx} cy={cy} r="3" fill="#687280" />
          </motion.g>
        ))}

        {/* Badge flutuante — check de visita */}
        <motion.g
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.5 }}
        >
          <rect x="280" y="58" width="148" height="38" rx="6" fill="#24324A" stroke="#687280" strokeWidth="0.5" />
          <circle cx="301" cy="77" r="7" fill="#FF6400" fillOpacity="0.15" />
          <path d="M298 77l2 2 4-4" stroke="#FF6400" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="315" y="68" width="64" height="6" rx="2" fill="#687280" fillOpacity="0.6" />
          <rect x="315" y="78" width="44" height="5" rx="2" fill="#687280" fillOpacity="0.35" />
        </motion.g>

        {/* Badge flutuante — coleta de dados */}
        <motion.g
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.5 }}
        >
          <rect x="50" y="310" width="148" height="38" rx="6" fill="#24324A" stroke="#687280" strokeWidth="0.5" />
          <rect x="66" y="322" width="6" height="14" rx="1" fill="#FF6400" fillOpacity="0.7" />
          <rect x="75" y="328" width="6" height="8" rx="1" fill="#FF6400" fillOpacity="0.5" />
          <rect x="84" y="319" width="6" height="11" rx="1" fill="#FF6400" fillOpacity="0.35" />
          <rect x="100" y="322" width="70" height="6" rx="2" fill="#687280" fillOpacity="0.6" />
          <rect x="100" y="332" width="50" height="5" rx="2" fill="#687280" fillOpacity="0.35" />
        </motion.g>
      </svg>
    </div>
  )
}

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen bg-novo-navy flex items-center overflow-hidden"
      aria-label="Seção principal"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 bg-grid-white opacity-100"
        style={{ backgroundSize: '48px 48px' }}
        aria-hidden="true"
      />

      {/* Gradiente radial de fundo */}
      <div
        className="absolute inset-0 bg-radial-[ellipse_at_top_right] from-novo-graphite/30 via-transparent to-transparent"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 60% 60% at 80% 20%, rgba(36,50,74,0.5) 0%, transparent 70%)' }}
      />

      <div className="container-brand relative z-10 pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Conteúdo */}
          <div className="flex flex-col gap-8">
            {/* Label de posicionamento */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 self-start"
            >
              <span className="w-5 h-px bg-novo-orange" />
              <span className="text-xs font-semibold tracking-[0.15em] uppercase text-novo-orange">
                Trade Marketing 360°
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="heading-display text-novo-white text-balance"
            >
              Onde a Gôndola vira{' '}
              <span className="text-novo-orange">Inteligência</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.5 }}
              className="text-lg lg:text-xl leading-relaxed text-novo-white/60 max-w-xl text-balance"
            >
              Tecnologia, gestão e execução para transformar operações de Trade Marketing em inteligência de campo para a indústria.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.65 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-base py-4 px-7 focus-brand"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Falar no WhatsApp
              </Link>
              <Link
                href="#como-funciona"
                className="btn-secondary focus-brand"
              >
                Conhecer a operação
              </Link>
            </motion.div>

            {/* Proof points */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.85 }}
              className="flex flex-wrap gap-x-6 gap-y-2 mt-2"
            >
              {[
                'Trade Marketing 360°',
                'Cobertura Nacional',
                'Operação orientada por dados',
              ].map((item) => (
                <span
                  key={item}
                  className="text-xs font-medium text-novo-white/40 flex items-center gap-1.5"
                >
                  <span className="w-1 h-1 rounded-full bg-novo-orange flex-shrink-0" />
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="lg:pl-8"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>

      {/* Linha divisória suave no bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-novo-white/8 to-transparent" />
    </section>
  )
}
