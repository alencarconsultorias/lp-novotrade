@AGENTS.md

# lp-novotrade

Landing page da **Novo Trade** — empresa de Trade Marketing inteligente. Single-page em Next.js com foco em conversão via WhatsApp.

**Versão atual:** `1.0.0` (`package.json`)

## Stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript 5**
- **Tailwind CSS 3** com design tokens customizados
- **Framer Motion 11** para animações de entrada (componente `Reveal`)
- Fonte: Inter (Google Fonts via `next/font`)

## Estrutura

```
src/
  app/
    layout.tsx       # metadata SEO + JSON-LD + fonte
    page.tsx         # composição das seções em ordem
    globals.css
  components/
    layout/          # Header, Footer
    sections/        # Hero, Problem, Solution, HowItWorks,
                     # Technology, Benefits, OperationModels,
                     # Coverage, HumanExecution, Authority, FinalCTA
    ui/              # CTAButton, Logo, Reveal, SectionHeading, WhatsAppFAB
  lib/
    config.ts        # WHATSAPP_URL, NAV_LINKS, SITE_CONFIG — única fonte de verdade
```

## Design tokens (Tailwind)

| Token | Valor |
|---|---|
| `novo-orange` | `#FF6400` |
| `novo-navy` | `#0F172A` |
| `novo-graphite` | `#24324A` |
| `novo-gray` | `#687280` |
| `novo-white` | `#F5F7FA` |
| `rounded-brand` | `0.625rem` |

Escalas de tipo display: `display-2xl`, `display-xl`, `display-lg`, `display-md` (todas com `clamp`).

## Convenções

- **Todas as strings de copy ficam dentro dos próprios componentes de seção** — não há i18n.
- **CTA primário sempre usa `WHATSAPP_URL` de `@/lib/config`** — não hardcode o link em componentes.
- O número do WhatsApp em `config.ts` tem aviso de validação pendente antes do deploy.
- Animações de scroll usam o componente `<Reveal>` (Framer Motion `whileInView`).
- `<SectionHeading>` padroniza `<h2>` com eyebrow opcional.
- `<CTAButton>` encapsula o link de WhatsApp com variantes `primary` / `secondary`.

## Comandos

```bash
npm run dev      # servidor local (porta 3000)
npm run build    # build de produção
npm run lint     # ESLint
```

## Antes do deploy

- Confirmar número WhatsApp em `src/lib/config.ts` (linha 2: `WHATSAPP_RAW`)
- Adicionar `public/og-image.png` (1200×630) e `public/favicon.svg`

## Changelog

- **1.0.0** — primeira versão estável da landing page (seções completas, design tokens, integração WhatsApp).
