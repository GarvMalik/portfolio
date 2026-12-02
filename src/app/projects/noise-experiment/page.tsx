import type { Metadata } from "next"
import {
  CaseStudyBody,
  CaseStudyHeader,
  NextProjectNav,
  PullInsight,
  StoryBlock,
} from "@/components/CaseStudyPrimitives"

export const metadata: Metadata = {
  title: "Noise & Reaction Time, Experimental HCI Study",
  description:
    "Controlled experimental research study by Garv Malik, Dilara Albayrak, and Heejin Kang at Tampere University (HTI.350). Comparing millisecond reaction speed against perceived focus across three environmental noise levels.",
  alternates: { canonical: "https://garvmalik.lol/projects/noise-experiment" },
  openGraph: {
    title: "Noise & Reaction Time · Garv Malik",
    description:
      "Why loud traffic noise did not slow participants down (p = .687), yet made them feel significantly less able to focus (p = .020).",
    url: "https://garvmalik.lol/projects/noise-experiment",
    type: "article",
  },
}

export default function NoiseExperimentCaseStudy() {
  return (
    <article>
      <CaseStudyHeader
        title={
          <>
            Traffic noise did not slow people down.{" "}
            <span className="italic">
              It only convinced them that it did.
            </span>
          </>
        }
        summary="In a controlled within-subjects lab experiment at Tampere University, we measured millisecond reaction speed alongside self-reported focus across three acoustic conditions. The split between what our hardware recorded and what participants felt became the core UX finding."
        meta={[
          { label: "Role", value: "Researcher & Co-Author (1/3 split)" },
          { label: "Course", value: "HTI.350 · Tampere University" },
          { label: "Co-Authors", value: "Dilara Albayrak & Heejin Kang" },
          { label: "Apparatus", value: "E-Prime 3.0, Chronos Box, WH-1000XM5, SPSS" },
        ]}
      />

      {/* High-contrast empirical figure */}
      <div className="site-frame max-w-6xl pb-10">
        <figure
          className="rounded-2xl p-6 sm:p-10 text-[#F3F4F6] space-y-10"
          style={{ backgroundColor: "#141310" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x divide-white/12">
            {[
              {
                stat: "p = .687",
                accent: false,
                title: "Objective speed held steady",
                detail:
                  "Friedman non-parametric omnibus test (χ²(2) = 0.75) showed no statistically significant reaction-time difference across noise bands.",
              },
              {
                stat: "+6 ms",
                accent: false,
                title: "Silent vs. loud mean difference",
                detail:
                  "Mean response time shifted from 563 ms in silence (< 40 dB) to 569 ms in loud traffic (60 to 80 dB), imperceptible in everyday interaction.",
              },
              {
                stat: "p = .020 *",
                accent: true,
                title: "Subjective focus dropped",
                detail:
                  "Repeated-measures ANOVA (F(2,14) = 5.25) revealed significantly worse self-reported ability to focus in loud traffic than in silence.",
              },
            ].map((item, idx) => (
              <div
                key={item.stat}
                className={
                  idx === 0
                    ? "md:pr-8 space-y-2"
                    : idx === 1
                      ? "md:px-8 space-y-2"
                      : "md:pl-8 space-y-2"
                }
              >
                <p
                  className="font-tabular text-3xl sm:text-4xl font-normal tracking-tight"
                  style={{ color: item.accent ? "#F59E0B" : "#F3F4F6" }}
                >
                  {item.stat}
                </p>
                <h2 className="font-medium text-base text-white">
                  {item.title}
                </h2>
                <p className="text-xs leading-relaxed text-white/68">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/12 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
              <span className="font-medium text-white/90">
                Mean reaction time across 30 trials per condition (lower is faster)
              </span>
              <span className="font-tabular text-white/55">
                N = 8 · 720 recorded hardware trials
              </span>
            </div>

            <div className="space-y-4">
              {[
                { cond: "Silent (< 40 dB, ANC active)", ms: 563, pct: "82%" },
                { cond: "Moderate (40 to 60 dB traffic audio)", ms: 591, pct: "86.5%" },
                { cond: "Loud (60 to 80 dB traffic audio)", ms: 569, pct: "83%" },
              ].map((bar) => (
                <div key={bar.cond} className="space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/85">{bar.cond}</span>
                    <span className="font-tabular font-medium text-[#F59E0B]">
                      {bar.ms} ms
                    </span>
                  </div>
                  <div className="h-2.5 rounded-sm overflow-hidden bg-white/10">
                    <div
                      className="h-full rounded-sm bg-[#F59E0B]"
                      style={{ width: bar.pct }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </figure>
      </div>

      <CaseStudyBody
        chapters={[
          { id: "protocol", label: "Lab protocol" },
          { id: "statistics", label: "Statistical split" },
          { id: "implications", label: "UX takeaway" },
        ]}
      >
        <StoryBlock
          id="protocol"
          heading="Controlling baseline reflex differences with Latin-square counterbalancing and Chronos hardware"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              More than a fifth of Europeans live or work around unhealthy
              ambient noise, and classic cognitive psychology work (Smith, 1991)
              ties environmental noise to attentional interference. Our starting
              hypothesis was straightforward: louder urban traffic audio would
              slow visual-motor reaction times relative to silence.
            </p>
            <p>
              To keep natural differences in individual reflexes from skewing
              results, we ran a{" "}
              <strong style={{ color: "var(--ink)" }} className="font-medium">
                within-subjects protocol with Latin-square counterbalancing
              </strong>
              . Eight screened adults (ages 21 to 29, mean 25.5; seven
              right-handed, one left-handed) completed 10 practice trials
              followed by 90 recorded trials: 30 per acoustic band, separated by
              short rest breaks.
            </p>
            <p>
              Digits 1 through 5 appeared in E-Prime 3.0 while participants
              responded on a{" "}
              <strong style={{ color: "var(--ink)" }} className="font-medium">
                Chronos 5-button hardware response box
              </strong>{" "}
              to eliminate standard USB keyboard polling jitter, wearing Sony
              WH-1000XM5 headphones calibrated to each decibel band. After every
              block, participants rated focus, distraction, and perceived speed
              on a 5-point Likert questionnaire.
            </p>
          </div>
        </StoryBlock>

        <StoryBlock
          id="statistics"
          heading="Objective timing stayed flat while self-reported focus fell"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-2 max-w-4xl">
            <div className="space-y-3">
              <h3
                className="font-medium text-base"
                style={{ color: "var(--ink)" }}
              >
                Reaction speed (Friedman &amp; Wilcoxon)
              </h3>
              <div
                className="divide-y border-y text-sm"
                style={{ borderColor: "var(--border)" }}
              >
                {[
                  { test: "Friedman omnibus", val: "χ²(2) = 0.75, p = .687" },
                  { test: "Silent vs. Moderate", val: "Z = −1.68, p = .093" },
                  { test: "Moderate vs. Loud", val: "Z = −0.56, p = .575" },
                  { test: "Silent vs. Loud", val: "Z = −0.56, p = .575" },
                ].map((r) => (
                  <div
                    key={r.test}
                    className="py-2.5 flex justify-between gap-4"
                  >
                    <span style={{ color: "var(--ink-secondary)" }}>
                      {r.test}
                    </span>
                    <span
                      className="font-tabular text-xs"
                      style={{ color: "var(--ink)" }}
                    >
                      {r.val}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                Bonferroni-adjusted Wilcoxon signed-rank threshold: p &lt; .017.
              </p>
            </div>

            <div className="space-y-3">
              <h3
                className="font-medium text-base"
                style={{ color: "var(--ink)" }}
              >
                Post-block ratings (Repeated-measures ANOVA)
              </h3>
              <div
                className="divide-y border-y text-sm"
                style={{ borderColor: "var(--border)" }}
              >
                {[
                  {
                    test: "Ability to focus",
                    val: "F(2,14) = 5.25, p = .020 *",
                    hi: true,
                  },
                  {
                    test: "Pairwise: Silent vs. Loud",
                    val: "p = .044 *",
                    hi: true,
                  },
                  {
                    test: "Mental distraction",
                    val: "F(2,14) = 1.78, p = .206",
                    hi: false,
                  },
                  {
                    test: "Difficulty concentrating",
                    val: "F(2,14) = 2.12, p = .158",
                    hi: false,
                  },
                  {
                    test: "Perceived performance",
                    val: "F(1.11,7.77) = 0.54, p = .503",
                    hi: false,
                  },
                ].map((r) => (
                  <div
                    key={r.test}
                    className="py-2.5 flex justify-between gap-4"
                  >
                    <span style={{ color: "var(--ink-secondary)" }}>
                      {r.test}
                    </span>
                    <span
                      className="font-tabular text-xs font-medium"
                      style={{
                        color: r.hi ? "var(--accent)" : "var(--ink-muted)",
                      }}
                    >
                      {r.val}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                Greenhouse-Geisser correction applied where sphericity was violated.
              </p>
            </div>
          </div>
        </StoryBlock>

        <StoryBlock
          id="implications"
          heading="Fast task completion never guarantees an unstrained experience"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              Why did loud traffic leave button presses untouched? Mapping
              digits 1 through 5 onto five physical keys is a low-load
              stimulus-response task. Participants compensated with brief bursts
              of effort across a twenty-minute session, consistent with prior
              findings that noise degrades working memory well before simple
              motor reflexes.
            </p>
          </div>

          <PullInsight>
            Had we logged task speed alone, we would have concluded loud
            environments cost nothing. Measuring subjective strain told the
            opposite story.
          </PullInsight>

          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              In everyday product evaluation, users routinely power through
              noisy transit commutes or cluttered interfaces without any drop in
              raw completion rate, yet leave tired and reluctant to come back.
              We also reported our main constraint plainly: at{" "}
              <span className="font-tabular" style={{ color: "var(--ink)" }}>
                N = 8
              </span>
              , statistical power is modest, so subtler timing effects require a
              larger sample and heavier cognitive load.
            </p>
            <p>
              Across our three-person team, I co-wrote the study protocol and
              consent paperwork, configured the E-Prime and Chronos lab setup,
              ran participant sessions, executed the SPSS non-parametric and
              ANOVA analyses, and co-authored the research paper.
            </p>
          </div>
        </StoryBlock>
      </CaseStudyBody>

      <NextProjectNav currentSlug="noise-experiment" />
    </article>
  )
}
