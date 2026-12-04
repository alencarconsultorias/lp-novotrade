import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal, StaggerContainer } from '@/components/ui/Reveal'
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
    badge: null,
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
    badge: 'Alta performance',
  },
]

const partnerStore = {
  title: 'Loja Parceira',
  description:
    'A loja deixa de ser apenas o ponto de venda e passa a prestar o serviço de execução para o projeto — sendo remunerada por isso.',
  detail:
    'Um colaborador da própria loja é treinado pela Novo Trade e realiza as atividades da operação usando nosso aplicativo dentro do PDV.',
  steps: [
    {
      title: 'Loja prestadora',
      text: 'A loja é remunerada pelo serviço prestado ao projeto.',
    },
    {
      title: 'Colaborador treinado',
      text: 'A Novo Trade capacita quem executa, dentro da loja.',
    },
    {
      title: 'Execução no app',
      text: 'Tudo registrado pelo nosso aplicativo, direto no PDV.',
    },
  ],
}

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
              {model.badge && (
                <div className="absolute top-6 right-6">
                  <span className="text-xs font-semibold tracking-wide text-novo-orange bg-novo-orange/10 px-3 py-1 rounded-full">
                    {model.badge}
                  </span>
                </div>
              )}

              <div>
                <h3
                  className={`text-xl font-bold mb-3 ${model.badge ? 'pt-8' : ''} ${model.accent ? 'text-novo-white' : 'text-novo-navy'}`}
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

        {/* Destaque: Loja Parceira */}
        <Reveal className="mt-6">
          <div
            className="relative overflow-hidden rounded-2xl border border-novo-orange/40 p-8 lg:p-12 shadow-glow-orange"
            style={{
              background:
                'linear-gradient(135deg, #0F172A 0%, #24324A 60%, #3a2a24 100%)',
            }}
          >
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-novo-orange/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="inline-block text-xs font-semibold tracking-wide uppercase text-white bg-novo-orange px-3 py-1 rounded-full mb-5">
                  Novidade no mercado
                </span>
                <h3 className="heading-lg text-novo-white mb-4">
                  {partnerStore.title}
                </h3>
                <p className="text-base leading-relaxed text-novo-white/80 mb-3">
                  {partnerStore.description}
                </p>
                <p className="text-sm leading-relaxed text-novo-white/60 mb-7">
                  {partnerStore.detail}
                </p>
                <CTAButton isWhatsApp source="partner-store">
                  Quero ser loja parceira
                </CTAButton>
              </div>

              <ol className="flex flex-col gap-4">
                {partnerStore.steps.map((step, i) => (
                  <li
                    key={step.title}
                    className="flex items-start gap-4 rounded-xl border border-novo-white/10 bg-novo-white/5 p-5"
                  >
                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-novo-orange/15 text-sm font-bold text-novo-orange">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-novo-white">
                        {step.title}
                      </p>
                      <p className="mt-1 text-xs text-novo-white/60">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>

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
