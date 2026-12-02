"use client"

import { useState, type PointerEvent } from "react"
import Image from "next/image"
import { AnimatePresence, m } from "motion/react"
import { PROJECTS, type ProjectEntry } from "@/data/projects"
import { TransitionLink } from "./TransitionLink"
import { NordicLightCanvas } from "./NordicLightCanvas"
import { EASE_OUT, SPRING_SNAPPY, VIEWPORT_ONCE } from "@/lib/motion"

type FilterKey = "all" | "shipped" | "systems" | "research"
type ViewMode = "gallery" | "index"

const FILTERS: { key: FilterKey; label: string; count: number }[] = [
  { key: "all", label: "All", count: PROJECTS.length },
  {
    key: "shipped",
    label: "Live software",
    count: PROJECTS.filter((p) => p.categories.includes("shipped")).length,
  },
  {
    key: "systems",
    label: "Design systems",
    count: PROJECTS.filter((p) => p.categories.includes("systems")).length,
  },
  {
    key: "research",
    label: "Research & AI",
    count: PROJECTS.filter((p) => p.categories.includes("research")).length,
  },
]

const NOISE_CONDITIONS = [
  {
    id: "silent",
    short: "Silent",
    band: "< 40 dB · ANC",
    ms: 563,
    w: "84%",
    note: "Baseline speed · highest self-reported focus",
  },
  {
    id: "moderate",
    short: "Moderate",
    band: "40–60 dB traffic",
    ms: 591,
    w: "89%",
    note: "+28 ms · non-significant (p = .093)",
  },
  {
    id: "loud",
    short: "Loud",
    band: "60–80 dB traffic",
    ms: 569,
    w: "85%",
    note: "+6 ms speed, yet significant focus drop (p = .020)",
  },
] as const

const INDEX_PREVIEWS: Record<
  ProjectEntry["slug"],
  { src?: string; bg: string; label: string }
> = {
  valo: { src: "/valo/day-light-desktop.jpg", bg: "#1C2327", label: "Valo daylight timeline" },
  kajo: { src: "/kajo/tonight-night-desktop.jpg", bg: "#070B14", label: "Kajo aurora outlook" },
  talos: { src: "/talos/voice-listening.png", bg: "#0E1612", label: "Talos Care voice intake" },
  mytown: { src: "/mytown-home-phone.png", bg: "#132235", label: "MyTown relocation checklist" },
  cityloop: { src: "/home-moodcast.png", bg: "#160F0C", label: "CityLoop Moodcast feed" },
  playpal: { src: "/home-screen.png", bg: "#102042", label: "PlayPal pickup games & booking" },
  "noise-experiment": { bg: "#141310", label: "Noise & Reaction Time study" },
  "eeg-adhd": { bg: "#110E1B", label: "EEG ADHD Classification thesis" },
}

