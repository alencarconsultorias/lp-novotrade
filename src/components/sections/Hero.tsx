import Link from 'next/link'
import { CTAButton } from '@/components/ui/CTAButton'
import { HeroGlobe } from '@/components/ui/HeroGlobe'

const CENTER = 240
const MID = 210

function polar(deg: number, r: number): [number, number] {
  const a = (deg * Math.PI) / 180
  return [
    Math.round((CENTER + r * Math.cos(a)) * 10) / 10,
    Math.round((MID + r * Math.sin(a)) * 10) / 10,
  ]
}

// PDVs em órbita — cinco pontos de campo girando ao redor do hub
const ORBIT_NODES = [-90, -18, 54, 126, 198].map((deg) => {
  const [x, y] = polar(deg, 120)
  return { x, y }
})

// Marcas dos três pilares (tecnologia · gestão · execução) no anel externo
const PILLAR_TICKS = [-90, 30, 150].map((deg) => {
  const [x1, y1] = polar(deg, 150)
  const [x2, y2] = polar(deg, 172)
  return { x1, y1, x2, y2 }
})

// Rastro do setor de varredura — 55° atrás da borda de ataque (0°)
const [SWEEP_TAIL_X, SWEEP_TAIL_Y] = polar(-55, 160)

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
        <defs>
          <radialGradient
            id="hero-sweep-grad"
            cx={CENTER}
            cy={MID}
            r="160"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#FF6400" stopOpacity="0.28" />
            <stop offset="1" stopColor="#FF6400" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Anel externo — território / cobertura 360° */}
        <circle cx={CENTER} cy={MID} r="160" stroke="#24324A" strokeWidth="1" />

        {/* Marcas dos três pilares */}
        {PILLAR_TICKS.map((t, i) => (
          <line
            key={`tick-${i}`}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke="#FF6400"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.7"
          />
        ))}

        {/* Anel tracejado interno — rotação lenta reversa */}
        <g className="hero-rotate hero-ring-slow">
          <circle
            cx={CENTER}
            cy={MID}
            r="120"
            stroke="#24324A"
            strokeWidth="0.5"
            strokeDasharray="4 6"
          />
        </g>

        {/* Varredura radar — monitoramento 360° contínuo */}
        <g className="hero-rotate hero-sweep">
          <path
            d={`M${CENTER} ${MID} L${SWEEP_TAIL_X} ${SWEEP_TAIL_Y} A160 160 0 0 1 400 ${MID} Z`}
            fill="url(#hero-sweep-grad)"
          />
        </g>

        {/* Cometa percorrendo os 360° do anel externo */}
        <circle
          className="hero-trace"
          cx={CENTER}
          cy={MID}
          r="160"
          stroke="#FF6400"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="120 886"
        />

        {/* Órbita de PDVs — campo alimentando o hub */}
        <g className="hero-rotate hero-orbit">
          {ORBIT_NODES.map((n, i) => (
            <line
              key={`line-${i}`}
              className="hero-line"
              x1={n.x}
              y1={n.y}
              x2={CENTER}
              y2={MID}
              stroke="#FF6400"
              strokeWidth="1"
              strokeOpacity="0.5"
              pathLength={1}
              style={{ animationDelay: `${0.5 + i * 0.15}s` }}
            />
          ))}
          {ORBIT_NODES.map((n, i) => (
            <g
              key={`node-${i}`}
              className="hero-node"
              style={{ animationDelay: `${i * 0.4}s` }}
            >
              <circle
                cx={n.x}
                cy={n.y}
                r="7"
                fill="#24324A"
                stroke="#687280"
                strokeWidth="1"
              />
              <circle cx={n.x} cy={n.y} r="3" fill="#FF6400" />
            </g>
          ))}
        </g>

        {/* Hub central — a gôndola virando inteligência */}
        <circle
          cx={CENTER}
          cy={MID}
          r="16"
          fill="#24324A"
          stroke="#FF6400"
          strokeWidth="1.5"
        />
        <circle cx={CENTER} cy={MID} r="8" fill="#FF6400" />
        <circle
          className="hero-pulse"
          cx={CENTER}
          cy={MID}
          r="28"
          fill="none"
          stroke="#FF6400"
          strokeWidth="0.5"
          strokeOpacity="0.3"
        />

        {/* Badge flutuante — check de visita */}
        <g className="hero-float">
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
        <g className="hero-float-delayed">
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
          {/* Globo em Canvas; o radar SVG é o fallback (SSR / reduced-motion) */}
          <div className="lg:pl-8">
            <HeroGlobe fallback={<HeroVisual />} />
          </div>
        </div>
      </div>

      {/* Linha divisória suave no bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-novo-navy/10 to-transparent" />
    </section>
  )
}
