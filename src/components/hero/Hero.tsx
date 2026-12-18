import { lazy, Suspense, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import { profile } from '../../data/profile'
import { useIdle } from '../../hooks/useIdle'
import { useIsDesktop } from '../../hooks/useIsDesktop'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'
import { NeonButton } from '../ui/NeonButton'
import { SocialLinks } from '../ui/SocialLinks'
import { ease } from '../ui/motion'
import { DecodeText } from './DecodeText'
import { HeroCanvasFallback } from './HeroCanvasFallback'
import { Typewriter } from './Typewriter'

const HeroScene3D = lazy(() => import('./HeroScene3D'))

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

export function Hero({ introDelay }: { introDelay: number }) {
  const reduced = usePrefersReducedMotion()
  const isDesktop = useIsDesktop()
  const [webgl] = useState(supportsWebGL)
  const use3D = isDesktop && !reduced && webgl
  // El fondo (3D o canvas) se monta recién cuando el navegador está ocioso.
  const idle = useIdle(!reduced)
  const [firstName, lastName] = profile.name.split(' ')
  const d = introDelay / 1000

  const item = (i: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: d + 0.15 * i, ease },
  })

  return (
    <section id="inicio" aria-label="Presentación" className="relative flex min-h-svh items-center overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0">
        {use3D ? (
          idle && (
            <Suspense fallback={null}>
              <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
                <HeroScene3D />
              </motion.div>
            </Suspense>
          )
        ) : (
          !reduced && idle && <HeroCanvasFallback />
        )}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 pt-24 pb-16 sm:px-8">
        <motion.p {...item(0)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/5 px-3 py-1 font-mono text-xs text-cyan">
          <span aria-hidden="true" className="pulse-dot size-1.5 rounded-full bg-cyan" />
          Hola, soy
        </motion.p>

        <h1 className="font-display text-6xl leading-[0.95] font-bold tracking-tight text-white sm:text-8xl lg:text-9xl">
          <DecodeText text={firstName} animate={!reduced} delay={introDelay} className="block" />
          <DecodeText text={lastName} animate={!reduced} delay={introDelay + 250} className="text-gradient block pb-[0.12em]" />
        </h1>

        <motion.p {...item(2)} className="mt-6 max-w-2xl font-display text-xl text-ink sm:text-2xl">
          {profile.title}
        </motion.p>

        <motion.div {...item(3)} className="mt-4">
          <Typewriter words={profile.roles} animate={!reduced} />
        </motion.div>

        <motion.p {...item(4)} className="mt-4 inline-flex items-center gap-2 font-mono text-sm text-muted">
          <MapPin size={16} aria-hidden="true" className="text-violet-soft" />
          {profile.location}
        </motion.p>

        <motion.div {...item(5)} className="mt-10 flex flex-wrap items-center gap-4">
          <NeonButton href="#proyectos" icon={<ArrowRight size={16} aria-hidden="true" />}>
            Ver proyectos
          </NeonButton>
          <NeonButton href={profile.cvUrl} variant="ghost" download icon={<Download size={16} aria-hidden="true" />}>
            Descargar CV
          </NeonButton>
          <SocialLinks className="sm:ml-2" />
        </motion.div>
      </div>
    </section>
  )
}
