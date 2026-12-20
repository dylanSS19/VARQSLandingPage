import { useEffect, useRef } from 'react'
import { CONTACT } from '../../data/site'
import { CloseIcon } from './Icons'

export default function PrivacyModal({ open, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }

    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
      if (dialog.open) dialog.close()
    }
  }, [open])

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 m-auto max-h-[85dvh] w-[min(92vw,36rem)] bg-white p-0 text-varqs-navy shadow-2xl backdrop:bg-varqs-navy/80"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-varqs-navy/15 pb-4">
          <h3 id="privacy-modal-title" className="text-xl font-bold">
            Política de privacidad
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar política de privacidad"
            className="grid size-9 shrink-0 place-items-center border border-varqs-navy/20 text-varqs-navy transition-colors hover:border-varqs-mint hover:bg-varqs-mint focus-visible:outline-2 focus-visible:outline-varqs-mint"
          >
            <CloseIcon className="size-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-6 text-varqs-navy/85">
          <p>
            En <strong>VARQS Studio</strong> tratamos los datos ingresados en el
            formulario de contacto (nombre, correo electrónico, teléfono,
            información del terreno y detalles del proyecto) únicamente para
            evaluar y responder tu solicitud de consultoría arquitectónica.
          </p>
          <p>
            Este sitio no almacena tus respuestas en bases de datos de terceros
            ni las utiliza para fines publicitarios. Al enviar el formulario, la
            información se prepara localmente en tu navegador para abrir una
            conversación directa por WhatsApp con nuestro estudio.
          </p>
          <p>
            Puedes solicitar la actualización o eliminación de cualquier dato
            compartido con nosotros escribiendo a{' '}
            <a
              href={`mailto:${CONTACT.email}`}
              className="font-semibold text-varqs-navy underline decoration-varqs-mint decoration-2 underline-offset-4 hover:text-varqs-red"
            >
              {CONTACT.email}
            </a>
            .
          </p>
        </div>
      </div>
    </dialog>
  )
}
