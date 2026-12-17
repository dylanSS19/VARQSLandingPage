import { useState } from 'react'
import {
  BUDGET_RANGES,
  CONTACT_HIGHLIGHTS,
  PROJECT_TYPES,
} from '../../data/services'
import { CONTACT } from '../../data/site'
import { buildWhatsAppUrl } from '../../utils/format'
import { Field, SelectField, fieldClasses } from '../ui/FormFields'
import PrivacyModal from '../ui/PrivacyModal'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

function validateContactData(rawData) {
  const cleaned = {
    name: String(rawData.name ?? '').trim(),
    email: String(rawData.email ?? '').trim(),
    phone: String(rawData.phone ?? '').trim(),
    projectType: String(rawData.projectType ?? '').trim(),
    budget: String(rawData.budget ?? '').trim(),
    location: String(rawData.location ?? '').trim(),
    message: String(rawData.message ?? '').trim(),
  }

  const errors = {}
  if (!cleaned.name) errors.name = 'Ingresa tu nombre completo.'
  if (!cleaned.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned.email)) {
    errors.email = 'Ingresa un correo electrónico válido.'
  }

  const phoneDigits = cleaned.phone.replace(/\D/g, '')
  if (phoneDigits.length < 8) {
    errors.phone = 'Ingresa un número de teléfono válido (mínimo 8 dígitos).'
  }

  if (!cleaned.projectType)
    errors.projectType = 'Selecciona un tipo de proyecto.'
  if (!cleaned.budget) errors.budget = 'Selecciona un rango de inversión.'
  if (!cleaned.location) errors.location = 'Indica la ubicación del terreno.'
  if (!cleaned.message)
    errors.message = 'Cuéntanos brevemente sobre tu proyecto.'

  return { cleaned, errors }
}

export default function Contact() {
  const [submittedUrl, setSubmittedUrl] = useState('')
  const [errors, setErrors] = useState({})
  const [privacyOpen, setPrivacyOpen] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const rawData = Object.fromEntries(new FormData(form))
    const { cleaned, errors: nextErrors } = validateContactData(rawData)

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSubmittedUrl('')
      return
    }

    setErrors({})
    const whatsappUrl = buildWhatsAppUrl(CONTACT.whatsappNumber, cleaned)
    setSubmittedUrl(whatsappUrl)

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    form.reset()
  }

  return (
    <section
      id="contacto"
      className="scroll-mt-20 bg-neutral-100 py-16 lg:py-24"
    >
      <div className="varqs-container grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16 xl:gap-20 2xl:gap-24">
        <div>
          <Reveal>
            <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-varqs-navy">
              Inicia tu proyecto
            </p>

            <SectionHeading
              underlineColor="mint"
              className="mb-6 text-4xl sm:text-5xl"
            >
              Proyectos claros, viables y listos para construir.
            </SectionHeading>
          </Reveal>

          <ul className="grid gap-3">
            {CONTACT_HIGHLIGHTS.map(({ id, title, text }, index) => (
              <Reveal as="li" key={id} delay={100 + index * 90}>
                <div className="relative bg-varqs-mint p-6 shadow-sm transition-transform duration-300 ease-out hover:z-10 hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100 xl:p-7">
                  <h3 className="mb-3 text-base font-bold text-varqs-navy">
                    {title}
                  </h3>
                  <p className="text-sm leading-6 text-varqs-navy/90 xl:text-base">
                    {text}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={340}>
            <div className="mt-8 border-t border-varqs-navy/15 pt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-varqs-navy">
                Canales directos
              </p>
              <ul className="grid gap-2 text-sm text-varqs-navy">
                <li>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="font-semibold underline decoration-varqs-mint decoration-2 underline-offset-4 transition-colors hover:text-varqs-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint"
                  >
                    {CONTACT.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:+${CONTACT.whatsappNumber}`}
                    className="font-semibold underline decoration-varqs-mint decoration-2 underline-offset-4 transition-colors hover:text-varqs-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint"
                  >
                    {CONTACT.whatsapp}
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline decoration-varqs-mint decoration-2 underline-offset-4 transition-colors hover:text-varqs-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint"
                  >
                    Instagram {CONTACT.instagram}
                  </a>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
            <Field id="name" label="Nombre completo" error={errors.name}>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Tu nombre y apellidos"
                className={fieldClasses}
              />
            </Field>

            <Field id="email" label="Correo electrónico" error={errors.email}>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="nombre@correo.com"
                className={fieldClasses}
              />
            </Field>

            <Field id="phone" label="Teléfono / WhatsApp" error={errors.phone}>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="+506 8888 8888"
                className={fieldClasses}
              />
            </Field>

            <SelectField
              id="projectType"
              name="projectType"
              label="Tipo de proyecto"
              placeholder="Selecciona una opción"
              options={PROJECT_TYPES}
              error={errors.projectType}
            />

            <SelectField
              id="budget"
              name="budget"
              label="Inversión estimada (USD)"
              hint="Inversión total prevista. El diseño se cotiza aparte."
              placeholder="Selecciona un rango"
              options={BUDGET_RANGES}
              error={errors.budget}
              className="sm:col-span-2"
            />

            <Field
              id="location"
              label="Ubicación del terreno"
              error={errors.location}
              className="sm:col-span-2"
            >
              <input
                id="location"
                name="location"
                type="text"
                required
                placeholder="Provincia, cantón y referencia del sitio"
                className={fieldClasses}
              />
            </Field>

            <Field
              id="message"
              label="Cuéntanos sobre tu proyecto"
              error={errors.message}
              className="sm:col-span-2"
            >
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                placeholder="¿Qué imaginas para este espacio?"
                className={`${fieldClasses} resize-y`}
              />
            </Field>

            <label className="flex items-start gap-3 text-xs leading-5 text-varqs-navy/85 sm:col-span-2">
              <input
                type="checkbox"
                name="consent"
                required
                className="mt-0.5 size-4 shrink-0 accent-varqs-navy"
              />
              <span>
                Acepto que VARQS Studio me contacte sobre mi consulta de diseño
                y he leído la{' '}
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(true)}
                  className="font-semibold text-varqs-navy underline decoration-varqs-mint decoration-2 underline-offset-4 transition-colors hover:text-varqs-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-varqs-mint"
                >
                  política de privacidad
                </button>
                .
              </span>
            </label>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="group inline-flex items-center gap-3 bg-varqs-red px-7 py-3.5 text-sm font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint"
              >
                Solicitar una consulta
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                >
                  →
                </span>
              </button>

              {submittedUrl && (
                <p
                  role="status"
                  className="mt-4 text-xs leading-5 font-semibold text-varqs-navy"
                >
                  Preparamos tu mensaje en WhatsApp. Si la ventana no se abrió
                  automáticamente,{' '}
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-varqs-mint decoration-2 underline-offset-4 hover:text-varqs-red"
                  >
                    abrir WhatsApp manualmente
                  </a>{' '}
                  o escríbenos a{' '}
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="underline decoration-varqs-mint decoration-2 underline-offset-4 hover:text-varqs-red"
                  >
                    {CONTACT.email}
                  </a>
                  .
                </p>
              )}

              <p className="mt-4 text-xs text-varqs-navy/75">
                * Campos obligatorios. Tu información se usa solo para atender
                esta solicitud.
              </p>
            </div>
          </form>
        </Reveal>
      </div>

      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </section>
  )
}
