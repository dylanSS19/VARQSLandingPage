import { useCallback, useState } from 'react'

import Footer from './components/layout/Footer'
import IntroScreen, { INTRO_STORAGE_KEY } from './components/layout/IntroScreen'
import Navbar from './components/layout/Navbar'
import AboutUs from './components/sections/AboutUs'
import Contact from './components/sections/Contact'
import HeroCarousel from './components/sections/HeroCarousel'
import Projects from './components/sections/Projects'
import Services from './components/sections/Services'
import { useSmoothScroll } from './hooks/useSmoothScroll'

function shouldShowIntro() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false
  }
  try {
    return sessionStorage.getItem(INTRO_STORAGE_KEY) !== '1'
  } catch {
    return true
  }
}

function App() {
  useSmoothScroll()
  const [showIntro, setShowIntro] = useState(shouldShowIntro)
  const handleIntroFinish = useCallback(() => setShowIntro(false), [])

  return (
    <>
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-200 focus:rounded focus:bg-varqs-mint focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-varqs-navy"
      >
        Saltar al contenido principal
      </a>
      {showIntro && <IntroScreen onFinish={handleIntroFinish} />}
      <Navbar />
      <main
        id="contenido-principal"
        className="relative z-10 bg-white shadow-[0_24px_60px_-12px_rgba(23,35,45,0.45)]"
      >
        <HeroCarousel />
        <AboutUs />
        <Projects />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
