import { GraduationCap } from "lucide-react"
import { education } from "@/data/content"
import { Section } from "@/components/layout/Section"

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title="Education and training"
      description="Formal study and intensive programs that shaped my engineering foundation."
    >
      <ul className="grid gap-4 md:grid-cols-3">
        {education.map((item) => (
          <li
            key={item.title}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 transition hover:border-violet-500/35"
          >
            <span className="inline-flex size-10 items-center justify-center rounded-xl bg-zinc-950 text-violet-300 ring-1 ring-zinc-700">
              <GraduationCap className="size-5" />
            </span>
            <h3 className="mt-4 text-lg font-medium text-zinc-50">{item.title}</h3>
            {item.org ? (
              <p className="mt-2 text-sm text-zinc-400">{item.org}</p>
            ) : null}
            {item.detail ? (
              <p className="mt-3 text-sm text-violet-300">{item.detail}</p>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  )
}
