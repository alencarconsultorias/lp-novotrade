import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { CTAButton, WhatsAppIcon } from '@/components/ui/CTAButton'
import { NAV_LINKS, SITE_CONFIG } from '@/lib/config'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer
      className="bg-novo-navy border-t border-novo-white/5"
      aria-label="Rodapé"
    >
      <div className="container-brand py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <Logo variant="white" className="h-10" />
            <p className="text-novo-white/60 text-sm leading-relaxed max-w-xs">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-novo-white/45 text-xs leading-relaxed max-w-xs">
              Presença que protege. Performance que transforma.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-novo-white/60 mb-5">
              Navegação
            </h3>
            <nav aria-label="Navegação do rodapé">
              <ul className="flex flex-col gap-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-novo-white/65 hover:text-novo-white transition-colors focus-brand"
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
            <h3 className="text-xs font-semibold tracking-widest uppercase text-novo-white/60 mb-5">
              Contato
            </h3>
            <div className="flex flex-col gap-4">
              <CTAButton
                variant="link"
                isWhatsApp
                source="footer"
                icon={
                  <WhatsAppIcon className="w-4 h-4 text-novo-orange flex-shrink-0" />
                }
                className="inline-flex items-center gap-2.5 text-sm text-novo-white/75 hover:text-novo-orange transition-colors"
              >
                WhatsApp
              </CTAButton>
              <p className="text-xs text-novo-white/45">
                Atendimento comercial B2B
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-novo-white/10 pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-xs text-novo-white/45">
            © {currentYear} Novo Trade. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacidade"
              className="text-xs text-novo-white/45 hover:text-novo-white/70 transition-colors focus-brand"
            >
              Política de privacidade
            </Link>
            <Link
              href="/termos"
              className="text-xs text-novo-white/45 hover:text-novo-white/70 transition-colors focus-brand"
            >
              Termos de uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
