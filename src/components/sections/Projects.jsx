import { useEffect, useRef, useState } from 'react'
import { PROJECTS } from '../../data/projects'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSwipe } from '../../hooks/useSwipe'
import { pad } from '../../utils/format'
import { ArrowIcon } from '../ui/Icons'
import ProjectGalleryModal from '../ui/ProjectGalleryModal'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const CLONES = Math.min(3, PROJECTS.length)
const TOTAL = PROJECTS.length
const MIN_TRACK_INDEX = 1
const MAX_TRACK_INDEX = CLONES + TOTAL + CLONES - 2

const TRACK_ITEMS = [
  ...PROJECTS.slice(-CLONES).map((project, i) => ({
    key: `pre-${i}-${project.id}`,
    project,
    isClone: true,
  })),
  ...PROJECTS.map((project) => ({
    key: project.id,
    project,
    isClone: false,
  })),
  ...PROJECTS.slice(0, CLONES).map((project, i) => ({
    key: `post-${i}-${project.id}`,
    project,
    isClone: true,
  })),
]

const arrowClasses =
  'pointer-events-auto absolute top-1/2 grid size-10 -translate-y-1/2 place-items-center bg-white text-varqs-navy shadow-md transition-colors hover:bg-varqs-mint focus-visible:outline-2 focus-visible:outline-varqs-mint'

