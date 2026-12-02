import type { ReactNode } from "react"
import { TransitionLink } from "./TransitionLink"
import { getAdjacentProjects, type ProjectEntry } from "@/data/projects"
import { ChapterRail, type ChapterItem } from "./ChapterRail"
import { NordicLightCanvas } from "./NordicLightCanvas"

export function CaseStudyHeader({
  title,
  summary,
  meta,
  links,
}: {
  title: ReactNode
  summary: string
  meta: { label: string; value: string }[]
  links?: { label: string; href: string; download?: boolean }[]
}) {
  return (
    <header className="relative overflow-hidden pt-8 pb-12 md:pt-14 md:pb-16">
      <NordicLightCanvas variant="case-header" />
      <div className="relative z-10 site-frame max-w-5xl">
        <div className="mb-8">
          <TransitionLink
            href="/#work"
            className="inline-flex items-center gap-2 text-sm hover:text-[var(--ink)] transition-colors"
            style={{ color: "var(--ink-muted)" }}
          >
            <span aria-hidden="true">←</span>
            <span>All work</span>
          </TransitionLink>
        </div>

        <h1 className="font-display text-[2.45rem] sm:text-5xl md:text-[3.85rem] font-normal leading-[1.03] tracking-[-0.028em] max-w-4xl">
          <span className="mask-reveal-wrap">
            <span className="mask-reveal-line">{title}</span>
          </span>
        </h1>

        <p
          className="mt-5 text-base sm:text-lg leading-[1.64] max-w-2xl"
          style={{ color: "var(--ink-secondary)" }}
        >
          {summary}
        </p>

        <div
          className="mt-9 pt-6 border-t flex flex-col md:flex-row md:items-end justify-between gap-6"
          style={{ borderColor: "var(--border)" }}
        >
          <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-10 gap-y-4 text-sm">
            {meta.map((m) => (
              <div key={m.label} className="space-y-0.5">
                <dt style={{ color: "var(--ink-muted)" }}>{m.label}</dt>
                <dd className="font-medium" style={{ color: "var(--ink)" }}>
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>

          {links && links.length > 0 && (
            <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  download={l.download}
                  target={l.download ? undefined : "_blank"}
                  rel={l.download ? undefined : "noopener noreferrer"}
                  className="text-link"
                  style={{ color: "var(--ink)" }}
                >
                  {l.label} {l.download ? "↓" : "↗"}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export function CaseStudyBody({
  chapters,
  children,
}: {
  chapters: ChapterItem[]
  children: ReactNode
}) {
  return (
    <div className="site-frame pt-6 pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-[190px_minmax(0,1fr)] gap-10 xl:gap-16 items-start max-w-6xl mx-auto">
        <ChapterRail chapters={chapters} />
        <div className="space-y-20 md:space-y-26 min-w-0">{children}</div>
      </div>
    </div>
  )
}

export function StoryBlock({
  id,
  heading,
  children,
}: {
  id: string
  heading: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} className="space-y-6">
      <h2 className="text-2xl sm:text-[1.85rem] font-medium leading-[1.22] tracking-[-0.024em] max-w-[34ch]">
        {heading}
      </h2>
      {children}
    </section>
  )
}

export function PullInsight({
  children,
  source,
}: {
  children: ReactNode
  source?: string
}) {
  return (
    <blockquote
      className="border-l-2 pl-5 sm:pl-6 py-1 my-6 max-w-[58ch]"
      style={{ borderColor: "var(--ink)" }}
    >
      <p
        className="font-display italic text-xl sm:text-2xl leading-[1.42]"
        style={{ color: "var(--ink)" }}
      >
        {children}
      </p>
      {source && (
        <footer className="mt-2 text-xs" style={{ color: "var(--ink-muted)" }}>
          {source}
        </footer>
      )}
    </blockquote>
  )
}

export function NextProjectNav({
  currentSlug,
}: {
  currentSlug: ProjectEntry["slug"]
}) {
  const { prev, next } = getAdjacentProjects(currentSlug)

  return (
    <nav
      aria-label="More projects"
      className="site-frame pt-14 mt-8 border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12">
        <TransitionLink
          href={prev.href}
          className="group space-y-1.5 rounded-xl p-4 -m-4 transition-colors hover:bg-[var(--bg-alt)]"
        >
          <span
            className="text-xs inline-flex items-center gap-1.5"
            style={{ color: "var(--ink-muted)" }}
          >
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:-translate-x-1"
            >
              ←
            </span>
            <span>Previous</span>
          </span>
          <p className="font-display text-2xl sm:text-3xl tracking-tight group-hover:text-[var(--accent)] transition-colors">
            {prev.title}
          </p>
          <p
            className="text-sm leading-snug max-w-md"
            style={{ color: "var(--ink-secondary)" }}
          >
            {prev.headline}
          </p>
        </TransitionLink>

        <TransitionLink
          href={next.href}
          className="group space-y-1.5 sm:text-right rounded-xl p-4 -m-4 transition-colors hover:bg-[var(--bg-alt)]"
        >
          <span
            className="text-xs inline-flex items-center gap-1.5 sm:justify-end"
            style={{ color: "var(--ink-muted)" }}
          >
            <span>Next project</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </span>
          <p className="font-display text-2xl sm:text-3xl tracking-tight group-hover:text-[var(--accent)] transition-colors">
            {next.title}
          </p>
          <p
            className="text-sm leading-snug max-w-md sm:ml-auto"
            style={{ color: "var(--ink-secondary)" }}
          >
            {next.headline}
          </p>
        </TransitionLink>
      </div>
    </nav>
  )
}
