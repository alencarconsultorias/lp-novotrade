import { SectionHeading } from '@/components/ui/SectionHeading'
import { StaggerContainer } from '@/components/ui/Reveal'

const pillars = [
  {
    number: '01',
    title: 'Execução',
    description:
      'Promotores preparados e acompanhamento contínuo da operação em campo. Cada visita com objetivo claro e padrão definido.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-6 h-6"
      >
        <path
          d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Tecnologia',
    description:
      'Coleta estruturada diretamente no PDV. Checklists, fotos e ocorrências registradas no momento da visita, sem intermediários.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-6 h-6"
      >
        <path
          d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18h3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Gestão',
    description:
      'Acompanhamento contínuo da operação. Supervisão, conformidade, cobertura e indicadores de execução em tempo real.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-6 h-6"
      >
        <path
          d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Inteligência',
    description:
      'Indicadores que transformam campo em decisão. A gestão identifica padrões, problemas e oportunidades com maior precisão.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-6 h-6"
      >
        <path
          d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
]

export function Solution() {
  return (
    <section
      id="solucoes"
      className="bg-novo-navy section-py relative overflow-hidden"
      aria-labelledby="solution-heading"
    >
      {/* Brilho de marca no topo */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(255,100,0,0.12) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Linha de destaque lateral */}
      <div
        className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-novo-orange/25 to-transparent"
        aria-hidden="true"
      />

      <div className="container-brand relative z-10">
        <SectionHeading
          label="Nossa proposta"
          title={
            <>
              Mais do que presença em campo.
              <br />
              Uma operação conectada à estratégia.
            </>
          }
          subtitle="A Novo Trade integra campo, tecnologia e gestão em uma operação que transforma execução em informação — e informação em vantagem competitiva."
          variant="light"
          id="solution-heading"
        />

        <StaggerContainer
          className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-14"
          staggerDelay={0.1}
        >
          {pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="group relative flex flex-col gap-6 p-8 rounded-brand bg-novo-graphite/60 border border-novo-white/10 hover:border-novo-orange/40 shadow-card hover:shadow-card-hover transition-all duration-300"
            >
              {/* Número decorativo */}
              <span
                className="absolute top-6 right-7 text-5xl font-black text-novo-white/5 select-none"
                aria-hidden="true"
              >
                {pillar.number}
              </span>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-novo-navy flex items-center justify-center text-novo-orange group-hover:bg-novo-orange group-hover:text-white transition-all duration-300 flex-shrink-0">
                  {pillar.icon}
                </div>
                <span className="text-xs font-semibold tracking-widest uppercase text-novo-orange">
                  {pillar.number}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-novo-white mb-3">
                  {pillar.title}
                </h3>
                <p className="text-novo-white/55 leading-relaxed text-sm">
                  {pillar.description}
                </p>
              </div>

              {/* Linha de destaque no hover */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-novo-orange/0 via-novo-orange/40 to-novo-orange/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-brand" />
            </div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
