import Image from 'next/image'

interface LogoProps {
  className?: string
  variant?: 'default' | 'white'
}

// Ativos em PNG de alta resolução (3001×1002) renderizados a ~36–40px de altura.
// `sizes` evita o aviso do next/image; só o logo do topo recebe `priority`.
export function Logo({ className = '', variant = 'default' }: LogoProps) {
  if (variant === 'white') {
    return (
      <Image
        src="/nt-extensive-white.png"
        alt="Novo Trade"
        width={3001}
        height={1002}
        sizes="160px"
        className={`w-auto self-start ${className}`}
      />
    )
  }

  return (
    <span className="inline-flex items-center bg-novo-white rounded-brand px-3 py-1.5">
      <Image
        src="/nt-extensive.png"
        alt="Novo Trade"
        width={3001}
        height={1002}
        sizes="150px"
        priority
        className={`w-auto ${className}`}
      />
    </span>
  )
}
