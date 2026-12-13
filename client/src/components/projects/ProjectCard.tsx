import type { ReactNode } from "react"
import { ExternalLink } from "lucide-react"
import { GitHubIcon } from "@/components/icons/GitHubIcon"
import type { Project } from "@/data/projects"
import { cn } from "@/lib/utils"

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/70 transition hover:border-violet-500/40">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-zinc-800 bg-zinc-950">
        {project.imageSrc ? (
          <img
            src={project.imageSrc}
            alt={project.imageAlt}
            className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex size-full flex-col justify-between bg-[radial-gradient(circle_at_top_right,_rgba(139,92,246,0.25),_transparent_45%),linear-gradient(160deg,#18181b,#09090b)] p-5">
            <span className="inline-flex w-fit rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-300">
              {project.placeholder ? "Placeholder" : "Project"}
            </span>
            <p className="max-w-[12rem] text-sm leading-relaxed text-zinc-400">
              Image slot ready for a real screenshot.
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-medium text-zinc-50">{project.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-zinc-800 bg-zinc-950/70 px-2.5 py-1 text-xs text-zinc-300"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          <ProjectLink
            href={project.githubUrl}
            label="GitHub"
            icon={<GitHubIcon className="size-4" />}
          />
          <ProjectLink
            href={project.liveUrl}
            label="Live demo"
            icon={<ExternalLink className="size-4" />}
          />
        </div>
      </div>
    </article>
  )
}

function ProjectLink({
  href,
  label,
  icon,
}: {
  href: string | null
  label: string
  icon: ReactNode
}) {
  if (!href) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-2 rounded-lg border border-zinc-800 px-3 py-2 text-sm text-zinc-600",
        )}
        title="Link not available yet"
      >
        {icon}
        {label}
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-950/50 px-3 py-2 text-sm text-zinc-200 transition hover:border-violet-500/40 hover:text-white"
    >
      {icon}
      {label}
    </a>
  )
}
