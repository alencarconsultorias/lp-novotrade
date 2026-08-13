import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { WhatsAppIcon } from '@/components/ui/CTAButton'
import { NAV_LINKS, WHATSAPP_URL, SITE_CONFIG } from '@/lib/config'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-novo-navy border-t border-novo-white/5" aria-label="Rodapé">
      <div className="container-brand py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <Logo variant="light" className="h-10 w-auto" />
            <p className="text-novo-white/50 text-sm leading-relaxed max-w-xs">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-novo-white/30 text-xs leading-relaxed max-w-xs">
              Presença que protege. Performance que transforma.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-novo-gray mb-5">
              Navegação
            </h3>
            <nav aria-label="Navegação do rodapé">
              <ul className="flex flex-col gap-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-novo-white/55 hover:text-novo-white transition-colors focus-brand"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-novo-gray mb-5">
              Contato
            </h3>
            <div className="flex flex-col gap-4">
              <Link
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm text-novo-white/70 hover:text-novo-orange transition-colors focus-brand group"
                aria-label="Abrir conversa no WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4 text-novo-orange flex-shrink-0" />
                WhatsApp
              </Link>
              <p className="text-xs text-novo-white/30">
                Atendimento comercial B2B
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-novo-white/8 pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-xs text-novo-white/25">
            © {currentYear} Novo Trade. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            {/* Links legais — preparados para conteúdo futuro */}
            <Link
              href="/privacidade"
              className="text-xs text-novo-white/25 hover:text-novo-white/50 transition-colors focus-brand"
            >
              Política de privacidade
            </Link>
            <Link
              href="/termos"
              className="text-xs text-novo-white/25 hover:text-novo-white/50 transition-colors focus-brand"
            >
              Termos de uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
