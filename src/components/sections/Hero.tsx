import Link from 'next/link'
import { CTAButton } from '@/components/ui/CTAButton'

const FIELD_NODES = [
  { cx: 120, cy: 155 },
  { cx: 340, cy: 130 },
  { cx: 370, cy: 280 },
  { cx: 155, cy: 290 },
  { cx: 230, cy: 80 },
]

function HeroVisual() {
  return (
    <div
      className="relative w-full h-full min-h-[380px] lg:min-h-0 flex items-center justify-center"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 480 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[480px] mx-auto"
      >
        {/* Círculo externo — território/cobertura */}
        <circle cx="240" cy="210" r="160" stroke="#24324A" strokeWidth="1" />
        <circle
          cx="240"
          cy="210"
          r="120"
          stroke="#24324A"
          strokeWidth="0.5"
          strokeDasharray="4 6"
        />

        {/* Linhas de conexão — campo para dados */}
        {FIELD_NODES.map((n, i) => (
          <line
            key={i}
            className="hero-line"
            x1={n.cx}
            y1={n.cy}
            x2="240"
            y2="210"
            stroke="#FF6400"
            strokeWidth="1"
            strokeOpacity="0.5"
            pathLength={1}
            style={{ animationDelay: `${0.5 + i * 0.15}s` }}
          />
        ))}

        {/* Hub central */}
        <circle
          cx="240"
          cy="210"
          r="16"
          fill="#24324A"
          stroke="#FF6400"
          strokeWidth="1.5"
        />
        <circle cx="240" cy="210" r="8" fill="#FF6400" />
        <circle
          className="hero-pulse"
          cx="240"
          cy="210"
          r="28"
          fill="none"
          stroke="#FF6400"
          strokeWidth="0.5"
          strokeOpacity="0.3"
        />

        {/* Nós de campo — PDVs */}
        {FIELD_NODES.map((n, i) => (
          <g key={`node-${i}`}>
            <circle
              cx={n.cx}
              cy={n.cy}
              r="7"
              fill="#24324A"
              stroke="#687280"
              strokeWidth="1"
            />
            <circle cx={n.cx} cy={n.cy} r="3" fill="#687280" />
          </g>
        ))}

        {/* Badge flutuante — check de visita */}
        <g>
          <rect
            x="280"
            y="58"
            width="148"
            height="38"
            rx="6"
            fill="#24324A"
            stroke="#687280"
            strokeWidth="0.5"
          />
          <circle cx="301" cy="77" r="7" fill="#FF6400" fillOpacity="0.15" />
          <path
            d="M298 77l2 2 4-4"
            stroke="#FF6400"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="315"
            y="68"
            width="64"
            height="6"
            rx="2"
            fill="#687280"
            fillOpacity="0.6"
          />
          <rect
            x="315"
            y="78"
            width="44"
            height="5"
            rx="2"
            fill="#687280"
            fillOpacity="0.35"
          />
        </g>

        {/* Badge flutuante — coleta de dados */}
        <g>
          <rect
            x="50"
            y="310"
            width="148"
            height="38"
            rx="6"
            fill="#24324A"
            stroke="#687280"
            strokeWidth="0.5"
          />
          <rect
            x="66"
            y="322"
            width="6"
            height="14"
            rx="1"
            fill="#FF6400"
            fillOpacity="0.7"
          />
          <rect
            x="75"
            y="328"
            width="6"
            height="8"
            rx="1"
            fill="#FF6400"
            fillOpacity="0.5"
          />
          <rect
            x="84"
            y="319"
            width="6"
            height="11"
            rx="1"
            fill="#FF6400"
            fillOpacity="0.35"
          />
          <rect
            x="100"
            y="322"
            width="70"
            height="6"
            rx="2"
            fill="#687280"
            fillOpacity="0.6"
          />
          <rect
            x="100"
            y="332"
            width="50"
            height="5"
            rx="2"
            fill="#687280"
            fillOpacity="0.35"
          />
        </g>
      </svg>
    </div>
  )
}

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen bg-novo-white flex items-center overflow-hidden"
      aria-label="Seção principal"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 bg-grid-dark opacity-100"
        style={{ backgroundSize: '48px 48px' }}
        aria-hidden="true"
      />

      {/* Gradiente radial de fundo */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 60% 60% at 80% 20%, rgba(255,100,0,0.07) 0%, transparent 70%)',
        }}
      />

      <div className="container-brand relative z-10 pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Conteúdo */}
          <div className="flex flex-col gap-8">
            <div className="inline-flex items-center gap-2 self-start">
              <span className="w-5 h-px bg-novo-orange" />
              <span className="text-xs font-semibold tracking-[0.15em] uppercase text-novo-orange">
                Trade Marketing 360°
              </span>
            </div>

            <h1 className="heading-display text-novo-navy text-balance">
              Onde a Gôndola vira{' '}
              <span className="text-novo-orange">Inteligência</span>
            </h1>

            <p className="text-lg lg:text-xl leading-relaxed text-novo-gray max-w-xl text-balance">
              Tecnologia, gestão e execução para transformar operações de Trade
              Marketing em inteligência de campo para a indústria.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <CTAButton
                isWhatsApp
                source="hero"
                className="text-base py-4 px-7"
              >
                Falar no WhatsApp
              </CTAButton>
              <Link
                href="#como-funciona"
                className="btn-ghost-dark focus-brand"
              >
                Conhecer a operação
              </Link>
            </div>

            {/* Proof points */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-2">
              {[
                'Trade Marketing 360°',
                'Cobertura Nacional',
                'Operação orientada por dados',
              ].map((item) => (
                <span
                  key={item}
                  className="text-xs font-medium text-novo-graphite/70 flex items-center gap-1.5"
                >
                  <span className="w-1 h-1 rounded-full bg-novo-orange flex-shrink-0" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="lg:pl-8">
            <HeroVisual />
          </div>
        </div>
      </div>

      {/* Linha divisória suave no bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-novo-navy/10 to-transparent" />
    </section>
  )
}
