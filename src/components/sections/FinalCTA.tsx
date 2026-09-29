import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GridBackdrop } from '@/components/ui/GridBackdrop'
import { CTAButton } from '@/components/ui/CTAButton'

export function FinalCTA() {
  return (
    <section
      id="contato"
      className="bg-novo-navy section-py relative overflow-hidden"
      aria-labelledby="finalcta-heading"
    >
      {/* Gradiente de profundidade */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(255,100,0,0.2) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      <GridBackdrop onDark opacity={100} />

      <div className="container-brand relative z-10 text-center">
        <SectionHeading
          label="Fale com a Novo Trade"
          size="display"
          title={
            <>
              Sua gôndola já gera informação.
              <br />
              <span className="text-novo-white/50">
                A questão é se você está conseguindo enxergá-la.
              </span>
            </>
          }
          subtitle="Conecte execução, evidências e dados em uma operação de Trade Marketing construída para sua indústria."
          variant="light"
          id="finalcta-heading"
          className="mb-10"
        />

        <Reveal delay={0.1}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <span className="relative inline-flex self-center">
              <span
                className="cta-halo absolute -inset-2 rounded-2xl bg-novo-orange/50 blur-xl"
                aria-hidden="true"
              />
              <CTAButton
                isWhatsApp
                source="final-cta"
                className="text-base py-4 px-8 shadow-glow-orange"
              >
                Falar com a Novo Trade
              </CTAButton>
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="pt-10 border-t border-novo-white/10">
            <p className="text-base text-novo-white/70 font-semibold tracking-wide">
              Presença que protege. Performance que transforma.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
