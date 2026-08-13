'use client'

import { Reveal } from '@/components/ui/Reveal'

export function HumanExecution() {
  return (
    <section
      className="bg-novo-white section-py"
      aria-labelledby="human-heading"
    >
      <div className="container-brand">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Conteúdo */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] uppercase text-novo-orange mb-6">
                <span className="w-5 h-px bg-novo-orange" aria-hidden="true" />
                O papel humano
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="heading-xl text-novo-navy mb-6 text-balance" id="human-heading">
                O promotor é o guardião da marca na gôndola.
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-lg text-novo-gray leading-relaxed mb-8">
                A tecnologia não substitui execução. Ela amplifica o que o promotor já faz — e transforma esse trabalho em informação que chega até a gestão.
              </p>
            </Reveal>

            <div className="flex flex-col gap-5">
              {[
                {
                  label: 'Controle',
                  text: 'A gestão sabe o que está acontecendo em campo, em tempo real, sem depender de ligações ou relatórios manuais.',
                },
                {
                  label: 'Padronização',
                  text: 'Cada visita segue um roteiro claro, com critérios definidos que garantem qualidade e consistência na execução.',
                },
                {
                  label: 'Informação',
                  text: 'As observações do promotor deixam de ser percepções e passam a ser registros estruturados, com evidências.',
                },
                {
                  label: 'Gestão',
                  text: 'Supervisores acompanham rotas, conformidade e execução, identificando desvios antes que se tornem problemas.',
                },
              ].map((item, i) => (
                <Reveal key={item.label} delay={0.15 + i * 0.08}>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-20">
                      <span className="text-xs font-bold text-novo-orange tracking-wide uppercase">{item.label}</span>
                    </div>
                    <p className="text-sm text-novo-gray leading-relaxed flex-1 border-l border-novo-navy/8 pl-4">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.55}>
              <blockquote className="mt-10 pt-8 border-t border-novo-navy/8">
                <p className="text-xl font-semibold text-novo-navy italic leading-relaxed">
                  "Tecnologia e campo precisam conversar."
                </p>
              </blockquote>
            </Reveal>
          </div>

          {/* Visual — placeholder para fotografia editorial */}
          <Reveal delay={0.2} direction="right">
            <div className="relative rounded-2xl overflow-hidden bg-novo-graphite aspect-[4/5]">
              {/*
                PLACEHOLDER VISUAL — substituir por fotografia editorial de
                promotor realizando execução em campo (PDV / gôndola / smartphone).
                Dimensões ideais: 800×1000px, formato WebP.
              */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-10">
                <svg
                  viewBox="0 0 80 80"
                  fill="none"
                  className="w-16 h-16 text-novo-white/20"
                  aria-hidden="true"
                >
                  <path d="M40 8a22 22 0 100 44A22 22 0 0040 8zM12 72c0-15.464 12.536-28 28-28s28 12.536 28 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <p className="text-xs text-novo-white/25 text-center leading-relaxed max-w-[200px]">
                  Área reservada para fotografia editorial<br />de promotor em campo
                </p>
              </div>

              {/* Sobreposição de gradiente */}
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-novo-navy/60 to-transparent" />

              {/* Badge na foto */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-novo-navy/80 backdrop-blur-sm rounded-xl p-4 border border-novo-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-novo-orange/20 flex items-center justify-center flex-shrink-0">
                      <div className="w-2.5 h-2.5 rounded-full bg-novo-orange" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-novo-white">Visita registrada</p>
                      <p className="text-xs text-novo-white/40">Evidências coletadas e organizadas</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
