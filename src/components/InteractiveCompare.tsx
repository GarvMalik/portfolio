"use client"

import { useState } from "react"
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
  const current = slides[activeIdx] ?? slides[0]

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
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIdx(idx)}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer"
                style={{
                  backgroundColor: selected
                    ? current.darkCanvas
                      ? "#F3F4F6"
                      : "#111215"
                    : current.darkCanvas
                      ? "rgba(255,255,255,0.09)"
                      : "rgba(17,18,21,0.07)",
                  color: selected
                    ? current.darkCanvas
                      ? "#090C12"
                      : "#F7F7F4"
                    : current.darkCanvas
                      ? "rgba(243,244,246,0.75)"
                      : "var(--ink-secondary)",
                }}
              >
                {s.label}
              </button>
            )
          })}
        </div>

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
              priority={activeIdx === 0}
              className="w-full h-auto block"
            />
          </div>
        </LightboxTrigger>
      </div>

      <figcaption className="text-xs px-1" style={{ color: "var(--ink-muted)" }}>
        {current.caption}
      </figcaption>
    </figure>
  )
}
