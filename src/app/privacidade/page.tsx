import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Política de Privacidade | Novo Trade',
  description: 'Política de privacidade e tratamento de dados da Novo Trade.',
  robots: { index: false, follow: true },
}

export default function PrivacidadePage() {
  return (
    <main className="container-brand section-py max-w-2xl">
      <Link
        href="/"
        className="text-sm font-medium text-novo-orange focus-brand"
      >
        ← Voltar para a página inicial
      </Link>
      <h1 className="heading-lg text-novo-navy mt-8 mb-6">
        Política de Privacidade
      </h1>
      <p className="text-novo-gray leading-relaxed">
        Esta página receberá o texto completo da Política de Privacidade da Novo
        Trade, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei
        nº 13.709/2018). Enquanto o conteúdo definitivo não é publicado, entre
        em contato pelos canais oficiais para esclarecer dúvidas sobre o
        tratamento de dados.
      </p>
    </main>
  )
}
