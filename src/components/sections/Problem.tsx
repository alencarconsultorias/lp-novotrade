import { SectionHeading } from '@/components/ui/SectionHeading'
import { StaggerContainer } from '@/components/ui/Reveal'

const problems = [
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-5 h-5"
      >
        <path
          d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Execução invisível',
    description:
      'O promotor visitou, mas o que realmente aconteceu no ponto de venda permanece desconhecido.',
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-5 h-5"
      >
        <path
          d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Informações dispersas',
    description:
      'Fotos no WhatsApp, relatórios em e-mail e planilhas sem conexão entre si. Nenhuma visão consolidada.',
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-5 h-5"
      >
        <path
          d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Planilhas como gestão',
    description:
      'Análises manuais consomem tempo e produzem visões desatualizadas. Decisões baseadas em feeling, não em dados.',
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-5 h-5"
      >
        <path
          d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Problemas identificados tarde',
    description:
      'Uma ruptura de semanas só é detectada na próxima visita. A oportunidade já foi perdida.',
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-5 h-5"
      >
        <path
          d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Cobertura sem controle',
    description:
      'Quantas lojas foram visitadas esta semana? Com qual frequência? Em quais regiões há lacunas? Respostas difíceis de obter.',
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-5 h-5"
      >
        <path
          d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Campo e gestão desconectados',
    description:
      'Marketing define a estratégia. O campo tenta executar. Mas as informações raramente chegam de volta em tempo útil.',
  },
]

export function Problem() {
  return (
    <section
      id="desafio"
      className="bg-novo-white section-py"
      aria-labelledby="problem-heading"
    >
      <div className="container-brand">
        <SectionHeading
          label="O desafio"
          title={
            <>
              Sua marca está no PDV.
              <br />
              <span className="text-novo-gray">
                Mas você sabe o que realmente está acontecendo lá?
              </span>
            </>
          }
          subtitle="Diretores e gestores de Trade Marketing enfrentam os mesmos obstáculos: execução sem visibilidade, informações espalhadas e decisões tomadas com dados incompletos."
          variant="dark"
          id="problem-heading"
        />

        <StaggerContainer
          className="scatter grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14"
          staggerDelay={0.07}
        >
          {problems.map((item) => (
            <div
              key={item.title}
              className="group relative flex flex-col gap-4 p-6 rounded-brand border border-novo-navy/10 bg-white hover:border-novo-orange/30 hover:shadow-card-hover transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-novo-navy/5 flex items-center justify-center text-novo-gray group-hover:bg-novo-orange/10 group-hover:text-novo-orange transition-colors duration-300">
                {item.icon}
              </div>
              <div>
                <h3 className="text-base font-semibold text-novo-navy mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-novo-gray leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
