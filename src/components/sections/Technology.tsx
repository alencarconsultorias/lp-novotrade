import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { GridBackdrop } from '@/components/ui/GridBackdrop'

// ⚠️  DADOS ILUSTRATIVOS — painel conceitual, não reflete uma operação real.
const MOCK_METRICS = [
  {
    label: 'Visitas Realizadas',
    value: '1.284',
    sub: 'esta semana',
    color: 'text-novo-orange',
  },
  {
    label: 'Conformidade',
    value: '92%',
    sub: 'média geral',
    color: 'text-green-400',
  },
  {
    label: 'Ruptura',
    value: '37',
    sub: 'itens reportados',
    color: 'text-red-400',
  },
  {
    label: 'Cobertura',
    value: '418',
    sub: 'PDVs ativos',
    color: 'text-blue-400',
  },
]

// ⚠️  DADOS ILUSTRATIVOS — representação conceitual de evolução temporal
const MOCK_BAR_HEIGHTS = [40, 55, 45, 70, 60, 85, 78]

function MockDashboard() {
  return (
    <div
      className="rounded-2xl bg-novo-navy border border-novo-white/8 overflow-hidden shadow-card-hover"
      role="presentation"
      aria-hidden="true"
    >
      {/* Title bar */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-novo-white/6">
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
          <div key={metric.label} className="bg-novo-graphite rounded-xl p-4">
            <span className="text-xs text-novo-white/50 block mb-2">
              {metric.label}
            </span>
            <span
              className={`text-2xl font-black ${metric.color} block mb-0.5`}
            >
              {metric.value}
            </span>
            <span className="text-xs text-novo-white/40">{metric.sub}</span>
          </div>
        ))}
      </div>

      {/* Chart area */}
      <div className="mx-5 mb-5 bg-novo-graphite rounded-xl p-4">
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
              className="flex-1 bg-novo-orange/20 rounded-sm relative overflow-hidden"
              style={{ height: `${h}%` }}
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
            dot: 'bg-green-400',
          },
          {
            region: 'Região Norte',
            status: 'Aguardando',
            dot: 'bg-yellow-400',
          },
          { region: 'Região Sul', status: 'Em execução', dot: 'bg-green-400' },
        ].map((item) => (
          <div
            key={item.region}
            className="flex items-center justify-between py-2 px-3 rounded-lg bg-novo-graphite/50"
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
      className="bg-novo-white section-py relative overflow-hidden"
      aria-labelledby="tech-heading"
    >
      <GridBackdrop opacity={40} />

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
                  <span className="text-novo-gray">
                    Não uma plataforma desconectada do campo.
                  </span>
                </>
              }
              align="left"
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
                    <div className="w-1 flex-shrink-0 rounded-full bg-novo-orange/40 mt-1" />
                    <div>
                      <h3 className="text-base font-semibold text-novo-navy mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-novo-gray leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Dashboard mockup */}
          <Reveal direction="right" className="lg:pl-4">
            <MockDashboard />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
