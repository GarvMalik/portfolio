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

import { buildCaseStudyMetadata } from "@/lib/metadata"

export const metadata: Metadata = buildCaseStudyMetadata("kajo", {
  title: "Kajo, Northern Lights Outlook for Finland",
  description:
    "Case study by Garv Malik. Kajo answers whether it is worth going outside to see the aurora tonight in Finland, combining backtested multi-model cloud cover, a five-step outlook, and a red night-vision system.",
  ogDescription:
    "An honest Northern Lights and sky-visibility outlook for Finland, built for gloved hands and dark-adapted eyes.",
})

const MOBILE_SCREENS = [
  { src: "/kajo/tonight-night-mobile.jpg", label: "Tonight verdict" },
  { src: "/kajo/tonight-nightvision-mobile.jpg", label: "Red night vision" },
  { src: "/kajo/forecast-night-mobile.jpg", label: "Hourly timeline" },
  { src: "/kajo/weather-night-mobile.jpg", label: "Cloud agreement" },
  { src: "/kajo/map-night-mobile.jpg", label: "Aurora oval map" },
  { src: "/kajo/compare-night-mobile.jpg", label: "Compare locations" },
]

export default function KajoCaseStudy() {
  return (
    <article>
      <CaseStudyHeader
        title={
          <>
            Answering &ldquo;Is it worth standing in the snow tonight?&rdquo;{" "}
            <span className="italic">without making up a percentage</span>
          </>
        }
        summary="Kajo is a Northern Lights and viewing-weather outlook built for Finland. It checks geomagnetic activity, multi-model cloud cover, and sky darkness separately, protects dark-adapted eyes with a one-switch red Night-Vision palette, and blocks numerical percentages until full-season calibration earns them."
        meta={[
          { label: "Role", value: "Solo product design, system & front-end" },
          { label: "Timeline", value: "Nov to Dec 2026" },
          { label: "Stack", value: "Figma, React 19, TypeScript, Cloudflare" },
        ]}
        links={[
          {
            label: "Figma system",
            href: "https://www.figma.com/design/WWlCwzVc9l3vmAXdhkktKU/Kajo-Design-System?node-id=2-7",
          },
          { label: "GitHub", href: "https://github.com/GarvMalik/kajo-aurora" },
        ]}
      />

      {/* Full-width interactive dark sky stage */}
      <div className="site-frame max-w-6xl pb-10">
        <InteractiveCompare
          slides={[
            {
              id: "tonight-night",
              label: "Tonight (Night)",
              src: "/kajo/tonight-night-desktop.jpg",
              alt: "Kajo Tonight screen for Rovaniemi on a 98% overcast evening",
              caption:
                "Live Rovaniemi data on 1 December 2026: geomagnetic activity was moderate, yet 98% cloud cover blocked the sky, so Kajo led with a plain 'Not favourable tonight' verdict.",
              width: 1280,
              height: 860,
              darkCanvas: true,
            },
            {
              id: "tonight-red",
              label: "Red Night-Vision",
              src: "/kajo/tonight-nightvision-desktop.jpg",
              alt: "Kajo Tonight screen switched to red Night-Vision palette",
              caption:
                "One toggle removes every blue, green, and white pixel across surfaces, text, icons, and shadows so outdoor users keep their dark adaptation.",
              width: 1280,
              height: 860,
              darkCanvas: true,
            },
            {
              id: "weather",
              label: "4-model cloud check",
              src: "/kajo/weather-night-desktop.jpg",
              alt: "Kajo Weather view comparing four cloud forecast models",
              caption:
                "Comparing MET Norway MEPS, MET Nordic, ECMWF, and ICON alongside nearest FMI ground station observations.",
              width: 1280,
              height: 860,
              darkCanvas: true,
            },
            {
              id: "forecast",
              label: "Hourly forecast",
              src: "/kajo/forecast-night-desktop.jpg",
              alt: "Kajo hour-by-hour outlook timeline and NOAA Kp chart",
              caption:
                "Hour-by-hour breakdown of outlook, aurora activity, cloud cover, darkness, and lunar illumination.",
              width: 1280,
              height: 860,
              darkCanvas: true,
            },
          ]}
        />
      </div>

      <CaseStudyBody
        chapters={[
          { id: "problem", label: "Field reality" },
          { id: "gates", label: "Three separate gates" },
          { id: "night-vision", label: "Red night vision" },
          { id: "backtest", label: "1,420-hour backtest" },
          { id: "system", label: "217-variable parity" },
        ]}
      >
        <StoryBlock
          id="problem"
          heading="'40% chance of aurora' sounds scientific until you step out under solid cloud"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              Most aurora apps convert the planetary Kp index into a bold
              percentage. That number is not calibrated against real sightings,
              ignores whether the local sky is overcast or bright with twilight,
              and hides how stale the upstream sensor reading is.
            </p>
            <p>
              The physical environment is just as unforgiving: people check the
              forecast outside at 23:00 in sub-zero wind, wearing gloves, with
              eyes that just spent twenty minutes adapting to the dark. Opening
              a bright screen ruins their night vision in a second.
            </p>
          </div>

          <PullInsight>
            In Finland, the deciding factor on most winter nights is local cloud
            cover rather than space weather.
          </PullInsight>
        </StoryBlock>

        <StoryBlock
          id="gates"
          heading="Answering three independent questions so strong Kp never masks an overcast sky"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              Before showing a five-step outlook (from <em>Very low</em> to{" "}
              <em>Highly promising</em>), Kajo scores three independent gates:
              geomagnetic activity at your latitude (OVATION, Kp, and FMI
              magnetometers), cloud cover across four weather models, and
              astronomical darkness. An overcast sky caps the final verdict no
              matter how active the solar wind looks.
            </p>
            <p>
              When local clouds block the view, a cloud-gap finder checks within
              a 120 km radius and suggests driving only if all four weather
              models agree on a clear pocket, paired with winter road-safety
              reminders.
            </p>
          </div>

          <div className="pt-3 flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory">
            {MOBILE_SCREENS.map((s) => (
              <div
                key={s.src}
                className="flex-shrink-0 w-[175px] sm:w-[195px] snap-start space-y-2"
              >
                <LightboxTrigger
                  src={s.src}
                  alt={`Kajo mobile: ${s.label}`}
                  caption={`Kajo phone interface · ${s.label}`}
                >
                  <div className="aspect-[9/19.5] rounded-[18px] overflow-hidden border border-white/15 bg-[#070B14]">
                    <Image
                      src={s.src}
                      alt={s.label}
                      width={390}
                      height={844}
                      sizes="195px"
                      className="w-full h-full object-cover object-top block"
                    />
                  </div>
                </LightboxTrigger>
                <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </StoryBlock>

        <StoryBlock
          id="night-vision"
          heading="One switch turns every surface, stroke, and shadow red"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              Long-wavelength red light preserves rhodopsin in dark-adapted
              eyes. Because every fill, border, text hierarchy, and elevation
              shadow in Kajo is bound to semantic tokens, switching the color
              mode flips the entire product in both React and Figma without a
              single per-component override. Touch targets stay at 44 px minimum
              for gloved hands, and red-on-obsidian contrast was verified at
              8.3:1 for primary text, 6.4:1 for secondary text, and 4.9:1 for
              tertiary labels.
            </p>
          </div>

          <div className="max-w-2xl pt-2">
            <LightboxTrigger
              src="/kajo/night-vision-preview.jpg"
              alt="Figma side-by-side comparison of Night mode and red Night-Vision mode"
              caption="Identical Figma component instances switching automatically when the variable mode changes to Night-Vision."
            >
              <div className="rounded-xl overflow-hidden border border-black/10 dark:border-white/15 bg-[#070B14]">
                <Image
                  src="/kajo/night-vision-preview.jpg"
                  alt="Night vs Night-Vision mode in Figma"
                  width={1000}
                  height={1271}
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="w-full h-auto block"
                />
              </div>
            </LightboxTrigger>
          </div>
        </StoryBlock>

        <StoryBlock
          id="backtest"
          heading="Backtesting 1,420 Finnish dark hours before trusting the cloud blend"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              To test whether combining weather models actually beats picking
              one provider, I backtested 24-hour-ahead cloud forecasts across
              five Finnish sites and 1,420 dark hours against ground
              observations. The multi-model ensemble beat every single model:
            </p>
          </div>

          <dl
            className="py-5 border-y grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl"
            style={{ borderColor: "var(--border)" }}
          >
            {[
              { k: "0.093", v: "Brier score (lower is better)" },
              { k: "+0.50", v: "Skill vs climatology baseline" },
              { k: "0.043", v: "Expected calibration error" },
              { k: "0.92", v: "ROC AUC (clear vs cloudy)" },
            ].map((m) => (
              <div key={m.v} className="flex flex-col-reverse gap-1">
                <dt className="text-xs leading-snug" style={{ color: "var(--ink-muted)" }}>
                  {m.v}
                </dt>
                <dd className="font-display text-3xl tracking-tight">{m.k}</dd>
              </div>
            ))}
          </dl>

          <p
            className="text-sm leading-relaxed max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            Caveat stated openly inside the product: one month across five
            stations contains serially correlated hours. That limitation is the
            exact reason Kajo enforces a calibration gate, showing a five-step
            verbal scale rather than a percentage until a full winter season of
            independent nights is logged.
          </p>
        </StoryBlock>

        <StoryBlock
          id="system"
          heading="Solving CSS color-mix() parity across 217 Figma variables and five audit rounds"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              In code, soft status fills used CSS{" "}
              <code className="font-tabular text-sm">color-mix()</code>, but
              Figma drops partial opacity on variable-bound fills inside
              component instances. Adding explicit alpha primitives and semantic
              soft tokens across all 217 variables (29 component sets, 132
              variants, 42 custom icons) brought unbound solid paints and
              unstyled text layers down to zero.
            </p>
            <p>
              Across five structured audit-and-fix passes covering data
              integrity, accessibility, flow reduction, and narrow 320 px
              viewports, Kajo reached 124 unit and integration tests and 162
              Playwright plus{" "}
              <code className="font-tabular text-sm">axe-core</code> checks
              across both colour modes.
            </p>
          </div>

          <div className="max-w-2xl pt-2">
            <LightboxTrigger
              src="/kajo/compositions.jpg"
              alt="Kajo Figma component compositions"
              caption="Kajo Figma compositions assembled strictly from token-bound component instances."
            >
              <div className="rounded-xl overflow-hidden border border-black/10 dark:border-white/15 bg-[#070B14]">
                <Image
                  src="/kajo/compositions.jpg"
                  alt="Kajo Figma compositions"
                  width={1000}
                  height={1237}
                  className="w-full h-auto block"
                />
              </div>
            </LightboxTrigger>
          </div>

          <p className="text-xs pt-2" style={{ color: "var(--ink-muted)" }}>
            Data sources: NOAA SWPC, Finnish Meteorological Institute (CC BY
            4.0), MET Norway, Open-Meteo.com (CC BY 4.0), GeoNames, and
            OpenStreetMap contributors.
          </p>
        </StoryBlock>
      </CaseStudyBody>

      <NextProjectNav currentSlug="kajo" />
    </article>
  )
}
