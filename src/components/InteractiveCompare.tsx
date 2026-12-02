"use client"

import { useId, useRef, useState } from "react"
import Image from "next/image"
import { LightboxTrigger } from "./Lightbox"

export interface CompareSlide {
  id: string
  label: string
  src: string
  alt: string
  caption: string
  width: number
  height: number
  darkCanvas?: boolean
}

export function InteractiveCompare({ slides }: { slides: CompareSlide[] }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()
  const current = slides[activeIdx] ?? slides[0]

  const selectTab = (nextIdx: number, focus = false) => {
    const wrapped = (nextIdx + slides.length) % slides.length
    setActiveIdx(wrapped)
    if (focus) {
      tabRefs.current[wrapped]?.focus()
    }
  }

  return (
    <figure className="space-y-3">
      <div
        className="rounded-2xl p-4 sm:p-8 space-y-5 transition-colors duration-300"
        style={{
          backgroundColor: current.darkCanvas ? "#090C12" : "var(--bg-alt)",
        }}
      >
        <div
          role="tablist"
          aria-label="Switch interface view"
          className="flex flex-wrap gap-1.5"
        >
          {slides.map((s, idx) => {
            const selected = idx === activeIdx
            const tabId = `${baseId}-tab-${s.id}`
            const panelId = `${baseId}-panel`
            return (
              <button
                key={s.id}
                ref={(el) => {
                  tabRefs.current[idx] = el
                }}
                id={tabId}
                type="button"
                role="tab"
                tabIndex={selected ? 0 : -1}
                aria-selected={selected}
                aria-controls={panelId}
                onClick={() => selectTab(idx)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") {
                    e.preventDefault()
                    selectTab(idx + 1, true)
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault()
                    selectTab(idx - 1, true)
                  } else if (e.key === "Home") {
                    e.preventDefault()
                    selectTab(0, true)
                  } else if (e.key === "End") {
                    e.preventDefault()
                    selectTab(slides.length - 1, true)
                  }
                }}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer"
                style={
                  current.darkCanvas
                    ? {
                        backgroundColor: selected
                          ? "#F3F4F6"
                          : "rgba(255,255,255,0.09)",
                        color: selected
                          ? "#090C12"
                          : "rgba(243,244,246,0.82)",
                        border: selected
                          ? "1px solid transparent"
                          : "1px solid rgba(255,255,255,0.16)",
                      }
                    : {
                        backgroundColor: selected
                          ? "var(--ink)"
                          : "var(--surface)",
                        color: selected ? "var(--bg)" : "var(--ink-secondary)",
                        border: selected
                          ? "1px solid transparent"
                          : "1px solid var(--border-strong)",
                      }
                }
              >
                {s.label}
              </button>
            )
          })}
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${current.id}`}
        >
          <LightboxTrigger
            src={current.src}
            alt={current.alt}
            caption={current.caption}
          >
            <div className="rounded-xl overflow-hidden shadow-2xl border border-black/10 dark:border-white/10">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="(max-width: 1024px) 100vw, 1100px"
                priority={activeIdx === 0}
                className="w-full h-auto block"
              />
            </div>
          </LightboxTrigger>
        </div>
      </div>

      <figcaption className="text-xs px-1" style={{ color: "var(--ink-muted)" }}>
        {current.caption}
      </figcaption>
    </figure>
  )
}
