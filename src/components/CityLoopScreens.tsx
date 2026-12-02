"use client"

import { useState } from "react"
import Image from "next/image"
import { LightboxTrigger } from "./Lightbox"

const SCREENS = [
  {
    id: "moodcast",
    label: "Moodcast Home",
    src: "/home-moodcast.png",
    width: 1648,
    height: 9440,
    note: "Leads immediately with 12°C + Rain alert in Tampere, surfacing warm indoor picks (Rauhaniemi Folk Spa, Museokeskus Vapriikki) and low-visibility local markets.",
  },
  {
    id: "dining",
    label: "Dining",
    src: "/dining.png",
    width: 1648,
    height: 10048,
    note: "Filters cafés and restaurants by crowd level, distance, and atmosphere rather than forcing multi-step cuisine trees.",
  },
  {
    id: "events",
    label: "Events",
    src: "/event.png",
    width: 1648,
    height: 10540,
    note: "Highlights neighbourhood gigs, exhibitions, and student-friendly events alongside weather suitability tags.",
  },
  {
    id: "movies",
    label: "Movies",
    src: "/movies.png",
    width: 1648,
    height: 6888,
    note: "Shows nearby screenings for rainy evenings when outdoor plans fall through.",
  },
]

export function CityLoopScreens() {
  const [activeIdx, setActiveIdx] = useState(0)
  const active = SCREENS[activeIdx]

  return (
    <div className="space-y-8">
      {/* Interactive Viewport Explorer */}
      <div
        className="rounded-2xl border p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        style={{
          backgroundColor: "var(--project-stage)",
          borderColor: "var(--border)",
        }}
      >
        {/* Left controls & contextual note */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p
              className="font-mono-meta text-[11px] uppercase tracking-[0.09em] mb-2"
              style={{ color: "var(--project-accent)" }}
            >
              Interactive Screen Feed
            </p>
            <h3 className="text-xl sm:text-2xl font-medium tracking-tight">
              Browse the four full-length flows
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="CityLoop screen flows"
            className="flex flex-wrap lg:flex-col gap-2"
          >
            {SCREENS.map((s, idx) => {
              const selected = idx === activeIdx
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIdx(idx)}
                  className="text-left px-4 py-3 rounded-xl border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer"
                  style={{
                    backgroundColor: selected ? "var(--surface)" : "transparent",
                    borderColor: selected ? "var(--border-strong)" : "var(--border)",
                    color: selected ? "var(--ink)" : "var(--ink-secondary)",
                  }}
                >
                  <span className="font-medium text-sm">{s.label}</span>
                  <span
                    className="font-mono-meta text-[11px]"
                    style={{
                      color: selected ? "var(--project-accent)" : "var(--ink-muted)",
                    }}
                  >
                    0{idx + 1}
                  </span>
                </button>
              )
            })}
          </div>

          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--ink-secondary)" }}
          >
            {active.note}
          </p>

          <p
            className="font-mono-meta text-xs"
            style={{ color: "var(--ink-muted)" }}
          >
            Tip: Scroll inside the phone frame on the right to explore the full vertical feed.
          </p>
        </div>

        {/* Right scrollable phone viewport */}
        <div className="lg:col-span-7 flex justify-center">
          <div
            className="w-full max-w-[330px] rounded-[28px] p-2.5 border"
            style={{
              backgroundColor: "#141413",
              borderColor: "rgba(255,255,255,0.14)",
              boxShadow: "var(--shadow-device)",
            }}
          >
            <div
              key={active.id}
              tabIndex={0}
              aria-label={`Scrollable preview of ${active.label}`}
              className="h-[540px] overflow-y-auto rounded-[20px] bg-[#101110]"
            >
              <Image
                src={active.src}
                alt={`CityLoop ${active.label} full mobile flow`}
                width={660}
                height={Math.round((660 * active.height) / active.width)}
                className="w-full h-auto block"
                priority={activeIdx === 0}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Top-of-fold comparison grid with Lightbox */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {SCREENS.map((s) => (
          <div key={s.id} className="space-y-2">
            <LightboxTrigger
              src={s.src}
              alt={`CityLoop ${s.label} screen`}
              caption={`CityLoop — ${s.label}`}
              tallScroll
            >
              <div
                className="aspect-[9/17] overflow-hidden rounded-xl border bg-[#101110]"
                style={{ borderColor: "var(--border)" }}
              >
                <Image
                  src={s.src}
                  alt={`Top viewport of CityLoop ${s.label}`}
                  width={420}
                  height={2400}
                  className="w-full h-full object-cover object-top preview-zoom"
                />
              </div>
            </LightboxTrigger>
            <p
              className="font-mono-meta text-[11px] text-center"
              style={{ color: "var(--ink-muted)" }}
            >
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
