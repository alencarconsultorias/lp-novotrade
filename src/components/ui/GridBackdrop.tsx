interface GridBackdropProps {
  /** Opacidade da grade, 0–100 (mapeada para as classes `opacity-*` do Tailwind). */
  opacity?: 40 | 50 | 60 | 100
  className?: string
}

const opacityClass: Record<
  NonNullable<GridBackdropProps['opacity']>,
  string
> = {
  40: 'opacity-40',
  50: 'opacity-50',
  60: 'opacity-60',
  100: 'opacity-100',
}

/** Textura de grade decorativa que preenche a seção pai (`relative`). */
export function GridBackdrop({
  opacity = 40,
  className = '',
}: GridBackdropProps) {
  return (
    <div
      className={`absolute inset-0 bg-grid-dark ${opacityClass[opacity]} ${className}`}
      style={{ backgroundSize: '48px 48px' }}
      aria-hidden="true"
    />
  )
}
