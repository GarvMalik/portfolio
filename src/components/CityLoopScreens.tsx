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
    note: "Leads with 12°C and a Tampere rain alert, surfacing indoor spots like Rauhaniemi Folk Spa and Museokeskus Vapriikki alongside small local markets.",
  },
  {
    id: "dining",
    label: "Dining",
    src: "/dining.png",
    width: 1648,
    height: 10048,
    note: "Shows crowd levels, walking distance, and atmosphere upfront instead of hiding places behind nested cuisine dropdowns.",
  },
  {
    id: "events",
    label: "Events",
    src: "/event.png",
    width: 1648,
    height: 10540,
    note: "Pairs student-friendly gigs and neighbourhood exhibitions with live weather suitability cues.",
  },
  {
    id: "movies",
    label: "Movies",
    src: "/movies.png",
    width: 1648,
    height: 6888,
    note: "Surfaces nearby evening screenings when sleet or rain rules out outdoor plans.",
  },
]

export function CityLoopScreens() {
  const [activeIdx, setActiveIdx] = useState(0)
  const active = SCREENS[activeIdx]

  return (
    <div className="space-y-8">
      <div
        className="rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-[#F3F4F6]"
        style={{ backgroundColor: "#14100E" }}
      >
        <div className="lg:col-span-5 space-y-5">
          <h3 className="font-display text-2xl sm:text-3xl leading-tight">
            Scroll through the four full-height Tampere screens
          </h3>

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
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIdx(idx)}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer"
                  style={{
                    backgroundColor: selected ? "#D95F30" : "rgba(255,255,255,0.09)",
                    color: selected ? "#FFFFFF" : "rgba(255,255,255,0.75)",
                  }}
                >
                  {s.label}
                </button>
              )
            })}
          </div>

          <p className="text-sm leading-relaxed text-white/80">{active.note}</p>
          <p className="text-xs text-white/50">
            Scroll inside the phone frame to inspect the full vertical feed.
          </p>
        </div>

        <div className="lg:col-span-7 flex justify-center">
          <div className="w-full max-w-[330px] rounded-[28px] p-2.5 bg-[#0A0A0A] border border-white/15 shadow-2xl">
            <div
              key={active.id}
              tabIndex={0}
              aria-label={`Scrollable preview of ${active.label}`}
              className="h-[520px] overflow-y-auto rounded-[20px] bg-[#101110]"
            >
              <Image
                src={active.src}
                alt={`CityLoop ${active.label} screen`}
                width={660}
                height={Math.round((660 * active.height) / active.width)}
                className="w-full h-auto block"
                priority={activeIdx === 0}
              />
            </div>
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
