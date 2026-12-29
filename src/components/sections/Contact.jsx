import { useEffect, useState } from 'react'
import { CONTACT_HIGHLIGHTS } from '../../data/services'
import { ClockIcon, LockIcon } from '../ui/Icons'
import PrivacyModal from '../ui/PrivacyModal'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const SURVEY_ID = 'HNPKiUisWEI0kfJyYnVV'
const SURVEY_SRC = `https://api.leadconnectorhq.com/widget/survey/${SURVEY_ID}`
const EMBED_SCRIPT_SRC = 'https://link.msgsndr.com/js/form_embed.js'

export default function Contact() {
  const [privacyOpen, setPrivacyOpen] = useState(false)

  useEffect(() => {
    if (document.querySelector(`script[src="${EMBED_SCRIPT_SRC}"]`)) {
      return
    }
    const script = document.createElement('script')
    script.src = EMBED_SCRIPT_SRC
    script.async = true
    document.body.appendChild(script)
  }, [])

  return (
    <section
      id="contacto"
      className="scroll-mt-20 bg-neutral-100 py-16 lg:py-24"
    >
      <div className="varqs-container grid gap-12 lg:grid-cols-[1fr_minmax(0,540px)] lg:items-start lg:gap-16 xl:gap-20 2xl:gap-24">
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
        </div>

        <Reveal delay={160} className="self-start">
          <div className="mx-auto w-full max-w-[540px] rounded-[22px] bg-white px-6 pb-5 pt-7 text-varqs-navy shadow-[0_30px_60px_-30px_rgba(23,35,45,0.35)] sm:px-7 sm:pt-8">
            <h3 className="text-2xl font-bold leading-tight text-varqs-navy sm:text-[1.65rem]">
              Cuentanos tu proyecto y agendemos una reunión
            </h3>
            <p className="mt-2.5 text-sm leading-6 text-[#5a6670]">
              Si buscas un equipo que te de claridad y te acompañe con seguridad
              en todo el proceso, completa el formulario y conversemos sobre tus
              ideas.
            </p>

            <div className="mx-auto mt-5 min-h-[480px] w-full max-w-[480px]">
              <iframe
                src={SURVEY_SRC}
                id={SURVEY_ID}
                title="Cuentanos tu proyecto y agendemos una reunión"
                scrolling="yes"
                className="block min-h-[480px] w-full border-0"
              />
            </div>

            <div className="mt-4 space-y-2.5 border-t border-varqs-navy/10 pt-4 text-xs text-[#5a6670] sm:text-sm">
              <div className="flex items-center gap-2.5">
                <LockIcon className="size-4 shrink-0 text-[#1e5b48]" />
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(true)}
                  className="text-left underline-offset-4 transition-colors hover:text-varqs-navy hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-varqs-mint"
                >
                  Tus datos son confidenciales
                </button>
              </div>
              <div className="flex items-center gap-2.5">
                <ClockIcon className="size-4 shrink-0 text-[#1e5b48]" />
                <span>
                  Uno de nuestros arquitectos te contacta en las próximas horas
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </section>
  )
}
