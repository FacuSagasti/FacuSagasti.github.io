import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { profile } from '../../data/profile'
import { Section } from '../ui/Section'
import { fadeUp } from '../ui/motion'

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <Section id="experiencia" index="03" title="Experiencia" kicker="git log --career">
      <ol ref={listRef} className="relative space-y-12 pl-8 sm:pl-12">
        {/* Riel base + línea que se dibuja con el scroll */}
        <span aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-px bg-line sm:left-[11px]" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY }}
          className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-gradient-to-b from-cyan via-violet to-cyan shadow-[0_0_12px_var(--color-cyan)] sm:left-[11px]"
        />

        {profile.experience.map((job) => (
          <motion.li key={job.role} variants={fadeUp} className="relative">
            <motion.span
              aria-hidden="true"
              className="absolute top-2 -left-8 grid size-4 place-items-center rounded-full border border-cyan bg-bg sm:-left-12 sm:size-6"
              initial={{ boxShadow: '0 0 0 0 rgba(34,211,238,0)' }}
              whileInView={{ boxShadow: '0 0 18px 2px rgba(34,211,238,0.6)' }}
              viewport={{ margin: '-45% 0px -45% 0px' }}
            >
              <span className={`size-1.5 rounded-full sm:size-2 ${job.current ? 'pulse-dot bg-cyan' : 'bg-violet'}`} />
            </motion.span>

            <article className="glass glass-hover p-6 sm:p-8">
              <p className="font-mono text-xs tracking-wide text-cyan">{job.period}</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">{job.role}</h3>
              <p className="font-mono text-sm text-violet-soft">{job.company}</p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {job.tasks.map((t) => (
                  <li key={t} className="flex gap-3 text-sm leading-relaxed text-ink">
                    <span aria-hidden="true" className="font-mono text-cyan">
                      ▹
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}
