import type { Metadata } from "next"
import Image from "next/image"
import {
  CaseStudyBody,
  CaseStudyHeader,
  NextProjectNav,
  PullInsight,
  StoryBlock,
} from "@/components/CaseStudyPrimitives"
import { InteractiveCompare } from "@/components/InteractiveCompare"
import { LightboxTrigger } from "@/components/Lightbox"

export const metadata: Metadata = {
  title: "Valo, Light & Weather Planning for Photographers",
  description:
    "Case study by Garv Malik. Valo aligns sun, moon, twilight phases, and forecast cloud layers on one accessible timeline for photographers, labelling every value by how certain it is.",
  alternates: { canonical: "https://garvmalik.lol/projects/valo" },
  openGraph: {
    title: "Valo · Garv Malik",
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

const MOBILE_SCREENS = [
  { src: "/valo/day-light-mobile.jpg", label: "Daylight view" },
  { src: "/valo/day-dark-mobile.jpg", label: "Dark view" },
  { src: "/valo/map-light-mobile.jpg", label: "Light & shadow map" },
  { src: "/valo/outlook-light-mobile.jpg", label: "10-day outlook" },
  { src: "/valo/settings-light-mobile.jpg", label: "Profiles & settings" },
]

export default function ValoCaseStudy() {
  return (
    <article>
      <CaseStudyHeader
        title={
          <>
            Putting the sun, moon, and forecast sky on{" "}
            <span className="italic">one honest timeline</span> for
            photographers
          </>
        }
        summary="Valo (Finnish for light) replaces juggling three separate planning apps with one keyboard-operable almanac. Instead of compressing the sky into an opaque photo score, every figure carries a tag showing whether it is calculated astronomy, a weather forecast, or an estimate."
        meta={[
          { label: "Role", value: "Solo research, UX/UI, system & code" },
          { label: "Timeline", value: "November 2026" },
          { label: "Stack", value: "Figma, React 19, TypeScript, MapLibre" },
        ]}
        links={[
          { label: "Live app", href: "https://valo.garv-malik.workers.dev" },
          {
            label: "Figma system",
            href: "https://www.figma.com/design/nEayVKui7mi2kyMDu7CS86/Valo-Design-System?node-id=0-1",
          },
          { label: "GitHub", href: "https://github.com/GarvMalik/Valo" },
        ]}
      />

      {/* Full-width interactive product stage */}
      <div className="site-frame max-w-6xl pb-10">
        <InteractiveCompare
          slides={[
            {
              id: "day-light",
              label: "Day timeline (Light)",
              src: "/valo/day-light-desktop.jpg",
              alt: "Valo day view for Tampere in light theme",
              caption:
                "Real Tampere forecast data on 1 December 2026. Provenance tags sit next to each heading, and every colour in the legend is paired with plain words.",
              width: 1280,
              height: 900,
              darkCanvas: false,
            },
            {
              id: "day-dark",
              label: "Day timeline (Dark)",
              src: "/valo/day-dark-desktop.jpg",
              alt: "Valo day view for Tampere in dark theme",
              caption:
                "Dark mode uses the exact same semantic token structure, with all 72 colour pairs verified against WCAG 2.2 AA.",
              width: 1280,
              height: 900,
              darkCanvas: true,
            },
            {
              id: "map",
              label: "Terrain light map",
              src: "/valo/map-light-desktop.jpg",
              alt: "Valo light map showing sunrise, sunset, and terrain shadow bearings",
              caption:
                "Lazy-loaded MapLibre view showing sun and shadow bearings alongside terrain elevation estimates for local hills.",
              width: 1280,
              height: 900,
              darkCanvas: false,
            },
            {
              id: "outlook",
              label: "10-day outlook",
              src: "/valo/outlook-light-desktop.jpg",
              alt: "Valo 10-day side-by-side photography outlook",
              caption:
                "Side-by-side ten-day comparison for picking a shooting window ahead of time.",
              width: 1280,
              height: 900,
              darkCanvas: false,
            },
          ]}
        />
      </div>

      <CaseStudyBody
        chapters={[
          { id: "problem", label: "Why scores fail" },
          { id: "timeline", label: "The shared axis" },
          { id: "system", label: "Provenance & tokens" },
          { id: "engineering", label: "Accessibility & 69.6° N" },
          { id: "reflection", label: "Reflection" },
        ]}
      >
        <StoryBlock
          id="problem"
          heading="Photographers juggle three apps, then get handed a score that hides its reasoning"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              Planning an outdoor shoot usually means checking one app for
              sunrise and golden hour, a second for cloud cover and wind, and a
              third for moonrise. Tools that combine them typically mash those
              inputs into a single percentage &ldquo;photo score.&rdquo;
            </p>
            <p>
              A single score hides why an hour looks promising, sounds far more
              confident than a multi-day weather model deserves, and assumes
              every photographer wants the same sky.
            </p>
          </div>

          <PullInsight>
            Overcast light is bad news for a wide landscape and ideal for an
            outdoor portrait. There is no universal good weather.
          </PullInsight>

          <div className="pt-2 space-y-3 max-w-[63ch]">
            <h3 className="text-lg font-medium">
              Rules written before drawing a single screen
            </h3>
            <ol
              className="list-decimal pl-5 space-y-2.5 text-[15.5px] leading-[1.65]"
              style={{ color: "var(--ink-secondary)" }}
            >
              <li>
                <strong style={{ color: "var(--ink)" }} className="font-medium">
                  Evidence before suggestions.
                </strong>{" "}
                Every input used by a shooting recommendation stays visible on
                its own. Valo works completely with suggestions switched off.
              </li>
              <li>
                <strong style={{ color: "var(--ink)" }} className="font-medium">
                  Interpret the sky through what you shoot.
                </strong>{" "}
                Nine photography profiles reinterpret the exact same sky
                differently rather than enforcing one score.
              </li>
              <li>
                <strong style={{ color: "var(--ink)" }} className="font-medium">
                  Never draw missing data as zero.
                </strong>{" "}
                When a provider omits a field, the interface states why it is
                missing instead of plotting a misleading flat line.
              </li>
              <li>
                <strong style={{ color: "var(--ink)" }} className="font-medium">
                  Colour never works alone.
                </strong>{" "}
                Twilight bands carry text labels, ratings pair pips with words,
                and cautions always open with &ldquo;Caution:&rdquo;.
              </li>
            </ol>
          </div>
        </StoryBlock>

        <StoryBlock
          id="timeline"
          heading="One keyboard-operable axis from astronomical night to low cloud"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              The core of Valo is a shared 24-hour axis. Twilight phases, sun
              and moon elevation curves, cloud cover split across high, mid, and
              low altitudes, precipitation, wind, and temperature all line up
              vertically so you read straight down a single column.
            </p>
            <p>
              Timeline charts are usually where keyboard accessibility falls
              apart, so I built the scrubber as a real{" "}
              <code className="font-tabular text-sm">role=&quot;slider&quot;</code>{" "}
              control with Arrow, Page Up/Down, Home/End, and{" "}
              <code className="font-tabular text-sm">N</code> (jump to now)
              shortcuts, backed by an hourly HTML table directly below.
              Beginner mode adds plain-English explanations beside astronomical
              terms, while Pro mode keeps the layout dense.
            </p>
          </div>

          {/* Mobile strip */}
          <div className="pt-4">
            <div className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory">
              {MOBILE_SCREENS.map((s) => (
                <div
                  key={s.src}
                  className="flex-shrink-0 w-[180px] sm:w-[200px] snap-start space-y-2"
                >
                  <LightboxTrigger
                    src={s.src}
                    alt={`Valo mobile: ${s.label}`}
                    caption={`Valo on mobile · ${s.label}`}
                  >
                    <div className="rounded-[18px] overflow-hidden border border-black/10 dark:border-white/15">
                      <Image
                        src={s.src}
                        alt={s.label}
                        width={380}
                        height={822}
                        className="w-full h-auto block"
                      />
                    </div>
                  </LightboxTrigger>
                  <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </StoryBlock>

        <StoryBlock
          id="system"
          heading="A field almanac where epistemic certainty is a design token"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              Valo pairs warm paper surfaces and hairlines with tabular sans
              figures for weather data and Newsreader for place names and
              timestamps. Cold fjord blue marks interactive controls, and amber
              is reserved strictly for sunlight. After shipping the CSS tokens,
              I built the matching Figma library so design and production code
              share one vocabulary.
            </p>
          </div>

          <div className="space-y-6 pt-2 max-w-3xl">
            <div className="space-y-2">
              <p className="text-sm font-medium">
                24-hour light-phase spectrum
              </p>
              <div
                className="flex h-6 w-full rounded overflow-hidden"
                role="img"
                aria-label="Seven light phases from astronomical night through blue and golden hour to daylight"
              >
                {PHASES.map((p, i) => (
                  <div key={i} style={{ flexGrow: p.w, backgroundColor: p.c }} />
                ))}
              </div>
              <div
                className="flex justify-between text-xs font-tabular"
                style={{ color: "var(--ink-muted)" }}
              >
                <span>Night</span>
                <span>Blue</span>
                <span>Golden</span>
                <span>Day</span>
                <span>Golden</span>
                <span>Blue</span>
                <span>Night</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-sm font-medium">
                Provenance tags attached to every reading
              </p>
              <div className="flex flex-wrap gap-2">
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

            <dl
              className="pt-4 border-t grid grid-cols-2 sm:grid-cols-4 gap-6"
              style={{ borderColor: "var(--border)" }}
            >
              {[
                { k: "201", v: "Figma variables across 6 collections" },
                { k: "27", v: "Component sets (158 variants)" },
                { k: "72 / 72", v: "Token contrast pairs passing AA" },
                { k: "< 1 min", v: "Solar timing delta vs NASA JPL" },
              ].map((s) => (
                <div key={s.v} className="space-y-1">
                  <dd className="font-display text-3xl tracking-tight">
                    {s.k}
                  </dd>
                  <dt className="text-xs leading-snug" style={{ color: "var(--ink-muted)" }}>
                    {s.v}
                  </dt>
                </div>
              ))}
            </dl>

            <LightboxTrigger
              src="/valo/cover.jpg"
              alt="Valo Design System cover frame in Figma"
              caption="Valo Design System cover in Figma."
            >
              <div className="rounded-xl overflow-hidden border border-black/10 dark:border-white/10">
                <Image
                  src="/valo/cover.jpg"
                  alt="Valo Design System cover"
                  width={1280}
                  height={720}
                  className="w-full h-auto block"
                />
              </div>
            </LightboxTrigger>
          </div>
        </StoryBlock>

        <StoryBlock
          id="engineering"
          heading="Tested at 69.6° N, where polar night and midnight sun break naive sun math"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              Solar and lunar geometry runs on-device in pure TypeScript via
              Astronomy Engine so light phases work offline. Weather forecasts
              pass through a Cloudflare Worker that queries Open-Meteo with MET
              Norway fallback, validates payloads, caches responses, and keeps
              visitor IP addresses private.
            </p>
            <p>
              Screen readers hear spoken phrases rather than raw symbols (so{" "}
              <code className="font-tabular text-sm">-3°</code> reads as
              &ldquo;minus 3 degrees Celsius&rdquo;). The codebase ships under
              250 KB gzipped on first load and is covered by roughly 180 Vitest
              unit and integration tests, 77 Playwright end-to-end runs,{" "}
              <code className="font-tabular text-sm">axe-core</code> checks in
              both themes, and edge tests for northern Lapland latitudes where
              the sun does not rise in December or set in June.
            </p>
          </div>
        </StoryBlock>

        <StoryBlock
          id="reflection"
          heading="Saying no to a single headline number forced the layout to explain itself"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              Leaving out a headline photo score would have been easy to reverse
              at any point: a big badge always makes marketing screenshots look
              flashier. Keeping it out forced the shared time axis and
              provenance tags to carry the clarity instead. Writing both the
              astronomy rules and the UI myself changed how I think about
              interface honesty: once you see where a forecast value comes from,
              pretending all numbers share the same certainty stops feeling
              acceptable.
            </p>
            <p className="text-xs pt-2" style={{ color: "var(--ink-muted)" }}>
              Data sources: Open-Meteo.com (CC BY 4.0), MET Norway, OpenFreeMap,
              OpenMapTiles, OpenStreetMap contributors, and Astronomy Engine.
            </p>
          </div>
        </StoryBlock>
      </CaseStudyBody>

      <NextProjectNav currentSlug="valo" />
    </article>
  )
}
