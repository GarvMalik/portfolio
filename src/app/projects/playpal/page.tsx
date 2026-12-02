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
  title: "PlayPal — Sports Partner & Venue Booking Platform",
  description:
    "Design system and mobile interaction case study by Garv Malik. PlayPal connects casual sports players by skill tier and integrates local court booking into a single flow.",
  alternates: { canonical: "https://garvmalik.lol/projects/playpal" },
  openGraph: {
    title: "PlayPal — Garv Malik",
    description:
      "Component-first design system and mobile app for finding pickup sports partners and booking courts.",
    url: "https://garvmalik.lol/projects/playpal",
    type: "article",
  },
}

export default function PlayPalCaseStudy() {
  const project = getProjectBySlug("playpal")

  return (
    <article data-project="playpal">
      <CaseHero
        project={project}
        kicker="Design Systems · Mobile Interaction"
        headline={
          <>
            Taking the twenty-message group chat{" "}
            <span className="font-serif-editorial italic font-normal">
              out of organising a pickup game.
            </span>
          </>
        }
        intro="PlayPal helps casual players in Tampere find people at a compatible skill tier, set clear game rules, and book a nearby court inside the same workflow — built in Figma from a component library first."
        meta={[
          { label: "Role", value: "UI/UX Designer" },
          { label: "Timeline", value: "Oct – Dec 2025" },
          { label: "Tools", value: "Figma" },
          { label: "Focus", value: "Component Library, Core Booking Flows" },
        ]}
      />

      {/* ── VISUAL SHOWCASE ── */}
      <Reveal>
        <section className="py-12 md:py-16">
          <div className="editorial-container space-y-8">
            <div
              className="rounded-2xl border p-5 sm:p-10 space-y-8"
              style={{
                backgroundColor: "var(--project-stage)",
                borderColor: "var(--border)",
              }}
            >
              <div className="space-y-3">
                <p
                  className="font-mono-meta text-xs uppercase tracking-[0.09em]"
                  style={{ color: "var(--project-accent)" }}
                >
                  Flow 01 · Home, Open Games &amp; Venue Booking
                </p>
                <LightboxTrigger
                  src="/home-screen.png"
                  alt="PlayPal Home, Play, and Book venue screens"
                  caption="PlayPal — Home, Play (Open Games), and Court Booking tabs"
                >
                  <div
                    className="rounded-xl overflow-hidden border bg-white"
                    style={{
                      borderColor: "var(--border)",
                      boxShadow: "var(--shadow-soft)",
                    }}
                  >
                    <Image
                      src="/home-screen.png"
                      alt="PlayPal Home, Play, and Book screens"
                      width={1400}
                      height={1147}
                      priority
                      className="w-full h-auto block"
                    />
                  </div>
                </LightboxTrigger>
              </div>

              <div className="space-y-3 pt-2">
                <p
                  className="font-mono-meta text-xs uppercase tracking-[0.09em]"
                  style={{ color: "var(--project-accent)" }}
                >
                  Flow 02 · Single-Sheet Game Setup &amp; Roster Management
                </p>
                <LightboxTrigger
                  src="/create-game.png"
                  alt="PlayPal Create Game and Update Game screens"
                  caption="PlayPal — Create Game, Invite Roster, and Update Game settings"
                >
                  <div
                    className="rounded-xl overflow-hidden border bg-white"
                    style={{
                      borderColor: "var(--border)",
                      boxShadow: "var(--shadow-soft)",
                    }}
                  >
                    <Image
                      src="/create-game.png"
                      alt="PlayPal Create Game flow"
                      width={1400}
                      height={942}
                      className="w-full h-auto block"
                    />
                  </div>
                </LightboxTrigger>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── 01 / THE PROBLEM ── */}
      <EditorialSection
        index="01"
        label="The Friction"
        title="Both logistical hassle and social awkwardness stop games from happening."
      >
        <div className="space-y-5 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
          <p>
            When we interviewed casual sports players, two separate problems kept
            coming up together. First, coordination is fragmented: someone drops
            a message in a dormant WhatsApp group, waits hours for headcount,
            then calls or checks a separate municipal website to see if a
            badminton or football court in Hervanta is even free.
          </p>

          <EditorialCallout quote="People rarely quit recreational sports for lack of motivation — they quit because rounding up compatible partners feels like a chore." />

          <p>
            Second, joining strangers carries quiet social anxiety: nobody wants
            to show up as a beginner and accidentally ruin a competitive match,
            or show up expecting a fast game and spend an hour chasing stray
            shuttlecocks.
          </p>
        </div>
      </EditorialSection>

      {/* ── 02 / KEY DESIGN DECISIONS ── */}
      <EditorialSection
        index="02"
        label="Key Decisions"
        title="Designing away awkward mismatches and multi-step wizards."
      >
        <div className="space-y-5">
          {[
            {
              tag: "Skill Transparency",
              heading: "Explicit skill tiers and upfront expectations",
              body: "Every game card displays its expected tier — Noobie, Proficient, or Master — alongside simple pre-checked norms like 'Bring your own equipment' and 'Cost will be split by everyone.' Answering those questions before anyone taps Join removes awkward court-side surprises.",
            },
            {
              tag: "Flow Compression",
              heading: "Collapsing a multi-screen wizard onto one scrollable sheet",
              body: "Early wireframes broke game creation into four separate steps, which made tweaking a date or toggling between Public and Invite Only feel tedious. Consolidating sport, neighbourhood, date, time window, access, and skill tier onto a single scrollable form cut setup down to under a minute.",
            },
            {
              tag: "Unified Booking",
              heading: "Connecting venue availability directly to the roster",
              body: "Instead of treating court rental as an external errand, hosts can jump straight from Create Game into nearby courts — comparing hourly price, surface rating, and sport icons — so the venue and player list stay linked.",
            },
          ].map((item) => (
            <div
              key={item.heading}
              className="rounded-xl border p-6 space-y-2"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              <p
                className="font-mono-meta text-xs uppercase tracking-[0.08em]"
                style={{ color: "var(--project-accent)" }}
              >
                {item.tag}
              </p>
              <h3 className="text-lg font-medium tracking-tight">{item.heading}</h3>
              <p
                className="text-[15.5px] leading-[1.66]"
                style={{ color: "var(--ink-secondary)" }}
              >
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </EditorialSection>

      {/* ── 03 / DESIGN SYSTEM ── */}
      <EditorialSection
        index="03"
        label="Systems Thinking"
        title="Building the component library before assembling screens."
      >
        <div className="space-y-6 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
          <p>
            On PlayPal, I deliberately built the Figma component system before
            touching high-fidelity page layouts: sport filter chips, horizontal
            date pickers, court cards, roster rows, and the five-tab bottom bar
            (<strong style={{ color: "var(--ink)" }} className="font-medium">Home, Play, Create, Book, Profile</strong>)
            set in Zalando Sans.
          </p>
          <p>
            Pairing a high-energy cobalt primary (<code className="font-mono-meta text-sm">#2978FF</code>)
            with warm sport-court amber (<code className="font-mono-meta text-sm">#FFC107</code>)
            for primary actions gave CTAs like <em>Play</em> and <em>Book Now</em>{" "}
            instant visual priority against clean light surfaces — and having
            reusable variants ready meant iterating the Create Game flow took
            minutes instead of redrawing frames by hand.
          </p>
        </div>
      </EditorialSection>

      <NextProjectNav currentSlug="playpal" />
    </article>
  )
}
