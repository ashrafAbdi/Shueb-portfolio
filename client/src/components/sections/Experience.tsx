import { Briefcase } from "lucide-react"
import { experience } from "@/data/content"
import { Section } from "@/components/layout/Section"

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Professional experience"
      description="Current and upcoming roles only. No invented history."
    >
      <ol className="space-y-4">
        {experience.map((item) => (
          <li
            key={`${item.company}-${item.role}`}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <span className="mt-0.5 inline-flex size-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300 ring-1 ring-violet-500/25">
                  <Briefcase className="size-5" />
                </span>
                <div>
                  <h3 className="text-xl font-medium text-zinc-50">{item.role}</h3>
                  <p className="mt-1 text-violet-300">{item.company}</p>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-sm font-medium text-zinc-200">{item.period}</p>
                <p className="mt-1 text-sm text-zinc-500">{item.duration}</p>
                {item.status === "ongoing" ? (
                  <span className="mt-2 inline-flex rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/30">
                    Ongoing
                  </span>
                ) : null}
              </div>
            </div>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
