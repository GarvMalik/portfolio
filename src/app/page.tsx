import Image from "next/image"
import { ProjectShowcase } from "@/components/ProjectShowcase"
import { Reveal } from "@/components/Reveal"
import { CAPABILITIES, EXPERIENCE } from "@/data/projects"

export default function HomePage() {
  return (
    <div>
      {/* ── COMPACT EDITORIAL INTRODUCTION (No blocking loader, work visible right away) ── */}
      <section
        aria-label="Introduction"
        className="pt-10 pb-8 md:pt-16 md:pb-12 border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8 space-y-5">
              <p
                className="font-mono-meta text-xs uppercase tracking-[0.09em]"
                style={{ color: "var(--accent)" }}
              >
                UX/UI &amp; Product Designer · Tampere, Finland
              </p>

              <h1 className="text-[2.15rem] sm:text-5xl md:text-[3.35rem] font-medium leading-[1.08] tracking-[-0.032em]">
                I design clear, unhurried interfaces for{" "}
                <span className="font-serif-editorial italic font-normal">
                  messy real-world decisions
                </span>{" "}
                — from clinical AI pre-screening to first-week student relocation.
              </h1>
            </div>

            <div className="lg:col-span-4 lg:pb-1 space-y-4">
              <p
                className="text-[15.5px] leading-[1.6]"
                style={{ color: "var(--ink-secondary)" }}
              >
                Computer Science graduate pursuing an M.Sc. in Human-Technology
                Interaction at Tampere University. Open to UX/UI and product
                design internships across Finland and Europe.
              </p>

              <div className="flex flex-wrap items-center gap-4 text-sm">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: "var(--ink)",
                    color: "var(--bg)",
                  }}
                >
                  <span>Get in touch</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <a
                  href="/garv-malik-cv.pdf"
                  download
                  className="editorial-link font-mono-meta text-xs py-1"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  <span>Download CV (PDF)</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SELECTED WORK (Immediately accessible on arrival) ── */}
      <ProjectShowcase />

      {/* ── ABOUT, EXPERIENCE & CAPABILITIES ── */}
      <Reveal>
        <section
          id="about"
          aria-labelledby="about-heading"
          className="pt-20 pb-12 md:pt-28 md:pb-16 border-t"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="editorial-container space-y-20 md:space-y-24">
            {/* Bio + Portrait */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-4 space-y-4">
                <p
                  className="font-mono-meta text-xs uppercase tracking-[0.09em]"
                  style={{ color: "var(--accent)" }}
                >
                  About
                </p>
                <h2
                  id="about-heading"
                  className="text-3xl sm:text-4xl font-medium tracking-[-0.028em] leading-[1.12]"
                >
                  Trained in code,{" "}
                  <span className="font-serif-editorial italic font-normal">
                    focused on people.
                  </span>
                </h2>

                <div className="pt-3 max-w-[240px]">
                  <div
                    className="overflow-hidden rounded-2xl border"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <Image
                      src="/garv_face.jpg"
                      alt="Portrait of Garv Malik"
                      width={400}
                      height={400}
                      className="w-full h-auto block grayscale-[18%] contrast-[1.02]"
                    />
                  </div>
                  <p
                    className="mt-2.5 font-mono-meta text-[11px]"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    Garv Malik · Based in Tampere, FI
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-6 text-base sm:text-[17.5px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
                <p style={{ color: "var(--ink)" }} className="text-lg sm:text-xl leading-[1.58] font-normal">
                  I came to product design through Computer Science. Writing
                  software and training machine learning models taught me how
                  systems behave under the hood — and made it obvious how often
                  technically sound tools still leave real people confused or
                  anxious.
                </p>

                <p>
                  That gap brought me to Tampere University for my Master&apos;s
                  in Human-Technology Interaction. Most of my work starts before
                  any screen exists: interviewing international students in their
                  first week abroad, testing how loud traffic changes perceived
                  focus in a controlled lab, or checking clinical research on why
                  patients hesitate to tell doctors the truth.
                </p>

                <p>
                  Because I am comfortable in code as well as Figma, I like
                  pushing ideas past static mockups when the problem calls for
                  it — whether that means building a component system from tokens
                  up, scripting strict JSON guardrails for a live voice AI, or
                  working closely with developers so nothing gets lost in handoff.
                </p>

                {/* Personal Off-the-clock note */}
                <div
                  className="mt-8 pt-6 border-t grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div>
                    <p
                      className="font-mono-meta text-[11px] uppercase tracking-[0.09em] mb-1"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      Off the clock
                    </p>
                    <p>At the gym, walking new cities, or deep into films and anime.</p>
                  </div>
                  <div>
                    <p
                      className="font-mono-meta text-[11px] uppercase tracking-[0.09em] mb-1"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      On repeat
                    </p>
                    <p>Pink Floyd, Gorillaz, and Tame Impala.</p>
                  </div>
                  <div>
                    <p
                      className="font-mono-meta text-[11px] uppercase tracking-[0.09em] mb-1"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      Currently reading
                    </p>
                    <p>George Orwell&apos;s 1984 &amp; revisiting Harry Potter.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Experience & Education Ledger */}
            <div
              className="pt-14 border-t grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14"
              style={{ borderColor: "var(--border)" }}
            >
              <div className="lg:col-span-4">
                <p
                  className="font-mono-meta text-xs uppercase tracking-[0.09em] mb-2"
                  style={{ color: "var(--accent)" }}
                >
                  Background
                </p>
                <h3 className="text-2xl font-medium tracking-[-0.022em]">
                  Experience &amp; education
                </h3>
              </div>

              <div className="lg:col-span-8 divide-y" style={{ borderColor: "var(--border)" }}>
                {EXPERIENCE.map((item, idx) => (
                  <div
                    key={item.role}
                    className={`grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 ${
                      idx === 0 ? "pb-6" : "py-6"
                    }`}
                    style={{ borderColor: "var(--border)" }}
                  >
                    <div
                      className="sm:col-span-4 font-mono-meta text-xs pt-1"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      {item.period}
                    </div>
                    <div className="sm:col-span-8 space-y-1.5">
                      <p className="font-medium text-[16px]" style={{ color: "var(--ink)" }}>
                        {item.role}
                      </p>
                      <p
                        className="font-mono-meta text-xs"
                        style={{ color: "var(--ink-muted)" }}
                      >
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
            </div>

            {/* Capabilities Grid */}
            <div
              className="pt-14 border-t grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14"
              style={{ borderColor: "var(--border)" }}
            >
              <div className="lg:col-span-4">
                <p
                  className="font-mono-meta text-xs uppercase tracking-[0.09em] mb-2"
                  style={{ color: "var(--accent)" }}
                >
                  Practice
                </p>
                <h3 className="text-2xl font-medium tracking-[-0.022em]">
                  Methods &amp; tools
                </h3>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
                {CAPABILITIES.map((col) => (
                  <div key={col.group} className="space-y-3">
                    <h4
                      className="font-mono-meta text-xs uppercase tracking-[0.08em] pb-2 border-b"
                      style={{
                        color: "var(--ink)",
                        borderColor: "var(--border)",
                      }}
                    >
                      {col.group}
                    </h4>
                    <ul
                      className="space-y-2 text-sm leading-snug"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      {col.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  )
}
