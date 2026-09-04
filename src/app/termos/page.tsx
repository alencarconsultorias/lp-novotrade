import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Termos de Uso | Novo Trade',
  description: 'Termos de uso do site da Novo Trade.',
  robots: { index: false, follow: true },
}

export default function TermosPage() {
  return (
    <main className="container-brand section-py max-w-2xl">
      <Link
        href="/"
        className="text-sm font-medium text-novo-orange focus-brand"
      >
        ← Voltar para a página inicial
      </Link>
      <h1 className="heading-lg text-novo-navy mt-8 mb-6">Termos de Uso</h1>
      <p className="text-novo-gray leading-relaxed">
        Esta página receberá o texto completo dos Termos de Uso do site da Novo
        Trade. Enquanto o conteúdo definitivo não é publicado, o uso deste site
        implica concordância com as práticas comerciais usuais da empresa.
      </p>
    </main>
  )
}
