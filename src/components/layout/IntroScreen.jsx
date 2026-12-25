import { useCallback, useEffect, useRef, useState } from 'react'
import { BRAND } from '../../data/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export const INTRO_STORAGE_KEY = 'varqs_intro_seen'

const ASSEMBLE_MS = 2200
const HOLD_MS = 500
const MOVE_MS = 1300
const FADE_MS = 400
const FALLBACK_MS = 4000
const HEADER_HEIGHT_PX = 73
const NAVY = '#17232d'
const BORDER = 'rgba(255, 255, 255, 0.1)'

function markIntroSeen() {
  try {
    sessionStorage.setItem(INTRO_STORAGE_KEY, '1')
  } catch {
    // Ignorar en navegadores con almacenamiento restringido
  }
}

// Generador determinista sencillo para una dispersión consistente
function hashSeed(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123
  return x - Math.floor(x)
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3)
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function sampleLogoParticles(logo, startX, startY, startW, startH, vw) {
  const sw = Math.max(1, Math.round(startW))
  const sh = Math.max(1, Math.round(startH))
  const stepX = startW / sw
  const stepY = startH / sh
  const cellSize = vw < 640 ? 3 : 4

  const offscreen = document.createElement('canvas')
  offscreen.width = sw
  offscreen.height = sh
  const offCtx = offscreen.getContext('2d', { willReadFrequently: true })
  if (!offCtx) return null

  offCtx.drawImage(logo, 0, 0, sw, sh)
  const { data } = offCtx.getImageData(0, 0, sw, sh)

  const spreadScale = Math.min(1, Math.max(0.55, vw / 900))
  const particles = []
  let idx = 0

  for (let row = 0; row < sh; row += cellSize) {
    for (let col = 0; col < sw; col += cellSize) {
      const sampleX = Math.min(sw - 1, col + Math.floor(cellSize / 2))
      const sampleY = Math.min(sh - 1, row + Math.floor(cellSize / 2))
      const offset = (sampleY * sw + sampleX) * 4
      const a = data[offset + 3]
      if (a <= 40) continue

      const r = data[offset]
      const g = data[offset + 1]
      const b = data[offset + 2]

      const tx = startX + col * stepX
      const ty = startY + row * stepY
      const seed1 = hashSeed(idx * 3 + 1)
      const seed2 = hashSeed(idx * 3 + 2)
      const seed3 = hashSeed(idx * 3 + 3)

      const angle = seed1 * Math.PI * 2
      const distance = (160 + seed2 * 200) * spreadScale
      const sx = tx + Math.cos(angle) * distance
      const sy = ty + Math.sin(angle) * distance * 0.85

      // Oleada izquierda -> derecha: el 100 % llega antes de globalT = 0.78
      const delay = (col / sw) * 0.16 + seed3 * 0.08

      particles.push({
        sx,
        sy,
        tx,
        ty,
        delay,
        color: `rgba(${r}, ${g}, ${b}, ${(a / 255).toFixed(3)})`,
      })
      idx += 1
    }
  }

  // Agrupar por color para reducir cambios de ctx.fillStyle en cada frame
  particles.sort((a, b) => (a.color < b.color ? -1 : a.color > b.color ? 1 : 0))

  return {
    particles,
    cellW: cellSize * stepX,
    cellH: cellSize * stepY,
  }
}

