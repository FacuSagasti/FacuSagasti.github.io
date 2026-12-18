import { motion } from 'motion/react'
import { profile } from '../../data/profile'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'
import { icons } from '../ui/icons'
import { Section } from '../ui/Section'
import { fadeUp, stagger } from '../ui/motion'

const chip = {
  hidden: { opacity: 0, scale: 0.85, y: 10 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4 } },
}

export function Skills() {
  const reduced = usePrefersReducedMotion()
  return (
    <Section id="skills" index="04" title="Skills" kicker="stack.json">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {profile.skills.map((group) => {
          const GroupIcon = icons[group.icon]
          return (
            <motion.div key={group.category} variants={fadeUp} className="glass glass-hover p-6">
              <h3 className="flex items-center gap-3 font-display text-lg font-bold text-white">
                <span className="grid size-9 place-items-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan">
                  <GroupIcon size={18} aria-hidden="true" />
                </span>
                {group.category}
              </h3>
              <motion.ul
                variants={stagger}
                initial={reduced ? false : 'hidden'}
                whileInView="show"
                viewport={{ once: true, margin: '-10% 0px' }}
                className="mt-5 flex flex-wrap gap-2"
              >
                {group.items.map(({ name, icon }) => {
                  const Icon = icons[icon]
                  return (
                    <motion.li
                      key={name}
                      variants={chip}
                      className="inline-flex items-center gap-2 rounded-md border border-line bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-ink transition-all duration-300 hover:border-cyan/60 hover:text-white hover:shadow-[0_0_16px_-4px_var(--color-cyan)]"
                    >
                      <Icon size={14} aria-hidden="true" className="text-cyan" />
                      {name}
                    </motion.li>
                  )
                })}
              </motion.ul>
            </motion.div>
          )
        })}
      </div>
    </Section>
  )
}
