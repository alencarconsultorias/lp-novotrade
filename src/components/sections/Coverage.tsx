'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SectionHeading } from '@/components/ui/SectionHeading'

// Mapa conceitual do Brasil — polígono simplificado para fins visuais
// Não representa geograficamente os estados atendidos
function BrazilMap({ visible }: { visible: boolean }) {
  const points = [
    { cx: 245, cy: 90, r: 4, delay: 0.6 },
    { cx: 310, cy: 130, r: 3.5, delay: 0.8 },
    { cx: 200, cy: 155, r: 4, delay: 1.0 },
    { cx: 280, cy: 180, r: 5, delay: 1.2 },
    { cx: 350, cy: 165, r: 3, delay: 1.4 },
    { cx: 160, cy: 220, r: 3.5, delay: 1.6 },
    { cx: 240, cy: 240, r: 6, delay: 0.4 },
    { cx: 320, cy: 230, r: 4, delay: 1.8 },
    { cx: 200, cy: 290, r: 3.5, delay: 2.0 },
    { cx: 270, cy: 300, r: 3, delay: 2.2 },
    { cx: 180, cy: 350, r: 4, delay: 2.4 },
    { cx: 230, cy: 370, r: 3.5, delay: 2.6 },
  ]

  return (
    <div className="relative flex items-center justify-center" aria-hidden="true">
      <svg
        viewBox="0 0 480 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[400px] mx-auto"
      >
        {/* Contorno simplificado do Brasil — representação conceitual */}
        <motion.path
          d="M240 60 L290 70 L340 95 L370 130 L380 170 L370 200 L390 230 L380 270 L360 300 L330 330 L300 360 L270 390 L245 410 L220 390 L190 360 L160 320 L140 280 L130 240 L140 200 L120 165 L130 130 L150 100 L175 80 L210 65 Z"
          stroke="#24324A"
          strokeWidth="1.5"
          fill="rgba(36,50,74,0.3)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={visible ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 2, ease: 'easeInOut', delay: 0.3 }}
        />

        {/* Linhas de conexão entre pontos */}
        {points.slice(0, 5).map((p, i) =>
          points.slice(i + 1, i + 3).map((q, j) => (
            <motion.line
              key={`${i}-${j}`}
              x1={p.cx} y1={p.cy}
              x2={q.cx} y2={q.cy}
              stroke="#FF6400"
              strokeWidth="0.5"
              strokeOpacity="0.2"
              strokeDasharray="3 5"
              initial={{ opacity: 0 }}
              animate={visible ? { opacity: 1 } : {}}
              transition={{ delay: Math.max(p.delay, q.delay) + 0.3, duration: 0.5 }}
            />
          ))
        )}

        {/* Pontos de cobertura */}
        {points.map(({ cx, cy, r, delay }, i) => (
          <motion.g key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={visible ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay, duration: 0.3, ease: 'backOut' }}
          >
            <circle cx={cx} cy={cy} r={r + 4} fill="rgba(255,100,0,0.08)" />
            <circle cx={cx} cy={cy} r={r} fill="#FF6400" opacity={0.7} />
          </motion.g>
        ))}
      </svg>
    </div>
  )
}

export function Coverage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      className="bg-novo-navy section-py relative overflow-hidden"
      aria-labelledby="coverage-heading"
    >
      <div
        className="absolute inset-0 bg-grid-white opacity-40"
        style={{ backgroundSize: '48px 48px' }}
        aria-hidden="true"
      />

      <div className="container-brand relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Mapa */}
          <div ref={ref} className="order-2 lg:order-1">
            <BrazilMap visible={isInView} />
          </div>

          {/* Conteúdo */}
          <div className="order-1 lg:order-2">
            <SectionHeading
              label="Cobertura"
              title={
                <>
                  Estratégia centralizada.
                  <br />
                  <span className="text-novo-white/50">Execução onde sua marca precisa estar.</span>
                </>
              }
              align="left"
              variant="light"
              id="coverage-heading"
            />

            <div className="mt-10 flex flex-col gap-6">
              {[
                {
                  title: 'Alcance nacional',
                  description: 'Estrutura para atender marcas com distribuição em diversas regiões do país, com gestão centralizada e execução local.',
                },
                {
                  title: 'Operação escalável',
                  description: 'Capacidade de expandir a cobertura conforme o crescimento da operação, sem perder o padrão de qualidade e controle.',
                },
                {
                  title: 'Gestão unificada',
                  description: 'Uma única visão de toda a operação, independente de quantas regiões ou cidades estejam sendo atendidas.',
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.15 + 0.5, duration: 0.5 }}
                  className="flex gap-4"
                >
                  <div className="w-8 h-8 rounded-lg bg-novo-orange/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-novo-orange animate-ping-soft" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-novo-white text-sm mb-1">{item.title}</h3>
                    <p className="text-xs text-novo-white/45 leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
