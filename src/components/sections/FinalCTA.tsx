'use client'

import Link from 'next/link'
import { Reveal } from '@/components/ui/Reveal'
import { WhatsAppIcon } from '@/components/ui/CTAButton'
import { WHATSAPP_URL } from '@/lib/config'

export function FinalCTA() {
  return (
    <section
      id="contato"
      className="bg-novo-navy section-py relative overflow-hidden"
      aria-labelledby="finalcta-heading"
    >
      {/* Gradiente de profundidade */}
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(255,100,0,0.06) 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-grid-white opacity-30"
        style={{ backgroundSize: '48px 48px' }}
        aria-hidden="true"
      />

      <div className="container-brand relative z-10 text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] uppercase text-novo-orange mb-8">
            <span className="w-8 h-px bg-novo-orange" aria-hidden="true" />
            Fale com a Novo Trade
            <span className="w-8 h-px bg-novo-orange" aria-hidden="true" />
          </span>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="heading-display text-novo-white mb-6 text-balance max-w-3xl mx-auto" id="finalcta-heading">
            Sua gôndola já gera informação.
            <br />
            <span className="text-novo-white/45">A questão é se você está conseguindo enxergá-la.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="text-lg text-novo-white/50 leading-relaxed max-w-xl mx-auto mb-10">
            Conecte execução, evidências e dados em uma operação de Trade Marketing construída para sua indústria.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <Link
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-base py-4 px-8 focus-brand shadow-glow-orange"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Falar com a Novo Trade
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="pt-10 border-t border-novo-white/8">
            <p className="text-sm text-novo-white/30 font-medium tracking-wide">
              Presença que protege. Performance que transforma.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
