import Image from 'next/image'

interface LogoProps {
  className?: string
  variant?: 'default' | 'white'
}

export function Logo({ className = '', variant = 'default' }: LogoProps) {
  if (variant === 'white') {
    return (
      <Image
        src="/nt-extensive-white.png"
        alt="Novo Trade"
        width={3001}
        height={1002}
        priority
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
        priority
        className={`w-auto ${className}`}
      />
    </span>
  )
}
