"use client"

import { useState } from "react"
import Image from "next/image"
import { PROJECTS, type ProjectEntry } from "@/data/projects"
import { TransitionLink } from "./TransitionLink"

type FilterKey = "all" | "shipped" | "systems" | "research"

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

function CornerArrow({ lightOnDark = true }: { lightOnDark?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="corner-arrow pointer-events-none absolute top-4 right-4 z-20 text-sm"
      style={{
        backgroundColor: lightOnDark ? "rgba(255,255,255,0.14)" : "rgba(17,18,21,0.88)",
        color: "#FFFFFF",
        backdropFilter: "blur(8px)",
      }}
    >
      ↗
    </span>
  )
}

function InlineStageArrow() {
  return (
    <span
      aria-hidden="true"
      className="corner-arrow pointer-events-none inline-flex items-center justify-center w-8 h-8 rounded-full text-sm"
      style={{
        backgroundColor: "rgba(255,255,255,0.12)",
        color: "#FFFFFF",
      }}
    >
      ↗
    </span>
  )
}

function ValoStage() {
  const [mode, setMode] = useState<"light" | "dark">("light")
  const project = PROJECTS[0]

  return (
    <article className="project-entry relative flex flex-col gap-4 group">
      <div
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
            {(["light", "dark"] as const).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => setMode(m)}
                className="px-3 py-1 rounded-full transition-colors cursor-pointer"
                style={{
                  backgroundColor: mode === m ? "#F3F4F6" : "transparent",
                  color: mode === m ? "#111215" : "rgba(243,244,246,0.82)",
                }}
              >
                {m === "light" ? "Day UI" : "Dark UI"}
              </button>
            ))}
          </div>

          <InlineStageArrow />
        </div>

        <div className="flex-1 min-h-0 w-full">
          <div className="stage-media w-full h-full rounded-t-xl overflow-hidden shadow-2xl border-t border-x border-white/15">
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
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        <h3 className="text-xl sm:text-[1.38rem] font-medium leading-[1.3] tracking-[-0.02em] max-w-2xl">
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
              className="px-3 py-1 rounded-full transition-colors cursor-pointer"
              style={{
                backgroundColor: !redVision ? "#EAF0F8" : "transparent",
                color: !redVision ? "#070B14" : "rgba(234,240,248,0.82)",
              }}
            >
              Night
            </button>
            <button
              type="button"
              aria-pressed={redVision}
              onClick={() => setRedVision(true)}
              className="px-3 py-1 rounded-full transition-colors cursor-pointer"
              style={{
                backgroundColor: redVision ? "#FF8A7D" : "transparent",
                color: redVision ? "#1A0504" : "rgba(255,138,125,0.92)",
              }}
            >
              Red vision
            </button>
          </div>

          <InlineStageArrow />
        </div>

        <div className="flex-1 min-h-0 overflow-hidden flex items-end justify-center w-full">
          {redVision ? (
            <div className="stage-media w-full self-center pb-4">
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
            </div>
          ) : (
            <div className="stage-media grid grid-cols-2 gap-4 items-end max-w-[390px] w-full h-full">
              <div
                className="h-full rounded-t-[18px] overflow-hidden border-t border-x shadow-2xl"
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
                className="h-[88%] rounded-t-[18px] overflow-hidden border-t border-x shadow-2xl"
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
            </div>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <h3 className="text-xl sm:text-[1.38rem] font-medium leading-[1.3] tracking-[-0.02em]">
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

function TalosFullStage({ project }: { project: ProjectEntry }) {
  return (
    <article className="project-entry relative flex flex-col gap-5 group">
      <div
        className="stage-card block px-5 pt-10 pb-0 sm:px-12 sm:pt-14"
        style={{ backgroundColor: "#0B130D" }}
      >
        <CornerArrow lightOnDark />
        <div className="stage-media grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 items-end max-w-5xl mx-auto">
          {[
            { src: "/talos/home.png", alt: "Talos Care home screen", offset: "translate-y-4" },
            { src: "/talos/voice-listening.png", alt: "Talos voice listening orb", offset: "" },
            { src: "/talos/chat-conversation.png", alt: "Talos structured chat screening", offset: "hidden md:block translate-y-3" },
            { src: "/talos/chat-summary.png", alt: "Talos patient review summary", offset: "hidden md:block translate-y-6" },
          ].map((s) => (
            <div
              key={s.src}
              className={`rounded-t-[20px] overflow-hidden border-t border-x border-white/15 shadow-2xl ${s.offset}`}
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-baseline">
        <h3 className="lg:col-span-8 text-xl sm:text-2xl font-medium leading-[1.28] tracking-[-0.022em]">
          <TransitionLink
            href={project.href}
            className="after:content-[''] after:absolute after:inset-0 after:z-10 group-hover:text-[var(--accent)] transition-colors"
          >
            {project.headline}
          </TransitionLink>
        </h3>
        <p
          className="lg:col-span-4 lg:text-right text-sm"
          style={{ color: "var(--ink-muted)" }}
        >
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
  return (
    <article className="project-entry relative flex flex-col gap-4 group">
      <div>
        {project.slug === "mytown" && (
          <div
            className={`stage-card ${aspect} px-6 pt-9 pb-0 flex items-end justify-center`}
            style={{ backgroundColor: "#132235" }}
          >
            <CornerArrow lightOnDark />
            <div className="stage-media w-full max-w-[380px] h-[94%] rounded-t-[18px] overflow-hidden bg-white shadow-2xl">
              <Image
                src="/home.png"
                alt="MyTown first-week student checklist and SIM card steps"
                width={720}
                height={1430}
                sizes="(max-width: 1024px) 92vw, 380px"
                className="w-full h-full object-cover object-top block"
              />
            </div>
          </div>
        )}

        {project.slug === "cityloop" && (
          <div
            className={`stage-card ${aspect} px-6 pt-9 pb-0 sm:px-10 flex items-end justify-center`}
            style={{ backgroundColor: "#1B120E" }}
          >
            <CornerArrow lightOnDark />
            <div className="stage-media grid grid-cols-2 gap-4 sm:gap-6 items-end max-w-[460px] w-full h-[94%]">
              <div className="h-full rounded-t-[18px] overflow-hidden border-t border-x border-white/15 bg-[#101110] shadow-2xl">
                <Image
                  src="/home-moodcast.png"
                  alt="CityLoop Moodcast home with Tampere weather picks"
                  width={440}
                  height={2500}
                  sizes="(max-width: 1024px) 44vw, 220px"
                  className="w-full h-full object-cover object-top block"
                />
              </div>
              <div className="h-[86%] rounded-t-[18px] overflow-hidden border-t border-x border-white/15 bg-[#101110] shadow-2xl">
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
            className={`stage-card ${aspect} px-5 pt-11 pb-0 flex items-end justify-center`}
            style={{ backgroundColor: "#102042" }}
          >
            <CornerArrow lightOnDark />
            <div className="stage-media w-full h-full rounded-t-xl overflow-hidden bg-white shadow-xl">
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

        {project.slug === "noise-experiment" && (
          <div
            className={`stage-card ${aspect} p-6 flex flex-col justify-between text-[#F3F4F6]`}
            style={{ backgroundColor: "#141310" }}
          >
            <CornerArrow lightOnDark />
            <p className="font-tabular text-xs text-white/65">
              E-Prime 3.0 · 720 trials
            </p>
            <div className="space-y-3 my-auto py-4">
              {[
                { label: "Silent (<40 dB)", val: "563 ms", w: "84%", tone: "rgba(255,255,255,0.45)" },
                { label: "Moderate (40-60 dB)", val: "591 ms", w: "89%", tone: "rgba(255,255,255,0.45)" },
                { label: "Loud (60-80 dB)", val: "569 ms", w: "85%", tone: "#F59E0B" },
              ].map((r) => (
                <div key={r.label} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/85">{r.label}</span>
                    <span className="font-tabular text-white/90">{r.val}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: r.w, backgroundColor: r.tone }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs font-tabular pt-3 border-t border-white/10">
              <span className="text-white/65">Speed: p = .687</span>
              <span className="text-[#F59E0B]">Focus loss: p = .020</span>
            </div>
          </div>
        )}

        {project.slug === "eeg-adhd" && (
          <div
            className={`stage-card ${aspect} p-6 flex flex-col justify-between text-[#F3F4F6]`}
            style={{ backgroundColor: "#110E1B" }}
          >
            <CornerArrow lightOnDark />
            <p className="font-tabular text-xs text-white/65">
              19-channel EEG · 121 children
            </p>
            <div className="my-auto py-3 space-y-4">
              <svg viewBox="0 0 380 54" className="w-full h-11" aria-hidden="true">
                <polyline
                  fill="none"
                  stroke="#A78BFA"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points="0,27 26,27 40,20 54,36 68,8 82,47 96,19 110,32 128,27 166,27 180,18 194,39 208,7 222,48 238,22 254,31 284,27 312,13 326,43 342,24 380,27"
                />
              </svg>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-white/85">5-Block 1D CNN</span>
                  <span className="font-tabular text-[#A78BFA] font-medium">98.53%</span>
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
            className={`stage-card ${aspect} px-5 pt-11 pb-0 flex items-end justify-center`}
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
            className={`stage-card ${aspect} px-5 pt-11 pb-0 flex items-end justify-center`}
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
            className={`stage-card ${aspect} px-5 pt-11 pb-0 flex items-end justify-center`}
            style={{ backgroundColor: "#0B130D" }}
          >
            <CornerArrow lightOnDark />
            <div className="stage-media grid grid-cols-3 gap-3 items-end max-w-[440px] w-full h-full">
              {[
                { src: "/talos/home.png", alt: "Talos Care triage home", h: "h-[88%]" },
                { src: "/talos/voice-listening.png", alt: "Talos voice listening orb", h: "h-full" },
                { src: "/talos/chat-summary.png", alt: "Talos clinical review summary", h: "h-[88%]" },
              ].map((s) => (
                <div
                  key={s.src}
                  className={`${s.h} rounded-t-[16px] overflow-hidden border-t border-x border-white/15 shadow-2xl`}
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

export function ProjectShowcase() {
  const [filter, setFilter] = useState<FilterKey>("all")

  const [, , talos, mytown, cityloop, playpal, noise, eeg] = PROJECTS
  const filtered =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(filter))

  return (
    <section id="work" aria-label="Selected projects" className="pt-4 pb-24 md:pb-32">
      <div className="site-frame space-y-10 md:space-y-14">
        {/* Minimalist typographic filter bar (zero pills, zero scrollbars, zero clipped counts) */}
        <div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b pb-3"
          style={{ borderColor: "var(--border)" }}
        >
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
                  className="inline-flex items-baseline gap-1.5 pb-1 border-b-2 transition-colors cursor-pointer"
                  style={{
                    color: active ? "var(--ink)" : "var(--ink-muted)",
                    fontWeight: active ? 500 : 400,
                    borderColor: active ? "var(--ink)" : "transparent",
                  }}
                >
                  <span>{f.label}</span>
                  <span
                    className="font-tabular text-xs"
                    style={{ color: active ? "var(--ink-secondary)" : "var(--ink-muted)" }}
                  >
                    {f.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {filter === "all" ? (
          <div className="space-y-20 md:space-y-28">
            {/* Row 1: Asymmetric 7 / 5 Flagship Pair */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
              <div className="lg:col-span-7">
                <ValoStage />
              </div>
              <div className="lg:col-span-5">
                <KajoStage />
              </div>
            </div>

            {/* Row 2: Full-Bleed Architectural Stage for Talos Care */}
            <TalosFullStage project={talos} />

            {/* Row 3: Reversed Asymmetric 5 / 7 Pair (MyTown + CityLoop) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
              <div className="lg:col-span-5">
                <StandardProjectTile project={mytown} aspect="aspect-[4/3.3]" />
              </div>
              <div className="lg:col-span-7">
                <StandardProjectTile project={cityloop} aspect="aspect-[16/10.5]" />
              </div>
            </div>

            {/* Row 4: 3-Column Studio & Empirical Studies Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-7 items-start">
              <StandardProjectTile project={playpal} aspect="aspect-[4/3]" />
              <StandardProjectTile project={noise} aspect="aspect-[4/3]" />
              <StandardProjectTile project={eeg} aspect="aspect-[4/3]" />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 items-start">
            {filtered.map((project) => (
              <StandardProjectTile
                key={project.slug}
                project={project}
                aspect="aspect-[16/10.5]"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
