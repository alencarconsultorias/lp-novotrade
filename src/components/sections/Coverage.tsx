import Image from 'next/image'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { GridBackdrop } from '@/components/ui/GridBackdrop'

function BrazilMap() {
  return (
    <div
      className="relative flex items-center justify-center"
      aria-hidden="true"
    >
      <Image
        src="/map-brasil.png"
        alt=""
        width={800}
        height={800}
        sizes="(max-width: 1024px) 100vw, 480px"
        className="w-full max-w-[480px] h-auto mx-auto"
      />
    </div>
  )
}

const facts = [
  {
    title: 'Alcance nacional',
    description:
      'Estrutura para atender marcas com distribuição em diversas regiões do país, com gestão centralizada e execução local.',
  },
  {
    title: 'Operação escalável',
    description:
      'Capacidade de expandir a cobertura conforme o crescimento da operação, sem perder o padrão de qualidade e controle.',
  },
  {
    title: 'Gestão unificada',
    description:
      'Uma única visão de toda a operação, independente de quantas regiões ou cidades estejam sendo atendidas.',
  },
]

export function Coverage() {
  return (
    <section
      className="bg-novo-white section-py relative overflow-hidden"
      aria-labelledby="coverage-heading"
    >
      <GridBackdrop opacity={50} />

      <div className="container-brand relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Mapa */}
          <Reveal direction="left" className="order-2 lg:order-1">
            <BrazilMap />
          </Reveal>

          {/* Conteúdo */}
          <div className="order-1 lg:order-2">
            <SectionHeading
              label="Cobertura"
              title={
                <>
                  Estratégia centralizada.
                  <br />
                  <span className="text-novo-gray">
                    Execução onde sua marca precisa estar.
                  </span>
                </>
              }
              align="left"
              id="coverage-heading"
            />

            <div className="mt-10 flex flex-col gap-6">
              {facts.map((item, i) => (
                <Reveal key={item.title} direction="right" delay={i * 0.12}>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-lg bg-novo-orange/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-novo-orange animate-ping-soft" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-novo-navy text-sm mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-novo-gray leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
