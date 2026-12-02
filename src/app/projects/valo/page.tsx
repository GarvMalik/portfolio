import type { Metadata } from "next"
import Image from "next/image"
import { getProjectBySlug } from "@/data/projects"
import {
  CaseHero,
  EditorialCallout,
  EditorialSection,
  NextProjectNav,
} from "@/components/CaseStudyPrimitives"
import { LightboxTrigger } from "@/components/Lightbox"
import { Reveal } from "@/components/Reveal"

export const metadata: Metadata = {
  title: "Valo — Light & Weather Planning for Photographers",
  description:
    "Case study by Garv Malik. Valo puts sun, moon, twilight phases, and forecast cloud layers on one accessible timeline for photographers, labelling every value by how certain it is.",
  alternates: { canonical: "https://garvmalik.lol/projects/valo" },
  openGraph: {
    title: "Valo — Garv Malik",
    description:
      "Light and weather planning for photographers. Information first, honest about uncertainty, built to WCAG 2.2 AA.",
    url: "https://garvmalik.lol/projects/valo",
    type: "article",
  },
}

const PHASES = [
  { w: 227, c: "#1d2131" },
  { w: 68, c: "#2d3352" },
  { w: 68, c: "#414a7a" },
  { w: 68, c: "#7c8bbf" },
  { w: 68, c: "#4b62a3" },
  { w: 182, c: "#e5b052" },
  { w: 318, c: "#efe6d0" },
  { w: 182, c: "#e5b052" },
  { w: 68, c: "#4b62a3" },
  { w: 68, c: "#7c8bbf" },
  { w: 68, c: "#414a7a" },
  { w: 68, c: "#2d3352" },
  { w: 227, c: "#1d2131" },
]

const DESKTOP_SCREENS = [
  { src: "/valo/day-light-desktop.jpg", label: "Day view — Light" },
  { src: "/valo/day-dark-desktop.jpg", label: "Day view — Dark" },
  { src: "/valo/map-light-desktop.jpg", label: "Light & terrain map" },
  { src: "/valo/map-dark-desktop.jpg", label: "Light map — Dark" },
  { src: "/valo/outlook-light-desktop.jpg", label: "10-day outlook" },
  { src: "/valo/dialog-light-desktop.jpg", label: "Place search" },
  { src: "/valo/onboarding-light-desktop.jpg", label: "Onboarding" },
  { src: "/valo/settings-light-desktop.jpg", label: "Profile & settings" },
]

const MOBILE_SCREENS = [
  { src: "/valo/day-light-mobile.jpg", label: "Day — Light" },
  { src: "/valo/day-dark-mobile.jpg", label: "Day — Dark" },
  { src: "/valo/map-light-mobile.jpg", label: "Light map" },
  { src: "/valo/outlook-light-mobile.jpg", label: "10-day outlook" },
  { src: "/valo/settings-light-mobile.jpg", label: "Settings" },
]

