import { useState } from 'react'
import { PROJECTS } from '../../data/projects'
import { useSwipe } from '../../hooks/useSwipe'
import { ArrowIcon } from '../ui/Icons'
import ProjectGalleryModal from '../ui/ProjectGalleryModal'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const arrowClasses =
  'pointer-events-auto absolute top-1/2 grid size-10 -translate-y-1/2 place-items-center bg-white text-varqs-navy shadow-md transition-colors hover:bg-varqs-mint focus-visible:outline-2 focus-visible:outline-varqs-mint disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white'

export default function Projects() {
  const [index, setIndex] = useState(0)
  const [openProject, setOpenProject] = useState(null)
  const [photo, setPhoto] = useState(0)
  const lastIndex = PROJECTS.length - 1

  const nextProject = () => setIndex((i) => Math.min(i + 1, lastIndex))
  const prevProject = () => setIndex((i) => Math.max(i - 1, 0))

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
                className="flex gap-4 transition-transform duration-700 ease-in-out motion-reduce:transition-none"
                style={{
                  transform: `translateX(calc(${index} * -1 * (var(--item) + 1rem)))`,
                }}
              >
                {PROJECTS.map((project) => (
                  <li
                    key={project.id}
                    className="group basis-(--item) shrink-0"
                  >
                    <button
                      type="button"
                      onClick={() => openGallery(project)}
                      aria-haspopup="dialog"
                      aria-label={`Ver galería de ${project.title}`}
                      className="block w-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint"
                    >
                      <img
                        src={project.image.src}
                        width={project.image.width}
                        height={project.image.height}
                        alt={project.image.alt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-video w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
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
                disabled={index === 0}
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
                disabled={index === lastIndex}
                aria-label="Proyecto siguiente"
                className={`${arrowClasses} right-3`}
              >
                <ArrowIcon direction="right" />
              </button>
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
