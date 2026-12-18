import { motion } from 'motion/react'
import { ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import type { Project } from '../../data/profile'
import { TiltCard } from './TiltCard'
import { fadeUp, stagger } from './motion'

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const { title, subtitle, period, inProgress, description, highlights, stack, image, repo, demo } = project
  return (
    <motion.article variants={fadeUp} className={featured ? 'lg:col-span-2' : ''}>
      <TiltCard className="h-full" maxTilt={featured ? 4 : 8}>
        <div className="relative flex h-full flex-col gap-6 p-6 sm:p-10">
          {image && (
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              width={1200}
              height={675}
              className="aspect-video w-full rounded-lg border border-line object-cover"
            />
          )}
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            {featured && <span className="rounded border border-cyan/40 px-2 py-1 text-cyan">Proyecto destacado</span>}
            {inProgress && (
              <span className="inline-flex items-center gap-2 rounded border border-violet/40 px-2 py-1 text-violet-soft">
                <span aria-hidden="true" className="pulse-dot size-1.5 rounded-full bg-cyan" />
                En curso
              </span>
            )}
            <span className="text-muted">{period}</span>
          </div>

          <div>
            <h3 className="font-display text-3xl font-bold text-white sm:text-4xl">{title}</h3>
            <p className="mt-2 text-lg text-cyan">{subtitle}</p>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted">{description}</p>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm leading-relaxed text-ink">
                <span aria-hidden="true" className="font-mono text-cyan">
                  ▹
                </span>
                {h}
              </li>
            ))}
          </ul>

          <motion.ul variants={stagger} className="mt-auto flex flex-wrap gap-2 pt-2" aria-label={`Stack de ${title}`}>
            {stack.map((s) => (
              <motion.li
                key={s}
                variants={fadeUp}
                className="rounded-md border border-line bg-white/[0.03] px-3 py-1 font-mono text-xs text-ink"
              >
                {s}
              </motion.li>
            ))}
          </motion.ul>

          {(repo || demo) && (
            <div className="flex gap-4 font-mono text-sm">
              {repo && (
                <a
                  href={repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-ink hover:text-cyan"
                >
                  <FaGithub aria-hidden="true" /> Repositorio
                </a>
              )}
              {demo && (
                <a
                  href={demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-ink hover:text-cyan"
                >
                  <ExternalLink aria-hidden="true" size={16} /> Demo
                </a>
              )}
            </div>
          )}
        </div>
      </TiltCard>
    </motion.article>
  )
}
