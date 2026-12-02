import type { Metadata } from "next"
import { getProjectBySlug } from "@/data/projects"
import {
  CaseHero,
  EditorialCallout,
  EditorialSection,
  NextProjectNav,
} from "@/components/CaseStudyPrimitives"
import { Reveal } from "@/components/Reveal"

export const metadata: Metadata = {
  title: "Noise & Reaction Time — Experimental HCI Study",
  description:
    "Controlled experimental research study by Garv Malik, Dilara Albayrak, and Heejin Kang at Tampere University (HTI.350). Investigating objective reaction time vs. perceived focus across three environmental noise levels.",
  alternates: { canonical: "https://garvmalik.lol/projects/noise-experiment" },
  openGraph: {
    title: "Noise & Reaction Time — Garv Malik",
    description:
      "Why loud traffic noise didn't slow participants down (p = .687) — yet made them feel significantly less focused (p = .020).",
    url: "https://garvmalik.lol/projects/noise-experiment",
    type: "article",
  },
}

export default function NoiseExperimentCaseStudy() {
  const project = getProjectBySlug("noise-experiment")

  return (
    <article data-project="noise-experiment">
      <CaseHero
        project={project}
        kicker="Experimental HCI Research · HTI.350"
        headline={
          <>
            Traffic noise didn&apos;t slow people down —{" "}
            <span className="font-serif-editorial italic font-normal">
              it just convinced them that it did.
            </span>
          </>
        }
        intro="In a controlled within-subjects lab experiment at Tampere University, we measured millisecond reaction speed alongside self-reported focus across three acoustic conditions. The gap between what our instruments recorded and what participants felt turned out to be the real story."
        meta={[
          { label: "Role", value: "Researcher & Co-Author (Equal 1/3 Split)" },
          { label: "Course", value: "HTI.350 Experimental Research · Tampere Univ." },
          { label: "Co-Authors", value: "Dilara Albayrak & Heejin Kang" },
          { label: "Apparatus", value: "E-Prime 3.0, Chronos Box, Sony WH-1000XM5, SPSS" },
        ]}
      />

      {/* ── HEADLINE EMPIRICAL SUMMARY FIGURE ── */}
      <Reveal>
        <section className="py-12 md:py-16">
          <div className="editorial-container">
            <div
              className="rounded-2xl border p-6 sm:p-10 space-y-8"
              style={{
                backgroundColor: "var(--project-stage)",
                borderColor: "var(--border)",
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    stat: "p = .687",
                    title: "Objective speed held steady",
                    detail:
                      "Friedman non-parametric test (χ²(2) = 0.75) showed no statistically significant change in reaction time across noise conditions.",
                  },
                  {
                    stat: "6 ms",
                    title: "Silent vs. loud gap",
                    detail:
                      "Mean reaction time moved from 563 ms in silence (<40 dB) to 569 ms in loud traffic (60–80 dB) — imperceptible to a human user.",
                  },
                  {
                    stat: "p = .020 *",
                    title: "Subjective focus dropped",
                    detail:
                      "Repeated-measures ANOVA (F(2,14) = 5.25) revealed significantly worse self-reported ability to focus in loud noise than in silence.",
                  },
                ].map((item) => (
                  <div
                    key={item.stat}
                    className="rounded-xl border p-6 space-y-2"
                    style={{
                      backgroundColor: "var(--surface)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <p
                      className="font-mono-meta text-3xl font-medium"
                      style={{ color: "var(--project-accent)" }}
                    >
                      {item.stat}
                    </p>
                    <h2 className="font-medium text-base">{item.title}</h2>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Reaction Time Visual Comparison */}
              <div
                className="rounded-xl border p-6 space-y-5"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p
                    className="font-mono-meta text-xs uppercase tracking-[0.08em]"
                    style={{ color: "var(--project-accent)" }}
                  >
                    Mean Reaction Time Across 30 Trials / Condition (Lower = Faster)
                  </p>
                  <span
                    className="font-mono-meta text-xs"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    N = 8 · 720 total recorded trials
                  </span>
                </div>

                <div className="space-y-3.5">
                  {[
                    { cond: "Silent (< 40 dB · ANC only)", ms: 563, pct: "84%" },
                    { cond: "Moderate (40 – 60 dB · Traffic audio)", ms: 591, pct: "88.5%" },
                    { cond: "Loud (60 – 80 dB · High traffic audio)", ms: 569, pct: "85%" },
                  ].map((bar) => (
                    <div key={bar.cond} className="space-y-1.5">
                      <div className="flex justify-between text-sm">
                        <span style={{ color: "var(--ink)" }}>{bar.cond}</span>
                        <span
                          className="font-mono-meta font-medium"
                          style={{ color: "var(--project-accent)" }}
                        >
                          {bar.ms} ms
                        </span>
                      </div>
                      <div
                        className="h-3 rounded-full overflow-hidden"
                        style={{ backgroundColor: "var(--bg-subtle)" }}
                      >
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: bar.pct,
                            backgroundColor: "var(--project-accent)",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── 01 / HYPOTHESIS & PROTOCOL ── */}
      <EditorialSection
        index="01"
        label="Study Design"
        title="Testing a clean hypothesis with millisecond hardware."
      >
        <div className="space-y-6 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
          <p>
            Over 20% of Europeans live or work around unhealthy ambient noise,
            and prior cognitive psychology work (Smith, 1991) links noise to
            attentional interference. Our starting hypothesis was straightforward:
            louder traffic audio would slow down visual-motor reaction time
            relative to silence.
          </p>
          <p>
            To keep individual differences in baseline reflexes from muddying the
            data, we used a{" "}
            <strong style={{ color: "var(--ink)" }} className="font-medium">
              within-subjects design with Latin-square counterbalancing
            </strong>
            . Eight screened adult participants (ages 21–29, mean 25.5; 7
            right-handed, 1 left-handed) completed 10 practice trials followed by
            90 recorded trials (30 per noise condition, separated by 1–2 minute
            rest breaks).
          </p>
          <p>
            Digits 1–5 appeared on screen in E-Prime 3.0; participants pressed
            the matching key on a dedicated{" "}
            <strong style={{ color: "var(--ink)" }} className="font-medium">
              Chronos 5-button hardware response box
            </strong>{" "}
            (avoiding standard USB keyboard polling jitter) while wearing Sony
            WH-1000XM5 active noise-cancelling headphones calibrated to each
            decibel band. After every block, participants completed a 5-item
            Likert questionnaire on focus and perceived speed.
          </p>
        </div>
      </EditorialSection>

      {/* ── 02 / STATISTICAL TABLES ── */}
      <EditorialSection
        index="02"
        label="Statistical Analysis"
        title="Objective timing vs. self-reported experience."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
              Objective Reaction Time (Non-Parametric)
            </p>
            <div className="divide-y text-sm" style={{ borderColor: "var(--border)" }}>
              {[
                { test: "Friedman omnibus", val: "χ²(2) = 0.75, p = .687" },
                { test: "Silent vs. Moderate", val: "Z = −1.68, p = .093" },
                { test: "Moderate vs. Loud", val: "Z = −0.56, p = .575" },
                { test: "Silent vs. Loud", val: "Z = −0.56, p = .575" },
              ].map((r) => (
                <div
                  key={r.test}
                  className="py-2.5 flex justify-between gap-4"
                  style={{ borderColor: "var(--border)" }}
                >
                  <span style={{ color: "var(--ink-secondary)" }}>{r.test}</span>
                  <span className="font-mono-meta text-xs" style={{ color: "var(--ink)" }}>
                    {r.val}
                  </span>
                </div>
              ))}
            </div>
            <p className="font-mono-meta text-[11px]" style={{ color: "var(--ink-muted)" }}>
              Bonferroni-adjusted Wilcoxon signed-rank threshold: p &lt; .017.
            </p>
          </div>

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
              Post-Block Questionnaire (Repeated-Measures ANOVA)
            </p>
            <div className="divide-y text-sm" style={{ borderColor: "var(--border)" }}>
              {[
                { test: "Ability to focus", val: "F(2,14) = 5.25, p = .020 *", hi: true },
                { test: "Pairwise: Silent vs. Loud", val: "p = .044 *", hi: true },
                { test: "Mental distraction", val: "F(2,14) = 1.78, p = .206", hi: false },
                { test: "Difficulty concentrating", val: "F(2,14) = 2.12, p = .158", hi: false },
                { test: "Perceived performance", val: "F(1.11,7.77) = 0.54, p = .503", hi: false },
              ].map((r) => (
                <div
                  key={r.test}
                  className="py-2.5 flex justify-between gap-4"
                  style={{ borderColor: "var(--border)" }}
                >
                  <span style={{ color: "var(--ink-secondary)" }}>{r.test}</span>
                  <span
                    className="font-mono-meta text-xs font-medium"
                    style={{
                      color: r.hi ? "var(--project-accent)" : "var(--ink-muted)",
                    }}
                  >
                    {r.val}
                  </span>
                </div>
              ))}
            </div>
            <p className="font-mono-meta text-[11px]" style={{ color: "var(--ink-muted)" }}>
              Greenhouse-Geisser correction applied when sphericity was violated.
            </p>
          </div>
        </div>
      </EditorialSection>

      {/* ── 03 / UX IMPLICATIONS & LIMITATIONS ── */}
      <EditorialSection
        index="03"
        label="What It Means for UX"
        title="Fast task completion doesn't mean the experience felt good."
      >
        <div className="space-y-5 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
          <p>
            Why didn&apos;t loud noise slow button presses down? Mapping digits
            1–5 to five physical keys is a low-load stimulus-response task —
            participants could compensate with brief bursts of effort over a
            twenty-minute session, which aligns with literature showing noise
            hurts working memory far earlier than simple motor reflexes.
          </p>

          <EditorialCallout quote="If we had only logged task speed, we would have concluded loud environments don't matter. Measuring subjective strain told the opposite story." />

          <p>
            For product design, that split is crucial: users regularly power
            through noisy environments or clunky UIs with zero drop in raw
            completion rate while walking away drained and reluctant to return.
            We also documented our main limitation openly: at{" "}
            <span className="font-mono-meta text-sm" style={{ color: "var(--ink)" }}>
              N = 8
            </span>
            , statistical power is modest, meaning subtle timing differences
            would require a larger cohort and higher cognitive load to surface.
          </p>
          <p>
            Across our three-person research team, I co-wrote the research plan
            and ethics consent documents, configured the E-Prime + Chronos lab
            rig, recruited and ran participant sessions, carried out the SPSS
            non-parametric and ANOVA tests, and co-authored the final paper.
          </p>
        </div>
      </EditorialSection>

      <NextProjectNav currentSlug="noise-experiment" />
    </article>
  )
}
