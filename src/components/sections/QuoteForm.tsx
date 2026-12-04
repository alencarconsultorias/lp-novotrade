'use client'

import { useState } from 'react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { WhatsAppIcon } from '@/components/ui/CTAButton'
import { buildQuoteUrl } from '@/lib/config'
import { trackWhatsAppClick } from '@/lib/analytics'

type Errors = { company?: string; stores?: string }

const inputClass =
  'w-full rounded-brand border border-novo-navy/15 bg-white px-4 py-3 text-base text-novo-navy placeholder:text-novo-gray/60 focus:border-novo-orange focus:outline-none focus:ring-2 focus:ring-novo-orange/20 aria-[invalid=true]:border-red-500'

export function QuoteForm() {
  const [errors, setErrors] = useState<Errors>({})

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (k: string) => String(data.get(k) ?? '').trim()

    const company = get('company')
    const stores = get('stores')
    const next: Errors = {}
    if (!company) next.company = 'Informe o nome da indústria ou rede.'
    if (!stores) next.stores = 'Informe a quantidade de lojas.'
    else if (!/^\d+$/.test(stores) || Number(stores) < 1)
      next.stores = 'Use um número maior que zero.'

    setErrors(next)
    if (next.company || next.stores) {
      e.currentTarget
        .querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus()
      return
    }

    trackWhatsAppClick('quote-form')
    const url = buildQuoteUrl({
      company,
      stores,
      regions: get('regions'),
      skus: get('skus'),
    })
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section
      id="cotacao"
      className="bg-novo-white section-py"
      aria-labelledby="quote-heading"
    >
      <div className="container-brand">
        <SectionHeading
          label="Solicite uma cotação"
          title="Conte o tamanho da sua operação e receba uma proposta"
          subtitle="Preencha os dados abaixo e continue a conversa direto pelo WhatsApp com nosso time comercial."
          id="quote-heading"
          className="mb-12"
        />

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto max-w-2xl rounded-2xl border border-novo-navy/10 bg-white p-6 sm:p-10 shadow-sm"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="quote-company"
                  className="mb-2 block text-sm font-semibold text-novo-navy"
                >
                  Nome da indústria ou rede{' '}
                  <span className="text-novo-orange" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="quote-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  required
                  placeholder="Ex.: Indústria Alfa"
                  className={inputClass}
                  aria-invalid={!!errors.company}
                  aria-describedby={
                    errors.company ? 'quote-company-err' : undefined
                  }
                />
                {errors.company && (
                  <p
                    id="quote-company-err"
                    className="mt-1.5 text-sm text-red-600"
                  >
                    {errors.company}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quote-stores"
                  className="mb-2 block text-sm font-semibold text-novo-navy"
                >
                  Quantidade de lojas{' '}
                  <span className="text-novo-orange" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="quote-stores"
                  name="stores"
                  type="text"
                  inputMode="numeric"
                  required
                  placeholder="Ex.: 150"
                  className={inputClass}
                  aria-invalid={!!errors.stores}
                  aria-describedby={
                    errors.stores ? 'quote-stores-err' : undefined
                  }
                />
                {errors.stores && (
                  <p
                    id="quote-stores-err"
                    className="mt-1.5 text-sm text-red-600"
                  >
                    {errors.stores}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quote-skus"
                  className="mb-2 block text-sm font-semibold text-novo-navy"
                >
                  Quantidade de SKUs{' '}
                  <span className="font-normal text-novo-gray">(opcional)</span>
                </label>
                <input
                  id="quote-skus"
                  name="skus"
                  type="text"
                  inputMode="numeric"
                  placeholder="Ex.: 40"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="quote-regions"
                  className="mb-2 block text-sm font-semibold text-novo-navy"
                >
                  Regiões de atendimento{' '}
                  <span className="font-normal text-novo-gray">(opcional)</span>
                </label>
                <input
                  id="quote-regions"
                  name="regions"
                  type="text"
                  placeholder="Ex.: Sudeste e Sul, interior de SP"
                  className={inputClass}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary focus-brand mt-8 w-full justify-center py-4 text-base"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Enviar cotação pelo WhatsApp
            </button>
            <p className="mt-4 text-center text-sm text-novo-gray">
              Você será redirecionado ao WhatsApp com a mensagem já preenchida.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
