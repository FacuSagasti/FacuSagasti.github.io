import { motion } from 'motion/react'
import { GraduationCap, Languages } from 'lucide-react'
import { profile } from '../../data/profile'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'
import { Section } from '../ui/Section'
import { fadeUp } from '../ui/motion'

export function Education() {
  const reduced = usePrefersReducedMotion()
  return (
    <Section id="educacion" index="05" title="Educación e idiomas" kicker="education">
      <div className="grid gap-6 lg:grid-cols-3">
        {profile.education.map((ed) => (
          <motion.article key={ed.title} variants={fadeUp} className="glass glass-hover hud-corners p-6">
            <GraduationCap aria-hidden="true" className="text-cyan" size={28} />
            <h3 className="mt-4 font-display text-xl font-bold text-white">{ed.title}</h3>
            <p className="mt-1 text-sm text-muted">
              {ed.institution}
              {ed.detail && ` (${ed.detail})`}
            </p>
            {ed.status && (
              <p className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-violet-soft">
                <span aria-hidden="true" className="pulse-dot size-1.5 rounded-full bg-cyan" />
                {ed.status}
              </p>
            )}
          </motion.article>
        ))}

        {profile.languages.map((lang) => (
          <motion.article key={lang.name} variants={fadeUp} className="glass glass-hover hud-corners p-6">
            <Languages aria-hidden="true" className="text-violet-soft" size={28} />
            <h3 className="mt-4 font-display text-xl font-bold text-white">
              {lang.name} <span className="text-muted">· {lang.level}</span>
            </h3>
            <div
              className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10"
              role="meter"
              aria-label={`Nivel de ${lang.name}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={lang.progress}
              aria-valuetext={lang.level}
            >
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-cyan to-violet"
                initial={{ width: reduced ? `${lang.progress}%` : 0 }}
                whileInView={{ width: `${lang.progress}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
              />
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              {lang.certifications.map((c) => (
                <li key={c.name} className="text-ink">
                  {c.name}
                  {c.status && <span className="ml-2 font-mono text-xs text-violet-soft">— {c.status}</span>}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}
