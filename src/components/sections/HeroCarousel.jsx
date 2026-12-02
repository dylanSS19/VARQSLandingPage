import { useCallback, useEffect, useRef, useState } from 'react'
import { HERO_SLIDES } from '../../data/site'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSwipe } from '../../hooks/useSwipe'
import { pad } from '../../utils/format'
import { ChevronIcon } from '../ui/Icons'

const INTERVAL_MS = 6000

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [cursor, setCursor] = useState({ side: 'right', visible: false })
  const cursorRef = useRef(null)
  const total = HERO_SLIDES.length

  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reduceMotion = useReducedMotion()

  const next = useCallback(() => setCurrent((i) => (i + 1) % total), [total])
  const prev = useCallback(
    () => setCurrent((i) => (i - 1 + total) % total),
    [total],
  )

  // Rotación automática respetando pausa y prefers-reduced-motion
  useEffect(() => {
    if (paused || reduceMotion) return undefined
    const id = setTimeout(next, INTERVAL_MS)
    return () => clearTimeout(id)
  }, [paused, reduceMotion, next, current])

  const swipeHandlers = useSwipe({
    onSwipeLeft: next,
    onSwipeRight: prev,
  })

  // El cursor personalizado sigue al puntero en dispositivos de escritorio
  // y se oculta sobre enlaces y botones interactivos
  const handleMouseMove = (event) => {
    if (!hasFinePointer) return

    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
    }

    const side = x < rect.width / 2 ? 'left' : 'right'
    const visible = !event.target.closest('a, button')

    setCursor((previous) =>
      previous.side === side && previous.visible === visible
        ? previous
        : { side, visible },
    )
  }

  const handleMouseLeave = () => {
    setPaused(false)
    setCursor((previous) =>
      previous.visible ? { ...previous, visible: false } : previous,
    )
  }

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setPaused(false)
    }
  }

  // Clic en mitad izquierda retrocede, mitad derecha avanza
  const handleBackgroundClick = (event) => {
    if (!hasFinePointer) return
    if (event.target.closest('a, button')) return

    const rect = event.currentTarget.getBoundingClientRect()
    if (event.clientX - rect.left < rect.width / 2) prev()
    else next()
  }

  const showCustomCursor = hasFinePointer && cursor.visible

  return (
    <section
      id="inicio"
      aria-roledescription="carousel"
      aria-label="Proyectos destacados"
      className={`relative h-[calc(100svh-4.5rem)] min-h-150 w-full select-none overflow-hidden bg-varqs-navy text-white [&_a]:cursor-pointer [&_button]:cursor-pointer ${
        showCustomCursor ? 'cursor-none' : ''
      }`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      onFocus={() => setPaused(true)}
      onBlur={handleBlur}
      {...swipeHandlers}
    >
      {HERO_SLIDES.map((slide, index) => (
        <img
          key={slide.id}
          src={slide.src}
          width={slide.width}
          height={slide.height}
          alt=""
          aria-hidden="true"
          loading={index === 0 ? 'eager' : 'lazy'}
          fetchPriority={index === 0 ? 'high' : 'auto'}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-varqs-navy/80 via-varqs-navy/35 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-varqs-navy/70 via-transparent to-varqs-navy/30" />

      {hasFinePointer && (
        <div
          aria-hidden="true"
          onClick={handleBackgroundClick}
          className="absolute inset-0 z-5"
        />
      )}

      <div
        onClick={handleBackgroundClick}
        role="presentation"
        className="varqs-container relative z-10 flex h-full flex-col"
      >
        <div className="flex flex-1 flex-col justify-center py-12">
          <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-varqs-mint">
            VARQS Studio / Arquitectura
          </p>

          <h1 className="max-w-5xl text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl 2xl:text-7xl">
            CONSULTORÍA EN ARQUITECTURA
          </h1>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg 2xl:text-xl">
            VARQS Studio acompaña cada decisión desde la idea inicial hasta la
            preparación técnica del proyecto
          </p>

          <a
            href="#contacto"
            className="group mt-10 inline-flex w-fit items-center gap-3 bg-varqs-red px-7 py-3.5 text-sm font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint"
          >
            Solicitar una consulta
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
            >
              →
            </span>
          </a>

          <p className="mt-4 text-xs text-white/75">
            Consultoría de diseño · No construimos
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/20 py-5">
          <span
            className="text-xs font-semibold tracking-wider text-varqs-mint"
            aria-hidden="true"
          >
            {pad(current + 1)} / {pad(total)}
          </span>

          <p
            aria-live={paused ? 'polite' : 'off'}
            className="text-xs uppercase tracking-wider text-white/85"
          >
            <span className="sr-only">
              Diapositiva {current + 1} de {total}:{' '}
            </span>
            {HERO_SLIDES[current].caption}
          </p>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Proyecto anterior"
              className="rounded-full border border-white/30 p-1.5 text-white transition-colors hover:border-varqs-mint hover:text-varqs-mint focus-visible:outline-2 focus-visible:outline-varqs-mint"
            >
              <ChevronIcon direction="left" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Proyecto siguiente"
              className="rounded-full border border-white/30 p-1.5 text-white transition-colors hover:border-varqs-mint hover:text-varqs-mint focus-visible:outline-2 focus-visible:outline-varqs-mint"
            >
              <ChevronIcon direction="right" />
            </button>
          </div>

          <a
            href="#nosotros"
            className="ml-auto text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:text-varqs-mint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint"
          >
            Explora el estudio <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-20"
      >
        <div
          className={`grid size-16 place-items-center rounded-full border border-white/70 bg-varqs-navy/40 text-white backdrop-blur-sm transition-[opacity,scale] duration-200 ease-out motion-reduce:transition-none ${
            showCustomCursor ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`size-6 transition-transform duration-300 ease-out motion-reduce:transition-none ${
              cursor.side === 'left' ? 'rotate-180' : 'rotate-0'
            }`}
          >
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </svg>
        </div>
      </div>
    </section>
  )
}
