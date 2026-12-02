import { useCallback, useEffect, useRef, useState } from 'react'
import { BRAND } from '../../data/site'

export const INTRO_STORAGE_KEY = 'varqs_intro_seen'

const HOLD_MS = 600
const MOVE_MS = 1400
const FADE_MS = 350
const FALLBACK_MS = 4000
const HEADER_HEIGHT_PX = 73
const TURNS = 1
const EASE = 'cubic-bezier(0.76, 0, 0.24, 1)'

function markIntroSeen() {
  try {
    sessionStorage.setItem(INTRO_STORAGE_KEY, '1')
  } catch {
    // Ignorar en navegadores con almacenamiento restringido
  }
}

export default function IntroScreen({ onFinish }) {
  const logoRef = useRef(null)
  const measuredRef = useRef(false)
  const [phase, setPhase] = useState('loading')
  const [start, setStart] = useState(() => ({
    x: 0,
    y: 0,
    scale: 1,
    viewportHeight: typeof window !== 'undefined' ? window.innerHeight : 900,
  }))

  const measure = useCallback(() => {
    const logo = logoRef.current
    if (!logo || measuredRef.current) return
    const rect = logo.getBoundingClientRect()
    if (rect.width === 0) return
    measuredRef.current = true

    const startWidth = Math.min(window.innerWidth * 0.6, 340)
    setStart({
      x: window.innerWidth / 2 - (rect.left + rect.width / 2),
      y: window.innerHeight / 2 - (rect.top + rect.height / 2),
      scale: startWidth / rect.width,
      viewportHeight: window.innerHeight || 900,
    })
    setPhase('hold')
  }, [])

  // Si la imagen ya estaba en caché al montar, medir en el siguiente frame
  useEffect(() => {
    const logo = logoRef.current
    if (!logo?.complete || logo.naturalWidth === 0) return undefined
    const raf = requestAnimationFrame(measure)
    return () => cancelAnimationFrame(raf)
  }, [measure])

  // Tiempo límite de espera si el logo tarda demasiado en cargar
  useEffect(() => {
    if (phase !== 'loading') return undefined
    const id = setTimeout(() => setPhase('fade'), FALLBACK_MS)
    return () => clearTimeout(id)
  }, [phase])

  // Máquina de estados de la animación de bienvenida
  useEffect(() => {
    if (phase === 'hold') {
      const id = setTimeout(() => setPhase('move'), HOLD_MS)
      return () => clearTimeout(id)
    }
    if (phase === 'move') {
      const id = setTimeout(() => setPhase('fade'), MOVE_MS)
      return () => clearTimeout(id)
    }
    if (phase === 'fade') {
      markIntroSeen()
      const id = setTimeout(onFinish, FADE_MS)
      return () => clearTimeout(id)
    }
    return undefined
  }, [phase, onFinish])

  const handleSkip = () => {
    markIntroSeen()
    setPhase('fade')
  }

  const shrunk = phase === 'move' || phase === 'fade'
  const finalScaleY = Math.min(1, HEADER_HEIGHT_PX / start.viewportHeight)

  return (
    <div
      role="region"
      data-lenis-prevent
      aria-label="Animación de bienvenida"
      className={`fixed inset-0 z-100 ${
        phase === 'fade' ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      style={{
        opacity: phase === 'fade' ? 0 : 1,
        transition: `opacity ${FADE_MS}ms ease`,
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 origin-top border-b border-white/10 bg-varqs-navy will-change-transform"
        style={{
          transform: shrunk ? `scaleY(${finalScaleY})` : 'scaleY(1)',
          transition: shrunk ? `transform ${MOVE_MS}ms ${EASE}` : 'none',
        }}
      />

      <div className="relative mx-auto flex h-18 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-12">
        <img
          ref={logoRef}
          src={BRAND.logo.src}
          width={BRAND.logo.width}
          height={BRAND.logo.height}
          alt=""
          aria-hidden="true"
          decoding="async"
          fetchPriority="high"
          onLoad={measure}
          onError={() => setPhase('fade')}
          className="h-14 w-auto will-change-transform"
          style={{
            opacity: phase === 'loading' ? 0 : 1,
            transform: shrunk
              ? `translate(0px, 0px) scale(1) rotate(${TURNS * 360}deg)`
              : `translate(${start.x}px, ${start.y}px) scale(${start.scale}) rotate(0deg)`,
            transition: shrunk ? `transform ${MOVE_MS}ms ${EASE}` : 'none',
          }}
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
