'use client'

import { Reveal } from '@/components/ui/Reveal'
import { StaggerContainer, staggerItem } from '@/components/ui/Reveal'
import { motion } from 'framer-motion'

const attributes = [
  {
    label: 'Experiência',
    value: '10+',
    description: 'anos conectando tecnologia e rotina de promotores',
  },
  {
    label: 'Integração',
    value: '360°',
    description: 'campo, tecnologia, gestão e inteligência em uma operação',
  },
  {
    label: 'Foco',
    value: 'B2B',
    description: 'indústrias de médio porte com distribuição em PDVs',
  },
]

export function Authority() {
  return (
    <section
      className="bg-novo-white section-py relative overflow-hidden"
      aria-labelledby="authority-heading"
    >
      <div
        className="absolute inset-0 bg-grid-dark opacity-40"
        style={{ backgroundSize: '48px 48px' }}
        aria-hidden="true"
      />

      <div className="container-brand relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] uppercase text-novo-orange mb-6">
              <span className="w-5 h-px bg-novo-orange" aria-hidden="true" />
              Quem somos
              <span className="w-5 h-px bg-novo-orange" aria-hidden="true" />
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="heading-xl text-novo-navy mb-6 text-balance" id="authority-heading">
              Uma operação construída por quem entende o campo.
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-lg text-novo-gray leading-relaxed mb-14 max-w-2xl mx-auto">
              Mais de 10 anos de experiência conectando tecnologia e a rotina de promotores na execução de Trade Marketing para a indústria.
            </p>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-14" staggerDelay={0.12}>
            {attributes.map((attr) => (
              <motion.div
                key={attr.label}
                variants={staggerItem}
                className="flex flex-col items-center gap-3 p-8 rounded-2xl bg-novo-graphite border border-novo-white/5 shadow-card-hover"
              >
                <span className="text-xs font-semibold tracking-widest uppercase text-novo-gray">
                  {attr.label}
                </span>
                <span className="text-5xl font-black text-novo-orange tracking-tight">
                  {attr.value}
                </span>
                <span className="text-xs text-novo-white/40 text-center leading-relaxed">
                  {attr.description}
                </span>
              </motion.div>
            ))}
          </StaggerContainer>

          <Reveal delay={0.4}>
            <div className="p-8 rounded-2xl border border-novo-navy/8 bg-novo-navy/[0.03]">
              <p className="text-novo-gray text-sm leading-relaxed max-w-lg mx-auto">
                Trabalhamos com indústrias de médio porte que precisam de controle real sobre a execução no PDV — sem abrir mão da proximidade e do entendimento do campo.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
