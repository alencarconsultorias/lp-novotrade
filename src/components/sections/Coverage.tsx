import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { GridBackdrop } from '@/components/ui/GridBackdrop'

// Mapa conceitual do Brasil — polígono simplificado para fins visuais.
// Não representa geograficamente os estados atendidos.
const MAP_POINTS = [
  { cx: 245, cy: 90, r: 4 },
  { cx: 310, cy: 130, r: 3.5 },
  { cx: 200, cy: 155, r: 4 },
  { cx: 280, cy: 180, r: 5 },
  { cx: 350, cy: 165, r: 3 },
  { cx: 160, cy: 220, r: 3.5 },
  { cx: 240, cy: 240, r: 6 },
  { cx: 320, cy: 230, r: 4 },
  { cx: 200, cy: 290, r: 3.5 },
  { cx: 270, cy: 300, r: 3 },
  { cx: 180, cy: 350, r: 4 },
  { cx: 230, cy: 370, r: 3.5 },
]

function BrazilMap() {
  return (
    <div
      className="relative flex items-center justify-center"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 480 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[400px] mx-auto"
      >
        <path
          d="M240 60 L290 70 L340 95 L370 130 L380 170 L370 200 L390 230 L380 270 L360 300 L330 330 L300 360 L270 390 L245 410 L220 390 L190 360 L160 320 L140 280 L130 240 L140 200 L120 165 L130 130 L150 100 L175 80 L210 65 Z"
          stroke="#24324A"
          strokeWidth="1.5"
          fill="rgba(36,50,74,0.3)"
        />

        {MAP_POINTS.map(({ cx, cy, r }, i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r + 4} fill="rgba(255,100,0,0.08)" />
            <circle cx={cx} cy={cy} r={r} fill="#FF6400" opacity={0.7} />
          </g>
        ))}
      </svg>
    </div>
  )
}

const facts = [
  {
    title: 'Alcance nacional',
    description:
      'Estrutura para atender marcas com distribuição em diversas regiões do país, com gestão centralizada e execução local.',
  },
  {
    title: 'Operação escalável',
    description:
      'Capacidade de expandir a cobertura conforme o crescimento da operação, sem perder o padrão de qualidade e controle.',
  },
  {
    title: 'Gestão unificada',
    description:
      'Uma única visão de toda a operação, independente de quantas regiões ou cidades estejam sendo atendidas.',
  },
]

export function Coverage() {
  return (
    <section
      className="bg-novo-white section-py relative overflow-hidden"
      aria-labelledby="coverage-heading"
    >
      <GridBackdrop opacity={50} />

      <div className="container-brand relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Mapa */}
          <Reveal direction="left" className="order-2 lg:order-1">
            <BrazilMap />
          </Reveal>

          {/* Conteúdo */}
          <div className="order-1 lg:order-2">
            <SectionHeading
              label="Cobertura"
              title={
                <>
                  Estratégia centralizada.
                  <br />
                  <span className="text-novo-gray">
                    Execução onde sua marca precisa estar.
                  </span>
                </>
              }
              align="left"
              id="coverage-heading"
            />

            <div className="mt-10 flex flex-col gap-6">
              {facts.map((item, i) => (
                <Reveal key={item.title} direction="right" delay={i * 0.12}>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-lg bg-novo-orange/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-novo-orange animate-ping-soft" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-novo-navy text-sm mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-novo-gray leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
