"use client"

import { useEffect, useState } from "react"
import { m } from "motion/react"
import { SPRING_SNAPPY } from "@/lib/motion"

export interface ChapterItem {
  id: string
  label: string
}

export function ChapterRail({ chapters }: { chapters: ChapterItem[] }) {
  const [activeId, setActiveId] = useState<string>(chapters[0]?.id ?? "")

  useEffect(() => {
    if (!chapters.length) return
    let rafId = 0

    const updateActive = () => {
      rafId = 0
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      if (atBottom) {
        setActiveId(chapters[chapters.length - 1].id)
        return
      }

      let current = chapters[0].id
      for (const ch of chapters) {
        const el = document.getElementById(ch.id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= 160) {
          current = ch.id
        } else {
          break
        }
      }
      setActiveId(current)
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive)
      }
    }

    updateActive()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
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
                <m.span
                  layoutId="chapter-rail-active"
                  transition={SPRING_SNAPPY}
                  aria-hidden="true"
                  className="absolute -left-[1.5px] top-0.5 bottom-0.5 w-[2px]"
                  style={{ backgroundColor: "var(--ink)" }}
                />
              )}
              <a
                href={`#${ch.id}`}
                aria-current={active ? "location" : undefined}
                onClick={() => setActiveId(ch.id)}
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
