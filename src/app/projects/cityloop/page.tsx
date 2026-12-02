import type { Metadata } from "next"
import Image from "next/image"
import { getProjectBySlug } from "@/data/projects"
import {
  CaseHero,
  EditorialCallout,
  EditorialSection,
  NextProjectNav,
} from "@/components/CaseStudyPrimitives"
import { CityLoopScreens } from "@/components/CityLoopScreens"

export const metadata: Metadata = {
  title: "CityLoop — Mood & Weather City Discovery",
  description:
    "UX/UI case study by Garv Malik. CityLoop helps people in Tampere decide where to go based on live Nordic weather, time of day, and mood.",
  alternates: { canonical: "https://garvmalik.lol/projects/cityloop" },
  openGraph: {
    title: "CityLoop — Garv Malik",
    description:
      "Weather- and mood-aware local discovery mobile app designed for Tampere, Finland.",
    url: "https://garvmalik.lol/projects/cityloop",
    type: "article",
  },
}

export default function CityLoopCaseStudy() {
  const project = getProjectBySlug("cityloop")

  return (
    <article data-project="cityloop">
      <CaseHero
        project={project}
        kicker="Mobile Product · Context-Aware UX"
        headline={
          <>
            Deciding where to go in Tampere when it&apos;s{" "}
            <span className="font-serif-editorial italic font-normal">
              12°C and starting to rain.
            </span>
          </>
        }
        intro="CityLoop is a mobile local-discovery concept built around how people in Finland actually make spontaneous plans — factoring in live weather, crowd levels, time of day, and mood before throwing a wall of search filters at them."
        meta={[
          { label: "Role", value: "UI/UX Designer" },
          { label: "Timeline", value: "Oct – Dec 2025" },
          { label: "Tools", value: "Figma, Mural" },
          { label: "Scope", value: "15+ Hi-Fi Screens · Heuristic Evaluation" },
        ]}
      />

      {/* ── INTERACTIVE SCREEN EXPLORER ── */}
      <section className="py-12 md:py-16">
        <div className="editorial-container">
          <CityLoopScreens />
        </div>
      </section>

      {/* ── 01 / THE PROBLEM ── */}
      <EditorialSection
        index="01"
        label="The Friction"
        title="People spend so long cross-checking tabs that staying home wins."
      >
        <div className="space-y-5 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
          <p>
            Figuring out what to do on a free evening usually means bouncing
            between Google Maps for ratings, Instagram or Facebook for local
            events, a cinema site for screenings, and a weather app to see
            whether walking twenty minutes is miserable. None of those tools
            talk to each other.
          </p>

          <EditorialCallout quote="Most people don't open a city app with a search query in mind — they open it hoping something will make the decision easier." />

          <p>
            In Tampere, weather shapes almost every spontaneous outing. A
            lakeside walk or outdoor market sounds great until sleet rolls in at
            4 PM, while a public sauna like Rauhaniemi or an exhibition at
            Vapriikki becomes the exact right call. Yet mainstream discovery
            platforms treat weather and energy level as invisible.
          </p>
        </div>
      </EditorialSection>

      {/* ── 02 / RESEARCH & INSIGHTS ── */}
      <EditorialSection
        index="02"
        label="Observations"
        title="Four patterns that shaped the product."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {[
            {
              title: "Guidance beats deep filter trees",
              body: "Casual browsers rarely want to configure six dropdowns before seeing a single suggestion. Curated starting points ('Weather-based picks', 'Top 5 today') get people moving faster.",
            },
            {
              title: "Weather belongs in the recommendation logic",
              body: "Instead of burying a tiny temperature icon in a corner, CityLoop pairs the forecast ('12°C · Rain alert: Umbrella') directly with indoor and warm-up spots.",
            },
            {
              title: "Practical vibe cues matter more than star averages",
              body: "A 4.4-star score doesn't tell you if a place is loud, packed, or requires booking ahead. Tags like 'Low Crowd', 'Quiet Spot', and '5 mins away' answer what people actually ask.",
            },
            {
              title: "Small local events get drowned out",
              body: "Student craft fairs, flea markets, and neighbourhood gigs rarely rank on big review sites. A dedicated 'Emerging Locals' shelf gives independent organisers breathing room.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-xl border p-6 space-y-2"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              <h3 className="font-medium text-base">{card.title}</h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--ink-secondary)" }}
              >
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </EditorialSection>

      {/* ── 03 / DESIGN & ITERATION ── */}
      <EditorialSection
        index="03"
        label="Structure & Iteration"
        title="Trimming eight usability snags through walkthroughs."
      >
        <div className="space-y-6 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
          <p>
            I anchored navigation around four top-level intents —{" "}
            <strong style={{ color: "var(--ink)" }} className="font-medium">
              Moodcast, Dining, Events, and Movies
            </strong>{" "}
            — with Moodcast acting as the context-aware home feed. Across 15+
            high-fidelity screens, cards share a predictable anatomy: visual
            atmosphere first, a one-line contextual reason why it fits right
            now, opening hours, quick-scan crowd/price badges, and walking
            distance.
          </p>

          <p>
            Running heuristic evaluations and cognitive walkthroughs against our
            first prototype surfaced{" "}
            <strong style={{ color: "var(--ink)" }} className="font-medium">
              8+ concrete usability issues
            </strong>{" "}
            — including competing badge colours, ambiguous category labels, and
            over-nested filter drawers. Cutting those steps and aligning spacing
            and contrast to WCAG 2.2 AA and Material Design guidelines made the
            feed noticeably calmer.
          </p>

          {/* Visual Identity Summary */}
          <div
            className="mt-4 rounded-xl border p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--bg-subtle)",
            }}
          >
            <div className="space-y-2">
              <Image
                src="/cityloop_logo.png"
                alt="CityLoop wordmark"
                width={150}
                height={40}
                className="h-8 w-auto"
              />
              <p className="text-xs leading-relaxed max-w-md" style={{ color: "var(--ink-secondary)" }}>
                Dark charcoal surfaces (#101110) paired with warm terracotta
                (#D95F30) and muted sage (#D7DFD8) — built for comfortable
                evening browsing during dark Nordic winters.
              </p>
            </div>

            <div className="flex items-center gap-2.5" aria-label="CityLoop color swatches">
              {["#D95F30", "#A14421", "#D7DFD8", "#686C68", "#101110"].map((hex) => (
                <div key={hex} className="flex flex-col items-center gap-1">
                  <span
                    className="w-9 h-9 rounded-lg border block"
                    style={{ backgroundColor: hex, borderColor: "var(--border)" }}
                  />
                  <span className="font-mono-meta text-[10px]" style={{ color: "var(--ink-muted)" }}>
                    {hex}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </EditorialSection>

      {/* ── 04 / REFLECTION ── */}
      <EditorialSection
        index="04"
        label="Takeaway"
        title="Restraint did more work than extra features."
      >
        <div className="space-y-4 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
          <p>
            CityLoop taught me how much context sits outside the screen. Living
            through autumn and winter in Tampere made it obvious that &ldquo;best
            rated&rdquo; and &ldquo;right for a rainy Tuesday at 6 PM&rdquo; are
            completely different questions.
          </p>
          <p>
            Every time our prototype improved, it was because we removed a
            control rather than bolted one on. Whenever I am tempted to add one
            more filter &ldquo;just in case,&rdquo; this is still the project I
            think back to.
          </p>
        </div>
      </EditorialSection>

      <NextProjectNav currentSlug="cityloop" />
    </article>
  )
}
