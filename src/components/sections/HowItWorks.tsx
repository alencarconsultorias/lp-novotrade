'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SectionHeading } from '@/components/ui/SectionHeading'

const steps = [
  {
    number: '01',
    title: 'Campo',
    description: 'O promotor observa, executa e registra a realidade do ponto de venda.',
    detail: 'Disposição de produtos, share de gôndola, materiais de PDV, concorrência e ocorrências.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M16 4a6 6 0 100 12A6 6 0 0016 4zM4 28c0-6.627 5.373-12 12-12s12 5.373 12 12" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Checklist',
    description: 'Cada visita segue uma coleta estruturada e padronizada.',
    detail: 'Formulários digitais, fotos georreferenciadas e evidências organizadas no momento da visita.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <rect x="8" y="4" width="16" height="24" rx="2" />
        <path d="M12 12l2 2 4-4M12 18l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Dados',
    description: 'Fotos, evidências e ocorrências deixam de ficar dispersas.',
    detail: 'Tudo organizado, acessível e conectado: histórico de visitas, conformidade por loja e evolução de indicadores.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M6 26V18M12 26V12M18 26V8M24 26V16" strokeLinecap="round" />
        <circle cx="6" cy="16" r="2" fill="currentColor" stroke="none" />
        <circle cx="12" cy="10" r="2" fill="currentColor" stroke="none" />
        <circle cx="18" cy="6" r="2" fill="currentColor" stroke="none" />
        <circle cx="24" cy="14" r="2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Decisão',
    description: 'A gestão identifica padrões, problemas e oportunidades com mais precisão.',
    detail: 'Relatórios acionáveis, alertas de desvio e visibilidade da operação para tomar decisões com confiança.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M4 16l8-8 6 6 10-10M26 12V8h-4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M28 22H4M10 28H4v-6M28 28h-6v-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

function FlowLine({ visible }: { visible: boolean }) {
  return (
    <svg
      viewBox="0 0 100 2"
      preserveAspectRatio="none"
      className="hidden lg:block flex-1 h-px mt-14"
      aria-hidden="true"
    >
      <motion.line
        x1="0" y1="1" x2="100" y2="1"
        stroke="#FF6400"
        strokeWidth="1"
        strokeDasharray="4 4"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={visible ? { pathLength: 1, opacity: 0.4 } : {}}
        transition={{ duration: 1, ease: 'easeInOut' }}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export function HowItWorks() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="como-funciona"
      className="bg-novo-white section-py"
      aria-labelledby="how-heading"
    >
      <div className="container-brand">
        <SectionHeading
          label="Como funciona"
          title="Campo → Dado → Decisão"
          subtitle="Uma operação de Trade Marketing que conecta a realidade do ponto de venda com a gestão da indústria."
          variant="dark"
          id="how-heading"
        />

        <div ref={ref} className="mt-16">
          {/* Steps */}
          <div className="flex flex-col lg:flex-row gap-0 lg:gap-0 items-stretch lg:items-start">
            {steps.map((step, index) => (
              <div key={step.number} className="flex lg:flex-col flex-1 items-start lg:items-center">
                {/* Step card */}
                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.15 + 0.2, duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="flex lg:flex-col gap-5 lg:gap-5 p-6 lg:p-0 lg:items-center flex-1"
                >
                  {/* Connector vertical (mobile) */}
                  <div className="flex flex-col items-center lg:hidden mt-1 flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-novo-navy flex items-center justify-center text-novo-orange flex-shrink-0">
                      {step.icon}
                    </div>
                    {index < steps.length - 1 && (
                      <motion.div
                        className="w-px flex-1 min-h-[3rem] mt-3 bg-gradient-to-b from-novo-orange/40 to-transparent"
                        initial={{ scaleY: 0, opacity: 0 }}
                        animate={isInView ? { scaleY: 1, opacity: 1 } : {}}
                        transition={{ delay: index * 0.15 + 0.5, duration: 0.6 }}
                        style={{ transformOrigin: 'top' }}
                      />
                    )}
                  </div>

                  {/* Desktop icon */}
                  <div className="hidden lg:flex w-14 h-14 rounded-xl bg-novo-navy items-center justify-center text-novo-orange mb-2">
                    {step.icon}
                  </div>

                  <div className="flex-1 lg:text-center">
                    <span className="text-xs font-bold tracking-widest text-novo-orange uppercase">
                      {step.number}
                    </span>
                    <h3 className="heading-md text-novo-navy mt-1 mb-3">{step.title}</h3>
                    <p className="text-novo-gray text-sm leading-relaxed mb-2">{step.description}</p>
                    <p className="text-novo-gray/60 text-xs leading-relaxed">{step.detail}</p>
                  </div>
                </motion.div>

                {/* Flow line between steps (desktop) */}
                {index < steps.length - 1 && <FlowLine visible={isInView} />}
              </div>
            ))}
          </div>

          {/* Closing statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-16 pt-10 border-t border-novo-navy/8 text-center"
          >
            <blockquote className="text-lg lg:text-xl text-novo-graphite font-medium italic max-w-2xl mx-auto leading-relaxed text-balance">
              "O ponto de venda deixa de ser apenas um lugar de exposição e passa a ser uma{' '}
              <strong className="not-italic text-novo-navy">fonte viva de inteligência comercial</strong>."
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
