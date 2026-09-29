'use client'

import { useEffect, useRef, useState } from 'react'

/*
 * Globo de pontos em Canvas 2D (sem dependências): PDVs pelo Brasil enviando
 * dados em arcos até um hub central, com um anel orbital "360°".
 *
 * - O `fallback` (SVG do Hero, renderizado no servidor) aparece primeiro e só
 *   some quando o primeiro quadro do globo foi desenhado.
 * - `prefers-reduced-motion` → o globo não é montado; fica o fallback.
 * - Pausa fora do viewport e com a aba oculta; DPR limitado a 2.
 */

const DEG = Math.PI / 180

// Centro do enquadramento (≈ centro do Brasil)
const VIEW_LON = -52
const VIEW_LAT = -14
// Oscilação horizontal da rotação (graus) e período (ms)
const SWAY_DEG = 22
const SWAY_MS = 26000

// Contorno simplificado da América do Sul [lon, lat] — só para dar forma ao continente
const SOUTH_AMERICA: [number, number][] = [
  [-77.5, 8.5],
  [-72, 12],
  [-63, 10.7],
  [-60, 8.5],
  [-52, 5],
  [-50, 0],
  [-44, -2.5],
  [-35, -5],
  [-35, -9],
  [-39, -15],
  [-40, -22],
  [-44, -23],
  [-48, -26],
  [-53, -34],
  [-58, -38.5],
  [-62, -41],
  [-65, -45],
  [-67, -47],
  [-69, -52],
  [-68.5, -55],
  [-72, -53.5],
  [-75, -48],
  [-73.5, -42],
  [-73, -37],
  [-71.5, -30],
  [-70.5, -18],
  [-76, -14],
  [-81, -6],
  [-80, -1],
  [-79, 1.5],
  [-78, 7],
]

// PDVs (capitais) [lon, lat] — o primeiro é o hub
const HUB: [number, number] = [-47.93, -15.78]
const PDVS: [number, number][] = [
  [-46.63, -23.55],
  [-43.2, -22.9],
  [-43.94, -19.92],
  [-38.5, -12.97],
  [-34.9, -8.05],
  [-38.52, -3.73],
  [-60.02, -3.1],
  [-48.5, -1.46],
  [-49.27, -25.43],
  [-51.23, -30.03],
  [-56.1, -15.6],
  [-54.65, -20.44],
  [-48.55, -27.6],
]

type Vec3 = [number, number, number]

function toVec([lon, lat]: [number, number]): Vec3 {
  const la = lat * DEG
  const lo = lon * DEG
  return [
    Math.cos(la) * Math.sin(lo),
    Math.sin(la),
    Math.cos(la) * Math.cos(lo),
  ]
}

function inPolygon(lon: number, lat: number, poly: [number, number][]) {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]
    const [xj, yj] = poly[j]
    if (
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi
    )
      inside = !inside
  }
  return inside
}

/** Grade de pontos quase equidistantes na esfera; `keep` filtra por lon/lat. */
function sphereGrid(step: number, keep: (lon: number, lat: number) => boolean) {
  const out: Vec3[] = []
  for (let lat = -90 + step / 2; lat < 90; lat += step) {
    const n = Math.max(1, Math.round((360 / step) * Math.cos(lat * DEG)))
    for (let k = 0; k < n; k++) {
      const lon = -180 + (360 * k) / n
      if (keep(lon, lat)) out.push(toVec([lon, lat]))
    }
  }
  return out
}

/** Ponto da curva de Bézier quadrática p0 → c → p1 em t. */
function bezier(
  p0: { x: number; y: number },
  c: { x: number; y: number },
  p1: { x: number; y: number },
  t: number
) {
  const u = 1 - t
  return {
    x: u * u * p0.x + 2 * u * t * c.x + t * t * p1.x,
    y: u * u * p0.y + 2 * u * t * c.y + t * t * p1.y,
  }
}

