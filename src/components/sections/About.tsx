import { motion } from 'motion/react'
import { profile } from '../../data/profile'
import { Section } from '../ui/Section'
import { fadeUp } from '../ui/motion'

export function About() {
  return (
    <Section id="sobre-mi" index="01" title="Sobre mí" kicker="about.md">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <motion.p variants={fadeUp} className="text-lg leading-relaxed text-ink sm:text-xl sm:leading-relaxed">
          {profile.about}
        </motion.p>

        <motion.div variants={fadeUp} className="glass hud-corners overflow-hidden">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-violet/70" />
            <span className="size-2.5 rounded-full bg-cyan/70" />
            <span className="size-2.5 rounded-full bg-white/20" />
            <span className="ml-3 font-mono text-xs text-muted">whoami.sh</span>
          </div>
          <dl className="space-y-3 p-5 font-mono text-sm">
            {profile.quickFacts.map(({ key, value }) => (
              <div key={key} className="flex flex-wrap gap-x-3">
                <dt className="text-violet-soft">{key}:</dt>
                <dd className="text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </Section>
  )
}
