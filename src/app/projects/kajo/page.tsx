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
  title: "Kajo — An Honest Northern Lights Outlook for Finland",
  description:
    "Case study by Garv Malik. Kajo answers whether it is worth going outside to see the aurora tonight in Finland — with a five-step outlook instead of an uncalibrated percentage, a red Night-Vision mode, and a 217-variable Figma design system.",
  alternates: { canonical: "https://garvmalik.lol/projects/kajo" },
  openGraph: {
    title: "Kajo — Garv Malik",
    description:
      "An honest Northern Lights and viewing-weather outlook for Finland, built for cold hands and dark-adapted eyes.",
    url: "https://garvmalik.lol/projects/kajo",
    type: "article",
  },
}

const MOBILE_SCREENS = [
  { src: "/kajo/tonight-night-mobile.jpg", label: "Tonight verdict" },
  { src: "/kajo/tonight-nightvision-mobile.jpg", label: "Tonight — Red Night-Vision" },
  { src: "/kajo/forecast-night-mobile.jpg", label: "Hourly forecast" },
  { src: "/kajo/weather-night-mobile.jpg", label: "Multi-model clouds" },
  { src: "/kajo/map-night-mobile.jpg", label: "Aurora oval map" },
  { src: "/kajo/compare-night-mobile.jpg", label: "Compare locations" },
]

const DESKTOP_SCREENS = [
  { src: "/kajo/tonight-night-desktop.jpg", label: "Tonight — Desktop" },
  { src: "/kajo/tonight-nightvision-desktop.jpg", label: "Tonight — Night-Vision" },
  { src: "/kajo/forecast-night-desktop.jpg", label: "Forecast timeline" },
  { src: "/kajo/weather-night-desktop.jpg", label: "4-model cloud agreement" },
  { src: "/kajo/map-night-desktop.jpg", label: "Aurora oval & cloud-gap map" },
  { src: "/kajo/science-night-desktop.jpg", label: "Live telemetry & science" },
]