export function HeroGlobe({ fallback }: { fallback: React.ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!wrap || !canvas || !ctx) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ocean = sphereGrid(3.2, (lo, la) => !inPolygon(lo, la, SOUTH_AMERICA))
    const land = sphereGrid(1.6, (lo, la) => inPolygon(lo, la, SOUTH_AMERICA))
    const hub = toVec(HUB)
    const pdvs = PDVS.map(toVec)

    let w = 0
    let h = 0
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = wrap.clientWidth
      h = wrap.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(wrap)

    // Parallax do ponteiro (só mouse/trackpad)
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    if (finePointer) window.addEventListener('pointermove', onPointer)

    let raf = 0
    let running = false
    let first = true

    const frame = (time: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.05
      pointer.y += (pointer.ty - pointer.y) * 0.05

      const rot =
        (-VIEW_LON +
          Math.sin((time / SWAY_MS) * Math.PI * 2) * SWAY_DEG +
          pointer.x * 10) *
        DEG
      const tilt = (VIEW_LAT + pointer.y * 6) * DEG
      const cr = Math.cos(rot)
      const sr = Math.sin(rot)
      const ct = Math.cos(tilt)
      const st = Math.sin(tilt)

      const cx = w / 2
      const cy = h / 2
      const R = Math.min(w, h) * 0.46

      // Rotação em Y (longitude) seguida de X (latitude)
      const project = (v: Vec3) => {
        const x1 = v[0] * cr + v[2] * sr
        const z1 = -v[0] * sr + v[2] * cr
        const y2 = v[1] * ct - z1 * st
        const z2 = v[1] * st + z1 * ct
        return { x: cx + x1 * R, y: cy - y2 * R, z: z2 }
      }

      ctx.clearRect(0, 0, w, h)

      // Halo
      const halo = ctx.createRadialGradient(
        cx,
        cy,
        R * 0.5,
        cx,
        cy,
        Math.min(w, h) / 2
      )
      halo.addColorStop(0, 'rgba(255,100,0,0.10)')
      halo.addColorStop(1, 'rgba(255,100,0,0)')
      ctx.fillStyle = halo
      ctx.fillRect(0, 0, w, h)

      // Anel orbital 360° — metade de trás antes do globo, da frente depois
      const ringTilt = -18 * DEG
      const ringRx = R * 1.32
      const ringRy = R * 0.26
      const ringPoint = (a: number) => {
        const ex = Math.cos(a) * ringRx
        const ey = Math.sin(a) * ringRy
        return {
          x: cx + ex * Math.cos(ringTilt) - ey * Math.sin(ringTilt),
          y: cy + ex * Math.sin(ringTilt) + ey * Math.cos(ringTilt),
        }
      }
      const drawRing = (from: number, to: number, alpha: number) => {
        ctx.beginPath()
        for (let a = from; a <= to + 1e-6; a += Math.PI / 48) {
          const p = ringPoint(a)
          if (a === from) ctx.moveTo(p.x, p.y)
          else ctx.lineTo(p.x, p.y)
        }
        ctx.strokeStyle = `rgba(15,23,42,${alpha})`
        ctx.lineWidth = 1
        ctx.setLineDash([3, 5])
        ctx.stroke()
        ctx.setLineDash([])
      }
      const satA = ((time / 9000) * Math.PI * 2) % (Math.PI * 2)
      const drawSat = () => {
        const p = ringPoint(satA)
        ctx.beginPath()
        ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2)
        ctx.fillStyle = '#FF6400'
        ctx.fill()
      }
      drawRing(Math.PI, Math.PI * 2, 0.12)
      if (satA > Math.PI) drawSat()

      // Contorno do globo
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(245,247,250,0.85)'
      ctx.fill()
      ctx.strokeStyle = 'rgba(15,23,42,0.10)'
      ctx.lineWidth = 1
      ctx.stroke()

      // Pontos — agrupados por faixa de profundidade para poucos fill()
      const drawDots = (
        dots: Vec3[],
        size: number,
        rgb: string,
        maxA: number
      ) => {
        const buckets: number[][] = [[], [], [], []]
        for (const v of dots) {
          const p = project(v)
          if (p.z <= 0.02) continue
          const b = Math.min(3, Math.floor(p.z * 4))
          buckets[b].push(p.x, p.y)
        }
        buckets.forEach((pts, b) => {
          if (!pts.length) return
          ctx.fillStyle = `rgba(${rgb},${(maxA * (b + 1)) / 4})`
          ctx.beginPath()
          for (let i = 0; i < pts.length; i += 2)
            ctx.rect(pts[i] - size / 2, pts[i + 1] - size / 2, size, size)
          ctx.fill()
        })
      }
      drawDots(ocean, 1.5, '15,23,42', 0.3)
      drawDots(land, 1.9, '36,50,74', 0.9)

      // Arcos PDV → hub (curvas em tela — de frente, a elevação 3D some),
      // com um pulso de dados percorrendo cada um
      const hp = project(hub)
      pdvs.forEach((v, i) => {
        const p0 = project(v)
        if (p0.z <= 0) return
        const dx = hp.x - p0.x
        const dy = hp.y - p0.y
        const dist = Math.hypot(dx, dy) || 1
        // Normal apontando para cima → arcos "saltam" até o hub
        let nx = -dy / dist
        let ny = dx / dist
        if (ny > 0) {
          nx = -nx
          ny = -ny
        }
        const c = {
          x: (p0.x + hp.x) / 2 + nx * dist * 0.45,
          y: (p0.y + hp.y) / 2 + ny * dist * 0.45,
        }

        ctx.beginPath()
        ctx.moveTo(p0.x, p0.y)
        ctx.quadraticCurveTo(c.x, c.y, hp.x, hp.y)
        ctx.strokeStyle = 'rgba(255,100,0,0.3)'
        ctx.lineWidth = 1
        ctx.stroke()

        const head = (time / 2600 + i * 0.37) % 1
        const tail = Math.max(0, head - 0.18)
        ctx.beginPath()
        for (let k = 0; k <= 8; k++) {
          const q = bezier(p0, c, hp, tail + ((head - tail) * k) / 8)
          if (k === 0) ctx.moveTo(q.x, q.y)
          else ctx.lineTo(q.x, q.y)
        }
        ctx.strokeStyle = 'rgba(255,100,0,0.95)'
        ctx.lineWidth = 1.8
        ctx.lineCap = 'round'
        ctx.stroke()
      })

      // PDVs com anel pulsante
      pdvs.forEach((v, i) => {
        const p = project(v)
        if (p.z <= 0) return
        const phase = (time / 2400 + i * 0.29) % 1
        ctx.beginPath()
        ctx.arc(p.x, p.y, 2 + phase * 9, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(255,100,0,${0.45 * (1 - phase)})`
        ctx.lineWidth = 1
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2)
        ctx.fillStyle = '#FF6400'
        ctx.fill()
      })

      // Hub
      const hubPhase = (time / 3000) % 1
      ctx.beginPath()
      ctx.arc(hp.x, hp.y, 7 + hubPhase * 16, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(255,100,0,${0.22 * (1 - hubPhase)})`
      ctx.fill()
      ctx.beginPath()
      ctx.arc(hp.x, hp.y, 7, 0, Math.PI * 2)
      ctx.fillStyle = '#0F172A'
      ctx.fill()
      ctx.beginPath()
      ctx.arc(hp.x, hp.y, 4, 0, Math.PI * 2)
      ctx.fillStyle = '#FF6400'
      ctx.fill()

      drawRing(0, Math.PI, 0.28)
      if (satA <= Math.PI) drawSat()

      if (first) {
        first = false
        setReady(true)
      }
      raf = requestAnimationFrame(frame)
    }

    const start = () => {
      if (running) return
      running = true
      raf = requestAnimationFrame(frame)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    let onScreen = false
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      if (onScreen && !document.hidden) start()
      else stop()
    })
    io.observe(wrap)
    const onVisibility = () => {
      if (document.hidden) stop()
      else if (onScreen) start()
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pointermove', onPointer)
    }
  }, [])

  return (
    <div ref={wrapRef} className="relative w-full h-full" aria-hidden="true">
      <div
        className={`transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`}
      >
        {fallback}
      </div>
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
          ready ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}
