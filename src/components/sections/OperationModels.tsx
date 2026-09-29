import { SectionHeading } from '@/components/ui/SectionHeading'
import { StaggerContainer } from '@/components/ui/Reveal'
import { CTAButton } from '@/components/ui/CTAButton'

const models = [
  {
    title: 'Operação Compartilhada',
    description:
      'Modelo flexível para marcas que precisam de frequência e cobertura com eficiência operacional.',
    detail:
      'O promotor atende mais de uma marca em sua rota, garantindo presença e execução com custo-benefício otimizado.',
    highlights: [
      'Frequência definida por perfil de loja',
      'Cobertura ampla com eficiência operacional',
      'Relatórios e evidências por marca',
      'Ideal para expansão de cobertura',
    ],
    accent: false,
  },
  {
    title: 'Operação Exclusiva',
    description:
      'Equipe dedicada para operações que exigem maior presença, profundidade e controle.',
    detail:
      'Promotores com dedicação integral à sua marca, maior conhecimento do portfólio e acompanhamento aprofundado de cada PDV.',
    highlights: [
      'Equipe 100% dedicada à sua marca',
      'Maior profundidade de execução',
      'Controle total da operação',
      'Ideal para marcas com alta complexidade',
    ],
    accent: true,
  },
]

export function OperationModels() {
  return (
    <section
      className="bg-novo-white/60 section-py"
      style={{
        background: 'linear-gradient(180deg, #F5F7FA 0%, #EEF1F5 100%)',
      }}
      aria-labelledby="models-heading"
    >
      <div className="container-brand">
        <SectionHeading
          label="Modalidades"
          title="Uma operação moldada para a realidade da sua indústria."
          subtitle="Cada projeto é desenvolvido de acordo com a necessidade: quantidade de lojas, regiões de atuação, frequência de visitas e complexidade da operação."
          variant="dark"
          id="models-heading"
        />

        <StaggerContainer
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-14"
          staggerDelay={0.15}
        >
          {models.map((model) => (
            <div
              key={model.title}
              className={`relative flex flex-col gap-6 p-8 rounded-2xl border transition-all duration-300 ${
                model.accent
                  ? 'bg-novo-navy border-novo-orange/20'
                  : 'bg-white border-novo-navy/10 hover:border-novo-orange/20 hover:shadow-card-hover'
              }`}
            >
              {model.accent && (
                <div className="absolute top-6 right-6">
                  <span className="text-xs font-semibold tracking-wide text-novo-orange bg-novo-orange/10 px-3 py-1 rounded-full">
                    Alta performance
                  </span>
                </div>
              )}

              <div>
                <h3
                  className={`text-xl font-bold mb-3 ${model.accent ? 'text-novo-white' : 'text-novo-navy'}`}
                >
                  {model.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed mb-3 ${model.accent ? 'text-novo-white/60' : 'text-novo-gray'}`}
                >
                  {model.description}
                </p>
                <p
                  className={`text-xs leading-relaxed ${model.accent ? 'text-novo-white/40' : 'text-novo-gray/70'}`}
                >
                  {model.detail}
                </p>
              </div>

              <ul className="flex flex-col gap-2.5 pt-4 border-t border-novo-white/10">
                {model.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0 mt-0.5 bg-novo-orange/15">
                      <svg
                        className="w-2.5 h-2.5 text-novo-orange"
                        viewBox="0 0 10 10"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path
                          d="M2 5l2.5 2.5 3.5-4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span
                      className={`text-xs ${model.accent ? 'text-novo-white/60' : 'text-novo-gray'}`}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </StaggerContainer>

        {/* CTA centralizado */}
        <div className="mt-10 text-center">
          <p className="text-sm text-novo-gray mb-5">
            Projetos personalizados conforme volume, regiões e complexidade da
            operação.
          </p>
          <CTAButton isWhatsApp source="operation-models">
            Falar sobre o projeto
          </CTAButton>
        </div>
      </div>
    </section>
  )
}
