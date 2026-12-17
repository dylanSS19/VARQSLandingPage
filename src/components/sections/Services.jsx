import { SERVICES } from '../../data/services'
import { pad } from '../../utils/format'
import { SERVICE_ICONS } from '../ui/Icons'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function Services() {
  return (
    <section
      id="servicios"
      className="scroll-mt-20 bg-varqs-mint py-16 lg:py-24"
    >
      <div className="varqs-container">
        <Reveal>
          <header className="mb-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <SectionHeading
              underlineColor="navy"
              className="text-4xl sm:text-5xl"
            >
              Servicios
            </SectionHeading>
            <p className="max-w-md text-sm leading-6 text-varqs-navy md:text-right xl:text-base">
              Lo que ofrecemos en cada proyecto
            </p>
          </header>
        </Reveal>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-7">
          {SERVICES.map(({ id, title, text, iconKey }, index) => {
            const ServiceIcon = SERVICE_ICONS[iconKey]
            return (
              <Reveal as="li" key={id} delay={index * 90} className="h-full">
                <div className="group flex h-full flex-col bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-varqs-navy/15 motion-reduce:transition-none motion-reduce:hover:translate-y-0 xl:p-9">
                  <span className="relative -mt-4 -ml-4 mb-4 grid size-16 place-items-center rounded-full text-varqs-navy/70 transition-colors duration-500 before:absolute before:inset-0 before:scale-0 before:rounded-full before:bg-varqs-mint before:transition-transform before:duration-500 before:ease-out group-hover:text-varqs-navy group-hover:before:scale-100 motion-reduce:transition-none motion-reduce:before:transition-none">
                    <ServiceIcon />
                  </span>

                  <div>
                    <p className="mb-3 text-xs font-semibold tracking-widest text-varqs-navy">
                      {pad(index + 1)}
                    </p>
                    <h3 className="mb-2 text-xl font-bold leading-snug text-varqs-navy">
                      {title}
                    </h3>
                    <p className="text-sm leading-6 text-varqs-navy/80 xl:text-base">
                      {text}
                    </p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
