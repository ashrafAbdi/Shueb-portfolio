import { skillGroups } from "@/data/content"
import { Section } from "@/components/layout/Section"

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools I work with"
      description="A practical mix of frontend craft, backend fundamentals, and modern delivery tools."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <article
            key={group.title}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 transition hover:border-violet-500/35"
          >
            <h3 className="text-lg font-medium text-zinc-50">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-zinc-700/80 bg-zinc-950/60 px-3 py-1.5 text-sm text-zinc-300"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
