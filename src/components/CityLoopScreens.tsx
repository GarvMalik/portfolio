"use client"

import { useId, useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, m } from "motion/react"
import { LightboxTrigger } from "./Lightbox"
import { EASE_OUT, SPRING_SNAPPY } from "@/lib/motion"

const SCREENS = [
  {
    id: "moodcast",
    label: "Moodcast Home",
    src: "/home-moodcast.png",
    width: 880,
    height: 5041,
    note: "Leads with 12°C and a Tampere rain alert, surfacing indoor spots like Rauhaniemi Folk Spa and Museokeskus Vapriikki alongside small local markets.",
  },
  {
    id: "dining",
    label: "Dining",
    src: "/dining.png",
    width: 880,
    height: 5365,
    note: "Shows crowd levels, walking distance, and atmosphere upfront instead of hiding places behind nested cuisine dropdowns.",
  },
  {
    id: "events",
    label: "Events",
    src: "/event.png",
    width: 880,
    height: 5628,
    note: "Pairs student-friendly gigs and neighbourhood exhibitions with live weather suitability cues.",
  },
  {
    id: "movies",
    label: "Movies",
    src: "/movies.png",
    width: 880,
    height: 3678,
    note: "Surfaces nearby evening screenings when sleet or rain rules out outdoor plans.",
  },
]

export function CityLoopScreens() {
  const [activeIdx, setActiveIdx] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()
  const active = SCREENS[activeIdx]

  const selectTab = (nextIdx: number, focus = false) => {
    const wrapped = (nextIdx + SCREENS.length) % SCREENS.length
    setActiveIdx(wrapped)
    if (focus) {
      tabRefs.current[wrapped]?.focus()
    }
  }

  return (
    <div className="space-y-8">
      <div
        className="rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-[#F3F4F6] border border-white/10"
        style={{ backgroundColor: "#14100E" }}
      >
        <div className="lg:col-span-5 space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl leading-tight">
            Scroll through the four full-height Tampere screens
          </h2>

          <div
            role="tablist"
            aria-label="CityLoop screens"
            className="flex flex-wrap gap-2"
          >
            {SCREENS.map((s, idx) => {
              const selected = idx === activeIdx
              return (
                <button
                  key={s.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el
                  }}
                  id={`${baseId}-tab-${s.id}`}
                  type="button"
                  role="tab"
                  tabIndex={selected ? 0 : -1}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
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
                      selectTab(SCREENS.length - 1, true)
                    }
                  }}
                  className="relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer"
                  style={{
                    backgroundColor: selected
                      ? "transparent"
                      : "rgba(255,255,255,0.10)",
                    color: selected ? "#FFFFFF" : "rgba(255,255,255,0.82)",
                    border: selected
                      ? "1px solid transparent"
                      : "1px solid rgba(255,255,255,0.14)",
                  }}
                >
                  {selected && (
                    <m.span
                      layoutId={`${baseId}-pill`}
                      transition={SPRING_SNAPPY}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: "#B5451B" }}
                    />
                  )}
                  <span className="relative z-10">{s.label}</span>
                </button>
              )
            })}
          </div>

          <p className="text-sm leading-relaxed text-white/80">{active.note}</p>
          <p className="text-xs text-white/60">
            Scroll inside the phone frame to inspect the full vertical feed.
          </p>
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active.id}`}
          className="lg:col-span-7 flex justify-center"
        >
          <div className="w-full max-w-[330px] rounded-[28px] p-2.5 bg-[#0A0A0A] border border-white/15 shadow-2xl">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={active.id}
                tabIndex={0}
                aria-label={`Scrollable preview of ${active.label}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                className="h-[520px] overflow-y-auto rounded-[20px] bg-[#101110]"
              >
                <Image
                  src={active.src}
                  alt={`CityLoop ${active.label} screen`}
                  width={660}
                  height={Math.round((660 * active.height) / active.width)}
                  sizes="320px"
                  priority={activeIdx === 0}
                  className="w-full h-auto block"
                />
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {SCREENS.map((s) => (
          <div key={s.id} className="space-y-2">
            <LightboxTrigger
              src={s.src}
              alt={`CityLoop ${s.label} screen`}
              caption={`CityLoop · ${s.label}`}
              tallScroll
            >
              <div className="aspect-[9/17] overflow-hidden rounded-xl bg-[#101110] border border-black/10 dark:border-white/10">
                <Image
                  src={s.src}
                  alt={`Top of CityLoop ${s.label}`}
                  width={420}
                  height={2400}
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </LightboxTrigger>
            <p className="text-xs text-center" style={{ color: "var(--ink-muted)" }}>
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
