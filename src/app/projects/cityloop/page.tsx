import type { Metadata } from "next"
import Image from "next/image"
import {
  CaseStudyBody,
  CaseStudyHeader,
  NextProjectNav,
  PullInsight,
  StoryBlock,
} from "@/components/CaseStudyPrimitives"
import { CityLoopScreens } from "@/components/CityLoopScreens"

export const metadata: Metadata = {
  title: "CityLoop, Mood & Weather City Discovery",
  description:
    "UX/UI case study by Garv Malik. CityLoop helps people in Tampere decide where to go based on live Nordic weather, time of day, crowd levels, and mood.",
  alternates: { canonical: "https://garvmalik.lol/projects/cityloop" },
  openGraph: {
    title: "CityLoop · Garv Malik",
    description:
      "Weather- and mood-aware local discovery mobile app designed for Tampere, Finland.",
    url: "https://garvmalik.lol/projects/cityloop",
    type: "article",
  },
}

export default function CityLoopCaseStudy() {
  return (
    <article>
      <CaseStudyHeader
        title={
          <>
            Deciding where to go in Tampere when it is{" "}
            <span className="italic">12°C and starting to rain</span>
          </>
        }
        summary="CityLoop is a mobile local-discovery concept shaped around how people in Finland make spontaneous evening plans. It weighs live weather, walking distance, crowd levels, and mood before asking anyone to touch a filter menu."
        meta={[
          { label: "Role", value: "UI/UX Designer" },
          { label: "Timeline", value: "Oct to Dec 2025" },
          { label: "Scope", value: "15+ hi-fi screens & heuristic evaluation" },
        ]}
      />

      {/* Interactive scrollable Tampere screen stage */}
      <div className="site-frame max-w-6xl pb-10">
        <CityLoopScreens />
      </div>

      <CaseStudyBody
        chapters={[
          { id: "friction", label: "Evening friction" },
          { id: "patterns", label: "Four patterns" },
          { id: "iteration", label: "Walkthroughs & fixes" },
          { id: "identity", label: "Winter palette" },
          { id: "reflection", label: "Reflection" },
        ]}
      >
        <StoryBlock
          id="friction"
          heading="People spend so long cross-checking tabs that staying home wins"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              Figuring out what to do on a free evening usually means bouncing
              between Google Maps for ratings, Instagram or Facebook for small
              local events, a cinema page for showtimes, and a weather app to
              check whether walking twenty minutes will be miserable. None of
              those tools share context.
            </p>
            <p>
              In Tampere, weather shapes almost every spontaneous outing. A
              lakeside walk or outdoor market sounds appealing until sleet rolls
              in at 4 PM, when a public sauna like Rauhaniemi or an exhibition
              at Vapriikki becomes the sensible call. Mainstream discovery apps
              treat weather and energy level as invisible.
            </p>
          </div>

          <PullInsight>
            Most people do not open a city app with a search query ready. They
            open it hoping something on the first screen makes the decision
            easier.
          </PullInsight>
        </StoryBlock>

        <StoryBlock
          id="patterns"
          heading="Four observations that shaped the recommendation feed"
        >
          <dl
            className="pt-4 border-t grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 text-sm max-w-3xl"
            style={{ borderColor: "var(--border)" }}
          >
            {[
              {
                title: "Curated starting points beat deep filter trees",
                body: "Casual browsers rarely want to configure six dropdowns before seeing a single place. Shelves like Weather-based picks and Top 5 today get people moving right away.",
              },
              {
                title: "Weather belongs inside the ranking logic",
                body: "Instead of tucking a tiny temperature icon into a corner, Moodcast pairs the live forecast (12°C and rain alert) directly with indoor and warm-up spots.",
              },
              {
                title: "Atmosphere cues beat star averages",
                body: "A 4.4-star average never tells you whether a café is quiet, packed, or requires booking ahead. Tags like Low Crowd, Quiet Spot, and 5 mins away answer practical questions.",
              },
              {
                title: "Independent local events need dedicated space",
                body: "Student craft fairs, flea markets, and neighbourhood gigs get buried on tourist review platforms. An Emerging Locals shelf gives small organisers room to be found.",
              },
            ].map((item) => (
              <div key={item.title} className="space-y-1.5">
                <dt
                  className="font-medium text-base"
                  style={{ color: "var(--ink)" }}
                >
                  {item.title}
                </dt>
                <dd
                  className="leading-relaxed"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  {item.body}
                </dd>
              </div>
            ))}
          </dl>
        </StoryBlock>

        <StoryBlock
          id="iteration"
          heading="Trimming eight usability snags through heuristic evaluations and walkthroughs"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              I organised navigation around four top-level intents:{" "}
              <strong style={{ color: "var(--ink)" }} className="font-medium">
                Moodcast, Dining, Events, and Movies
              </strong>
              , with Moodcast acting as the context-aware home screen. Across
              more than fifteen high-fidelity screens, every venue card keeps a
              consistent reading order: atmosphere photo first, a plain one-line
              reason why it fits tonight, opening hours, crowd and price cues,
              and walking distance.
            </p>
            <p>
              Running heuristic evaluations and cognitive walkthroughs on our
              first interactive prototype surfaced{" "}
              <strong style={{ color: "var(--ink)" }} className="font-medium">
                more than eight concrete usability issues
              </strong>
              , including competing badge colours, vague category labels, and
              nested filter drawers. Removing those steps and tightening
              contrast and tap targets against WCAG 2.2 AA and Material Design
              guidelines made browsing noticeably calmer.
            </p>
          </div>
        </StoryBlock>

        <StoryBlock
          id="identity"
          heading="Built for dark Nordic evenings"
        >
          <p
            className="text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            Because most spontaneous plans in Tampere happen after sunset for
            half the year, CityLoop pairs warm charcoal surfaces with terracotta
            accents and muted sage secondaries so screens stay comfortable on
            dark winter streets.
          </p>

          <div
            className="rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-8 text-[#F3F4F6]"
            style={{ backgroundColor: "#101110" }}
          >
            <div className="space-y-3">
              <Image
                src="/cityloop_logo.png"
                alt="CityLoop wordmark"
                width={168}
                height={44}
                className="h-9 w-auto"
              />
              <p className="text-xs leading-relaxed text-white/70 max-w-sm">
                Wordmark and winter surface palette calibrated for low-glare
                evening browsing.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-3"
              aria-label="CityLoop colour palette"
            >
              {[
                { hex: "#D95F30", role: "Terracotta" },
                { hex: "#A14421", role: "Rust" },
                { hex: "#D7DFD8", role: "Sage" },
                { hex: "#686C68", role: "Slate" },
                { hex: "#1C1E1C", role: "Card" },
              ].map((s) => (
                <div key={s.hex} className="space-y-1.5">
                  <span
                    className="w-12 h-12 rounded-lg border border-white/15 block"
                    style={{ backgroundColor: s.hex }}
                  />
                  <span className="font-tabular text-[11px] block text-white/75">
                    {s.hex}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </StoryBlock>

        <StoryBlock
          id="reflection"
          heading="Restraint did more work than extra controls"
        >
          <p
            className="text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            Living through autumn and winter in Tampere made it obvious that
            highest rated and right for a rainy Tuesday at 6 PM are two
            completely different questions. Every time our prototype improved,
            it was because we deleted a filter rather than added one.
          </p>
        </StoryBlock>
      </CaseStudyBody>

      <NextProjectNav currentSlug="cityloop" />
    </article>
  )
}
