import { startTransition, useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { BootScreen } from './components/layout/BootScreen'
import { BOOT_DURATION_MS, bootAlreadySeen } from './components/layout/bootState'
import { CustomCursor } from './components/layout/CustomCursor'
import { Footer } from './components/layout/Footer'
import { HudBackground } from './components/layout/HudBackground'
import { Navbar } from './components/layout/Navbar'
import { Hero } from './components/hero/Hero'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Education } from './components/sections/Education'
import { Experience } from './components/sections/Experience'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { useIdle } from './hooks/useIdle'
import { useIsDesktop } from './hooks/useIsDesktop'
import { usePrefersReducedMotion } from './hooks/useReducedMotion'

const SECTIONS = [About, Projects, Experience, Skills, Education, Contact]

export default function App() {
  const reduced = usePrefersReducedMotion()
  const isDesktop = useIsDesktop()
  // Se decide una sola vez al montar: el boot no debe reaparecer si cambia la media query.
  const [showBoot] = useState(() => !reduced && !bootAlreadySeen())

  // El hero se pinta primero; el resto de secciones se monta de a una, en transiciones
  // durante momentos ociosos, para no bloquear el hilo principal con un render grande.
  const idle = useIdle(true, 800)
  const [mounted, setMounted] = useState(0)
  const allMounted = mounted >= SECTIONS.length
  useEffect(() => {
    if (!idle || allMounted) return
    const next = () => startTransition(() => setMounted((m) => m + 1))
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(next, { timeout: 300 })
      return () => window.cancelIdleCallback(id)
    }
    const t = setTimeout(next, 16)
    return () => clearTimeout(t)
  }, [idle, mounted, allMounted])

  // Si se entró con un ancla (#proyectos), desplazarse cuando las secciones existan.
  useEffect(() => {
    if (!allMounted || !location.hash) return
    document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()
  }, [allMounted])

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only-focusable fixed top-3 left-3 z-[110] rounded-md bg-cyan px-4 py-2 font-mono text-sm text-bg"
      >
        Saltar al contenido
      </a>
      <BootScreen enabled={showBoot} />
      {isDesktop && !reduced && <CustomCursor />}
      <HudBackground />
      <Navbar />
      <main id="main">
        <Hero introDelay={showBoot ? BOOT_DURATION_MS : 150} />
        {SECTIONS.slice(0, mounted).map((Section) => (
          <Section key={Section.name} />
        ))}
      </main>
      {allMounted && <Footer />}
    </MotionConfig>
  )
}
