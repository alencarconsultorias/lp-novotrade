import { SectionHeading } from '@/components/ui/SectionHeading'
import { StaggerContainer } from '@/components/ui/Reveal'

const benefits = [
  'Mais controle sobre a execução em campo',
  'Visibilidade real do que acontece no PDV',
  'Padronização das visitas por rota e perfil de loja',
  'Evidências organizadas e acessíveis para a gestão',
  'Identificação rápida de desvios e rupturas',
  'Dados para embasar decisões comerciais',
  'Menos dependência de planilhas e relatórios manuais',
  'Maior conexão entre Marketing, Trade e promotores',
]

export function Benefits() {
  return (
    <section
      id="diferenciais"
      className="bg-novo-white section-py"
      aria-labelledby="benefits-heading"
    >
      <div className="container-brand">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — visual accent */}
          <div className="hidden lg:flex flex-col gap-6">
            <div className="relative rounded-2xl bg-novo-navy p-10 overflow-hidden">
              {/* Decorative grid */}
              <div
                className="absolute inset-0 bg-grid-white opacity-60"
                style={{ backgroundSize: '32px 32px' }}
                aria-hidden="true"
              />
              <div className="relative z-10">
                <p className="text-5xl font-black text-novo-white leading-tight tracking-tight mb-3">
                  Campo.
                </p>
                <p className="text-5xl font-black text-novo-graphite leading-tight tracking-tight mb-3">
                  Tecnologia.
                </p>
                <p className="text-5xl font-black text-novo-orange leading-tight tracking-tight">
                  Decisão.
                </p>
                <div className="mt-8 pt-8 border-t border-novo-white/10">
                  <p className="text-sm text-novo-white/40 leading-relaxed">
                    Presença que protege.
                    <br />
                    Performance que transforma.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — benefits list */}
          <div>
            <SectionHeading
              label="Para a indústria"
              title="Transforme execução em visão gerencial."
              align="left"
              variant="dark"
              id="benefits-heading"
            />

            <StaggerContainer
              className="mt-10 flex flex-col gap-3"
              staggerDelay={0.07}
            >
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3 py-3 border-b border-novo-navy/5 last:border-0"
                >
                  <span className="w-5 h-5 rounded-md bg-novo-orange/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-3 h-3 text-novo-orange"
                      viewBox="0 0 12 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 6l3 3 5-5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-sm text-novo-graphite leading-relaxed">
                    {benefit}
                  </span>
                </div>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  )
}