export default function ValoCaseStudy() {
  const project = getProjectBySlug("valo")

  return (
    <article data-project="valo">
      <CaseHero
        project={project}
        kicker="Solo Product Design · Design System · Full-Stack Build"
        headline={
          <>
            Putting the sun, moon, and forecast sky on{" "}
            <span className="font-serif-editorial italic font-normal">
              one honest timeline
            </span>{" "}
            for photographers.
          </>
        }
        intro="Valo (Finnish for 'light') replaces juggling three separate apps — or trusting a black-box 'photo score' — with a single keyboard-operable almanac where every figure carries a tag explaining how certain it actually is."
        meta={[
          {
            label: "Role",
            value: "Solo: Research, UX/UI, Design System & Development",
          },
          { label: "Timeline", value: "Nov 2026 · Shipped 28 Nov 2026" },
          { label: "Platform", value: "Responsive Web App · Offline PWA" },
          {
            label: "Stack",
            value: "Figma, React 19, TypeScript, MapLibre, Cloudflare Workers",
          },
        ]}
        actions={
          <>
            <a
              href="https://valo.garv-malik.workers.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--bg)",
              }}
            >
              <span>Open live app</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://www.figma.com/design/nEayVKui7mi2kyMDu7CS86/Valo-Design-System?node-id=0-1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm border transition-colors hover:border-[var(--border-strong)]"
              style={{
                borderColor: "var(--border)",
                color: "var(--ink)",
                backgroundColor: "var(--surface)",
              }}
            >
              <span>Figma design system</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://github.com/GarvMalik/Valo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm border transition-colors hover:border-[var(--border-strong)]"
              style={{
                borderColor: "var(--border)",
                color: "var(--ink)",
                backgroundColor: "var(--surface)",
              }}
            >
              <span>GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
          </>
        }
      />

      {/* ── COVER & SCREEN STRIPS ── */}
      <Reveal>
        <section className="py-12 md:py-16">
          <div className="editorial-container space-y-10">
            <LightboxTrigger
              src="/valo/cover.jpg"
              alt="Valo Design System cover showing the half-sun mark and the seven light-phase colours from night through golden hour to day"
              caption="Valo Design System in Figma — light-phase colour band across the day."
            >
              <div
                className="rounded-2xl overflow-hidden border"
                style={{
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow-soft)",
                }}
              >
                <Image
                  src="/valo/cover.jpg"
                  alt="Valo Design System cover"
                  width={1920}
                  height={1080}
                  priority
                  className="w-full h-auto block"
                />
              </div>
            </LightboxTrigger>

            {/* Desktop & Mobile Galleries */}
            <div
              className="rounded-2xl border p-6 sm:p-10 space-y-10"
              style={{
                backgroundColor: "var(--project-stage)",
                borderColor: "var(--border)",
              }}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p
                    className="font-mono-meta text-xs uppercase tracking-[0.09em]"
                    style={{ color: "var(--project-accent)" }}
                  >
                    Desktop Views · Live Tampere Data (1 Dec 2026)
                  </p>
                  <span
                    className="font-mono-meta text-xs"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    Scroll sideways · Click any frame to inspect
                  </span>
                </div>
                <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
                  {DESKTOP_SCREENS.map((s) => (
                    <div
                      key={s.src}
                      className="flex-shrink-0 w-[300px] sm:w-[390px] snap-start space-y-2"
                    >
                      <LightboxTrigger
                        src={s.src}
                        alt={`Valo desktop — ${s.label}`}
                        caption={`Valo · ${s.label}`}
                      >
                        <div
                          className="rounded-xl overflow-hidden border bg-[#F6F4EF]"
                          style={{ borderColor: "var(--border)" }}
                        >
                          <Image
                            src={s.src}
                            alt={s.label}
                            width={780}
                            height={548}
                            className="w-full h-auto block preview-zoom"
                          />
                        </div>
                      </LightboxTrigger>
                      <p
                        className="font-mono-meta text-[11px]"
                        style={{ color: "var(--ink-secondary)" }}
                      >
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t" style={{ borderColor: "var(--border)" }}>
                <p
                  className="font-mono-meta text-xs uppercase tracking-[0.09em]"
                  style={{ color: "var(--project-accent)" }}
                >
                  Mobile Views
                </p>
                <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
                  {MOBILE_SCREENS.map((s) => (
                    <div
                      key={s.src}
                      className="flex-shrink-0 w-[170px] sm:w-[190px] snap-start space-y-2"
                    >
                      <LightboxTrigger
                        src={s.src}
                        alt={`Valo mobile — ${s.label}`}
                        caption={`Valo Mobile · ${s.label}`}
                      >
                        <div
                          className="rounded-[18px] overflow-hidden border"
                          style={{ borderColor: "var(--border)" }}
                        >
                          <Image
                            src={s.src}
                            alt={s.label}
                            width={380}
                            height={822}
                            className="w-full h-auto block preview-zoom"
                          />
                        </div>
                      </LightboxTrigger>
                      <p
                        className="font-mono-meta text-[11px]"
                        style={{ color: "var(--ink-secondary)" }}
                      >
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── 01 / THE PROBLEM ── */}
      <EditorialSection
        index="01"
        label="The Problem"
        title="Photographers juggle three apps — or trust a score that hides its reasoning."
      >
        <div className="space-y-5 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
          <p>
            Planning an outdoor shoot usually means checking one tool for golden
            hour and sun azimuth, a second for cloud cover and wind, and a third
            for moonrise. The apps that combine them often collapse everything
            into a single percentage &ldquo;photo quality score.&rdquo;
          </p>

          <EditorialCallout quote="Overcast is bad news for a landscape and ideal for a portrait. There is no universal 'good weather'." />

          <p>
            Worse, a single score hides <em>why</em> an hour was rated well and
            sounds far more certain than a three-day cloud forecast can ever be.
            I wrote six explicit product principles before drawing a single
            screen: put raw evidence first, interpret skies through nine
            selectable photography profiles, keep suggestions optional and
            collapsible, label uncertainty on every figure, never draw{" "}
            <code className="font-mono-meta text-sm">null</code> as zero, and
            never rely on colour alone.
          </p>
        </div>
      </EditorialSection>

      {/* ── 02 / THE SHARED TIME AXIS ── */}
      <EditorialSection
        index="02"
        label="Core Interaction"
        title="One shared time axis from twilight to low cloud."
      >
        <div className="space-y-8">
          <p
            className="text-base sm:text-[17px] leading-[1.7] prose-measure"
            style={{ color: "var(--ink-secondary)" }}
          >
            At the centre of Valo is a keyboard-operable day timeline. Light
            phases, sun and moon elevation curves, high/mid/low cloud cover,
            precipitation, wind direction, and temperature share the exact same
            horizontal axis — so your eye reads straight down a column instead
            of jumping across tabs.
          </p>

          <LightboxTrigger
            src="/valo/day-light-desktop.jpg"
            alt="Valo day timeline for Tampere showing provenance tags and aligned weather rows"
            caption="Valo Day View — Provenance tags sit beside each heading; every colour in the legend is paired with words."
          >
            <div
              className="rounded-xl overflow-hidden border"
              style={{ borderColor: "var(--border)" }}
            >
              <Image
                src="/valo/day-light-desktop.jpg"
                alt="Valo Day View"
                width={1280}
                height={900}
                className="w-full h-auto block"
              />
            </div>
          </LightboxTrigger>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                title: "True keyboard slider + tabular fallback",
                body: "Built with role='slider' supporting Arrow keys, Page Up/Down, Home/End, and 'N' to snap to right now — backed by an accessible hourly table directly underneath.",
              },
              {
                title: "Terrain-aware Light Map",
                body: "Lazy-loaded MapLibre view showing sunrise, sunset, and shadow bearings against camera heading, plus terrain elevation checks for when the sun actually clears local hills.",
              },
              {
                title: "Disagreeable suggestions",
                body: "Optional photography windows (golden hour, soft overcast, dark sky) list the exact conditions that triggered them alongside forecast confidence — so you can override them.",
              },
              {
                title: "Beginner to Pro density",
                body: "Beginner mode adds plain-English notes beside astronomical terms; Pro mode strips away explanations for photographers who already know civil from nautical twilight.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-xl border p-5 space-y-2"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <h3 className="font-medium text-base">{f.title}</h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </EditorialSection>

      {/* ── 03 / DESIGN SYSTEM & PROVENANCE TAGS ── */}
      <EditorialSection
        index="03"
        label="Design System"
        title="A calm field almanac where provenance is a first-class token."
      >
        <div className="space-y-8">
          <div className="space-y-4 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
            <p>
              Valo uses warm paper surfaces, graphite ink, and crisp hairlines.
              Cold fjord blue marks interactive controls, while amber is
              reserved strictly for sunlight. After shipping the production CSS
              tokens, I built the matching Figma variable and component library
              so code and design share exact token names.
            </p>
          </div>

          <div
            className="rounded-xl border p-6 space-y-6"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            <div>
              <p
                className="font-mono-meta text-xs uppercase tracking-[0.08em] mb-3"
                style={{ color: "var(--ink-muted)" }}
              >
                Daylight Phase Band (Night → Blue → Golden → Day → Night)
              </p>
              <div
                className="flex h-6 w-full rounded overflow-hidden"
                role="img"
                aria-label="Seven light-phase colours across a 24-hour cycle"
              >
                {PHASES.map((p, i) => (
                  <div key={i} style={{ flexGrow: p.w, backgroundColor: p.c }} />
                ))}
              </div>
            </div>

            <div>
              <p
                className="font-mono-meta text-xs uppercase tracking-[0.08em] mb-3"
                style={{ color: "var(--ink-muted)" }}
              >
                Epistemic Provenance Tags
              </p>
              <div className="flex flex-wrap gap-2.5">
                {[
                  { l: "Calculated", bg: "#e6e2f3", fg: "#3b3466", italic: false },
                  { l: "Forecast", bg: "#dcebef", fg: "#22505d", italic: false },
                  { l: "Estimate", bg: "#dcebef", fg: "#22505d", italic: true },
                  { l: "Interpretation", bg: "#f3e5cc", fg: "#6b4510", italic: false },
                  { l: "Your setting", bg: "#e4e8e1", fg: "#2f3a2c", italic: false },
                ].map((t) => (
                  <span
                    key={t.l}
                    className="px-2.5 py-1 text-xs font-semibold rounded-sm"
                    style={{
                      backgroundColor: t.bg,
                      color: t.fg,
                      fontStyle: t.italic ? "italic" : "normal",
                    }}
                  >
                    {t.l}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {[
                { k: "201", v: "Figma variables in 6 collections" },
                { k: "27", v: "Component sets · 158 variants" },
                { k: "72/72", v: "Light & dark token pairs pass AA" },
                { k: "< 1 min", v: "Sun timing accuracy vs NASA JPL" },
              ].map((s) => (
                <div
                  key={s.v}
                  className="p-4 rounded-lg border"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                >
                  <p
                    className="font-mono-meta text-2xl font-medium"
                    style={{ color: "var(--valo-sun)" }}
                  >
                    {s.k}
                  </p>
                  <p
                    className="text-xs mt-1 leading-snug"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    {s.v}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </EditorialSection>

      {/* ── 04 / ENGINEERING, ACCESSIBILITY & REFLECTION ── */}
      <EditorialSection
        index="04"
        label="Engineering & Reflection"
        title="Tested at 69.6° N — where polar night breaks naive sun calculators."
      >
        <div className="space-y-6 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
          <p>
            Astronomy runs client-side in pure TypeScript via{" "}
            <strong style={{ color: "var(--ink)" }} className="font-medium">
              Astronomy Engine
            </strong>{" "}
            (instant and offline-capable), while a{" "}
            <strong style={{ color: "var(--ink)" }} className="font-medium">
              Cloudflare Worker
            </strong>{" "}
            proxies Open-Meteo with MET Norway fallback, caching responses and
            shielding user IP addresses. The initial gzipped JS bundle stays
            under 250 KB, backed by ~180 Vitest unit/integration tests, 77
            Playwright end-to-end tests, automated{" "}
            <code className="font-mono-meta text-sm">axe-core</code> scans in
            both themes, and edge-case tests for polar night, midnight sun, and
            DST transitions at 69.6° N.
          </p>
          <p>
            The hardest decision on Valo was continuing to say no to a single
            headline score. Leaving it out forced the layout, typography, and
            provenance tags to carry the explanation honestly — and building both
            the astronomy pipeline and the UI myself made uncertainty feel like
            core product truth rather than a footnote.
          </p>
          <p
            className="font-mono-meta text-xs pt-2"
            style={{ color: "var(--ink-muted)" }}
          >
            Data credits: Open-Meteo.com (CC BY 4.0), MET Norway, OpenFreeMap /
            OpenMapTiles / OpenStreetMap contributors, and Astronomy Engine (MIT).
          </p>
        </div>
      </EditorialSection>

      <NextProjectNav currentSlug="valo" />
    </article>
  )
}
