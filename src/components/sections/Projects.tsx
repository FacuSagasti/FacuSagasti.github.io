import { profile } from '../../data/profile'
import { ProjectCard } from '../ui/ProjectCard'
import { Section } from '../ui/Section'

export function Projects() {
  return (
    <Section id="proyectos" index="02" title="Proyectos" kicker="projects/">
      <div className="grid gap-8 lg:grid-cols-2">
        {profile.projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} featured={i === 0} />
        ))}
      </div>
    </Section>
  )
}