export default function IntroScreen({ onFinish }) {
  const logoRef = useRef(null)
  const canvasRef = useRef(null)
  const rafRef = useRef(0)
  const startedRef = useRef(false)
  const reduceMotion = useReducedMotion()
  const [phase, setPhase] = useState('loading')

  // Guarda defensiva si IntroScreen se reutiliza fuera de App o cambia la preferencia en vivo
  useEffect(() => {
    if (!reduceMotion) return undefined
    cancelAnimationFrame(rafRef.current)
    markIntroSeen()
    const id = setTimeout(onFinish, 0)
    return () => clearTimeout(id)
  }, [reduceMotion, onFinish])

  const startAnimation = useCallback(() => {
    if (reduceMotion) return
    const logo = logoRef.current
    if (!logo || startedRef.current) return
    const rect = logo.getBoundingClientRect()
    if (rect.width === 0) return
    startedRef.current = true
    setPhase('play')
  }, [reduceMotion])

  // Si la imagen ya estaba en caché al montar, iniciar en el siguiente frame
  useEffect(() => {
    if (reduceMotion) return undefined
    const logo = logoRef.current
    if (!logo?.complete || logo.naturalWidth === 0) return undefined
    const raf = requestAnimationFrame(startAnimation)
    return () => cancelAnimationFrame(raf)
  }, [reduceMotion, startAnimation])

  // Tiempo límite de espera si el logo tarda demasiado en cargar
  useEffect(() => {
    if (reduceMotion || phase !== 'loading') return undefined
    const id = setTimeout(() => setPhase('fade'), FALLBACK_MS)
    return () => clearTimeout(id)
  }, [reduceMotion, phase])

  // Secuencia completa en un único canvas: partículas -> logo nítido -> desplazamiento al Navbar
  useEffect(() => {
    if (reduceMotion || phase !== 'play') return undefined
    const canvas = canvasRef.current
    const logo = logoRef.current
    if (!canvas || !logo) {
      const id = setTimeout(() => setPhase('fade'), 0)
      return () => clearTimeout(id)
    }

    const ctx = canvas.getContext('2d')
    if (!ctx) {
      const id = setTimeout(() => setPhase('fade'), 0)
      return () => clearTimeout(id)
    }

    const computeMetrics = () => {
      const canvasRect = canvas.getBoundingClientRect()
      const logoRect = logo.getBoundingClientRect()
      const vw = canvasRect.width
      const vh = canvasRect.height
      const endX = logoRect.left - canvasRect.left
      const endY = logoRect.top - canvasRect.top
      const endW = logoRect.width
      const endH = logoRect.height

      if (vw === 0 || vh === 0 || endW === 0 || endH === 0) return null

      const startW = Math.min(vw * 0.65, 380)
      const startH = startW * (endH / endW)
      const startX = (vw - startW) / 2
      const startY = (vh - startH) / 2
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.round(vw * dpr)
      canvas.height = Math.round(vh * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'

      return { vw, vh, startX, startY, startW, startH, endX, endY, endW, endH }
    }

    let metrics = computeMetrics()
    if (!metrics) {
      const id = setTimeout(() => setPhase('fade'), 0)
      return () => clearTimeout(id)
    }

    let sampled
    try {
      sampled = sampleLogoParticles(
        logo,
        metrics.startX,
        metrics.startY,
        metrics.startW,
        metrics.startH,
        metrics.vw,
      )
    } catch {
      sampled = null
    }

    let hasParticles = Boolean(sampled && sampled.particles.length > 0)
    const assembleDuration = hasParticles ? ASSEMBLE_MS : 0
    const holdEnd = assembleDuration + HOLD_MS
    const totalDuration = holdEnd + MOVE_MS
    const startTime = performance.now()

    const handleResize = () => {
      const next = computeMetrics()
      if (!next) return
      metrics = next
      if (hasParticles && performance.now() - startTime < assembleDuration) {
        try {
          const resampled = sampleLogoParticles(
            logo,
            next.startX,
            next.startY,
            next.startW,
            next.startH,
            next.vw,
          )
          if (resampled && resampled.particles.length > 0) {
            sampled = resampled
          }
        } catch {
          hasParticles = false
        }
      }
    }
    window.addEventListener('resize', handleResize)

    const drawCurtain = (vw, height) => {
      ctx.fillStyle = NAVY
      ctx.fillRect(0, 0, vw, height)
      ctx.fillStyle = BORDER
      ctx.fillRect(0, Math.max(0, height - 1), vw, 1)
    }

    const drawFrame = (now) => {
      const elapsed = now - startTime
      const { vw, vh, startX, startY, startW, startH, endX, endY, endW, endH } =
        metrics
      ctx.clearRect(0, 0, vw, vh)

      if (hasParticles && elapsed < assembleDuration) {
        drawCurtain(vw, vh)
        const globalT = Math.min(1, elapsed / assembleDuration)
        const { particles, cellW, cellH } = sampled
        const fadeOut = globalT > 0.78 ? 1 - (globalT - 0.78) / 0.22 : 1
        const logoAlpha = globalT > 0.78 ? (globalT - 0.78) / 0.22 : 0
        let lastColor = ''

        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i]
          const localT = Math.min(1, Math.max(0, (globalT - p.delay) / 0.54))
          const eased = easeOutCubic(localT)
          const cx = p.sx + (p.tx - p.sx) * eased
          const cy = p.sy + (p.ty - p.sy) * eased
          const scaleFactor = 0.35 + 0.65 * eased
          const seam = localT >= 1 ? 0.35 : 0
          const w = cellW * scaleFactor + seam
          const h = cellH * scaleFactor + seam
          const offsetX = (cellW - w) / 2
          const offsetY = (cellH - h) / 2

          ctx.globalAlpha = (0.15 + 0.85 * Math.min(1, localT * 1.6)) * fadeOut
          if (p.color !== lastColor) {
            ctx.fillStyle = p.color
            lastColor = p.color
          }
          ctx.fillRect(cx + offsetX, cy + offsetY, w, h)
        }

        if (logoAlpha > 0) {
          ctx.globalAlpha = logoAlpha
          ctx.drawImage(logo, startX, startY, startW, startH)
        }
        ctx.globalAlpha = 1
      } else if (elapsed < holdEnd) {
        drawCurtain(vw, vh)
        ctx.drawImage(logo, startX, startY, startW, startH)
      } else if (elapsed < totalDuration) {
        const moveT = (elapsed - holdEnd) / MOVE_MS
        const e = easeInOutCubic(moveT)
        const curtainH = vh + (HEADER_HEIGHT_PX - vh) * e
        const x = startX + (endX - startX) * e
        const y = startY + (endY - startY) * e
        const w = startW + (endW - startW) * e
        const h = startH + (endH - startH) * e

        drawCurtain(vw, curtainH)
        ctx.drawImage(logo, x, y, w, h)
      } else {
        drawCurtain(vw, HEADER_HEIGHT_PX)
        ctx.drawImage(logo, endX, endY, endW, endH)
        setPhase('fade')
        return
      }

      rafRef.current = requestAnimationFrame(drawFrame)
    }

    rafRef.current = requestAnimationFrame(drawFrame)
    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', handleResize)
    }
  }, [reduceMotion, phase])

  // Desvanecimiento final y limpieza en sessionStorage
  useEffect(() => {
    if (phase !== 'fade') return undefined
    markIntroSeen()
    const id = setTimeout(onFinish, FADE_MS)
    return () => clearTimeout(id)
  }, [phase, onFinish])

  if (reduceMotion) return null

  const handleSkip = () => {
    cancelAnimationFrame(rafRef.current)
    markIntroSeen()
    setPhase('fade')
  }

  return (
    <div
      role="region"
      data-lenis-prevent
      aria-label="Animación de bienvenida"
      className={`fixed inset-0 z-100 ${
        phase === 'loading' ? 'bg-varqs-navy' : ''
      } ${phase === 'fade' ? 'pointer-events-none' : 'pointer-events-auto'}`}
      style={{
        opacity: phase === 'fade' ? 0 : 1,
        transition: `opacity ${FADE_MS}ms ease`,
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full"
      />

      <div className="varqs-container relative flex h-18 items-center justify-between">
        <img
          ref={logoRef}
          src={BRAND.logo.src}
          width={BRAND.logo.width}
          height={BRAND.logo.height}
          alt=""
          aria-hidden="true"
          decoding="async"
          fetchPriority="high"
          onLoad={startAnimation}
          onError={() => setPhase('fade')}
          className="pointer-events-none h-14 w-auto opacity-0"
        />

        <button
          type="button"
          onClick={handleSkip}
          className={`rounded px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/80 transition-colors hover:text-varqs-mint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint ${
            phase === 'fade' ? 'opacity-0' : 'opacity-100'
          }`}
        >
          Omitir
        </button>
      </div>
    </div>
  )
}
