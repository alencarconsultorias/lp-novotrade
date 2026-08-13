'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

interface SectionHeadingProps {
  label?: string
  title: string | React.ReactNode
  subtitle?: string | React.ReactNode
  align?: 'left' | 'center'
  variant?: 'dark' | 'light'
  className?: string
  id?: string
}

export function SectionHeading({
  label,
  title,
  subtitle,
  align = 'center',
  variant = 'dark',
  className = '',
  id,
}: SectionHeadingProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const isDark = variant === 'dark'
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`flex flex-col gap-4 ${alignClass} ${className}`}
    >
      {label && (
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] uppercase text-novo-orange">
          <span className="w-5 h-px bg-novo-orange" aria-hidden="true" />
          {label}
          <span className="w-5 h-px bg-novo-orange" aria-hidden="true" />
        </span>
      )}
      <h2
        id={id}
        className={`heading-xl text-balance ${isDark ? 'text-novo-navy' : 'text-novo-white'} max-w-3xl ${align === 'center' ? 'mx-auto' : ''}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-lg leading-relaxed max-w-2xl ${isDark ? 'text-novo-gray' : 'text-novo-white/60'} ${align === 'center' ? 'mx-auto' : ''}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
