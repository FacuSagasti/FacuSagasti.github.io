import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'
import { fadeUp, stagger } from './motion'

interface SectionProps {
  id: string
  index: string
  title: string
  kicker?: string
  children: ReactNode
  className?: string
}

/** Envoltorio de sección: encabezado HUD + entrada con fade y slide al hacer scroll. */
export function Section({ id, index, title, kicker, children, className = '' }: SectionProps) {
  const headingId = `${id}-title`
  // Con reduced-motion el contenido arranca visible: no depende del scroll para aparecer.
  const initial = usePrefersReducedMotion() ? false : 'hidden'
  return (
    <section id={id} aria-labelledby={headingId} className={`relative py-24 [contain-intrinsic-size:auto_900px] [content-visibility:auto] sm:py-32 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.header
          className="mb-12 sm:mb-16"
          initial={initial}
          whileInView="show"
          viewport={{ once: true, margin: '-15% 0px' }}
          variants={stagger}
        >
          <motion.p variants={fadeUp} className="font-mono text-sm tracking-widest text-cyan">
            <span aria-hidden="true">// </span>
            {index} — {kicker ?? title}
          </motion.p>
          <motion.h2
            id={headingId}
            variants={fadeUp}
            className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl"
          >
            {title}
          </motion.h2>
          <motion.div
            variants={fadeUp}
            aria-hidden="true"
            className="mt-5 h-px w-40 bg-gradient-to-r from-cyan via-violet to-transparent"
          />
        </motion.header>
        <motion.div
          initial={initial}
          whileInView="show"
          viewport={{ once: true, margin: '-10% 0px' }}
          variants={stagger}
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}
