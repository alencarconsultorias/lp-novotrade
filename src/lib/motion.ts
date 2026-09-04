// Curva de easing da marca — espelha `--transition-brand` (globals.css) e
// `transitionTimingFunction.brand` (tailwind.config.ts). Ponto único para uso
// em JS/inline styles.
export const BRAND_EASE = [0.25, 0.46, 0.45, 0.94] as const
export const BRAND_EASE_CSS = 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
