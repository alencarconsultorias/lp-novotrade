'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { CTAButton, WhatsAppIcon } from '@/components/ui/CTAButton'
import { NAV_LINKS, WHATSAPP_URL } from '@/lib/config'
import { trackWhatsAppClick } from '@/lib/analytics'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        setScrolled(window.scrollY > 48)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // Trava o scroll, prende o foco no menu e fecha no Esc enquanto aberto.
  useEffect(() => {
    if (!menuOpen) return
    document.body.style.overflow = 'hidden'

    const toggle = toggleRef.current
    const menu = menuRef.current
    const focusables = menu?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])'
    )
    focusables?.[0]?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        return
      }
      if (e.key !== 'Tab' || !focusables || focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKeyDown)
      toggle?.focus()
    }
  }, [menuOpen])

  return (
    <>
      <a href="#main-content" className="skip-link focus-brand">
        Pular para o conteúdo
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-novo-white/95 backdrop-blur-md shadow-[0_1px_12px_0_rgba(15,23,42,0.06)] border-b border-novo-navy/5'
            : 'bg-novo-white/70 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="container-brand flex items-center justify-between h-16 lg:h-20">
          <Link
            href="/"
            aria-label="Novo Trade — página inicial"
            className="focus-brand"
          >
            <Logo className="h-9" />
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden lg:flex items-center gap-8"
            aria-label="Navegação principal"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-novo-graphite/80 hover:text-novo-navy transition-colors duration-200 focus-brand"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center">
            <CTAButton
              isWhatsApp
              source="header-desktop"
              className="text-sm py-2.5 px-5 min-h-0 min-w-0"
              icon={<WhatsAppIcon className="w-4 h-4" />}
            >
              Falar no WhatsApp
            </CTAButton>
          </div>

          {/* Mobile hamburger */}
          <button
            ref={toggleRef}
            onClick={() => setMenuOpen((v) => !v)}
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 focus-brand rounded-brand"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span
              className={`block w-6 h-0.5 bg-novo-navy transition-all duration-200 ${
                menuOpen ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-novo-navy transition-all duration-200 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-novo-navy transition-all duration-200 ${
                menuOpen ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          ref={menuRef}
          id="mobile-menu"
          className="mobile-menu fixed inset-0 z-30 bg-novo-white flex flex-col pt-20 lg:hidden"
        >
          <nav
            className="flex flex-col px-6 py-8 gap-2"
            aria-label="Menu mobile"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block text-2xl font-semibold text-novo-navy py-3 border-b border-novo-navy/10 hover:text-novo-orange transition-colors focus-brand"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackWhatsAppClick('header-mobile')
                setMenuOpen(false)
              }}
              className="btn-primary w-full justify-center text-base py-4 mt-8"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Falar no WhatsApp
            </Link>
          </nav>
        </div>
      )}
    </>
  )
}
