import type { Metadata } from "next"
import Image from "next/image"
import {
  CaseStudyBody,
  CaseStudyHeader,
  NextProjectNav,
  PullInsight,
  StoryBlock,
} from "@/components/CaseStudyPrimitives"
import { LightboxTrigger } from "@/components/Lightbox"

import { buildCaseStudyMetadata } from "@/lib/metadata"

export const metadata: Metadata = buildCaseStudyMetadata("mytown", {
  title: "MyTown, Student Relocation Service & Design System",
  description:
    "Service and product design case study by Garv Malik. MyTown helps international students navigate their first four weeks in Finland through sequenced checklists, co-created guides, and a Figma design system.",
  ogDescription:
    "Co-created relocation roadmap and Figma component library for international students arriving in Finland.",
})

export default function MyTownCaseStudy() {
  return (
    <article>
      <CaseStudyHeader
        title={
          <>
            Putting an international student&apos;s{" "}
            <span className="italic">first four weeks in Finland</span> into the
            order errands actually depend on
          </>
        }
        summary="Relocating abroad rarely goes sideways for lack of PDFs or group chats. It goes sideways because official tasks silently block one another. Co-created with recently arrived students in Tampere, MyTown turns scattered Finnish bureaucracy into one ordered roadmap."
        meta={[
          { label: "Role", value: "Product & Service Designer" },
          { label: "Timeline", value: "Oct to Dec 2025" },
          { label: "Methods", value: "Interviews, co-creation, walkthroughs" },
        ]}
      />

      {/* High-contrast Nordic navy stage */}
      <div className="site-frame max-w-6xl pb-10">
        <div
          className="rounded-2xl p-6 sm:p-10"
          style={{ backgroundColor: "#132235" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {[
              {
                src: "/home.png",
                w: 3816,
                h: 7592,
                label: "First-week checklist & SIM guide",
              },
              {
                src: "/events.png",
                w: 5104,
                h: 4492,
                label: "Campus events & multi-filter sheet",
              },
              {
                src: "/support-hub.png",
                w: 5096,
                h: 5668,
                label: "Support hub, FAQs & peer mentors",
              },
            ].map((item, idx) => (
              <div key={item.src} className="space-y-2.5">
                <LightboxTrigger
                  src={item.src}
                  alt={`MyTown: ${item.label}`}
                  caption={`MyTown · ${item.label}`}
                >
                  <div className="aspect-[4/4.6] overflow-hidden rounded-xl bg-white p-2 shadow-xl">
                    <Image
                      src={item.src}
                      alt={item.label}
                      width={760}
                      height={Math.round((760 * item.h) / item.w)}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      priority={idx === 0}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </LightboxTrigger>
                <p className="text-xs text-center text-white/75">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CaseStudyBody
        chapters={[
          { id: "bottleneck", label: "Week-one bottleneck" },
          { id: "cocreation", label: "Co-creation insight" },
          { id: "architecture", label: "Service sitemap" },
          { id: "system", label: "Figma system" },
          { id: "reflection", label: "Reflection" },
        ]}
      >
        <StoryBlock
          id="bottleneck"
          heading="Every agency treats its own form as step one, and half the pages are in Finnish"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              When international students land in Finland, administrative
              errands collide in the same week: DVV municipality registration, a
              local SIM plan, a police identity card, strong online bank
              authentication, housing keys, and a Nysse transit pass.
            </p>
            <p>
              None of those portals explain how one choice ripples into the
              next. Picking a quick prepaid SIM at a kiosk on day one works fine
              that afternoon, yet complicates strong electronic identification
              when opening a bank account weeks later.
            </p>
          </div>

          <PullInsight>
            The stress was not missing links. It was not knowing what had to
            happen first, and feeling awkward asking a student tutor for the
            tenth time.
          </PullInsight>
        </StoryBlock>

        <StoryBlock
          id="cocreation"
          heading="Why we stopped trying to replace Telegram after our co-creation workshop"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              Alongside semi-structured interviews, we hosted an in-person
              co-creation workshop with international students who had arrived
              just weeks earlier. Participants mapped their sharpest first-month
              headaches on paper and clustered themes alongside us during the
              session.
            </p>
            <p>
              Pushing one question deeper changed our entire product scope.
              Students kept mentioning Google Maps and Telegram, and my computer
              science instinct was to build custom map and chat replacements.
              Listening closer showed they liked those apps fine; what they
              lacked was{" "}
              <strong style={{ color: "var(--ink)" }} className="font-medium">
                trusted peer context
              </strong>{" "}
              on which carrier to pick, which documents to carry to DVV, and
              what order to book appointments in.
            </p>
          </div>

          <ol
            className="pt-4 border-t grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm max-w-3xl"
            style={{ borderColor: "var(--border)" }}
          >
            {[
              {
                step: "1. Arrival & SIM choice",
                body: "Plain-English comparison of Elisa, Telia, and DNA, explaining prepaid versus postpaid tradeoffs before banking.",
              },
              {
                step: "2. DVV registration",
                body: "Checklist of passport, study certificate, and lease agreement so nobody wastes a multi-week appointment slot.",
              },
              {
                step: "3. Police ID & strong auth",
                body: "Sequencing Henkilökortti and bank credentials to unlock Finnish digital services.",
              },
              {
                step: "4. Transit, guilds & community",
                body: "Student lunch spots, transit cards, and low-pressure campus events during the most isolating weeks.",
              },
            ].map((s) => (
              <li key={s.step} className="space-y-1">
                <p className="font-medium" style={{ color: "var(--ink)" }}>
                  {s.step}
                </p>
                <p className="leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                  {s.body}
                </p>
              </li>
            ))}
          </ol>
        </StoryBlock>

        <StoryBlock
          id="architecture"
          heading="Four service pillars mapped around settling in"
        >
          <p
            className="text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            We organised MyTown into Roadmaps, Discovery Map, Student Life, and
            Support Hub, then ran heuristic evaluations and cognitive
            walkthroughs to trim onboarding steps and sharpen checklist priority
            order.
          </p>

          <LightboxTrigger
            src="/sitemap.png"
            alt="MyTown service architecture sitemap"
            caption="MyTown information architecture across all four pillars."
          >
            <div className="rounded-xl overflow-hidden border border-black/10 dark:border-white/10 bg-white p-3 sm:p-5">
              <Image
                src="/sitemap.png"
                alt="MyTown sitemap"
                width={1400}
                height={716}
                sizes="(max-width: 1024px) 100vw, 880px"
                className="w-full h-auto block"
              />
            </div>
          </LightboxTrigger>
        </StoryBlock>

        <StoryBlock
          id="system"
          heading="Shared Figma tokens, button states, and form controls"
        >
          <p
            className="text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            With multiple teammates designing flows in parallel, we built a
            shared Figma library early: semantic colour scales, button states,
            and accessible checklist and input controls.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch pt-2">
            <div className="md:col-span-5 space-y-2">
              <LightboxTrigger
                src="/Colors.png"
                alt="MyTown Figma color tokens"
                caption="MyTown color token hierarchy"
              >
                <div className="rounded-xl overflow-hidden border border-black/10 dark:border-white/10 bg-white p-3 h-full flex items-center">
                  <Image
                    src="/Colors.png"
                    alt="MyTown color tokens"
                    width={800}
                    height={965}
                    className="w-full h-auto block"
                  />
                </div>
              </LightboxTrigger>
              <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                Semantic colour scales
              </p>
            </div>

            <div className="md:col-span-7 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <LightboxTrigger
                  src="/Button_System.png"
                  alt="MyTown button component variants"
                  caption="MyTown button hierarchy and interactive states"
                >
                  <div className="rounded-xl overflow-hidden border border-black/10 dark:border-white/10 bg-white p-3">
                    <Image
                      src="/Button_System.png"
                      alt="MyTown button variants"
                      width={960}
                      height={676}
                      className="w-full h-auto block"
                    />
                  </div>
                </LightboxTrigger>
                <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  Button state matrix
                </p>
              </div>

              <div className="space-y-2">
                <LightboxTrigger
                  src="/Form_Controls.png"
                  alt="MyTown form inputs and selection controls"
                  caption="MyTown form and checklist controls"
                >
                  <div className="rounded-xl overflow-hidden border border-black/10 dark:border-white/10 bg-white p-3">
                    <Image
                      src="/Form_Controls.png"
                      alt="MyTown form controls"
                      width={960}
                      height={369}
                      className="w-full h-auto block"
                    />
                  </div>
                </LightboxTrigger>
                <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  Input &amp; checklist states
                </p>
              </div>
            </div>
          </div>
        </StoryBlock>

        <StoryBlock
          id="reflection"
          heading="Slowing down before reaching for a software solution"
        >
          <p
            className="text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            MyTown broke my habit of treating every user complaint as a missing
            feature. Sitting across from students who were exhausted in their
            second week abroad showed how much anxiety comes simply from opaque
            sequencing, and how far plain order and honest copy can go.
          </p>
        </StoryBlock>
      </CaseStudyBody>

      <NextProjectNav currentSlug="mytown" />
    </article>
  )
}
