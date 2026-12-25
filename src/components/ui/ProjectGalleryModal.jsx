import { useEffect, useMemo, useRef } from 'react'
import { ArrowIcon, CloseIcon } from './Icons'

const modalArrowClasses =
  'absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center bg-white/90 text-varqs-navy transition-colors hover:bg-varqs-mint focus-visible:outline-2 focus-visible:outline-varqs-mint'

export default function ProjectGalleryModal({
  project,
  photo,
  onSelectPhoto,
  onClose,
}) {
  const dialogRef = useRef(null)
  const gallery = useMemo(
    () => (project ? (project.gallery ?? [project.image]) : []),
    [project],
  )

  useEffect(() => {
    if (!project) return undefined
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
      if (dialog?.open) dialog.close()
    }
  }, [project])

  // Precargar foto siguiente y anterior para navegación instantánea
  useEffect(() => {
    if (!project || gallery.length <= 1) return
    const nextSrc = gallery[(photo + 1) % gallery.length]?.src
    const prevSrc = gallery[(photo - 1 + gallery.length) % gallery.length]?.src
    ;[nextSrc, prevSrc].forEach((src) => {
      if (!src) return
      const img = new Image()
      img.src = src
    })
  }, [project, photo, gallery])

  const closeGallery = () => dialogRef.current?.close()

  const nextPhoto = () => {
    if (gallery.length <= 1) return
    onSelectPhoto((i) => (i + 1) % gallery.length)
  }

  const prevPhoto = () => {
    if (gallery.length <= 1) return
    onSelectPhoto((i) => (i - 1 + gallery.length) % gallery.length)
  }

  const handleKeyDown = (event) => {
    if (gallery.length <= 1) return
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      nextPhoto()
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      prevPhoto()
    }
  }

  const handleDialogClick = (event) => {
    if (
      event.target === event.currentTarget ||
      event.target.dataset?.backdrop === 'true'
    ) {
      closeGallery()
    }
  }

  const currentItem = gallery[photo]

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent
      onClose={onClose}
      onClick={handleDialogClick}
      onKeyDown={handleKeyDown}
      aria-label={project ? `Galería de ${project.title}` : 'Galería'}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-varqs-navy/95 p-0 text-white backdrop:bg-transparent"
    >
      {project && currentItem && (
        <div
          data-backdrop="true"
          className="flex h-full flex-col px-4 py-4 sm:px-8"
        >
          <div className="flex items-center justify-between gap-4 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-varqs-mint">
                {project.category}
              </p>
              <h3 className="text-xl font-bold sm:text-2xl">{project.title}</h3>
            </div>

            <div className="flex items-center gap-5">
              <span
                className="text-xs font-semibold tracking-wider text-varqs-mint"
                aria-live="polite"
              >
                {photo + 1} / {gallery.length}
              </span>
              <button
                type="button"
                onClick={closeGallery}
                aria-label="Cerrar galería"
                className="grid size-10 place-items-center border border-white/30 text-white transition-colors hover:border-varqs-mint hover:text-varqs-mint focus-visible:outline-2 focus-visible:outline-varqs-mint"
              >
                <CloseIcon />
              </button>
            </div>
          </div>

          <div
            data-backdrop="true"
            className="relative flex min-h-0 flex-1 items-center justify-center"
          >
            <img
              src={currentItem.src}
              width={currentItem.width}
              height={currentItem.height}
              alt={`${project.title}, foto ${photo + 1} de ${gallery.length}: ${currentItem.alt}`}
              decoding="async"
              fetchPriority="high"
              className="max-h-full max-w-full object-contain"
            />

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevPhoto}
                  aria-label="Foto anterior"
                  className={`${modalArrowClasses} left-0 sm:left-2`}
                >
                  <ArrowIcon direction="left" />
                </button>
                <button
                  type="button"
                  onClick={nextPhoto}
                  aria-label="Foto siguiente"
                  className={`${modalArrowClasses} right-0 sm:right-2`}
                >
                  <ArrowIcon direction="right" />
                </button>
              </>
            )}
          </div>

          {gallery.length > 1 && (
            <ul className="flex gap-2 overflow-x-auto px-1 pt-4">
              {gallery.map((item, i) => (
                <li
                  key={item.id}
                  className="shrink-0 first:ml-auto last:mr-auto"
                >
                  <button
                    type="button"
                    onClick={() => onSelectPhoto(i)}
                    aria-label={`Ver foto ${i + 1}`}
                    aria-current={i === photo ? 'true' : undefined}
                    className={`block overflow-hidden outline-2 outline-offset-2 transition-opacity focus-visible:outline-varqs-mint ${
                      i === photo
                        ? 'opacity-100 outline-varqs-mint'
                        : 'opacity-50 outline-transparent hover:opacity-100'
                    }`}
                  >
                    <img
                      src={item.thumb ?? item.src}
                      width={item.width}
                      height={item.height}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                      className="h-14 w-20 object-cover sm:h-16 sm:w-24"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </dialog>
  )
}
