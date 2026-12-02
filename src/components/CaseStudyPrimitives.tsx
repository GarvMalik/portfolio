import type { ReactNode } from "react"
import { TransitionLink } from "./TransitionLink"
import { getAdjacentProjects, type ProjectEntry } from "@/data/projects"
import { Reveal } from "./Reveal"

export function CaseHero({
  project,
  kicker,
  headline,
  intro,
  meta,
  actions,
}: {
  project: ProjectEntry
  kicker: string
  headline: ReactNode
  intro: string
  meta: { label: string; value: string }[]
  actions?: ReactNode
}) {
  return (
    <section
      className="pt-10 pb-14 md:pt-16 md:pb-20 border-b"
      style={{ borderColor: "var(--border)" }}
      aria-labelledby="case-study-title"
    >
      <div className="editorial-container">
        <div className="mb-8">
          <TransitionLink
            href="/#work"
            className="inline-flex items-center gap-2 font-mono-meta text-xs transition-colors hover:text-[var(--accent)]"
            style={{ color: "var(--ink-muted)" }}
          >
            <span aria-hidden="true">←</span>
            <span>All projects</span>
          </TransitionLink>
        </div>

        <div className="max-w-4xl space-y-5">
          <p
            className="font-mono-meta text-xs uppercase tracking-[0.09em]"
            style={{ color: "var(--project-accent)" }}
          >
            {project.index} · {kicker}
          </p>

          <h1
            id="case-study-title"
            className="text-4xl sm:text-5xl md:text-[3.6rem] font-medium leading-[1.05] tracking-[-0.032em]"
          >
            {headline}
          </h1>

          <p
            className="text-lg sm:text-xl leading-[1.6] max-w-2xl pt-1"
            style={{ color: "var(--ink-secondary)" }}
          >
            {intro}
          </p>

          {actions && <div className="pt-2 flex flex-wrap gap-3">{actions}</div>}
        </div>

        {/* Metadata Strip */}
        <dl
          className="mt-12 pt-8 border-t grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
          style={{ borderColor: "var(--border)" }}
        >
          {meta.map((m) => (
            <div key={m.label} className="space-y-1.5">
              <dt
                className="font-mono-meta text-[11px] uppercase tracking-[0.09em]"
                style={{ color: "var(--ink-muted)" }}
              >
                {m.label}
              </dt>
              <dd
                className="text-sm sm:text-[15px] leading-snug font-medium"
                style={{ color: "var(--ink)" }}
              >
                {m.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function EditorialSection({
  index,
  label,
  title,
  children,
  borderTop = true,
}: {
  index: string
  label: string
  title: ReactNode
  children: ReactNode
  borderTop?: boolean
}) {
  return (
    <Reveal>
      <section
        className={`py-14 md:py-22 ${borderTop ? "border-t" : ""}`}
        style={{ borderColor: "var(--border)" }}
      >
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left rail */}
            <div className="lg:col-span-4 space-y-2.5">
              <p
                className="font-mono-meta text-xs uppercase tracking-[0.09em]"
                style={{ color: "var(--project-accent)" }}
              >
                {index} / {label}
              </p>
              <h2 className="text-2xl sm:text-[1.85rem] font-medium leading-[1.18] tracking-[-0.024em]">
                {title}
              </h2>
            </div>

            {/* Right content column */}
            <div className="lg:col-span-8">{children}</div>
          </div>
        </div>
      </section>
    </Reveal>
  )
}

export function EditorialCallout({
  quote,
  attribution,
}: {
  quote: ReactNode
  attribution?: string
}) {
  return (
    <blockquote
      className="border-l-2 pl-5 sm:pl-6 py-1 my-6"
      style={{ borderColor: "var(--project-accent)" }}
    >
      <p
        className="font-serif-editorial italic text-xl sm:text-2xl leading-[1.45]"
        style={{ color: "var(--ink)" }}
      >
        {quote}
      </p>
      {attribution && (
        <footer
          className="mt-2 font-mono-meta text-xs"
          style={{ color: "var(--ink-muted)" }}
        >
          — {attribution}
        </footer>
      )}
    </blockquote>
  )
}

export function NextProjectNav({ currentSlug }: { currentSlug: string }) {
  const { prev, next } = getAdjacentProjects(currentSlug)

  return (
    <nav
      aria-label="Adjacent case studies"
      className="border-t pt-14 md:pt-20 mt-8"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TransitionLink
            href={prev.href}
            className="group p-6 sm:p-8 rounded-2xl border flex flex-col justify-between gap-6 transition-colors duration-200 hover:border-[var(--border-strong)]"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            <span
              className="font-mono-meta text-xs uppercase tracking-[0.09em]"
              style={{ color: "var(--ink-muted)" }}
            >
              ← Previous · {prev.index}
            </span>
            <div>
              <p className="text-xl sm:text-2xl font-medium tracking-tight mb-1 group-hover:text-[var(--accent)] transition-colors">
                {prev.title}
              </p>
              <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
                {prev.subtitle}
              </p>
            </div>
          </TransitionLink>

          <TransitionLink
            href={next.href}
            className="group p-6 sm:p-8 rounded-2xl border flex flex-col justify-between gap-6 transition-colors duration-200 hover:border-[var(--border-strong)]"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            <span
              className="font-mono-meta text-xs uppercase tracking-[0.09em] md:text-right"
              style={{ color: "var(--accent)" }}
            >
              Next case study · {next.index} →
            </span>
            <div className="md:text-right">
              <p className="text-xl sm:text-2xl font-medium tracking-tight mb-1 group-hover:text-[var(--accent)] transition-colors">
                {next.title}
              </p>
              <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
                {next.subtitle}
              </p>
            </div>
          </TransitionLink>
        </div>
      </div>
    </nav>
  )
}
