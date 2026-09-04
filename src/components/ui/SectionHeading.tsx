import { Reveal } from './Reveal'
import { Eyebrow } from './Eyebrow'

interface SectionHeadingProps {
  label?: string
  title: string | React.ReactNode
  subtitle?: string | React.ReactNode
  align?: 'left' | 'center'
  variant?: 'dark' | 'light'
  size?: 'xl' | 'display'
  className?: string
  id?: string
}

export function SectionHeading({
  label,
  title,
  subtitle,
  align = 'center',
  variant = 'dark',
  size = 'xl',
  className = '',
  id,
}: SectionHeadingProps) {
  const isDark = variant === 'dark'
  const alignClass =
    align === 'center' ? 'text-center items-center' : 'text-left items-start'
  const headingClass = size === 'display' ? 'heading-display' : 'heading-xl'
  const centerMargin = align === 'center' ? 'mx-auto' : ''

  return (
    <Reveal className={`flex flex-col gap-4 ${alignClass} ${className}`}>
      {label && <Eyebrow rule="double">{label}</Eyebrow>}
      <h2
        id={id}
        className={`${headingClass} text-balance ${
          isDark ? 'text-novo-navy' : 'text-novo-white'
        } max-w-3xl ${centerMargin}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-lg leading-relaxed max-w-2xl ${
            isDark ? 'text-novo-gray' : 'text-novo-white/60'
          } ${centerMargin}`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
