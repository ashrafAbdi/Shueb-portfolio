import { about, site } from "@/data/content"
import { Section } from "@/components/layout/Section"

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={`About ${site.name.split(" ")[0]}`}
      description={about.lead}
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-8">
          {about.body.map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed text-zinc-300">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-violet-500/10 to-transparent p-6">
            <p className="text-sm text-zinc-500">Primary focus</p>
            <p className="mt-2 text-lg font-medium text-zinc-100">
              Frontend interfaces with production discipline
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6">
            <p className="text-sm text-zinc-500">Also building with</p>
            <p className="mt-2 text-lg font-medium text-zinc-100">
              APIs, automation, and intelligent agents
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
