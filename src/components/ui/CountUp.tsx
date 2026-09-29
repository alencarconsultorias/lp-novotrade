'use client'

import { useEffect } from 'react'
import { useInViewOnce } from './Reveal'

interface CountUpProps {
  /** Valor final como exibido, ex.: `10+`, `360°`, `1.284`, `92%`. */
  value: string
  /** Duração em ms. */
  duration?: number
  className?: string
}

/**
 * Conta de 0 até o número de `value` quando entra no viewport, preservando
 * prefixo/sufixo. O HTML do servidor já traz o valor final (SEO, sem JS e
 * `prefers-reduced-motion`); leitores de tela recebem só o valor final.
 */
export function CountUp({
  value,
  duration = 1400,
  className = '',
}: CountUpProps) {
  const { ref, inView } = useInViewOnce<HTMLSpanElement>()

  useEffect(() => {
    const el = ref.current
    const match = value.match(/^(\D*)([\d.]+)(.*)$/)
    if (!el || !match) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const [, prefix, digits, suffix] = match
    const target = Number(digits.replace(/\./g, ''))
    const format = (n: number) =>
      `${prefix}${n.toLocaleString('pt-BR')}${suffix}`

    if (!inView) {
      el.textContent = format(0)
      return
    }

    let start: number | undefined
    let raf = 0
    const tick = (t: number) => {
      start ??= t
      const p = Math.min((t - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      el.textContent = format(Math.round(target * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      el.textContent = value
    }
  }, [inView, value, duration, ref])

  return (
    <span className={`tabular-nums ${className}`}>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
    </span>
  )
}
