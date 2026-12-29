import { useEffect, useRef } from 'react'
import { BRAND, CONTACT, NAV_LINKS, SOCIAL_LINKS } from '../../data/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'

function FooterNavLink({ href, children }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-2 text-sm text-white transition-colors hover:text-varqs-mint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint"
    >
      <span className="relative inline-block pb-0.5 transition-transform duration-300 group-hover:translate-x-1 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-right after:scale-x-0 after:bg-varqs-mint after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.2,0.75,0.5,1)] group-hover:after:origin-left group-hover:after:scale-x-100 group-focus-visible:after:origin-left group-focus-visible:after:scale-x-100 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:after:transition-none">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
      >
        →
      </span>
    </a>
  )
}

function FooterSocialLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 text-base font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint"
    >
      <span className="relative inline-flex overflow-hidden leading-tight">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.33,1)] group-hover:-translate-y-[120%] group-focus-visible:-translate-y-[120%] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-y-0">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 block translate-y-[120%] text-varqs-mint transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.33,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:hidden"
        >
          {children}
        </span>
      </span>
      <span
        aria-hidden="true"
        className="relative inline-flex overflow-hidden leading-tight"
      >
        <span className="block transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.33,1)] group-hover:-translate-y-[120%] group-focus-visible:-translate-y-[120%] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-y-0">
          ↗
        </span>
        <span className="absolute inset-0 block translate-y-[120%] text-varqs-mint transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.33,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:hidden">
          ↗
        </span>
      </span>
    </a>
  )
}

function FooterColumn({ title, children }) {
  return (
    <div>
      <h2 className="mb-5 text-xs font-semibold uppercase tracking-widest text-varqs-mint">
        {title}
      </h2>
      <ul className="grid gap-3">{children}</ul>
    </div>
  )
}

export default function Footer() {
  const footerRef = useRef(null)
  const contentRef = useRef(null)
  const dividerRef = useRef(null)
  const reduceMotion = useReducedMotion()

  // Revelado tipo cortina (parallax multicapa) desde el final del documento
  useEffect(() => {
    const footer = footerRef.current
    const content = contentRef.current
    const divider = dividerRef.current
    if (!footer || !content || !divider) return undefined

    if (reduceMotion) {
      content.style.transform = ''
      content.style.opacity = ''
      divider.style.transform = ''
      return undefined
    }

    let rafId = 0

    const updateParallax = () => {
      rafId = 0
      const footerHeight = footer.offsetHeight || 1
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      const distanceFromBottom = Math.max(0, maxScroll - window.scrollY)
      const progress = Math.min(
        1,
        Math.max(0, 1 - distanceFromBottom / footerHeight),
      )
      const offsetY = (1 - progress) * -100
      const scale = 0.95 + 0.05 * progress
      const opacity = 0.2 + 0.8 * progress
      const lineScaleX = Math.max(0, Math.min(1, (progress - 0.25) / 0.75))

      content.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`
      content.style.opacity = opacity.toFixed(3)
      divider.style.transform = `scaleX(${lineScaleX.toFixed(4)})`
    }

    const scheduleUpdate = () => {
      if (!rafId) rafId = requestAnimationFrame(updateParallax)
    }

    updateParallax()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      content.style.transform = ''
      content.style.opacity = ''
      divider.style.transform = ''
    }
  }, [reduceMotion])

  return (
    <footer
      ref={footerRef}
      className="relative z-0 overflow-hidden bg-varqs-navy pb-8 pt-16 text-white [@media(min-height:600px)]:sticky [@media(min-height:600px)]:bottom-0"
    >
      <div ref={contentRef} className="varqs-container will-change-transform">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <a
              href="#inicio"
              aria-label="VARQS Studio, ir al inicio"
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint"
            >
              <img
                src={BRAND.logo.src}
                width={BRAND.logo.width}
                height={BRAND.logo.height}
                alt={BRAND.logo.alt}
                loading="lazy"
                decoding="async"
                className="h-14 w-auto"
              />
            </a>
            <p className="mt-8 text-xl font-bold leading-snug">
              CONSULTORÍA EN
              <br />
              ARQUITECTURA
            </p>
            <ul className="mt-6 grid gap-2 text-sm text-white/90">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="transition-colors hover:text-varqs-mint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:+${CONTACT.whatsappNumber}`}
                  className="transition-colors hover:text-varqs-mint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint"
                >
                  {CONTACT.whatsapp}
                </a>
              </li>
            </ul>
          </div>

          <FooterColumn title="Explora el estudio">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <FooterNavLink href={href}>{label}</FooterNavLink>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Sigue al estudio">
            {SOCIAL_LINKS.map(({ label, href }) => (
              <li key={href}>
                <FooterSocialLink href={href}>{label}</FooterSocialLink>
              </li>
            ))}
          </FooterColumn>
        </div>

        <div className="mt-16 pt-6">
          <div
            ref={dividerRef}
            aria-hidden="true"
            className="mb-6 h-px origin-left bg-white/15 will-change-transform"
          />
          <p className="text-center text-xs text-white/75">
            © {new Date().getFullYear()} VARQS Studio. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
