"use client"

import { useState } from "react"
import Image from "next/image"
import { PROJECTS, type ProjectEntry } from "@/data/projects"
import { TransitionLink } from "./TransitionLink"

type FilterKey = "all" | "product" | "research"

const FILTERS: { key: FilterKey; label: string; count: number }[] = [
  { key: "all", label: "All Work", count: PROJECTS.length },
  {
    key: "product",
    label: "Product & Systems",
    count: PROJECTS.filter((p) => p.categories.includes("product")).length,
  },
  {
    key: "research",
    label: "Research & AI/ML",
    count: PROJECTS.filter((p) => p.categories.includes("research")).length,
  },
]

function ProjectVisualStage({ slug, priority = false }: { slug: string; priority?: boolean }) {
  switch (slug) {
    case "talos":
      return (
        <div
          className="relative w-full overflow-hidden rounded-2xl border px-5 pt-8 pb-0 sm:px-10 sm:pt-10 min-h-[300px] sm:min-h-[390px] flex items-end justify-center"
          style={{
            backgroundColor: "var(--talos-stage)",
            borderColor: "var(--border)",
          }}
        >
          <div className="preview-zoom grid grid-cols-3 gap-3 sm:gap-5 items-end max-w-[560px] w-full">
            <div
              className="rounded-t-[18px] overflow-hidden border-t border-x translate-y-4"
              style={{
                borderColor: "rgba(255,255,255,0.14)",
                boxShadow: "var(--shadow-device)",
              }}
            >
              <Image
                src="/talos/home.png"
                alt="Talos Care home screen with Start Screening and Emergency Protocols"
                width={330}
                height={715}
                priority={priority}
                className="w-full h-auto block"
              />
            </div>
            <div
              className="rounded-t-[20px] overflow-hidden border-t border-x"
              style={{
                borderColor: "rgba(255,255,255,0.18)",
                boxShadow: "var(--shadow-device)",
              }}
            >
              <Image
                src="/talos/voice-listening.png"
                alt="Talos Care continuous voice listening orb"
                width={330}
                height={715}
                priority={priority}
                className="w-full h-auto block"
              />
            </div>
            <div
              className="rounded-t-[18px] overflow-hidden border-t border-x translate-y-6"
              style={{
                borderColor: "rgba(255,255,255,0.14)",
                boxShadow: "var(--shadow-device)",
              }}
            >
              <Image
                src="/talos/chat-summary.png"
                alt="Talos Care clinical intake review summary before doctor handoff"
                width={330}
                height={715}
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      )

    case "cityloop":
      return (
        <div
          className="relative w-full overflow-hidden rounded-2xl border px-6 pt-8 pb-0 sm:px-10 sm:pt-10 aspect-[16/11] flex items-end justify-center"
          style={{
            backgroundColor: "var(--cityloop-stage)",
            borderColor: "var(--border)",
          }}
        >
          <div className="preview-zoom grid grid-cols-2 gap-4 sm:gap-6 items-end max-w-[440px] w-full h-[92%]">
            <div
              className="h-full rounded-t-[20px] overflow-hidden border-t border-x bg-[#101110]"
              style={{
                borderColor: "rgba(255,255,255,0.14)",
                boxShadow: "var(--shadow-device)",
              }}
            >
              <Image
                src="/home-moodcast.png"
                alt="CityLoop Moodcast home showing 12°C rain alert and Rauhaniemi Folk Spa"
                width={420}
                height={2400}
                className="w-full h-full object-cover object-top block"
              />
            </div>
            <div
              className="h-[88%] rounded-t-[20px] overflow-hidden border-t border-x bg-[#101110]"
              style={{
                borderColor: "rgba(255,255,255,0.14)",
                boxShadow: "var(--shadow-device)",
              }}
            >
              <Image
                src="/dining.png"
                alt="CityLoop Dining discovery screen for Tampere"
                width={420}
                height={2400}
                className="w-full h-full object-cover object-top block"
              />
            </div>
          </div>
        </div>
      )

    case "mytown":
      return (
        <div
          className="relative w-full overflow-hidden rounded-2xl border px-6 pt-8 pb-0 sm:px-8 sm:pt-10 aspect-[4/3] sm:aspect-[16/13] flex items-end justify-center"
          style={{
            backgroundColor: "var(--mytown-stage)",
            borderColor: "var(--border)",
          }}
        >
          <div
            className="preview-zoom w-full max-w-[360px] h-[94%] rounded-t-[18px] overflow-hidden border-t border-x bg-white"
            style={{
              borderColor: "var(--border)",
              boxShadow: "var(--shadow-device)",
            }}
          >
            <Image
              src="/home.png"
              alt="MyTown first-week checklist and SIM card guide for international students in Finland"
              width={680}
              height={1350}
              className="w-full h-full object-cover object-top block"
            />
          </div>
        </div>
      )

    case "playpal":
      return (
        <div
          className="relative w-full overflow-hidden rounded-2xl border p-5 sm:p-8 flex items-center justify-center"
          style={{
            backgroundColor: "var(--playpal-stage)",
            borderColor: "var(--border)",
          }}
        >
          <div
            className="preview-zoom w-full rounded-xl overflow-hidden border bg-white"
            style={{
              borderColor: "var(--border)",
              boxShadow: "var(--shadow-soft)",
            }}
          >
            <Image
              src="/home-screen.png"
              alt="PlayPal Home, Play, and Book venue screens"
              width={1100}
              height={900}
              className="w-full h-auto block"
            />
          </div>
        </div>
      )

    case "noise-experiment":
      return (
        <div
          className="relative w-full overflow-hidden rounded-2xl border p-6 sm:p-8 flex flex-col justify-between min-h-[290px]"
          style={{
            backgroundColor: "var(--noise-stage)",
            borderColor: "var(--border)",
          }}
        >
          <div className="flex items-center justify-between gap-4 font-mono-meta text-[11px]">
            <span style={{ color: "var(--noise-accent)" }}>HTI.350 LAB DATA · N = 8 · 90 TRIALS</span>
            <span style={{ color: "var(--ink-muted)" }}>E-Prime 3.0</span>
          </div>

          <div className="my-6 space-y-4">
            {[
              { label: "Silent (<40 dB)", ms: "563 ms", width: "86%", focus: "High focus" },
              { label: "Moderate (40–60 dB)", ms: "591 ms", width: "92%", focus: "Moderate" },
              { label: "Loud (60–80 dB)", ms: "569 ms", width: "87%", focus: "Focus drop *" },
            ].map((row, idx) => (
              <div key={row.label} className="space-y-1.5">
                <div className="flex justify-between items-baseline text-xs">
                  <span className="font-medium" style={{ color: "var(--ink)" }}>
                    {row.label}
                  </span>
                  <span className="font-mono-meta" style={{ color: "var(--ink-secondary)" }}>
                    {row.ms} ·{" "}
                    <span
                      style={{
                        color: idx === 2 ? "var(--noise-accent)" : "var(--ink-muted)",
                      }}
                    >
                      {row.focus}
                    </span>
                  </span>
                </div>
                <div
                  className="h-2.5 w-full rounded-full overflow-hidden"
                  style={{ backgroundColor: "var(--border)" }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: row.width,
                      backgroundColor:
                        idx === 2 ? "var(--noise-accent)" : "var(--ink-muted)",
                      opacity: idx === 2 ? 0.95 : 0.45,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div
            className="pt-4 border-t grid grid-cols-2 gap-4 font-mono-meta text-xs"
            style={{ borderColor: "var(--border)" }}
          >
            <div>
              <span className="block text-[10px] uppercase" style={{ color: "var(--ink-muted)" }}>
                Reaction Time
              </span>
              <span className="font-medium" style={{ color: "var(--ink)" }}>
                p = .687 (6 ms diff)
              </span>
            </div>
            <div>
              <span className="block text-[10px] uppercase" style={{ color: "var(--ink-muted)" }}>
                Perceived Focus
              </span>
              <span className="font-medium" style={{ color: "var(--noise-accent)" }}>
                p = .020 (Significant)
              </span>
            </div>
          </div>
        </div>
      )

    case "eeg-adhd":
      return (
        <div
          className="relative w-full overflow-hidden rounded-2xl border p-6 sm:p-8 flex flex-col justify-between min-h-[290px]"
          style={{
            backgroundColor: "var(--eeg-stage)",
            borderColor: "var(--border)",
          }}
        >
          <div className="flex items-center justify-between gap-4 font-mono-meta text-[11px]">
            <span style={{ color: "var(--eeg-accent)" }}>19-CH EEG · 128 HZ · 121 CHILDREN</span>
            <span style={{ color: "var(--ink-muted)" }}>10-Fold CV</span>
          </div>

          {/* Crisp SVG EEG Epoch Signal + Model Accuracy Bars */}
          <div className="my-5 space-y-5">
            <svg
              viewBox="0 0 420 58"
              className="w-full h-12 overflow-visible"
              aria-hidden="true"
            >
              <line
                x1="0"
                y1="29"
                x2="420"
                y2="29"
                stroke="currentColor"
                strokeOpacity="0.14"
                strokeDasharray="3 3"
              />
              <polyline
                fill="none"
                stroke="var(--eeg-accent)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="0,29 24,29 38,24 50,35 64,10 78,49 92,19 106,34 122,29 156,29 172,22 186,38 202,8 216,50 230,21 246,33 268,29 302,29 318,14 332,45 346,22 362,32 384,29 420,29"
              />
            </svg>

            <div className="space-y-2.5">
              {[
                { model: "5-Block 1D CNN (Raw EEG)", acc: "98.53%", w: "98.5%" },
                { model: "LightGBM + StandardScaler", acc: "98.40%", w: "98.4%" },
                { model: "Random Forest Baseline", acc: "81.00%", w: "81%" },
              ].map((m, idx) => (
                <div key={m.model} className="flex items-center gap-3 text-xs">
                  <span
                    className="w-44 sm:w-48 truncate"
                    style={{ color: idx === 0 ? "var(--ink)" : "var(--ink-secondary)" }}
                  >
                    {m.model}
                  </span>
                  <div
                    className="flex-1 h-2 rounded-full overflow-hidden"
                    style={{ backgroundColor: "var(--border)" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: m.w,
                        backgroundColor:
                          idx === 0 ? "var(--eeg-accent)" : "var(--ink-muted)",
                        opacity: idx === 0 ? 1 : 0.45,
                      }}
                    />
                  </div>
                  <span
                    className="font-mono-meta w-14 text-right font-medium"
                    style={{ color: idx === 0 ? "var(--eeg-accent)" : "var(--ink-secondary)" }}
                  >
                    {m.acc}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div
            className="pt-4 border-t flex items-center justify-between font-mono-meta text-xs"
            style={{ borderColor: "var(--border)", color: "var(--ink-muted)" }}
          >
            <span>B.Tech CS Final Thesis · 2024</span>
            <span style={{ color: "var(--ink)" }}>61 ADHD / 60 Control</span>
          </div>
        </div>
      )

    default:
      return null
  }
}

function CompactEditorialItem({ project }: { project: ProjectEntry }) {
  return (
    <article className="group flex flex-col gap-5">
      <TransitionLink
        href={project.href}
        aria-label={`Read ${project.title} case study`}
        className="block"
      >
        <ProjectVisualStage slug={project.slug} />
      </TransitionLink>

      <div className="space-y-2.5 px-0.5">
        <div
          className="flex flex-wrap items-center justify-between gap-2 font-mono-meta text-xs"
          style={{ color: "var(--ink-muted)" }}
        >
          <span>
            {project.index} · {project.disciplineLabel}
          </span>
          <span>{project.year}</span>
        </div>

        <h3 className="text-2xl sm:text-[1.65rem] font-medium tracking-[-0.025em] leading-snug">
          <TransitionLink
            href={project.href}
            className="group-hover:text-[var(--accent)] transition-colors inline-flex items-baseline gap-2"
          >
            <span>{project.title}</span>
            <span
              className="arrow-shift text-base font-normal"
              style={{ color: "var(--accent)" }}
              aria-hidden="true"
            >
              ↗
            </span>
          </TransitionLink>
        </h3>

        <p
          className="text-[15.5px] leading-[1.62]"
          style={{ color: "var(--ink-secondary)" }}
        >
          {project.summary}
        </p>

        <p
          className="pt-1 font-mono-meta text-xs"
          style={{ color: "var(--ink-muted)" }}
        >
          Role: {project.role}
        </p>
      </div>
    </article>
  )
}

export function ProjectShowcase() {
  const [filter, setFilter] = useState<FilterKey>("all")

  const visible =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(filter))

  const talos = PROJECTS[0]
  const cityloop = PROJECTS[1]
  const mytown = PROJECTS[2]
  const playpal = PROJECTS[3]
  const noise = PROJECTS[4]
  const eeg = PROJECTS[5]

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="pt-8 pb-20 md:pt-12 md:pb-28"
    >
      <div className="editorial-container">
        {/* Section Header + Filter Bar */}
        <div
          className="pb-6 mb-10 md:mb-14 border-b flex flex-col sm:flex-row sm:items-end justify-between gap-5"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="space-y-1">
            <p
              className="font-mono-meta text-xs uppercase tracking-[0.09em]"
              style={{ color: "var(--accent)" }}
            >
              Selected Work · 2024 – 2026
            </p>
            <h2
              id="selected-work-heading"
              className="text-2xl sm:text-3xl font-medium tracking-[-0.025em]"
            >
              Case studies &amp; empirical research
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by discipline"
            className="inline-flex flex-wrap gap-1.5"
          >
            {FILTERS.map((f) => {
              const active = filter === f.key
              return (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.key)}
                  className="px-3.5 py-1.5 rounded-full text-xs font-mono-meta border transition-colors duration-200 cursor-pointer"
                  style={{
                    backgroundColor: active ? "var(--ink)" : "transparent",
                    color: active ? "var(--bg)" : "var(--ink-secondary)",
                    borderColor: active ? "var(--ink)" : "var(--border)",
                  }}
                >
                  {f.label}{" "}
                  <span style={{ opacity: active ? 0.75 : 0.6 }}>({f.count})</span>
                </button>
              )
            })}
          </div>
        </div>

        {filter === "all" ? (
          <div className="space-y-20 md:space-y-28">
            {/* 01 — Lead Feature: Talos Care */}
            <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-4 order-2 lg:order-1">
                <div className="flex flex-wrap items-center gap-2.5 font-mono-meta text-xs">
                  <span style={{ color: "var(--ink-muted)" }}>
                    {talos.index} · {talos.year}
                  </span>
                  <span
                    className="px-2.5 py-0.5 rounded-full"
                    style={{
                      backgroundColor: "var(--talos-stage)",
                      color: "var(--talos-accent)",
                    }}
                  >
                    Live Web App
                  </span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.08]">
                  <TransitionLink
                    href={talos.href}
                    className="group-hover:text-[var(--accent)] transition-colors"
                  >
                    {talos.title}
                  </TransitionLink>
                </h3>

                <p
                  className="font-serif-editorial italic text-lg sm:text-xl leading-snug"
                  style={{ color: "var(--ink)" }}
                >
                  {talos.subtitle}
                </p>

                <p
                  className="text-[16px] leading-[1.65]"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  {talos.summary}
                </p>

                <div
                  className="pt-1 font-mono-meta text-xs space-y-1"
                  style={{ color: "var(--ink-muted)" }}
                >
                  <p>Role: {talos.role}</p>
                  <p>{talos.hook}</p>
                </div>

                <div className="pt-3 flex flex-wrap items-center gap-5">
                  <TransitionLink
                    href={talos.href}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: "var(--ink)",
                      color: "var(--bg)",
                    }}
                  >
                    <span>Read case study</span>
                    <span className="arrow-shift-right" aria-hidden="true">
                      →
                    </span>
                  </TransitionLink>

                  {talos.liveUrl && (
                    <a
                      href={talos.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-sm font-mono-meta"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      <span>Try live app</span>
                      <span className="arrow-shift" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2">
                <TransitionLink
                  href={talos.href}
                  aria-label="Open Talos Care case study"
                  className="block"
                >
                  <ProjectVisualStage slug="talos" priority />
                </TransitionLink>
              </div>
            </article>

            {/* 02 & 03 — Asymmetric Product Pair: CityLoop (7 cols) + MyTown (5 cols) */}
            <div
              className="pt-16 md:pt-20 border-t grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start"
              style={{ borderColor: "var(--border)" }}
            >
              <div className="lg:col-span-7">
                <CompactEditorialItem project={cityloop} />
              </div>
              <div className="lg:col-span-5">
                <CompactEditorialItem project={mytown} />
              </div>
            </div>

            {/* 04 — Wide Feature: PlayPal */}
            <article
              className="pt-16 md:pt-20 border-t group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              style={{ borderColor: "var(--border)" }}
            >
              <div className="lg:col-span-7">
                <TransitionLink
                  href={playpal.href}
                  aria-label="Open PlayPal case study"
                  className="block"
                >
                  <ProjectVisualStage slug="playpal" />
                </TransitionLink>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div
                  className="font-mono-meta text-xs"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {playpal.index} · {playpal.disciplineLabel} · {playpal.year}
                </div>

                <h3 className="text-3xl sm:text-[2.1rem] font-medium tracking-[-0.028em] leading-[1.1]">
                  <TransitionLink
                    href={playpal.href}
                    className="group-hover:text-[var(--accent)] transition-colors"
                  >
                    {playpal.title}
                  </TransitionLink>
                </h3>

                <p
                  className="font-serif-editorial italic text-lg leading-snug"
                  style={{ color: "var(--ink)" }}
                >
                  {playpal.subtitle}
                </p>

                <p
                  className="text-[15.5px] leading-[1.64]"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  {playpal.summary}
                </p>

                <p
                  className="font-mono-meta text-xs"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Role: {playpal.role} · {playpal.hook}
                </p>

                <div className="pt-2">
                  <TransitionLink
                    href={playpal.href}
                    className="editorial-link text-sm font-medium"
                  >
                    <span>Read case study</span>
                    <span className="arrow-shift-right" aria-hidden="true">
                      →
                    </span>
                  </TransitionLink>
                </div>
              </div>
            </article>

            {/* 05 & 06 — Empirical & ML Research Pair */}
            <div
              className="pt-16 md:pt-20 border-t space-y-10"
              style={{ borderColor: "var(--border)" }}
            >
              <div className="max-w-xl space-y-1.5">
                <p
                  className="font-mono-meta text-xs uppercase tracking-[0.09em]"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Empirical Studies &amp; Quantitative Foundations
                </p>
                <p
                  className="text-[15px] leading-relaxed"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  Alongside product design, I run controlled lab experiments and build
                  machine learning pipelines — habits from my Computer Science degree and
                  HTI research training.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 items-start">
                <CompactEditorialItem project={noise} />
                <CompactEditorialItem project={eeg} />
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 items-start">
            {visible.map((project) => (
              <CompactEditorialItem key={project.slug} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
