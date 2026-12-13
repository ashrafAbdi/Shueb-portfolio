import { useState, type FormEvent } from "react"
import { Loader2, Mail, Send } from "lucide-react"
import { GitHubIcon } from "@/components/icons/GitHubIcon"
import { Section } from "@/components/layout/Section"
import { Button } from "@/components/ui/button"
import { site } from "@/data/content"
import { cn } from "@/lib/utils"

type FormState = {
  name: string
  email: string
  subject: string
  message: string
}

type FieldErrors = Partial<Record<keyof FormState, string>>
type Status = "idle" | "loading" | "success" | "error"

const initialForm: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
}

function validate(form: FormState): FieldErrors {
  const errors: FieldErrors = {}

  if (!form.name.trim()) errors.name = "Name is required."
  if (!form.email.trim()) {
    errors.email = "Email is required."
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Enter a valid email address."
  }
  if (!form.subject.trim()) errors.subject = "Subject is required."
  if (!form.message.trim()) {
    errors.message = "Message is required."
  } else if (form.message.trim().length < 12) {
    errors.message = "Message should be at least 12 characters."
  }

  return errors
}

export function Contact() {
  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>("idle")
  const [statusMessage, setStatusMessage] = useState("")

  const apiBase = import.meta.env.VITE_API_URL?.replace(/\/$/, "") ?? ""

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error")
      setStatusMessage("Fix the highlighted fields and try again.")
      return
    }

    setStatus("loading")
    setStatusMessage("Sending message…")

    if (!apiBase) {
      setStatus("error")
      setStatusMessage(
        "Contact API is not connected yet. Email me directly while backend integration is in progress.",
      )
      return
    }

    try {
      const response = await fetch(`${apiBase}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      })

      if (!response.ok) {
        throw new Error(`Request failed with ${response.status}`)
      }

      setStatus("success")
      setStatusMessage("Message sent. I will get back to you soon.")
      setForm(initialForm)
      setErrors({})
    } catch {
      setStatus("error")
      setStatusMessage(
        "Could not send the message through the API. Please email me directly.",
      )
    }
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let’s work together"
      description="Send a message through the form once the API is live, or reach me directly by email or GitHub."
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-8">
          <h3 className="text-lg font-medium text-zinc-50">Direct channels</h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Prefer a direct line? Use the addresses below. The form is wired for a
            future Express endpoint at <code className="text-zinc-300">/api/contact</code>.
          </p>
          <ul className="mt-6 space-y-3">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/50 px-4 py-3 text-sm text-zinc-300 transition hover:border-violet-500/40 hover:text-white"
              >
                <Mail className="size-4 shrink-0 text-violet-300" />
                <span className="break-all">{site.email}</span>
              </a>
            </li>
            <li>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/50 px-4 py-3 text-sm text-zinc-300 transition hover:border-violet-500/40 hover:text-white"
              >
                <GitHubIcon className="size-4 shrink-0 text-violet-300" />
                {site.githubLabel}
              </a>
            </li>
          </ul>
        </aside>

        <form
          onSubmit={onSubmit}
          noValidate
          className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              id="name"
              label="Name"
              value={form.name}
              error={errors.name}
              onChange={(value) => setForm((prev) => ({ ...prev, name: value }))}
            />
            <Field
              id="email"
              label="Email"
              type="email"
              value={form.email}
              error={errors.email}
              onChange={(value) => setForm((prev) => ({ ...prev, email: value }))}
            />
          </div>
          <div className="mt-4">
            <Field
              id="subject"
              label="Subject"
              value={form.subject}
              error={errors.subject}
              onChange={(value) => setForm((prev) => ({ ...prev, subject: value }))}
            />
          </div>
          <div className="mt-4">
            <label htmlFor="message" className="mb-2 block text-sm text-zinc-300">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              value={form.message}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, message: event.target.value }))
              }
              className={cn(
                "w-full rounded-xl border bg-zinc-950/70 px-3 py-3 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/20",
                errors.message ? "border-red-500/60" : "border-zinc-700",
              )}
              placeholder="What should we talk about?"
            />
            {errors.message ? (
              <p className="mt-2 text-sm text-red-300">{errors.message}</p>
            ) : null}
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Button
              type="submit"
              disabled={status === "loading"}
              className="h-10 bg-violet-500 px-4 text-white hover:bg-violet-400"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Sending
                </>
              ) : (
                <>
                  <Send className="size-4" />
                  Send message
                </>
              )}
            </Button>

            {status !== "idle" ? (
              <p
                role="status"
                className={cn(
                  "text-sm",
                  status === "success" && "text-emerald-300",
                  status === "error" && "text-amber-300",
                  status === "loading" && "text-zinc-400",
                )}
              >
                {statusMessage}
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </Section>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  type?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-zinc-300">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(
          "h-11 w-full rounded-xl border bg-zinc-950/70 px-3 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/20",
          error ? "border-red-500/60" : "border-zinc-700",
        )}
      />
      {error ? <p className="mt-2 text-sm text-red-300">{error}</p> : null}
    </div>
  )
}
