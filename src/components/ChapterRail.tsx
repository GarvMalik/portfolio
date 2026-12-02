"use client"

import { useEffect, useState } from "react"

export interface ChapterItem {
  id: string
  label: string
}

export function ChapterRail({ chapters }: { chapters: ChapterItem[] }) {
  const [activeId, setActiveId] = useState<string>(chapters[0]?.id ?? "")

  useEffect(() => {
    if (!chapters.length) return
    const elements = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!elements.length) return

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0 }
    )

    elements.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [chapters])

  return (
    <nav
      aria-label="Case study sections"
      className="hidden lg:block sticky top-28 self-start"
    >
      <ul className="border-l space-y-2.5 text-[13px]" style={{ borderColor: "var(--border)" }}>
        {chapters.map((ch) => {
          const active = ch.id === activeId
          return (
            <li key={ch.id} className="relative pl-4">
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute -left-[1.5px] top-0.5 bottom-0.5 w-[2px]"
                  style={{ backgroundColor: "var(--ink)" }}
                />
              )}
              <a
                href={`#${ch.id}`}
                className="block leading-snug transition-colors hover:text-[var(--ink)]"
                style={{
                  color: active ? "var(--ink)" : "var(--ink-muted)",
                  fontWeight: active ? 500 : 400,
                }}
              >
                {ch.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
