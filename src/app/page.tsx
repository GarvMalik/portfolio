import Image from "next/image"
import { ProjectShowcase } from "@/components/ProjectShowcase"
import { TampereHorizon } from "@/components/TampereHorizon"
import { Reveal } from "@/components/Reveal"
import { EXPERIENCE } from "@/data/projects"

export default function HomePage() {
  return (
    <div className="relative">
      {/* Subtle atmospheric sky glow driven by TampereHorizon solar phase */}
      <div className="hero-sky-glow" aria-hidden="true" />

      {/* ── EXPRESSIVE EDITORIAL OPENING (Projects start right below on the first screen) ── */}
      <section aria-label="Introduction" className="relative pt-8 pb-10 md:pt-12 md:pb-14">
        <div className="site-frame">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="font-display text-[2.65rem] sm:text-6xl lg:text-[4.55rem] font-normal leading-[0.98] tracking-[-0.03em]">
                Product designer who{" "}
                <span className="italic">researches first</span> and builds what
                ships.
              </h1>
              <p
                className="text-base sm:text-[17.5px] leading-[1.6] max-w-2xl"
                style={{ color: "var(--ink-secondary)" }}
              >
                I&apos;m Garv Malik, pursuing an M.Sc. in Human-Technology
                Interaction at Tampere University after a degree in Computer
                Science. I design calm interfaces, token-bound design systems,
                and working front-end software.
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <TampereHorizon />
            </div>
          </div>
        </div>
      </section>

      {/* ── WORK SHOWCASE ── */}
      <ProjectShowcase />

      {/* ── ABOUT & EXPERIENCE (Sticky editorial portrait + chronological ledger) ── */}
      <Reveal>
        <section
          id="about"
          aria-labelledby="about-heading"
          className="pt-20 pb-10 md:pt-28 border-t"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="site-frame grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left column: Sticky Portrait + Personal Story */}
            <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-6">
              <div className="flex items-center gap-5">
                <div
                  className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 border shadow-sm"
                  style={{ borderColor: "var(--border)" }}
                >
                  <Image
                    src="/garv_face.jpg"
                    alt="Garv Malik"
                    width={192}
                    height={192}
                    sizes="96px"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1.5">
                  <h2
                    id="about-heading"
                    className="font-display text-3xl sm:text-4xl tracking-[-0.02em] leading-none"
                  >
                    Garv Malik
                  </h2>
                  <p className="text-sm" style={{ color: "var(--ink-muted)" }}>
                    Tampere, Finland · B.Tech CS, M.Sc. HTI
                  </p>
                  <p
                    className="inline-flex items-center gap-2 text-xs font-medium"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    <span
                      className="w-2 h-2 rounded-full bg-[#16A34A] motion-safe:animate-pulse"
                      aria-hidden="true"
                    />
                    <span>Open for UX/UI &amp; Product Design internships</span>
                  </p>
                </div>
              </div>

              <div
                className="space-y-4 text-base sm:text-[17px] leading-[1.68] max-w-[58ch]"
                style={{ color: "var(--ink-secondary)" }}
              >
                <p style={{ color: "var(--ink)" }}>
                  I started out writing software and training machine learning
                  models during my Computer Science degree. Seeing how often
                  accurate technical systems still confused or intimidated the
                  people using them pulled me into Human-Technology Interaction
                  at Tampere University.
                </p>
                <p>
                  Today I work across both sides of the handoff. Before opening
                  Figma, I run interviews, co-creation workshops, or controlled
                  lab experiments to figure out where people actually get stuck.
                  When it is time to build, I bind design systems to real CSS
                  variables and ship accessible React and TypeScript interfaces
                  myself.
                </p>
                <p>
                  Outside work, I&apos;m usually at the gym, walking unfamiliar
                  neighbourhoods, reading Orwell, or listening to Pink Floyd,
                  Gorillaz, and Tame Impala.
                </p>
              </div>
            </div>

            {/* Right column: Clean Chronological Experience & Methods */}
            <div className="lg:col-span-6 space-y-10">
              <div className="divide-y" style={{ borderColor: "var(--border)" }}>
                {EXPERIENCE.map((item, idx) => (
                  <div
                    key={item.role}
                    className={`grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 ${
                      idx === 0 ? "pb-5" : "py-5"
                    }`}
                    style={{ borderColor: "var(--border)" }}
                  >
                    <span
                      className="sm:col-span-4 font-tabular text-sm"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      {item.period}
                    </span>
                    <div className="sm:col-span-8 space-y-1">
                      <p className="font-medium text-[15.5px]" style={{ color: "var(--ink)" }}>
                        {item.role}
                      </p>
                      <p className="text-sm" style={{ color: "var(--ink-muted)" }}>
                        {item.org}
                      </p>
                      <p
                        className="text-sm leading-relaxed pt-1"
                        style={{ color: "var(--ink-secondary)" }}
                      >
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="pt-6 border-t grid grid-cols-2 gap-6 text-sm"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="space-y-1.5">
                  <p className="font-medium" style={{ color: "var(--ink)" }}>
                    Design &amp; research
                  </p>
                  <p className="leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                    Figma variables, component libraries, WCAG 2.2 AA, interviews,
                    co-creation, heuristic walkthroughs, E-Prime &amp; SPSS.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <p className="font-medium" style={{ color: "var(--ink)" }}>
                    Engineering
                  </p>
                  <p className="leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                    React 19, TypeScript, Next.js, Cloudflare Workers, Web Speech
                    API, Python (MNE, scikit-learn), Playwright &amp; axe-core.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  )
}
