import { useEffect } from 'react'
import Lenis from 'lenis'
import { useReducedMotion } from './useReducedMotion'

const NAVBAR_OFFSET = -72
const ANCHOR_EASING = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))

export function useSmoothScroll() {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return undefined

    const lenis = new Lenis({
      lerp: 0.065,
      wheelMultiplier: 0.9,
      smoothWheel: true,
    })

    let rafId = 0
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    const handleAnchorClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]')
      if (!anchor) return

      const href = anchor.getAttribute('href')
      if (!href || href === '#') return

      const id = href.slice(1)
      if (id === 'contenido-principal') return

      const target = document.getElementById(id)
      if (!target) return

      event.preventDefault()

      if (id === 'inicio') {
        lenis.scrollTo(0, { duration: 1.5, easing: ANCHOR_EASING })
      } else {
        lenis.scrollTo(target, {
          offset: NAVBAR_OFFSET,
          duration: 1.5,
          easing: ANCHOR_EASING,
        })
      }

      if (window.location.hash !== href) {
        window.history.pushState(null, '', href)
      }
    }

    const syncModalLock = () => {
      if (document.body.style.overflow === 'hidden') {
        lenis.stop()
      } else {
        lenis.start()
      }
    }

    const observer = new MutationObserver(syncModalLock)
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['style'],
    })

    document.addEventListener('click', handleAnchorClick)

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('click', handleAnchorClick)
      observer.disconnect()
      lenis.destroy()
    }
  }, [reduceMotion])
}
