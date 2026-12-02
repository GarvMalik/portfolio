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
  title: "PlayPal, Sports Partner & Venue Booking Platform",
  description:
    "Design system and mobile interaction case study by Garv Malik. PlayPal connects casual sports players by skill tier and links court booking into one single-sheet flow.",
  alternates: { canonical: "https://garvmalik.lol/projects/playpal" },
  openGraph: {
    title: "PlayPal · Garv Malik",
    description:
      "Component-first Figma design system and mobile app for finding pickup sports partners and booking courts.",
    url: "https://garvmalik.lol/projects/playpal",
    type: "article",
  },
}

export default function PlayPalCaseStudy() {
  return (
    <article>
      <CaseStudyHeader
        title={
          <>
            Taking the twenty-message group chat out of{" "}
            <span className="italic">organising a pickup game</span>
          </>
        }
        summary="PlayPal helps casual players in Tampere find partners at a compatible skill level, agree on simple match rules upfront, and reserve a local court inside the same workflow. Designed in Figma from a reusable component library before assembling screens."
        meta={[
          { label: "Role", value: "UI/UX Designer" },
          { label: "Timeline", value: "Oct to Dec 2025" },
          { label: "Focus", value: "Figma component system & booking flows" },
        ]}
      />

      {/* Interactive wide flow comparison stage */}
      <div className="site-frame max-w-6xl pb-10">
        <InteractiveCompare
          slides={[
            {
              id: "discover-book",
              label: "Home, open games & court booking",
              src: "/home-screen.png",
              alt: "PlayPal Home, Play, and Book venue screens",
              caption:
                "Five-tab navigation connecting open pickup games, skill badges, and hourly court availability across Tampere neighbourhoods.",
              width: 1400,
              height: 1147,
              darkCanvas: true,
            },
            {
              id: "create-sheet",
              label: "Single-sheet game setup & roster",
              src: "/create-game.png",
              alt: "PlayPal Create Game and Update Game screens",
              caption:
                "Collapsed from an early four-step wizard onto one scrollable setup sheet covering sport, time window, privacy, skill tier, and roster invites.",
              width: 1400,
              height: 942,
              darkCanvas: true,
            },
          ]}
        />
      </div>

      <CaseStudyBody
        chapters={[
          { id: "friction", label: "Dual friction" },
          { id: "decisions", label: "Key decisions" },
          { id: "system", label: "Component library" },
        ]}
      >
        <StoryBlock
          id="friction"
          heading="Both logistical coordination and social awkwardness stop casual games from happening"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              When we interviewed recreational sports players, two separate
              obstacles kept appearing together. First, coordination is split
              across tools: someone drops a message into a quiet WhatsApp group,
              waits hours for headcount, then checks a separate municipal booking
              site to see whether a badminton or football court in Hervanta is
              even free.
            </p>
            <p>
              Second, joining strangers carries quiet social friction. Beginners
              worry about slowing down a serious match, while experienced
              players hesitate to join an unlabelled game without knowing the
              pace or whether equipment and court fees are shared.
            </p>
          </div>

          <PullInsight>
            People rarely stop playing recreational sports for lack of
            motivation. They stop because rounding up compatible partners feels
            like admin work.
          </PullInsight>
        </StoryBlock>

        <StoryBlock
          id="decisions"
          heading="Three interaction decisions that shortened the path to a confirmed court"
        >
          <div
            className="divide-y border-y max-w-3xl"
            style={{ borderColor: "var(--border)" }}
          >
            {[
              {
                heading: "1. Explicit skill tiers and upfront match norms",
                body: "Every game card states its expected tier (Noobie, Proficient, or Master) alongside clear, pre-checked expectations such as bringing your own racket and splitting court fees equally. Answering those questions before anyone taps Join prevents awkward court-side mismatches.",
              },
              {
                heading: "2. Collapsing a four-step wizard onto one scrollable sheet",
                body: "Early wireframes split game creation across four sequential screens, which made adjusting a date or toggling between Public and Invite Only tedious. Consolidating sport, location, time window, access, and skill tier onto a single scrollable sheet brought setup under a minute.",
              },
              {
                heading: "3. Linking venue availability directly to the roster",
                body: "Instead of treating court rental as an errand outside the app, hosts jump straight from Create Game into nearby venues, comparing hourly rates, surface ratings, and supported sports while keeping the booking tied to the player list.",
              },
            ].map((item) => (
              <div key={item.heading} className="py-6 space-y-2">
                <h3
                  className="text-lg font-medium tracking-tight"
                  style={{ color: "var(--ink)" }}
                >
                  {item.heading}
                </h3>
                <p
                  className="text-[15.5px] leading-[1.68]"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </StoryBlock>

        <StoryBlock
          id="system"
          heading="Building the Figma component library before assembling full screens"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              On PlayPal, I built the reusable Figma component set before
              laying out page templates: sport filter chips, horizontal date
              selectors, court cards, player roster rows, and the five-tab
              bottom bar (
              <strong style={{ color: "var(--ink)" }} className="font-medium">
                Home, Play, Create, Book, Profile
              </strong>
              ) set in Zalando Sans.
            </p>
            <p>
              Pairing energetic cobalt (
              <code className="font-tabular text-sm">#2978FF</code>) with court
              amber (<code className="font-tabular text-sm">#FFC107</code>)
              gave primary actions like <em>Play</em> and <em>Book Now</em>{" "}
              immediate visual hierarchy on bright surfaces. Having clean
              component variants ready meant compressing the Create Game flow
              took minutes instead of redrawing frames from scratch.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
            {[
              {
                src: "/home-screen.png",
                w: 1200,
                h: 983,
                label: "Discovery & venue booking sheets",
              },
              {
                src: "/create-game.png",
                w: 1200,
                h: 808,
                label: "Create & update game states",
              },
            ].map((sheet) => (
              <div key={sheet.src} className="space-y-2">
                <LightboxTrigger
                  src={sheet.src}
                  alt={sheet.label}
                  caption={`PlayPal · ${sheet.label}`}
                >
                  <div className="rounded-xl overflow-hidden border border-black/10 dark:border-white/10 bg-white p-2">
                    <Image
                      src={sheet.src}
                      alt={sheet.label}
                      width={sheet.w}
                      height={sheet.h}
                      className="w-full h-auto block"
                    />
                  </div>
                </LightboxTrigger>
                <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  {sheet.label}
                </p>
              </div>
            ))}
          </div>
        </StoryBlock>
      </CaseStudyBody>

      <NextProjectNav currentSlug="playpal" />
    </article>
  )
}
