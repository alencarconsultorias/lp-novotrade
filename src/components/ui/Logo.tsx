'use client'

interface LogoProps {
  variant?: 'light' | 'dark'
  className?: string
}

export function Logo({ variant = 'light', className = '' }: LogoProps) {
  const wordColor = variant === 'light' ? '#F5F7FA' : '#0F172A'
  const subColor = variant === 'light' ? '#687280' : '#687280'

  return (
    <svg
      viewBox="0 0 160 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Novo Trade"
      role="img"
      className={className}
    >
      {/* Marca geométrica — retângulo laranja com detalhe de dados */}
      <rect x="0" y="6" width="4" height="24" rx="1" fill="#FF6400" />
      <rect x="6" y="12" width="4" height="18" rx="1" fill="#FF6400" opacity="0.5" />
      <rect x="12" y="18" width="4" height="12" rx="1" fill="#FF6400" opacity="0.25" />

      {/* NOVO */}
      <text
        x="22"
        y="26"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="20"
        fontWeight="800"
        letterSpacing="-0.5"
        fill={wordColor}
      >
        NOVO
      </text>

      {/* TRADE */}
      <text
        x="22"
        y="35"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="10"
        fontWeight="500"
        letterSpacing="3"
        fill={subColor}
      >
        TRADE
      </text>
    </svg>
  )
}