function handleStageSpotlight(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType !== "mouse") return
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`)
}

function CornerArrow({ lightOnDark = true }: { lightOnDark?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="corner-arrow pointer-events-none absolute top-3.5 right-3.5 z-20 text-sm"
      style={{
        backgroundColor: lightOnDark
          ? "rgba(255,255,255,0.14)"
          : "rgba(17,18,21,0.88)",
        color: "#FFFFFF",
        backdropFilter: "blur(8px)",
      }}
    >
      <span className="corner-arrow-glyph corner-arrow-glyph--primary">↗</span>
      <span className="corner-arrow-glyph corner-arrow-glyph--incoming">↗</span>
    </span>
  )
}

function InlineStageArrow() {
  return (
    <span
      aria-hidden="true"
      className="corner-arrow relative pointer-events-none inline-flex items-center justify-center w-8 h-8 rounded-full text-sm"
      style={{
        backgroundColor: "rgba(255,255,255,0.12)",
        color: "#FFFFFF",
      }}
    >
      <span className="corner-arrow-glyph corner-arrow-glyph--primary">↗</span>
      <span className="corner-arrow-glyph corner-arrow-glyph--incoming">↗</span>
    </span>
  )
}

function ValoStage() {
  const [mode, setMode] = useState<"light" | "dark">("light")
  const project = PROJECTS[0]

  return (
    <article className="project-entry relative flex flex-col gap-4 group">
      <div
        onPointerMove={handleStageSpotlight}
        className="stage-card relative aspect-[16/10.8] pt-3.5 px-4 sm:px-7 pb-0 flex flex-col transition-colors duration-300"
        style={{
          backgroundColor: mode === "light" ? "#1C2327" : "#0D1113",
        }}
      >
        <div className="flex items-center justify-between mb-3 shrink-0">
          <div
            className="relative z-20 inline-flex rounded-full p-0.5 text-xs"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.1)",
            }}
          >
            {(["light", "dark"] as const).map((mKey) => {
              const active = mode === mKey
              return (
                <button
                  key={mKey}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMode(mKey)}
                  className="relative px-3 py-1 rounded-full transition-colors cursor-pointer"
                  style={{
                    color: active ? "#111215" : "rgba(243,244,246,0.82)",
                  }}
                >
                  {active && (
                    <m.span
                      layoutId="valo-mode-thumb"
                      transition={SPRING_SNAPPY}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[#F3F4F6]"
                    />
                  )}
                  <span className="relative z-10">
                    {mKey === "light" ? "Day UI" : "Dark UI"}
                  </span>
                </button>
              )
            })}
          </div>

          <InlineStageArrow />
        </div>

        <div className="flex-1 min-h-0 w-full">
          <div className="stage-media w-full h-full rounded-t-xl overflow-hidden shadow-2xl border-t border-x border-white/15">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={mode}
                initial={{ opacity: 0.4, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="w-full h-full"
              >
                <Image
                  src={
                    mode === "light"
                      ? "/valo/day-light-desktop.jpg"
                      : "/valo/day-dark-desktop.jpg"
                  }
                  alt={`Valo day timeline in ${mode} theme`}
                  width={1280}
                  height={900}
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  priority
                  className="w-full h-full object-cover object-top block"
                />
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        <h3 className="text-xl sm:text-[1.35rem] font-medium leading-[1.3] tracking-[-0.02em] max-w-2xl">
          <TransitionLink
            href={project.href}
            className="after:content-[''] after:absolute after:inset-0 after:z-10 group-hover:text-[var(--accent)] transition-colors"
          >
            {project.headline}
          </TransitionLink>
        </h3>
        <p className="text-sm" style={{ color: "var(--ink-muted)" }}>
          {project.byline}
        </p>
      </div>
    </article>
  )
}

function KajoStage() {
  const [redVision, setRedVision] = useState(false)
  const project = PROJECTS[1]

  return (
    <article className="project-entry relative flex flex-col gap-4 h-full group">
      <div
        onPointerMove={handleStageSpotlight}
        className="stage-card relative aspect-[16/10.8] lg:aspect-auto lg:flex-1 min-h-[330px] pt-3.5 px-5 sm:px-6 pb-0 flex flex-col transition-colors duration-300"
        style={{
          backgroundColor: redVision ? "#140606" : "#070B14",
        }}
      >
        <div className="flex items-center justify-between mb-3 shrink-0">
          <div
            className="relative z-20 inline-flex rounded-full p-0.5 text-xs"
            style={{
              backgroundColor: "rgba(255,255,255,0.1)",
            }}
          >
            <button
              type="button"
              aria-pressed={!redVision}
              onClick={() => setRedVision(false)}
              className="relative px-3 py-1 rounded-full transition-colors cursor-pointer"
              style={{
                color: !redVision ? "#070B14" : "rgba(234,240,248,0.82)",
              }}
            >
              {!redVision && (
                <m.span
                  layoutId="kajo-mode-thumb"
                  transition={SPRING_SNAPPY}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[#EAF0F8]"
                />
              )}
              <span className="relative z-10">Night</span>
            </button>
            <button
              type="button"
              aria-pressed={redVision}
              onClick={() => setRedVision(true)}
              className="relative px-3 py-1 rounded-full transition-colors cursor-pointer"
              style={{
                color: redVision ? "#1A0504" : "rgba(255,138,125,0.92)",
              }}
            >
              {redVision && (
                <m.span
                  layoutId="kajo-mode-thumb"
                  transition={SPRING_SNAPPY}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[#FF8A7D]"
                />
              )}
              <span className="relative z-10">Red vision</span>
            </button>
          </div>

          <InlineStageArrow />
        </div>

        <div className="flex-1 min-h-0 overflow-hidden flex items-end justify-center w-full">
          <AnimatePresence mode="wait" initial={false}>
            {redVision ? (
              <m.div
                key="red-vision"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
                className="stage-media w-full self-center pb-4"
              >
                <div
                  className="w-full aspect-[1280/860] rounded-xl overflow-hidden border shadow-2xl"
                  style={{ borderColor: "rgba(255,138,125,0.28)" }}
                >
                  <Image
                    src="/kajo/tonight-nightvision-desktop.jpg"
                    alt="Kajo Tonight aurora outlook in red night-vision mode for Rovaniemi"
                    width={1280}
                    height={860}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="w-full h-full object-cover object-top block"
                  />
                </div>
              </m.div>
            ) : (
              <m.div
                key="night"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
                className="grid grid-cols-2 gap-4 items-end max-w-[390px] w-full h-full"
              >
                <div
                  className="h-full rounded-t-xl overflow-hidden border-t border-x shadow-2xl transition-transform duration-500 ease-out group-hover:-translate-y-2"
                  style={{ borderColor: "rgba(255,255,255,0.16)" }}
                >
                  <Image
                    src="/kajo/tonight-night-mobile.jpg"
                    alt="Kajo Tonight aurora outlook mobile screen for Rovaniemi"
                    width={390}
                    height={844}
                    sizes="(max-width: 1024px) 45vw, 195px"
                    priority
                    className="w-full h-full object-cover object-top block"
                  />
                </div>
                <div
                  className="h-[88%] rounded-t-xl overflow-hidden border-t border-x shadow-2xl transition-transform duration-500 delay-75 ease-out group-hover:-translate-y-3"
                  style={{ borderColor: "rgba(255,255,255,0.14)" }}
                >
                  <Image
                    src="/kajo/weather-night-mobile.jpg"
                    alt="Kajo multi-model cloud forecast mobile screen"
                    width={390}
                    height={844}
                    sizes="(max-width: 1024px) 45vw, 195px"
                    className="w-full h-full object-cover object-top block"
                  />
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="space-y-1.5">
        <h3 className="text-xl sm:text-[1.35rem] font-medium leading-[1.3] tracking-[-0.02em]">
          <TransitionLink
            href={project.href}
            className="after:content-[''] after:absolute after:inset-0 after:z-10 group-hover:text-[var(--accent)] transition-colors"
          >
            {project.headline}
          </TransitionLink>
        </h3>
        <p className="text-sm" style={{ color: "var(--ink-muted)" }}>
          {project.byline}
        </p>
      </div>
    </article>
  )
}

function TalosSpotlightBand({ project }: { project: ProjectEntry }) {
  return (
    <div className="w-full border-y border-black/10 dark:border-white/12 py-16 sm:py-22 bg-[#0B120E] dark:bg-[#0F1713] text-[#F3F4F6] relative overflow-hidden">
      {/* Subtle perimeter tiny-box dither echo matching the hero language */}
      <NordicLightCanvas variant="darkroom" />

      {/* Subtle architectural spotlight behind the 4 phones */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(640px 320px at 45% 42%, rgba(96, 165, 250, 0.08), transparent 72%)",
        }}
      />

      <div className="site-frame relative z-10">
        <article className="project-entry relative flex flex-col gap-6 group">
          <div
            onPointerMove={handleStageSpotlight}
            className="stage-card block px-5 pt-14 pb-0 sm:px-12 sm:pt-16 border border-white/12"
            style={{ backgroundColor: "#111A15" }}
          >
            <CornerArrow lightOnDark />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 items-end max-w-5xl mx-auto">
              {[
                {
                  src: "/talos/home.png",
                  alt: "Talos Care home screen",
                  cls: "translate-y-4 group-hover:translate-y-1.5",
                },
                {
                  src: "/talos/voice-listening.png",
                  alt: "Talos voice listening orb",
                  cls: "group-hover:-translate-y-2.5 delay-75",
                },
                {
                  src: "/talos/chat-conversation.png",
                  alt: "Talos structured chat screening",
                  cls: "hidden md:block translate-y-3 group-hover:translate-y-0 delay-100",
                },
                {
                  src: "/talos/chat-summary.png",
                  alt: "Talos patient review summary",
                  cls: "hidden md:block translate-y-6 group-hover:translate-y-2 delay-150",
                },
              ].map((s) => (
                <div
                  key={s.src}
                  className={`rounded-t-xl overflow-hidden border-t border-x border-white/15 shadow-2xl transition-transform duration-500 ease-out ${s.cls}`}
                >
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={340}
                    height={736}
                    sizes="(max-width: 768px) 46vw, 240px"
                    className="w-full h-auto block"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Unified Geist headline grammar below the stage (matching all gallery cards) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-baseline">
            <h3 className="lg:col-span-8 text-xl sm:text-2xl font-medium leading-[1.28] tracking-[-0.022em] text-[#F3F4F6]">
              <TransitionLink
                href={project.href}
                className="after:content-[''] after:absolute after:inset-0 after:z-10 group-hover:text-[#93C5FD] transition-colors"
              >
                {project.headline}
              </TransitionLink>
            </h3>
            <p className="lg:col-span-4 lg:text-right text-sm text-[#A6ACB8]">
              {project.byline}
            </p>
          </div>
        </article>
      </div>
    </div>
  )
}

function NoiseInteractiveCard({
  project,
  aspect,
}: {
  project: ProjectEntry
  aspect: string
}) {
  const [selectedIdx, setSelectedIdx] = useState(2)
  const active = NOISE_CONDITIONS[selectedIdx]

  return (
    <article className="project-entry relative flex flex-col gap-4 group">
      <div
        onPointerMove={handleStageSpotlight}
        className={`stage-card ${aspect} p-5 sm:p-6 flex flex-col justify-between text-[#F3F4F6]`}
        style={{ backgroundColor: "#141310" }}
      >
        <div className="flex items-center justify-between gap-2">
          <div
            className="relative z-20 inline-flex rounded-full p-0.5 text-xs"
            style={{ backgroundColor: "rgba(255,255,255,0.09)" }}
          >
            {NOISE_CONDITIONS.map((cond, idx) => {
              const isSelected = idx === selectedIdx
              return (
                <button
                  key={cond.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedIdx(idx)}
                  className="relative px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                  style={{
                    color: isSelected ? "#141310" : "rgba(243,244,246,0.82)",
                  }}
                >
                  {isSelected && (
                    <m.span
                      layoutId="noise-cond-thumb"
                      transition={SPRING_SNAPPY}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[#F59E0B]"
                    />
                  )}
                  <span className="relative z-10 font-medium">{cond.short}</span>
                </button>
              )
            })}
          </div>
          <InlineStageArrow />
        </div>

        <div className="space-y-2.5 my-auto py-3">
          {NOISE_CONDITIONS.map((r, idx) => {
            const isSelected = idx === selectedIdx
            return (
              <div key={r.id} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className={isSelected ? "text-white font-medium" : "text-white/65"}>
                    {r.band}
                  </span>
                  <span
                    className="font-tabular"
                    style={{ color: isSelected ? "#F59E0B" : "rgba(255,255,255,0.75)" }}
                  >
                    {r.ms} ms
                  </span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <m.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.08,
                      ease: EASE_OUT,
                    }}
                    className="h-full rounded-full origin-left transition-colors duration-200"
                    style={{
                      width: r.w,
                      backgroundColor: isSelected
                        ? "#F59E0B"
                        : "rgba(255,255,255,0.34)",
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>

        <p className="text-[11px] font-tabular pt-2.5 border-t border-white/10 text-white/75 truncate">
          {active.note}
        </p>
      </div>

      <div className="space-y-1.5">
        <h3 className="text-lg sm:text-[1.22rem] font-medium leading-[1.32] tracking-[-0.018em]">
          <TransitionLink
            href={project.href}
            className="after:content-[''] after:absolute after:inset-0 after:z-10 group-hover:text-[var(--accent)] transition-colors"
          >
            {project.headline}
          </TransitionLink>
        </h3>
        <p className="text-sm" style={{ color: "var(--ink-muted)" }}>
          {project.byline}
        </p>
      </div>
    </article>
  )
}

function StandardProjectTile({
  project,
  aspect = "aspect-[16/11]",
}: {
  project: ProjectEntry
  aspect?: string
}) {
  if (project.slug === "noise-experiment") {
    return <NoiseInteractiveCard project={project} aspect={aspect} />
  }

  return (
    <article className="project-entry relative flex flex-col gap-4 group">
      <div>
        {project.slug === "mytown" && (
          <div
            onPointerMove={handleStageSpotlight}
            className={`stage-card ${aspect} px-6 pt-14 pb-0 flex items-end justify-center`}
            style={{ backgroundColor: "#132235" }}
          >
            <CornerArrow lightOnDark />
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 items-end max-w-[380px] w-full h-full">
              <div className="h-full rounded-t-xl overflow-hidden border-t border-x border-white/20 bg-white shadow-2xl transition-transform duration-500 ease-out group-hover:-translate-y-2">
                <Image
                  src="/mytown-home-phone.png"
                  alt="MyTown first-week student checklist phone screen"
                  width={420}
                  height={2080}
                  sizes="(max-width: 1024px) 44vw, 190px"
                  className="w-full h-full object-cover object-top block"
                />
              </div>
              <div className="h-[88%] rounded-t-xl overflow-hidden border-t border-x border-white/20 bg-white shadow-2xl transition-transform duration-500 delay-75 ease-out group-hover:-translate-y-3">
                <Image
                  src="/mytown-sim-phone.png"
                  alt="MyTown SIM card guide phone screen"
                  width={420}
                  height={2080}
                  sizes="(max-width: 1024px) 44vw, 190px"
                  className="w-full h-full object-cover object-top block"
                />
              </div>
            </div>
          </div>
        )}

        {project.slug === "cityloop" && (
          <div
            onPointerMove={handleStageSpotlight}
            className={`stage-card ${aspect} px-6 pt-14 pb-0 sm:px-10 flex items-end justify-center`}
            style={{ backgroundColor: "#160F0C" }}
          >
            <CornerArrow lightOnDark />
            <div className="grid grid-cols-2 gap-4 sm:gap-6 items-end max-w-[460px] w-full h-full">
              <div className="h-full rounded-t-xl overflow-hidden border-t border-x border-white/15 bg-[#101110] shadow-2xl transition-transform duration-500 ease-out group-hover:-translate-y-2">
                <Image
                  src="/home-moodcast.png"
                  alt="CityLoop Moodcast home with Tampere weather picks"
                  width={440}
                  height={2500}
                  sizes="(max-width: 1024px) 44vw, 220px"
                  className="w-full h-full object-cover object-top block"
                />
              </div>
              <div className="h-[88%] rounded-t-xl overflow-hidden border-t border-x border-white/15 bg-[#101110] shadow-2xl transition-transform duration-500 delay-75 ease-out group-hover:-translate-y-3">
                <Image
                  src="/dining.png"
                  alt="CityLoop Tampere dining discovery"
                  width={440}
                  height={2500}
                  sizes="(max-width: 1024px) 44vw, 220px"
                  className="w-full h-full object-cover object-top block"
                />
              </div>
            </div>
          </div>
        )}

        {project.slug === "playpal" && (
          <div
            onPointerMove={handleStageSpotlight}
            className={`stage-card ${aspect} px-5 pt-14 pb-0 flex items-end justify-center`}
            style={{ backgroundColor: "#102042" }}
          >
            <CornerArrow lightOnDark />
            <div className="stage-media w-full h-full rounded-t-xl overflow-hidden bg-white shadow-xl border-t border-x border-white/15">
              <Image
                src="/home-screen.png"
                alt="PlayPal open games and court booking screens"
                width={920}
                height={750}
                sizes="(max-width: 768px) 92vw, 33vw"
                className="w-full h-full object-cover object-top block"
              />
            </div>
          </div>
        )}

        {project.slug === "eeg-adhd" && (
          <div
            onPointerMove={handleStageSpotlight}
            className={`stage-card ${aspect} p-6 flex flex-col justify-between text-[#F3F4F6]`}
            style={{ backgroundColor: "#110E1B" }}
          >
            <CornerArrow lightOnDark />
            <p className="font-tabular text-xs text-white/65">
              19-channel EEG · 121 children
            </p>
            <div className="my-auto py-3 space-y-4">
              <svg viewBox="0 0 380 54" className="w-full h-11" aria-hidden="true">
                <m.path
                  fill="none"
                  stroke="#A78BFA"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M0,27 L26,27 L40,20 L54,36 L68,8 L82,47 L96,19 L110,32 L128,27 L166,27 L180,18 L194,39 L208,7 L222,48 L238,22 L254,31 L284,27 L312,13 L326,43 L342,24 L380,27"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.9, ease: EASE_OUT }}
                />
              </svg>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-white/85">5-Block 1D CNN</span>
                  <span className="font-tabular text-[#A78BFA] font-medium">
                    98.53%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">LightGBM + StandardScaler</span>
                  <span className="font-tabular text-white/80">98.40%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Random Forest</span>
                  <span className="font-tabular text-white/65">81.00%</span>
                </div>
              </div>
            </div>
            <div className="flex justify-between text-xs font-tabular pt-3 border-t border-white/10 text-white/65">
              <span>128 Hz · 10-fold CV</span>
              <span>B.Tech Thesis</span>
            </div>
          </div>
        )}

        {project.slug === "valo" && (
          <div
            onPointerMove={handleStageSpotlight}
            className={`stage-card ${aspect} px-5 pt-14 pb-0 flex items-end justify-center`}
            style={{ backgroundColor: "#1C2327" }}
          >
            <CornerArrow lightOnDark />
            <div className="stage-media w-full h-full rounded-t-xl overflow-hidden border-t border-x border-white/15 shadow-2xl">
              <Image
                src="/valo/day-light-desktop.jpg"
                alt="Valo daylight timeline for Tampere"
                width={1280}
                height={900}
                sizes="(max-width: 768px) 92vw, 48vw"
                className="w-full h-full object-cover object-top block"
              />
            </div>
          </div>
        )}

        {project.slug === "kajo" && (
          <div
            onPointerMove={handleStageSpotlight}
            className={`stage-card ${aspect} px-5 pt-14 pb-0 flex items-end justify-center`}
            style={{ backgroundColor: "#070B14" }}
          >
            <CornerArrow lightOnDark />
            <div className="stage-media w-full h-full rounded-t-xl overflow-hidden border-t border-x border-white/15 shadow-2xl">
              <Image
                src="/kajo/tonight-night-desktop.jpg"
                alt="Kajo Northern Lights outlook for Rovaniemi"
                width={1280}
                height={860}
                sizes="(max-width: 768px) 92vw, 48vw"
                className="w-full h-full object-cover object-top block"
              />
            </div>
          </div>
        )}

        {project.slug === "talos" && (
          <div
            onPointerMove={handleStageSpotlight}
            className={`stage-card ${aspect} px-5 pt-14 pb-0 flex items-end justify-center`}
            style={{ backgroundColor: "#0B120E" }}
          >
            <CornerArrow lightOnDark />
            <div className="grid grid-cols-3 gap-3 items-end max-w-[440px] w-full h-full">
              {[
                {
                  src: "/talos/home.png",
                  alt: "Talos Care triage home",
                  cls: "h-[88%] group-hover:-translate-y-1.5",
                },
                {
                  src: "/talos/voice-listening.png",
                  alt: "Talos voice listening orb",
                  cls: "h-full group-hover:-translate-y-2.5 delay-75",
                },
                {
                  src: "/talos/chat-summary.png",
                  alt: "Talos clinical review summary",
                  cls: "h-[88%] group-hover:-translate-y-1.5 delay-100",
                },
              ].map((s) => (
                <div
                  key={s.src}
                  className={`${s.cls} rounded-t-xl overflow-hidden border-t border-x border-white/15 shadow-2xl transition-transform duration-500 ease-out`}
                >
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={340}
                    height={736}
                    sizes="(max-width: 768px) 30vw, 150px"
                    className="w-full h-full object-cover object-top block"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="space-y-1.5">
        <h3 className="text-lg sm:text-[1.22rem] font-medium leading-[1.32] tracking-[-0.018em]">
          <TransitionLink
            href={project.href}
            className="after:content-[''] after:absolute after:inset-0 after:z-10 group-hover:text-[var(--accent)] transition-colors"
          >
            {project.headline}
          </TransitionLink>
        </h3>
        <p className="text-sm" style={{ color: "var(--ink-muted)" }}>
          {project.byline}
        </p>
      </div>
    </article>
  )
}

function ProjectIndexLedger({ projects }: { projects: ProjectEntry[] }) {
  const [hoveredSlug, setHoveredSlug] = useState<ProjectEntry["slug"]>(
    projects[0]?.slug ?? "valo"
  )
  const activeSlug = projects.some((p) => p.slug === hoveredSlug)
    ? hoveredSlug
    : projects[0]?.slug ?? "valo"
  const activeProject =
    projects.find((p) => p.slug === activeSlug) ?? projects[0]
  const preview = INDEX_PREVIEWS[activeSlug]

  return (
    <div className="site-frame">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div
          className="lg:col-span-8 divide-y border-b"
          style={{ borderColor: "var(--border)" }}
        >
          {projects.map((project, idx) => {
            const isHovered = project.slug === activeSlug
            return (
              <article
                key={project.slug}
                onMouseEnter={() => setHoveredSlug(project.slug)}
                onFocus={() => setHoveredSlug(project.slug)}
                className="relative group py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5 items-baseline transition-colors px-3 -mx-3 rounded-xl"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: isHovered ? "var(--bg-alt)" : "transparent",
                }}
              >
                <span
                  className="sm:col-span-1 font-tabular text-xs"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <h3 className="sm:col-span-4 font-display text-2xl leading-tight tracking-[-0.02em]">
                  <TransitionLink
                    href={project.href}
                    className="after:content-[''] after:absolute after:inset-0 after:z-10 group-hover:text-[var(--accent)] transition-colors"
                  >
                    {project.title}
                  </TransitionLink>
                </h3>

                <p
                  className="sm:col-span-5 text-sm leading-snug"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  {project.headline}
                </p>

                <div className="sm:col-span-2 flex items-center sm:justify-end gap-2.5 text-xs font-tabular">
                  <span style={{ color: "var(--ink-muted)" }}>{project.year}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                    style={{ color: "var(--ink)" }}
                  >
                    ↗
                  </span>
                </div>
              </article>
            )
          })}
        </div>

        {/* Desktop sticky live preview stage synced to hovered/focused Index row */}
        <div
          aria-hidden="true"
          data-testid="index-hover-preview"
          className="hidden lg:block lg:col-span-4 sticky top-28"
        >
          <div
            className="rounded-2xl border p-4 space-y-3 transition-colors"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div
              className="relative aspect-[16/10.5] rounded-xl overflow-hidden border border-black/10 dark:border-white/12"
              style={{ backgroundColor: preview.bg }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={activeSlug}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="w-full h-full flex items-center justify-center"
                >
                  {preview.src ? (
                    <Image
                      src={preview.src}
                      alt={preview.label}
                      width={640}
                      height={420}
                      sizes="360px"
                      className="w-full h-full object-cover object-top block"
                    />
                  ) : activeSlug === "noise-experiment" ? (
                    <div className="w-full p-5 space-y-2.5 text-[#F3F4F6] text-xs">
                      <p className="font-tabular text-white/65">HTI.350 · 720 trials</p>
                      <div className="space-y-1.5">
                        <div className="flex justify-between">
                          <span className="text-white/80">Silent</span>
                          <span className="font-tabular">563 ms</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/10">
                          <div className="h-full w-[84%] rounded-full bg-white/45" />
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white/90">Loud</span>
                          <span className="font-tabular text-[#F59E0B]">569 ms</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/10">
                          <div className="h-full w-[85%] rounded-full bg-[#F59E0B]" />
                        </div>
                      </div>
                      <p className="font-tabular text-[11px] text-[#F59E0B] pt-1">
                        Focus loss: p = .020
                      </p>
                    </div>
                  ) : (
                    <div className="w-full p-5 space-y-3 text-[#F3F4F6] text-xs">
                      <p className="font-tabular text-white/65">19-ch EEG · 121 children</p>
                      <svg viewBox="0 0 300 44" className="w-full h-9">
                        <path
                          fill="none"
                          stroke="#A78BFA"
                          strokeWidth="2"
                          d="M0,22 L28,22 L44,10 L60,36 L78,8 L96,34 L120,22 L156,22 L176,12 L194,38 L216,14 L240,22 L300,22"
                        />
                      </svg>
                      <div className="flex justify-between font-tabular">
                        <span className="text-white/80">5-Block 1D CNN</span>
                        <span className="text-[#A78BFA]">98.53%</span>
                      </div>
                    </div>
                  )}
                </m.div>
              </AnimatePresence>
            </div>
            <div className="flex items-baseline justify-between gap-3 text-xs">
              <span className="font-medium truncate" style={{ color: "var(--ink)" }}>
                {activeProject?.title}
              </span>
              <span className="font-tabular shrink-0" style={{ color: "var(--ink-muted)" }}>
                {activeProject?.timeline}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ProjectShowcase() {
  const [filter, setFilter] = useState<FilterKey>("all")
  const [viewMode, setViewMode] = useState<ViewMode>("gallery")

  const [, , talos, mytown, cityloop, playpal, noise, eeg] = PROJECTS
  const filtered =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(filter))

  return (
    <section id="work" aria-label="Selected projects" className="pt-12 sm:pt-16 pb-24 md:pb-32">
      <div className="space-y-12 md:space-y-16">
        {/* Work Controls Bar: Category Filters + Gallery / Index Mode Switch */}
        <div className="site-frame">
          <div
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b pb-3.5"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-8">
              <h2 className="text-base font-medium" style={{ color: "var(--ink)" }}>
                Work
              </h2>

              <div
                role="group"
                aria-label="Filter work"
                className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-7 text-sm"
              >
                {FILTERS.map((f) => {
                  const active = filter === f.key
                  return (
                    <button
                      key={f.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter(f.key)}
                      className="relative inline-flex items-baseline gap-1.5 pb-1.5 transition-colors cursor-pointer"
                      style={{
                        color: active ? "var(--ink)" : "var(--ink-muted)",
                        fontWeight: active ? 500 : 400,
                      }}
                    >
                      <span>{f.label}</span>
                      <span
                        className="font-tabular text-xs"
                        style={{
                          color: active ? "var(--ink-secondary)" : "var(--ink-muted)",
                        }}
                      >
                        {f.count}
                      </span>
                      {active && (
                        <m.span
                          layoutId="work-filter-active"
                          transition={SPRING_SNAPPY}
                          aria-hidden="true"
                          className="absolute left-0 right-0 bottom-0 h-[2px]"
                          style={{ backgroundColor: "var(--ink)" }}
                        />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Gallery / Index Segmented Switch */}
            <div
              role="group"
              aria-label="Switch work layout"
              className="inline-flex self-start lg:self-auto rounded-full p-0.5 text-xs border"
              style={{
                backgroundColor: "var(--bg-alt)",
                borderColor: "var(--border)",
              }}
            >
              {(["gallery", "index"] as const).map((vm) => {
                const active = viewMode === vm
                return (
                  <button
                    key={vm}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setViewMode(vm)}
                    className="relative px-3.5 py-1 rounded-full capitalize transition-colors cursor-pointer"
                    style={{
                      color: active ? "var(--bg)" : "var(--ink-secondary)",
                    }}
                  >
                    {active && (
                      <m.span
                        layoutId="view-mode-thumb"
                        transition={SPRING_SNAPPY}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full"
                        style={{ backgroundColor: "var(--ink)" }}
                      />
                    )}
                    <span className="relative z-10 font-medium">{vm}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {viewMode === "index" ? (
            <m.div
              key={`index-${filter}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
            >
              <ProjectIndexLedger projects={filtered} />
            </m.div>
          ) : filter === "all" ? (
            <m.div
              key="gallery-all"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="space-y-20 md:space-y-28"
            >
              {/* Act I: Asymmetric 7 / 5 Flagship Pair (Immediately painted) */}
              <div className="site-frame">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
                  <div className="lg:col-span-7">
                    <ValoStage />
                  </div>
                  <div className="lg:col-span-5">
                    <KajoStage />
                  </div>
                </div>
              </div>

              {/* Act II: Harmonized Full-Bleed Spotlight Band for Talos Care */}
              <m.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.45, ease: EASE_OUT }}
              >
                <TalosSpotlightBand project={talos} />
              </m.div>

              {/* Act III & IV: Asymmetric Dual-Phone Spread + Interactive Research Studio Row */}
              <div className="site-frame space-y-20 md:space-y-28">
                <m.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start"
                >
                  <div className="lg:col-span-5">
                    <StandardProjectTile project={mytown} aspect="aspect-[4/3.3]" />
                  </div>
                  <div className="lg:col-span-7">
                    <StandardProjectTile project={cityloop} aspect="aspect-[16/10.5]" />
                  </div>
                </m.div>

                <m.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-7 items-start"
                >
                  <StandardProjectTile project={playpal} aspect="aspect-[4/3]" />
                  <StandardProjectTile project={noise} aspect="aspect-[4/3]" />
                  <StandardProjectTile project={eeg} aspect="aspect-[4/3]" />
                </m.div>
              </div>
            </m.div>
          ) : (
            <m.div
              key={`gallery-${filter}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="site-frame"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 items-start">
                {filtered.map((project) => (
                  <StandardProjectTile
                    key={project.slug}
                    project={project}
                    aspect="aspect-[16/10.5]"
                  />
                ))}
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
