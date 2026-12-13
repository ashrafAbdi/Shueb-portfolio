export type Project = {
  id: string
  name: string
  description: string
  technologies: string[]
  githubUrl: string | null
  liveUrl: string | null
  imageSrc: string | null
  imageAlt: string
  placeholder?: boolean
}

/**
 * Add real projects here as they become available.
 * Keep githubUrl / liveUrl null until the link is confirmed.
 */
export const projects: Project[] = [
  {
    id: "placeholder-1",
    name: "Project coming soon",
    description:
      "Featured work will appear here. Details, repository links, and live demos will be added as projects are ready to share.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    githubUrl: null,
    liveUrl: null,
    imageSrc: null,
    imageAlt: "Project placeholder",
    placeholder: true,
  },
  {
    id: "placeholder-2",
    name: "Project coming soon",
    description:
      "A second slot for case studies and shipped work. Replace this card with a real project when available.",
    technologies: ["Node.js", "Express", "APIs"],
    githubUrl: null,
    liveUrl: null,
    imageSrc: null,
    imageAlt: "Project placeholder",
    placeholder: true,
  },
]
