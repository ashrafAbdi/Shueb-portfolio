import { Section } from "@/components/layout/Section"
import { ProjectCard } from "@/components/projects/ProjectCard"
import { projects } from "@/data/projects"

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      description="Project cards are ready for real case studies. Placeholder entries stay until repositories and demos are confirmed."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  )
}