export default function Projects() {
  const [trackIndex, setTrackIndex] = useState(CLONES)
  const [animate, setAnimate] = useState(true)
  const [openProject, setOpenProject] = useState(null)
  const [photo, setPhoto] = useState(0)
  const boundaryRafRef = useRef({ outer: 0, inner: 0 })
  const reduceMotion = useReducedMotion()

  const activeIndex = (((trackIndex - CLONES) % TOTAL) + TOTAL) % TOTAL
  const displayIndex = reduceMotion ? CLONES + activeIndex : trackIndex

  const cancelBoundaryRafs = () => {
    cancelAnimationFrame(boundaryRafRef.current.outer)
    cancelAnimationFrame(boundaryRafRef.current.inner)
    boundaryRafRef.current.outer = 0
    boundaryRafRef.current.inner = 0
  }

  useEffect(() => () => cancelBoundaryRafs(), [])

  // Reactiva la transición CSS tras reubicar silenciosamente desde un clon
  useEffect(() => {
    if (animate) return undefined
    let innerRaf = 0
    const outerRaf = requestAnimationFrame(() => {
      innerRaf = requestAnimationFrame(() => setAnimate(true))
    })
    return () => {
      cancelAnimationFrame(outerRaf)
      if (innerRaf) cancelAnimationFrame(innerRaf)
    }
  }, [animate])

  const stepFromBoundary = (delta) => {
    cancelBoundaryRafs()
    const realIndex = CLONES + activeIndex
    setAnimate(false)
    setTrackIndex(realIndex)
    boundaryRafRef.current.outer = requestAnimationFrame(() => {
      boundaryRafRef.current.inner = requestAnimationFrame(() => {
        setAnimate(true)
        setTrackIndex(realIndex + delta)
      })
    })
  }

  const nextProject = () => {
    if (reduceMotion) {
      setTrackIndex(CLONES + ((activeIndex + 1) % TOTAL))
      return
    }
    if (trackIndex >= MAX_TRACK_INDEX) {
      stepFromBoundary(1)
      return
    }
    setAnimate(true)
    setTrackIndex((i) => Math.min(i + 1, MAX_TRACK_INDEX))
  }

  const prevProject = () => {
    if (reduceMotion) {
      setTrackIndex(CLONES + ((activeIndex - 1 + TOTAL) % TOTAL))
      return
    }
    if (trackIndex <= MIN_TRACK_INDEX) {
      stepFromBoundary(-1)
      return
    }
    setAnimate(true)
    setTrackIndex((i) => Math.max(i - 1, MIN_TRACK_INDEX))
  }

  const goToProject = (targetIndex) => {
    cancelBoundaryRafs()
    setAnimate(true)
    setTrackIndex(CLONES + targetIndex)
  }

  const handleTransitionEnd = (event) => {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== 'transform'
    ) {
      return
    }
    if (trackIndex < CLONES || trackIndex >= CLONES + TOTAL) {
      setAnimate(false)
      setTrackIndex(CLONES + activeIndex)
    }
  }

  const swipeHandlers = useSwipe({
    onSwipeLeft: nextProject,
    onSwipeRight: prevProject,
  })

  const openGallery = (project) => {
    setPhoto(0)
    setOpenProject(project)
  }

  return (
    <section id="proyectos" className="scroll-mt-20 bg-white py-16 lg:py-24">
      <div className="varqs-container">
        <Reveal>
          <header className="mb-12 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <SectionHeading
              underlineColor="navy"
              className="text-4xl sm:text-5xl"
            >
              Proyectos
            </SectionHeading>

            <p className="max-w-md text-sm leading-6 text-varqs-navy/80 xl:text-base">
              Preparamos planos base, presentaciones y criterios de diseño para
              validar la dirección del proyecto.
            </p>
          </header>
        </Reveal>

        <Reveal delay={140} variant="scale">
          <div
            className="relative [--item:88%] md:[--item:64%] xl:[--item:56%] 2xl:[--item:48%]"
            {...swipeHandlers}
          >
            <div className="overflow-hidden">
              <ul
                onTransitionEnd={handleTransitionEnd}
                className={`flex gap-4 ${
                  animate && !reduceMotion
                    ? 'transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)]'
                    : ''
                }`}
                style={{
                  transform: `translateX(calc(${displayIndex} * -1 * (var(--item) + 1rem)))`,
                }}
              >
                {TRACK_ITEMS.map(({ key, project, isClone }) => (
                  <li
                    key={key}
                    aria-hidden={isClone ? 'true' : undefined}
                    className="group basis-(--item) shrink-0"
                  >
                    <button
                      type="button"
                      tabIndex={isClone ? -1 : undefined}
                      onClick={() => openGallery(project)}
                      aria-haspopup="dialog"
                      aria-label={`Ver galería de ${project.title}`}
                      className="block w-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint"
                    >
                      <img
                        src={project.image.src}
                        width={project.image.width}
                        height={project.image.height}
                        alt={isClone ? '' : project.image.alt}
                        loading="lazy"
                        decoding="async"
                        className={`aspect-video w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
                          project.image.position ?? 'object-center'
                        }`}
                      />
                    </button>

                    <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-varqs-navy">
                      {project.category}
                    </p>
                    <div className="mt-2 flex items-baseline justify-between gap-4">
                      <h3 className="text-2xl font-bold text-varqs-navy sm:text-3xl">
                        {project.title}
                      </h3>
                      <button
                        type="button"
                        tabIndex={isClone ? -1 : undefined}
                        onClick={() => openGallery(project)}
                        aria-haspopup="dialog"
                        className="shrink-0 text-xs font-semibold text-varqs-navy decoration-varqs-mint decoration-2 underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint"
                      >
                        Ver proyecto <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pointer-events-none absolute left-0 top-0 aspect-video w-(--item)">
              <button
                type="button"
                onClick={prevProject}
                aria-label="Proyecto anterior"
                className={`${arrowClasses} left-3`}
              >
                <ArrowIcon direction="left" />
              </button>
            </div>
            <div className="pointer-events-none absolute right-0 top-0 aspect-video w-(--item)">
              <button
                type="button"
                onClick={nextProject}
                aria-label="Proyecto siguiente"
                className={`${arrowClasses} right-3`}
              >
                <ArrowIcon direction="right" />
              </button>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4 border-t border-varqs-navy/10 pt-5">
              <span
                className="text-xs font-semibold tracking-wider text-varqs-navy"
                aria-live="polite"
              >
                {pad(activeIndex + 1)} / {pad(TOTAL)}
              </span>

              <div
                className="flex items-center gap-2"
                role="group"
                aria-label="Seleccionar proyecto"
              >
                {PROJECTS.map((project, i) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => goToProject(i)}
                    aria-label={`Ir a ${project.title}`}
                    aria-current={i === activeIndex ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-varqs-mint motion-reduce:transition-none ${
                      i === activeIndex
                        ? 'w-8 bg-varqs-navy'
                        : 'w-2 bg-varqs-navy/25 hover:bg-varqs-mint'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <ProjectGalleryModal
        project={openProject}
        photo={photo}
        onSelectPhoto={setPhoto}
        onClose={() => setOpenProject(null)}
      />
    </section>
  )
}
