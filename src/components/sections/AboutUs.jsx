import { ABOUT_IMAGE, ABOUT_VALUES } from '../../data/services'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function AboutUs() {
  return (
    <section id="nosotros" className="scroll-mt-20 bg-white py-16 lg:py-24">
      <div className="varqs-container grid items-center gap-10 md:grid-cols-2 md:items-stretch md:gap-12 lg:gap-16 xl:gap-20 2xl:gap-28">
        <Reveal variant="scale" className="md:relative md:h-full">
          <img
            src={ABOUT_IMAGE.src}
            width={ABOUT_IMAGE.width}
            height={ABOUT_IMAGE.height}
            alt={ABOUT_IMAGE.alt}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full rounded-sm object-cover object-[50%_75%] sm:aspect-square md:absolute md:inset-0 md:aspect-auto md:h-full md:w-full"
          />
        </Reveal>

        <div className="max-w-3xl">
          <Reveal delay={120}>
            <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-varqs-navy">
              Sobre el estudio
            </p>

            <SectionHeading
              underlineColor="mint"
              className="mb-6 text-3xl sm:text-4xl lg:text-5xl"
            >
              Quiénes somos
            </SectionHeading>

            <p className="text-sm leading-7 text-varqs-navy/85 md:text-base md:leading-8 xl:text-lg">
              Somos Antonio y Gabriel, dos Arquitectos graduados de la
              Universidad de Costa Rica. Nos especializamos en diseño
              residencial desde cero para viviendas entre 50&nbsp;m² y
              400&nbsp;m², con propuestas contemporáneas que equilibran
              funcionalidad, estética y viabilidad constructiva. Nuestro enfoque
              combina arquitectura tropical y minimalista, adaptando cada
              proyecto a la realidad económica y necesidades de quienes lo
              habitan.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-6 border-t border-varqs-navy/15 pt-8">
            {ABOUT_VALUES.map(({ id, title, text }, index) => (
              <Reveal as="li" key={id} delay={180 + index * 100}>
                <div className="origin-left cursor-default border-l-4 border-varqs-mint pl-5 transition-transform duration-300 ease-out hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100">
                  <h3 className="mb-1 text-sm font-bold text-varqs-navy md:text-base">
                    {title}
                  </h3>
                  <p className="text-sm leading-6 text-varqs-navy/75 md:text-base">
                    {text}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
