import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

// Ícones ilustrativos — representam a versatilidade do aplicativo em campo.
const appIcons = [
  {
    label: 'Fotos e evidências',
    path: 'M4 8a2 2 0 012-2h1.5l1-1.5A1 1 0 019.3 4h5.4a1 1 0 01.8.5l1 1.5H18a2 2 0 012 2v9a2 2 0 01-2 2H6a2 2 0 01-2-2V8zm8 2.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z',
  },
  {
    label: 'Checklist de execução',
    path: 'M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11',
  },
  {
    label: 'Relatórios em tempo real',
    path: 'M4 20V10M10 20V4M16 20v-6M22 20H2',
  },
  {
    label: 'Rotas e geolocalização',
    path: 'M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11zm0-8.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  },
  {
    label: 'Leitura de produto',
    path: 'M3 5v14M7 5v14M11 5v14M15 5v14M19 5v14',
  },
  {
    label: 'Preço e ruptura',
    path: 'M20.6 13.4l-7.2 7.2a2 2 0 01-2.8 0l-6.8-6.8A2 2 0 013.2 12V5a2 2 0 012-2h7a2 2 0 011.4.6l7 7a2 2 0 010 2.8zM8 8h.01',
  },
]

const pillars = [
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
]

// Ilustração conceitual — celular com ícones "saltando" ao redor,
// representando a versatilidade do aplicativo usado em campo.
function PhoneShowcase() {
  const bubbles = [
    { pos: 'top-[5%] left-[3%]', delay: '0s', invert: false },
    { pos: 'top-[33%] left-[6%]', delay: '0.6s', invert: true },
    { pos: 'bottom-[10%] left-[4%]', delay: '1.2s', invert: false },
    { pos: 'top-[7%] right-[4%]', delay: '0.9s', invert: true },
    { pos: 'top-[45%] right-[6%]', delay: '0.3s', invert: false },
    { pos: 'bottom-[8%] right-[5%]', delay: '1.5s', invert: false },
  ]

  return (
    <div
      className="relative rounded-2xl bg-gradient-to-br from-novo-graphite to-novo-navy aspect-[4/5] p-8 flex items-center justify-center overflow-hidden"
      role="presentation"
      aria-hidden="true"
    >
      {/* Halo atrás do celular */}
      <div className="absolute w-48 h-48 rounded-full bg-novo-orange/15 blur-3xl" />

      {/* Celular */}
      <div className="relative w-[52%] max-w-[190px] rounded-[2rem] bg-novo-navy border border-novo-white/10 shadow-card-hover p-2.5">
        <div className="absolute left-1/2 top-2.5 -translate-x-1/2 w-14 h-1.5 rounded-full bg-novo-white/15" />
        <div className="rounded-[1.4rem] bg-novo-graphite overflow-hidden pt-6 pb-4 px-3">
          {/* Cabeçalho do app */}
          <div className="flex items-center gap-2 px-1 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-novo-orange animate-ping-soft" />
            <span className="text-[10px] font-semibold text-novo-white/70">
              Execução em campo
            </span>
          </div>

          {/* Grade de recursos */}
          <div className="grid grid-cols-2 gap-2">
            {appIcons.map((icon) => (
              <div
                key={icon.label}
                className="aspect-square rounded-lg bg-novo-white/5 flex items-center justify-center"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4 text-novo-white/50"
                >
                  <path d={icon.path} />
                </svg>
              </div>
            ))}
          </div>

          {/* Barra de progresso */}
          <div className="mt-4 px-1">
            <div className="h-1 rounded-full bg-novo-white/10 overflow-hidden">
              <div className="h-full w-3/4 rounded-full bg-novo-orange" />
            </div>
          </div>
        </div>
      </div>

      {/* Ícones saltando ao redor */}
      {bubbles.map((bubble, i) => {
        const icon = appIcons[i]
        return (
          <div
            key={icon.label}
            className={`absolute ${bubble.pos} w-14 h-14 rounded-2xl flex items-center justify-center shadow-card-hover animate-drift ${
              bubble.invert
                ? 'bg-novo-orange text-novo-white'
                : 'bg-novo-white text-novo-orange'
            }`}
            style={{ animationDelay: bubble.delay }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-6 h-6"
            >
              <path d={icon.path} />
            </svg>
          </div>
        )
      })}
    </div>
  )
}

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
            <SectionHeading
              label="O papel humano"
              title="O promotor é o guardião da marca na gôndola."
              subtitle="A tecnologia não substitui execução. Ela amplifica o que o promotor já faz — e transforma esse trabalho em informação que chega até a gestão."
              align="left"
              id="human-heading"
              className="mb-8"
            />

            <div className="flex flex-col gap-5">
              {pillars.map((item, i) => (
                <Reveal key={item.label} delay={0.15 + i * 0.08}>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-28">
                      <span className="inline-block text-xs font-bold text-novo-orange tracking-wide uppercase break-words leading-tight">
                        {item.label}
                      </span>
                    </div>
                    <p className="text-sm text-novo-gray leading-relaxed flex-1 border-l border-novo-navy/10 pl-4">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.55}>
              <blockquote className="mt-10 pt-8 border-t border-novo-navy/10">
                <p className="text-xl font-semibold text-novo-navy italic leading-relaxed">
                  &ldquo;Tecnologia e campo precisam conversar.&rdquo;
                </p>
              </blockquote>
            </Reveal>
          </div>

          {/* Visual — celular com ícones saltando (versatilidade do app) */}
          <Reveal delay={0.2} direction="right">
            <PhoneShowcase />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
