'use client'

import { useEffect, useRef, useState } from 'react'

/** Dispara `true` uma única vez quando o elemento entra no viewport. */
export function useInViewOnce<T extends HTMLElement>(rootMargin = '-60px') {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [inView, rootMargin])

  return { ref, inView }
}

interface RevealProps {
  children: React.ReactNode
  delay?: number
  className?: string
  direction?: 'up' | 'left' | 'right' | 'none'
}

/**
 * Anima a entrada do conteúdo (fade + deslocamento) quando ele entra no
 * viewport. Implementado com IntersectionObserver + transições CSS — respeita
 * `prefers-reduced-motion` automaticamente (ver globals.css).
 */
export function Reveal({
  children,
  delay = 0,
  className = '',
  direction = 'up',
}: RevealProps) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      data-direction={direction}
      data-shown={inView || undefined}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  )
}

/**
 * Revela os filhos diretos em cascata. Cada filho recebe um atraso incremental
 * de `staggerDelay` segundos (ver regras `.stagger` em globals.css).
 */
export function StaggerContainer({
  children,
  className = '',
  staggerDelay = 0.08,
}: {
  children: React.ReactNode
  className?: string
  staggerDelay?: number
}) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={`stagger ${className}`}
      data-shown={inView || undefined}
      style={{ '--stagger': `${staggerDelay}s` } as React.CSSProperties}
    >
      {children}
    </div>
  )
}
