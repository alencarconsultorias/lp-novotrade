interface EyebrowProps {
  children: React.ReactNode
  /** `double` acrescenta um traço à direita (uso centralizado); `single` só à esquerda. */
  rule?: 'single' | 'double'
  className?: string
}

const dash = <span className="w-5 h-px bg-novo-orange" aria-hidden="true" />

export function Eyebrow({
  children,
  rule = 'single',
  className = '',
}: EyebrowProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] uppercase text-novo-orange ${className}`}
    >
      {dash}
      {children}
      {rule === 'double' && dash}
    </span>
  )
}