export default function KajoCaseStudy() {
  const project = getProjectBySlug("kajo")

  return (
    <article data-project="kajo">
      <CaseHero
        project={project}
        kicker="Solo Product Design · Night-Vision System · Forecast Calibration"
        headline={
          <>
            Answering &ldquo;Is it worth standing in the snow tonight?&rdquo;{" "}
            <span className="font-serif-editorial italic font-normal">
              without making up a percentage.
            </span>
          </>
        }
        intro="Kajo is a Northern Lights and sky-visibility outlook designed for Finland. It checks aurora activity, multi-model cloud cover, and sky darkness separately, preserves dark-adapted eyes with a one-switch red Night-Vision palette, and refuses to show percentages until historical calibration earns them."
        meta={[
          {
            label: "Role",
            value: "Solo: Product Design, Design System & Front-End",
          },
          { label: "Timeline", value: "Nov – Dec 2026" },
          { label: "Platform", value: "Phone-First Web App · Offline PWA" },
          {
            label: "Stack",
            value: "Figma, React 19, TypeScript, Cloudflare Workers + Zod",
          },
        ]}
        actions={
          <>
            <a
              href="https://www.figma.com/design/WWlCwzVc9l3vmAXdhkktKU/Kajo-Design-System?node-id=2-7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--bg)",
              }}
            >
              <span>Open design system in Figma</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://github.com/GarvMalik/kajo-aurora"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm border transition-colors hover:border-[var(--border-strong)]"
              style={{
                borderColor: "var(--border)",
                color: "var(--ink)",
                backgroundColor: "var(--surface)",
              }}
            >
              <span>View source on GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
          </>
        }
      />

      {/* ── COVER & SCREEN GALLERIES ── */}
      <Reveal>
        <section className="py-12 md:py-16">
          <div className="editorial-container space-y-10">
            <LightboxTrigger
              src="/kajo/cover.jpg"
              alt="Kajo Design System cover with aurora ribbon over a night sky"
              caption="Kajo Design System in Figma."
            >
              <div
                className="rounded-2xl overflow-hidden border"
                style={{
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow-soft)",
                }}
              >
                <Image
                  src="/kajo/cover.jpg"
                  alt="Kajo Design System cover"
                  width={1920}
                  height={1080}
                  priority
                  className="w-full h-auto block"
                />
              </div>
            </LightboxTrigger>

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
                    Phone-First Screens · Live Rovaniemi Data (98% Cloud Cover)
                  </p>
                  <span
                    className="font-mono-meta text-xs"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    Scroll sideways · Click to enlarge
                  </span>
                </div>
                <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
                  {MOBILE_SCREENS.map((s) => (
                    <div
                      key={s.src}
                      className="flex-shrink-0 w-[175px] sm:w-[195px] snap-start space-y-2"
                    >
                      <LightboxTrigger
                        src={s.src}
                        alt={`Kajo mobile — ${s.label}`}
                        caption={`Kajo Mobile · ${s.label}`}
                      >
                        <div
                          className="rounded-[18px] overflow-hidden border bg-[#070B14]"
                          style={{ borderColor: "rgba(255,255,255,0.14)" }}
                        >
                          <Image
                            src={s.src}
                            alt={s.label}
                            width={390}
                            height={844}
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
                  Desktop Views
                </p>
                <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
                  {DESKTOP_SCREENS.map((s) => (
                    <div
                      key={s.src}
                      className="flex-shrink-0 w-[300px] sm:w-[390px] snap-start space-y-2"
                    >
                      <LightboxTrigger
                        src={s.src}
                        alt={`Kajo desktop — ${s.label}`}
                        caption={`Kajo Desktop · ${s.label}`}
                      >
                        <div
                          className="rounded-xl overflow-hidden border bg-[#070B14]"
                          style={{ borderColor: "rgba(255,255,255,0.14)" }}
                        >
                          <Image
                            src={s.src}
                            alt={s.label}
                            width={780}
                            height={524}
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
        label="Field Reality"
        title="'40% chance of aurora' sounds scientific — until you look up at solid cloud."
      >
        <div className="space-y-5 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
          <p>
            Most aurora apps convert the global planetary Kp index into a bold
            percentage. That percentage isn&apos;t statistically calibrated,
            ignores local cloud cover and twilight, and hides how fresh or stale
            the underlying telemetry is.
          </p>

          <EditorialCallout quote="In Finland, what ruins an aurora night is almost always local cloud cover — not space weather." />

          <p>
            Physical context matters just as much: people check aurora forecasts
            at 23:00 in sub-zero wind, wearing thick gloves, with eyes that just
            spent twenty minutes adapting to the dark. One bright white screen
            wipes out night vision in a second.
          </p>
        </div>
      </EditorialSection>

      {/* ── 02 / THREE QUESTIONS & NIGHT VISION ── */}
      <EditorialSection
        index="02"
        label="Interaction & Night Vision"
        title="Three independent gates — and one switch that turns every pixel red."
      >
        <div className="space-y-8">
          <div className="space-y-4 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
            <p>
              Kajo evaluates{" "}
              <strong style={{ color: "var(--ink)" }} className="font-medium">
                aurora activity at your latitude, sky visibility across four
                weather models (MET Norway MEPS, MET Nordic, ECMWF, ICON + live
                FMI station), and sky darkness
              </strong>{" "}
              independently before combining them — so strong geomagnetic storms
              can never disguise an overcast sky. If nearby skies look clearer,
              a cloud-gap finder only recommends driving within 120 km when all
              four weather models agree, accompanied by winter road-safety notes.
            </p>
            <p>
              Flipping{" "}
              <strong style={{ color: "var(--kajo-red)" }} className="font-medium">
                Night-Vision mode
              </strong>{" "}
              eliminates every blue, green, and white pixel across the entire
              app to protect rhodopsin dark adaptation, while keeping 44 px
              touch targets for gloved thumbs and verified contrast ratios
              (8.3:1 primary, 6.4:1 secondary, 4.9:1 tertiary).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <LightboxTrigger
              src="/kajo/night-vision-preview.jpg"
              alt="Figma live comparison of Kajo Night mode vs red Night-Vision mode using identical component instances"
              caption="Identical Figma instances switching automatically between Night and red Night-Vision variable modes."
            >
              <div
                className="rounded-xl overflow-hidden border bg-[#070B14]"
                style={{ borderColor: "var(--border)" }}
              >
                <Image
                  src="/kajo/night-vision-preview.jpg"
                  alt="Night vs Night-Vision mode in Figma"
                  width={1000}
                  height={1271}
                  className="w-full h-auto block"
                />
              </div>
            </LightboxTrigger>

            <LightboxTrigger
              src="/kajo/compositions.jpg"
              alt="Kajo Figma component compositions across 217 variables and 29 component sets"
              caption="217 variables across 6 collections, 29 component sets (132 variants), and 0 unbound paints."
            >
              <div
                className="rounded-xl overflow-hidden border bg-[#070B14]"
                style={{ borderColor: "var(--border)" }}
              >
                <Image
                  src="/kajo/compositions.jpg"
                  alt="Kajo Figma component compositions"
                  width={1000}
                  height={1237}
                  className="w-full h-auto block"
                />
              </div>
            </LightboxTrigger>
          </div>
        </div>
      </EditorialSection>

      {/* ── 03 / BACKTESTING & DESIGN SYSTEM PARITY ── */}
      <EditorialSection
        index="03"
        label="Backtesting & Systems"
        title="1,420 dark hours backtested before trusting the cloud model."
      >
        <div className="space-y-8">
          <p
            className="text-base sm:text-[17px] leading-[1.7] prose-measure"
            style={{ color: "var(--ink-secondary)" }}
          >
            Because cloud cover decides most Finnish nights, I backtested 24-hour
            cloud predictions across five Finnish locations and 1,420 dark hours
            against ground station observations. Blending the models outperformed
            every individual weather provider:
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { stat: "0.093", label: "Brier score (lower is better)" },
              { stat: "+0.50", label: "Skill score vs. climatology" },
              { stat: "0.043", label: "Expected calibration error" },
              { stat: "0.92", label: "ROC AUC (clear vs. cloudy hours)" },
            ].map((b) => (
              <div
                key={b.label}
                className="rounded-xl border p-5 space-y-1"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <p
                  className="font-mono-meta text-2xl sm:text-3xl font-medium"
                  style={{ color: "var(--project-accent)" }}
                >
                  {b.stat}
                </p>
                <p
                  className="text-xs leading-snug"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  {b.label}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
            <p>
              Even with strong AUC, one month across five stations has
              serially correlated hours — which is why Kajo&apos;s calibration
              gate blocks numerical percentages and displays a five-step verbal
              outlook (<em>Very low</em> to <em>Highly promising</em>) until a
              full winter season is verified.
            </p>
            <p>
              On the systems side, bridging production CSS{" "}
              <code className="font-mono-meta text-sm">color-mix()</code> tints
              to Figma exposed a subtle platform quirk: Figma drops partial
              opacity on variable-bound fills inside component instances. Adding
              dedicated alpha primitives and semantic soft tokens (like{" "}
              <code className="font-mono-meta text-sm">status/positive-soft</code>)
              across all{" "}
              <strong style={{ color: "var(--ink)" }} className="font-medium">
                217 Figma variables
              </strong>{" "}
              let every surface, border, and elevation shadow flip cleanly
              between Night and Night-Vision modes with zero unbound paints.
              Across five structured audit rounds, the app reached 124 unit and
              integration tests and 162 Playwright +{" "}
              <code className="font-mono-meta text-sm">axe-core</code> checks
              across desktop and Pixel 7 viewports.
            </p>
            <p
              className="font-mono-meta text-xs pt-2"
              style={{ color: "var(--ink-muted)" }}
            >
              Data credits: NOAA Space Weather Prediction Center, Finnish
              Meteorological Institute (CC BY 4.0), MET Norway, Open-Meteo.com
              (CC BY 4.0), GeoNames, and OpenFreeMap / OpenStreetMap contributors.
            </p>
          </div>
        </div>
      </EditorialSection>

      <NextProjectNav currentSlug="kajo" />
    </article>
  )
}
