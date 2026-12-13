import { Mail } from "lucide-react"
import { GitHubIcon } from "@/components/icons/GitHubIcon"
import { navLinks, site } from "@/data/content"

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 bg-zinc-950">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-lg font-semibold text-zinc-50">{site.name}</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
              {site.title}. Building clear interfaces and practical software.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-sm text-zinc-300 transition hover:border-violet-500/40 hover:text-white"
              >
                <Mail className="size-4 text-violet-400" />
                Email
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-sm text-zinc-300 transition hover:border-violet-500/40 hover:text-white"
              >
                <GitHubIcon className="size-4 text-violet-400" />
                GitHub
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-medium tracking-[0.16em] text-zinc-500 uppercase">
              Navigate
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-400 transition hover:text-violet-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-zinc-800/80 pt-6 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {site.name}. All rights reserved.
          </p>
          <p className="text-zinc-600">Built with React, TypeScript, and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  )
}
