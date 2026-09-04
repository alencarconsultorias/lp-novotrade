import { ImageResponse } from 'next/og'
import { SITE_CONFIG } from '@/lib/config'

// Placeholder programático até a arte final de OG (1200×630) ser fornecida.
// Trocar por um arquivo estático `opengraph-image.png` no mesmo diretório
// quando o design definitivo existir — o Next passa a usá-lo automaticamente.
export const alt = 'Novo Trade — Onde a Gôndola vira Inteligência'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '90px',
        background: '#0F172A',
        backgroundImage:
          'radial-gradient(ellipse 55% 55% at 82% 18%, rgba(255,100,0,0.18) 0%, transparent 70%)',
        color: '#F5F7FA',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '18px',
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#FF6400',
        }}
      >
        <div style={{ width: 56, height: 4, background: '#FF6400' }} />
        {SITE_CONFIG.name}
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0 20px',
          marginTop: '32px',
          fontSize: 82,
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: '-0.03em',
          maxWidth: '900px',
        }}
      >
        <span>Onde a Gôndola vira</span>
        <span style={{ color: '#FF6400' }}>Inteligência</span>
      </div>
      <div
        style={{
          marginTop: '36px',
          fontSize: 30,
          lineHeight: 1.4,
          color: 'rgba(245,247,250,0.6)',
          maxWidth: '820px',
        }}
      >
        {SITE_CONFIG.description}
      </div>
    </div>,
    { ...size }
  )
}
