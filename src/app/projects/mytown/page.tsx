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
  title: "MyTown — Student Relocation Service & App",
  description:
    "Service and product design case study by Garv Malik. MyTown helps international students untangle their first weeks in Finland through sequenced checklists, peer knowledge, and a full Figma design system.",
  alternates: { canonical: "https://garvmalik.lol/projects/mytown" },
  openGraph: {
    title: "MyTown — Garv Malik",
    description:
      "Co-created relocation service and mobile app for international students arriving in Finland.",
    url: "https://garvmalik.lol/projects/mytown",
    type: "article",
  },
}

export default function MyTownCaseStudy() {
  const project = getProjectBySlug("mytown")

  return (
    <article data-project="mytown">
      <CaseHero
        project={project}
        kicker="Service & Product Design · Co-Creation"
        headline={
          <>
            Putting an international student&apos;s{" "}
            <span className="font-serif-editorial italic font-normal">
              first four weeks in Finland
            </span>{" "}
            into a sequence that actually makes sense.
          </>
        }
        intro="Moving abroad rarely fails for lack of information — there are dozens of PDFs, portals, and group chats. It fails because tasks silently depend on each other. MyTown turns scattered bureaucracy into an ordered roadmap backed by local events and peer support."
        meta={[
          { label: "Role", value: "Product & Service Designer" },
          { label: "Timeline", value: "Oct – Dec 2025" },
          { label: "Methods", value: "Interviews, Co-Creation, Walkthroughs" },
          { label: "Deliverables", value: "Service Architecture, Figma Design System" },
        ]}
      />

      {/* ── HERO VISUAL SPREAD ── */}
      <Reveal>
        <section className="py-12 md:py-16">
          <div className="editorial-container space-y-6">
            <div
              className="rounded-2xl border p-6 sm:p-10 space-y-8"
              style={{
                backgroundColor: "var(--project-stage)",
                borderColor: "var(--border)",
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                {[
                  {
                    src: "/home.png",
                    w: 3816,
                    h: 7592,
                    label: "Home & Sequenced SIM Task Guide",
                  },
                  {
                    src: "/events.png",
                    w: 5104,
                    h: 4492,
                    label: "Student Events & Multi-Faceted Filter",
                  },
                  {
                    src: "/support-hub.png",
                    w: 5096,
                    h: 5668,
                    label: "Support Hub, FAQs & Mentor Access",
                  },
                ].map((item, idx) => (
                  <div key={item.src} className="space-y-2.5">
                    <LightboxTrigger
                      src={item.src}
                      alt={`MyTown — ${item.label}`}
                      caption={`MyTown · ${item.label}`}
                    >
                      <div
                        className="aspect-[4/4.6] overflow-hidden rounded-xl border bg-white p-2"
                        style={{
                          borderColor: "var(--border)",
                          boxShadow: "var(--shadow-soft)",
                        }}
                      >
                        <Image
                          src={item.src}
                          alt={item.label}
                          width={760}
                          height={Math.round((760 * item.h) / item.w)}
                          priority={idx === 0}
                          className="w-full h-full object-contain preview-zoom"
                        />
                      </div>
                    </LightboxTrigger>
                    <p
                      className="font-mono-meta text-[11px] text-center"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── 01 / THE PROBLEM ── */}
      <EditorialSection
        index="01"
        label="The Bottleneck"
        title="Everything is urgent at once, and half the forms are in Finnish."
      >
        <div className="space-y-5 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
          <p>
            When international students land in Tampere, administrative errands
            pile up immediately: DVV municipality registration, a Finnish SIM
            plan, a Police identity card, online bank strong authentication,
            housing keys, and a Nysse transit pass. None of those agencies
            explain how their steps block one another — for instance, why picking
            a prepaid SIM on day one can complicate strong bank authentication a
            month later.
          </p>

          <EditorialCallout quote="The stress wasn't missing links — it was not knowing what to do first, and feeling embarrassed to ask your student tutor for the tenth time." />

          <p>
            Information lives split across university intranets, official
            government portals, old WhatsApp threads, and word of mouth, right
            at the moment newcomers also feel most socially isolated.
          </p>
        </div>
      </EditorialSection>

      {/* ── 02 / CO-CREATION & SYNTHESIS ── */}
      <EditorialSection
        index="02"
        label="Co-Creation"
        title="Mapping the real first month with recently arrived students."
      >
        <div className="space-y-8">
          <div className="space-y-4 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
            <p>
              Alongside semi-structured interviews, we ran an in-person
              co-creation workshop with international students who had just gone
              through relocation themselves. Instead of clustering sticky notes
              behind closed doors afterward, participants mapped their own timeline
              breakdowns and grouped themes with us live in the room.
            </p>
            <p>
              One insight saved us months of misguided scope: when students talked
              about Telegram and Google Maps, they weren&apos;t asking for a new
              messaging client or map engine — they were looking for{" "}
              <strong style={{ color: "var(--ink)" }} className="font-medium">
                vetted, trustworthy peer context
              </strong>{" "}
              on which option to pick and which documents to carry.
            </p>
          </div>

          {/* Dependency Strip */}
          <div
            className="rounded-xl border p-6 space-y-4"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            <p
              className="font-mono-meta text-xs uppercase tracking-[0.08em]"
              style={{ color: "var(--project-accent)" }}
            >
              The Sequenced First-Week Chain
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              {[
                {
                  step: "01 · Arrival & SIM",
                  detail: "Compare Elisa, Telia & DNA; prepaid vs postpaid tradeoffs for banking.",
                },
                {
                  step: "02 · DVV Registration",
                  detail: "Book appointment early and gather passport, study certificate & lease.",
                },
                {
                  step: "03 · Police ID & Bank",
                  detail: "Unlock Finnish strong electronic identification (Henkilökortti).",
                },
                {
                  step: "04 · Campus & Community",
                  detail: "Transit card, student guilds, and low-pressure campus events.",
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="p-4 rounded-lg border space-y-1.5"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                >
                  <p className="font-mono-meta text-xs font-medium" style={{ color: "var(--ink)" }}>
                    {s.step}
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </EditorialSection>

      {/* ── 03 / INFORMATION ARCHITECTURE ── */}
      <EditorialSection
        index="03"
        label="Architecture"
        title="Four service pillars organised around settling in."
      >
        <div className="space-y-6">
          <p
            className="text-base sm:text-[17px] leading-[1.7] prose-measure"
            style={{ color: "var(--ink-secondary)" }}
          >
            We structured the service into four connected areas —{" "}
            <strong style={{ color: "var(--ink)" }} className="font-medium">
              Roadmaps, Discovery Map, Student Life &amp; Events, and Support Hub
            </strong>
            — then evaluated the prototype via heuristic review and cognitive
            walkthroughs to simplify onboarding and checklist ordering.
          </p>

          <LightboxTrigger
            src="/sitemap.png"
            alt="MyTown full service sitemap across four core pillars"
            caption="MyTown — Information Architecture & Sitemap"
          >
            <div
              className="rounded-xl overflow-hidden border bg-white p-3 sm:p-5"
              style={{ borderColor: "var(--border)" }}
            >
              <Image
                src="/sitemap.png"
                alt="MyTown Sitemap diagram"
                width={1400}
                height={716}
                className="w-full h-auto block"
              />
            </div>
          </LightboxTrigger>
        </div>
      </EditorialSection>

      {/* ── 04 / DESIGN SYSTEM ── */}
      <EditorialSection
        index="04"
        label="Design System"
        title="Component tokens, button states, and form controls."
      >
        <div className="space-y-6">
          <p
            className="text-base sm:text-[17px] leading-[1.7] prose-measure"
            style={{ color: "var(--ink-secondary)" }}
          >
            Because several group members were building flows in parallel, we
            established a shared Figma component system early — semantic colour
            scales, button hierarchies across interactive states, and accessible
            input and checklist controls.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            <div className="md:col-span-5 space-y-2">
              <LightboxTrigger
                src="/Colors.png"
                alt="MyTown Figma color token palette"
                caption="MyTown — Semantic Color Tokens"
              >
                <div
                  className="rounded-xl overflow-hidden border bg-white p-3 h-full flex items-center"
                  style={{ borderColor: "var(--border)" }}
                >
                  <Image
                    src="/Colors.png"
                    alt="MyTown Color Tokens"
                    width={800}
                    height={965}
                    className="w-full h-auto block"
                  />
                </div>
              </LightboxTrigger>
              <p className="font-mono-meta text-[11px]" style={{ color: "var(--ink-muted)" }}>
                Color token hierarchy
              </p>
            </div>

            <div className="md:col-span-7 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <LightboxTrigger
                  src="/Button_System.png"
                  alt="MyTown button variants and interactive states"
                  caption="MyTown — Button Variants & States"
                >
                  <div
                    className="rounded-xl overflow-hidden border bg-white p-3"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <Image
                      src="/Button_System.png"
                      alt="MyTown Button System"
                      width={960}
                      height={676}
                      className="w-full h-auto block"
                    />
                  </div>
                </LightboxTrigger>
                <p className="font-mono-meta text-[11px]" style={{ color: "var(--ink-muted)" }}>
                  Button system &amp; state matrix
                </p>
              </div>

              <div className="space-y-2">
                <LightboxTrigger
                  src="/Form_Controls.png"
                  alt="MyTown form inputs, checkboxes, and selection controls"
                  caption="MyTown — Form Controls & Inputs"
                >
                  <div
                    className="rounded-xl overflow-hidden border bg-white p-3"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <Image
                      src="/Form_Controls.png"
                      alt="MyTown Form Controls"
                      width={960}
                      height={369}
                      className="w-full h-auto block"
                    />
                  </div>
                </LightboxTrigger>
                <p className="font-mono-meta text-[11px]" style={{ color: "var(--ink-muted)" }}>
                  Checklist &amp; input controls
                </p>
              </div>
            </div>
          </div>
        </div>
      </EditorialSection>

      {/* ── 05 / REFLECTION ── */}
      <EditorialSection
        index="05"
        label="Reflection"
        title="Unlearning the instinct to jump straight to features."
      >
        <div className="space-y-4 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
          <p>
            Coming out of a Computer Science degree, my reflex was to treat every
            problem as a missing software feature. Sitting in a room with newly
            arrived students slowed me down in the best way: what they needed
            most was calm sequencing, plain-English explanations of what a
            Finnish form was actually asking for, and reassurance that they
            weren&apos;t behind.
          </p>
        </div>
      </EditorialSection>

      <NextProjectNav currentSlug="mytown" />
    </article>
  )
}
