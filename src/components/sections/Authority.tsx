import { Reveal, StaggerContainer } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GridBackdrop } from '@/components/ui/GridBackdrop'

const attributes = [
  {
    label: 'Experiência',
    value: '10+',
    description: 'anos conectando tecnologia e rotina de promotores',
  },
  {
    label: 'Integração',
    value: '360°',
    description: 'campo, tecnologia, gestão e inteligência em uma operação',
  },
  {
    label: 'Foco',
    value: 'B2B',
    description: 'indústrias de médio porte com distribuição em PDVs',
  },
]

export function Authority() {
  return (
    <section
      className="bg-novo-white section-py relative overflow-hidden"
      aria-labelledby="authority-heading"
    >
      <GridBackdrop opacity={40} />

      <div className="container-brand relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading
            label="Quem somos"
            title="Uma operação construída por quem entende o campo."
            subtitle="Mais de 10 anos de experiência conectando tecnologia e a rotina de promotores na execução de Trade Marketing para a indústria."
            id="authority-heading"
            className="mb-14"
          />

          <StaggerContainer
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-14"
            staggerDelay={0.12}
          >
            {attributes.map((attr) => (
              <div
                key={attr.label}
                className="flex flex-col items-center gap-3 p-8 rounded-2xl bg-novo-graphite border border-novo-white/5 shadow-card-hover"
              >
                <span className="text-xs font-semibold tracking-widest uppercase text-novo-white/60">
                  {attr.label}
                </span>
                <span className="text-5xl font-black text-novo-orange tracking-tight">
                  {attr.value}
                </span>
                <span className="text-xs text-novo-white/55 text-center leading-relaxed">
                  {attr.description}
                </span>
              </div>
            ))}
          </StaggerContainer>

          <Reveal delay={0.1}>
            <div className="p-8 rounded-2xl border border-novo-navy/8 bg-novo-navy/[0.03]">
              <p className="text-novo-gray text-sm leading-relaxed max-w-lg mx-auto">
                Trabalhamos com indústrias de médio porte que precisam de
                controle real sobre a execução no PDV — sem abrir mão da
                proximidade e do entendimento do campo.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
