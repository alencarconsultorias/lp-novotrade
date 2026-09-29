import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { GridBackdrop } from '@/components/ui/GridBackdrop'
import { CountUp } from '@/components/ui/CountUp'

// ⚠️  DADOS ILUSTRATIVOS — painel conceitual, não reflete uma operação real.
const MOCK_METRICS = [
  {
    label: 'Visitas Realizadas',
    value: '1.284',
    sub: 'esta semana',
    color: 'text-novo-white',
  },
  {
    label: 'Conformidade',
    value: '92%',
    sub: 'média geral',
    color: 'text-novo-orange',
  },
  {
    label: 'Ruptura',
    value: '37',
    sub: 'itens reportados',
    color: 'text-novo-orange',
  },
  {
    label: 'Cobertura',
    value: '418',
    sub: 'PDVs ativos',
    color: 'text-novo-white',
  },
]

// ⚠️  DADOS ILUSTRATIVOS — representação conceitual de evolução temporal
const MOCK_BAR_HEIGHTS = [40, 55, 45, 70, 60, 85, 78]

function MockDashboard() {
  return (
    <div
      className="relative rounded-2xl bg-novo-graphite/40 backdrop-blur-sm border border-novo-white/10 overflow-hidden shadow-[0_24px_64px_-12px_rgb(0_0_0/0.5)]"
      role="presentation"
      aria-hidden="true"
    >
      {/* Title bar */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-novo-white/5">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-novo-orange animate-ping-soft" />
          <span className="text-xs font-semibold text-novo-white/70 tracking-wide">
            Painel de Operações
          </span>
        </div>
        <span className="text-xs text-novo-white/40">DADOS ILUSTRATIVOS</span>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 gap-3 p-5">
        {MOCK_METRICS.map((metric) => (
          <div key={metric.label} className="bg-novo-navy/70 rounded-xl p-4">
            <span className="text-xs text-novo-white/50 block mb-2">
              {metric.label}
            </span>
            <span
              className={`text-2xl font-black ${metric.color} block mb-0.5`}
            >
              <CountUp value={metric.value} />
            </span>
            <span className="text-xs text-novo-white/40">{metric.sub}</span>
          </div>
        ))}
      </div>

      {/* Chart area */}
      <div className="mx-5 mb-5 bg-novo-navy/70 rounded-xl p-4">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs text-novo-white/60 font-medium">
            Evolução de execução
          </span>
          <span className="text-xs text-novo-orange font-medium">
            Últimas 7 semanas
          </span>
        </div>
        <div
          className="flex items-end gap-2 h-16"
          aria-label="Gráfico ilustrativo de evolução"
        >
          {MOCK_BAR_HEIGHTS.map((h, i) => (
            <div
              key={i}
              className="grow-y flex-1 bg-novo-orange/20 rounded-sm relative overflow-hidden"
              style={{ height: `${h}%`, '--i': i } as React.CSSProperties}
              role="presentation"
            >
              <div className="absolute inset-x-0 bottom-0 h-3/5 bg-novo-orange/60" />
            </div>
          ))}
        </div>
      </div>

      {/* Recent items */}
      <div className="mx-5 mb-5 space-y-2">
        {[
          {
            region: 'Região Centro',
            status: 'Em execução',
            dot: 'bg-novo-orange',
          },
          {
            region: 'Região Norte',
            status: 'Aguardando',
            dot: 'bg-novo-white/30',
          },
          {
            region: 'Região Sul',
            status: 'Em execução',
            dot: 'bg-novo-orange',
          },
        ].map((item, i) => (
          <div
            key={item.region}
            className="fade-seq flex items-center justify-between py-2 px-3 rounded-lg bg-novo-navy/50"
            style={{ '--i': i + 7 } as React.CSSProperties}
          >
            <span className="text-xs text-novo-white/60">{item.region}</span>
            <div className="flex items-center gap-2">
              <div className={`w-1.5 h-1.5 rounded-full ${item.dot}`} />
              <span className="text-xs text-novo-white/50">{item.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Technology() {
  return (
    <section
      id="tecnologia"
      className="bg-novo-navy section-py relative overflow-hidden"
      aria-labelledby="tech-heading"
    >
      <GridBackdrop onDark opacity={100} />

      <div className="container-brand relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Conteúdo */}
          <div>
            <SectionHeading
              label="Tecnologia integrada"
              title={
                <>
                  Tecnologia dentro da operação.
                  <br />
                  <span className="text-novo-white/50">
                    Não uma plataforma desconectada do campo.
                  </span>
                </>
              }
              align="left"
              variant="light"
              id="tech-heading"
            />

            <div className="mt-10 flex flex-col gap-5">
              {[
                {
                  title: 'Coleta no ponto de venda',
                  description:
                    'O promotor registra diretamente no smartphone durante a visita. Sem papel, sem retrabalho.',
                },
                {
                  title: 'Organização automática de evidências',
                  description:
                    'Fotos, checklists e ocorrências conectados por loja, produto e período. Tudo rastreável.',
                },
                {
                  title: 'Visibilidade para a gestão',
                  description:
                    'Gestores acompanham execução em tempo real, identificam desvios e tomam decisões com base em dados.',
                },
              ].map((item, i) => (
                <Reveal key={item.title} delay={i * 0.1 + 0.2}>
                  <div className="flex gap-4">
                    <div className="w-1 flex-shrink-0 rounded-full bg-novo-orange/60 mt-1" />
                    <div>
                      <h3 className="text-base font-semibold text-novo-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-novo-white/60 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Dashboard mockup */}
          <Reveal direction="right" className="relative lg:pl-4">
            <div
              className="absolute -inset-8 rounded-full bg-novo-orange/15 blur-3xl"
              aria-hidden="true"
            />
            <MockDashboard />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
