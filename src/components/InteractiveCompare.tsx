"use client"

import { useId, useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, m } from "motion/react"
import { LightboxTrigger } from "./Lightbox"
import { EASE_OUT, SPRING_SNAPPY } from "@/lib/motion"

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
  const [direction, setDirection] = useState(1)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()
  const current = slides[activeIdx] ?? slides[0]

  const selectTab = (nextIdx: number, focus = false) => {
    const wrapped = (nextIdx + slides.length) % slides.length
    setDirection(wrapped >= activeIdx ? 1 : -1)
    setActiveIdx(wrapped)
    if (focus) {
      tabRefs.current[wrapped]?.focus()
    }
  }

  return (
    <figure className="space-y-3">
      <div
        className="rounded-2xl p-4 sm:p-8 space-y-5 transition-colors duration-300 border"
        style={{
          backgroundColor: current.darkCanvas ? "#090C12" : "var(--bg-alt)",
          borderColor: current.darkCanvas
            ? "rgba(243,244,246,0.12)"
            : "var(--border)",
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
                className="relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer"
                style={
                  current.darkCanvas
                    ? {
                        backgroundColor: selected
                          ? "transparent"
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
                          ? "transparent"
                          : "var(--surface)",
                        color: selected ? "var(--bg)" : "var(--ink-secondary)",
                        border: selected
                          ? "1px solid transparent"
                          : "1px solid var(--border-strong)",
                      }
                }
              >
                {selected && (
                  <m.span
                    layoutId={`${baseId}-pill`}
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full"
                    style={{
                      backgroundColor: current.darkCanvas
                        ? "#F3F4F6"
                        : "var(--ink)",
                    }}
                  />
                )}
                <span className="relative z-10">{s.label}</span>
              </button>
            )
          })}
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${current.id}`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={current.id}
              initial={{ opacity: 0, x: direction * 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -12 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
            >
              <LightboxTrigger
                src={current.src}
                alt={current.alt}
                caption={current.caption}
              >
                <div className="rounded-xl overflow-hidden shadow-2xl border border-black/10 dark:border-white/10">
                  <Image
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
            </m.div>
          </AnimatePresence>
        </div>
      </div>

      <figcaption className="text-xs px-1" style={{ color: "var(--ink-muted)" }}>
        {current.caption}
      </figcaption>
    </figure>
  )
}
