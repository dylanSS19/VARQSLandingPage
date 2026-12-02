import { useEffect, useRef, useState } from 'react'
import { BRAND, NAV_CTA, NAV_LINKS } from '../../data/site'
import { MenuIcon } from '../ui/Icons'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const headerRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    const handlePointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [open])

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-white/10 bg-varqs-navy"
    >
      <nav
        aria-label="Principal"
        className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12"
      >
        <div className="flex h-18 items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#inicio"
            aria-label="VARQS Studio, ir al inicio"
            className="justify-self-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint"
          >
            <img
              src={BRAND.logo.src}
              width={BRAND.logo.width}
              height={BRAND.logo.height}
              alt={BRAND.logo.alt}
              decoding="async"
              className="h-14 w-auto"
            />
          </a>

          <ul className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-white/90 transition-colors hover:text-varqs-mint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={NAV_CTA.href}
            className="group hidden items-center gap-2 justify-self-end text-sm font-semibold text-varqs-mint transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint md:inline-flex"
          >
            {NAV_CTA.label}
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
            >
              →
            </span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="rounded p-2 text-varqs-mint focus-visible:outline-2 focus-visible:outline-varqs-mint md:hidden"
          >
            <MenuIcon open={open} />
          </button>
        </div>

        {open && (
          <ul
            id="mobile-menu"
            className="border-t border-white/10 pb-4 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm text-white/90 hover:text-varqs-mint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={NAV_CTA.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-sm font-semibold text-varqs-mint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-varqs-mint"
              >
                {NAV_CTA.label} →
              </a>
            </li>
          </ul>
        )}
      </nav>
    </header>
  )
}
