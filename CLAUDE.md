@AGENTS.md

# lp-novotrade

Landing page da **Novo Trade** — empresa de Trade Marketing inteligente. Single-page em Next.js com foco em conversão via WhatsApp.

**Versão atual:** `1.0.0` (`package.json`)

## Stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript 5**
- **Tailwind CSS 3** com design tokens customizados
- Animações de entrada em **CSS + IntersectionObserver** (componente `Reveal`) — sem Framer Motion
- **`@vercel/analytics`** (cookieless) para o evento `whatsapp_click`
- Fonte: Inter (Google Fonts via `next/font`)

## Estrutura

```
src/
  app/
    layout.tsx          # metadata SEO + JSON-LD + fonte + <Analytics/>
    page.tsx            # composição das seções em ordem
    opengraph-image.tsx # OG gerada via next/og (placeholder)
    robots.ts, sitemap.ts
    privacidade/, termos/  # stubs legais (noindex)
    globals.css
  components/
    layout/          # Header, Footer
    sections/        # Hero, Problem, Solution, HowItWorks,
                     # Technology, Benefits, OperationModels,
                     # Coverage, HumanExecution, Authority, FinalCTA
    ui/              # CTAButton, CountUp, Eyebrow, GridBackdrop, HeroGlobe, Logo, Reveal,
                     # SectionHeading, WhatsAppFAB
  lib/
    config.ts        # WHATSAPP_URL, NAV_LINKS, SITE_CONFIG, CTASource — única fonte de verdade
    analytics.ts     # trackWhatsAppClick(source)
    motion.ts        # BRAND_EASE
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

Escala de tipo: utilitárias `.heading-display`, `.heading-xl`, `.heading-lg`, `.heading-md` em `globals.css` (todas com `clamp`). Não há tokens `fontSize` no Tailwind.

## Convenções

- **Todas as strings de copy ficam dentro dos próprios componentes de seção** — não há i18n.
- **Todo CTA de WhatsApp passa por `<CTAButton isWhatsApp source="…">`** (`@/lib/config` + `trackWhatsAppClick`) — não hardcode o link nem duplique `<Link>`.
- Animações de scroll: `<Reveal>` / `<StaggerContainer>` (CSS + IntersectionObserver, respeitam `prefers-reduced-motion`).
- Visual do Hero: `<HeroGlobe fallback={<HeroVisual />}>` — globo em Canvas 2D sem dependências; o radar SVG fica como fallback (SSR e `prefers-reduced-motion`).
- `<SectionHeading>` padroniza `<h2>` + eyebrow (`size="xl" | "display"`); eyebrow avulso → `<Eyebrow>`.
- Grade decorativa de fundo → `<GridBackdrop>` (`onDark` em seções `bg-novo-navy`).
- Números animados → `<CountUp value="…">` (SSR já entrega o valor final).
- Opacidade de cor só com passos da escala do Tailwind 3.4 (`/5`, `/10`, `/15`, `/20`…). `/6`, `/8`, `/12` **não são gerados** e a borda cai no cinza padrão.
- `<CTAButton>` variantes `primary` / `secondary` / `ghost-dark` / `link`.

## Comandos

```bash
npm run dev        # servidor local (porta 3000)
npm run build      # build de produção
npm run lint       # ESLint (flat config)
npm run typecheck  # tsc --noEmit
npm run format     # Prettier
```

## Antes do deploy

- Confirmar número WhatsApp e `SITE_CONFIG.url` em `src/lib/config.ts`
- Substituir `src/app/opengraph-image.tsx` pela arte final (arquivo `opengraph-image.png` 1200×630 no mesmo diretório)
- Publicar conteúdo real em `/privacidade` e `/termos` (hoje `noindex`)
- Revisar o painel ilustrativo em `Technology.tsx`
- `public/favicon.svg` definitivo

## Changelog

- **1.1.0** — remoção do Framer Motion (reveal em CSS), analytics de conversão (`whatsapp_click`), `CTAButton` como ponto único de CTA, `sitemap.ts`/`robots.ts`, `opengraph-image` via next/og, skip link + a11y do menu mobile, headers de segurança, ESLint flat + Prettier + CI, unificação da escala tipográfica.
- **1.0.0** — primeira versão estável da landing page (seções completas, design tokens, integração WhatsApp).
