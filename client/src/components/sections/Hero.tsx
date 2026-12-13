import { ArrowRight, Mail } from "lucide-react"
import { GitHubIcon } from "@/components/icons/GitHubIcon"
import { site } from "@/data/content"
import { useReveal } from "@/hooks/useReveal"
import { cn } from "@/lib/utils"

export function Hero() {
  const { ref, visible } = useReveal<HTMLElement>(0.2)

  return (
    <section
      id="home"
      ref={ref}
      className={cn(
        "relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-28",
        "reveal",
        visible && "reveal-visible",
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(139,92,246,0.18),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(39,39,42,0.55),_transparent_45%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-8">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1 text-xs font-medium tracking-[0.16em] text-violet-300 uppercase">
            Available for growth · Frontend focused
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl">
            {site.name}
          </h1>
          <p className="mt-4 text-lg font-medium text-violet-300 sm:text-xl">
            {site.title}
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            I design and build responsive web interfaces with React and TypeScript,
            and I work across APIs, automation, and AI-assisted applications when
            the product needs more than a polished UI.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-violet-500 px-5 text-sm font-medium text-white transition hover:bg-violet-400"
            >
              View projects
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/70 px-5 text-sm font-medium text-zinc-100 transition hover:border-violet-500/40 hover:bg-zinc-900"
            >
              <Mail className="size-4 text-violet-300" />
              Get in touch
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-800 px-5 text-sm font-medium text-zinc-300 transition hover:border-zinc-600 hover:text-white"
            >
              <GitHubIcon className="size-4" />
              GitHub
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-violet-500/20 via-transparent to-zinc-700/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-zinc-800 bg-zinc-900/80 p-6 shadow-[0_0_0_1px_rgba(139,92,246,0.08)] sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-xs tracking-[0.18em] text-zinc-500 uppercase">
                Profile
              </span>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/30">
                Open to opportunities
              </span>
            </div>
            <dl className="space-y-4 text-sm">
              <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
                <dt className="text-zinc-500">Focus</dt>
                <dd className="text-right text-zinc-200">Frontend · Full-stack readiness</dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
                <dt className="text-zinc-500">Stack</dt>
                <dd className="text-right text-zinc-200">React · TypeScript · Tailwind</dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
                <dt className="text-zinc-500">Training</dt>
                <dd className="text-right text-zinc-200">ALX · Fast Track Academy</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-zinc-500">Next role</dt>
                <dd className="text-right text-zinc-200">Luul Solution internship</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
