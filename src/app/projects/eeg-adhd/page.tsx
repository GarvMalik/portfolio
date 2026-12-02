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
  title: "EEG-Based ADHD Classification — B.Tech CS Thesis",
  description:
    "Undergraduate Computer Science thesis by Garv Malik (BML Munjal University, 2024). Comparing seven classical ML classifiers and a 5-block 1D CNN (98.53% accuracy) on 19-channel EEG signals from 121 children.",
  alternates: { canonical: "https://garvmalik.lol/projects/eeg-adhd" },
  openGraph: {
    title: "EEG-Based ADHD Classification — Garv Malik",
    description:
      "Detecting childhood ADHD from 19-channel EEG recordings with MNE-Python, LightGBM, and a 5-block 1D CNN (98.53% 10-fold CV accuracy).",
    url: "https://garvmalik.lol/projects/eeg-adhd",
    type: "article",
  },
}

const CLASSIFIERS = [
  { name: "5-Block 1D CNN (Raw EEG · 3,000 epochs)", acc: 98.53, highlight: true },
  { name: "LightGBM + StandardScaler (Time-domain features)", acc: 98.4, highlight: true },
  { name: "XGBoost Classifier", acc: 97.8, highlight: false },
  { name: "Gradient Boosting", acc: 95.0, highlight: false },
  { name: "Logistic Regression", acc: 91.0, highlight: false },
  { name: "AdaBoost", acc: 90.0, highlight: false },
  { name: "Random Forest", acc: 81.0, highlight: false },
  { name: "Extra Trees", acc: 75.0, highlight: false },
]

export default function EEGThesisCaseStudy() {
  const project = getProjectBySlug("eeg-adhd")

  return (
    <article data-project="eeg-adhd">
      <CaseHero
        project={project}
        kicker="Machine Learning · Signal Processing · B.Tech Thesis"
        headline={
          <>
            Detecting childhood ADHD from{" "}
            <span className="font-serif-editorial italic font-normal">
              19-channel brainwave recordings
            </span>{" "}
            without manual feature guesswork.
          </>
        }
        intro="Before moving into Human-Technology Interaction, I wrote my undergraduate Computer Science thesis on objective neurodevelopmental screening — benchmarking seven classical classifiers against a custom 1D Convolutional Neural Network on EEG data from 121 children."
        meta={[
          { label: "Role", value: "Sole Researcher & Author" },
          { label: "Timeline", value: "Mar – Jul 2024 (B.Tech Thesis)" },
          { label: "Supervisor", value: "Dr. Devanjali Relan · BML Munjal Univ." },
          { label: "Stack", value: "Python, MNE, TensorFlow/Keras, LightGBM, scikit-learn" },
        ]}
        actions={
          <a
            href="/garv-malik-thesis-eeg-adhd.pdf"
            download
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-opacity hover:opacity-90"
            style={{
              backgroundColor: "var(--project-accent)",
              color: "#ffffff",
            }}
          >
            <span>Download full 25-page thesis (PDF)</span>
            <span aria-hidden="true">↓</span>
          </a>
        }
      />

      {/* ── HEADLINE BENCHMARK STAGE ── */}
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
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { stat: "98.53%", label: "Peak 1D CNN accuracy (10-fold CV)" },
                  { stat: "98.40%", label: "LightGBM + StandardScaler on extracted features" },
                  { stat: "121", label: "Children (61 ADHD, 60 control · ages 7–12)" },
                  { stat: "19 ch", label: "10–20 electrode array sampled at 128 Hz" },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border p-5 space-y-1.5"
                    style={{
                      backgroundColor: "var(--surface)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <p
                      className="font-mono-meta text-2xl sm:text-3xl font-medium"
                      style={{ color: "var(--project-accent)" }}
                    >
                      {m.stat}
                    </p>
                    <p
                      className="text-xs leading-snug"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Classifier Comparison Bars */}
              <div
                className="rounded-xl border p-6 space-y-4"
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
                    10-Fold Cross-Validated Classification Accuracy
                  </p>
                  <span
                    className="font-mono-meta text-xs"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    80/20 split + 10-fold CV · 6 scalers tested per ML model
                  </span>
                </div>

                <div className="space-y-3">
                  {CLASSIFIERS.map((c) => (
                    <div key={c.name} className="space-y-1">
                      <div className="flex justify-between gap-4 text-xs sm:text-sm">
                        <span
                          className={c.highlight ? "font-medium" : ""}
                          style={{
                            color: c.highlight ? "var(--ink)" : "var(--ink-secondary)",
                          }}
                        >
                          {c.name}
                        </span>
                        <span
                          className="font-mono-meta font-medium"
                          style={{
                            color: c.highlight
                              ? "var(--project-accent)"
                              : "var(--ink-secondary)",
                          }}
                        >
                          {c.acc}%
                        </span>
                      </div>
                      <div
                        className="h-2.5 rounded-full overflow-hidden"
                        style={{ backgroundColor: "var(--bg-subtle)" }}
                      >
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${c.acc}%`,
                            backgroundColor: c.highlight
                              ? "var(--project-accent)"
                              : "var(--ink-muted)",
                            opacity: c.highlight ? 1 : 0.42,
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

      {/* ── 01 / DATASET & CLINICAL MOTIVATION ── */}
      <EditorialSection
        index="01"
        label="Context & Dataset"
        title="Why visual-attention EEG offers an objective signal."
      >
        <div className="space-y-5 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
          <p>
            Early ADHD diagnosis is still largely behavioural — pieced together
            from clinician observation and parent or teacher questionnaires that
            can interpret the same child very differently. Because non-invasive
            electroencephalography (EEG) records cortical electrical activity
            directly during sustained attention tasks, I wanted to test how
            reliably modern gradient boosting and deep learning models could
            separate diagnosed cases from healthy controls.
          </p>
          <p>
            I worked with a public clinical dataset of{" "}
            <strong style={{ color: "var(--ink)" }} className="font-medium">
              121 children aged 7 to 12
            </strong>{" "}
            (61 diagnosed with ADHD by psychiatrists under DSM-5 criteria, 60
            healthy controls; 98 boys and 23 girls). Recordings were captured
            across 19 electrodes in the standard 10–20 placement (Fz, Cz, Pz,
            Fp1/Fp2, F3/F4, F7/F8, C3/C4, T3/T4, T5/T6, P3/P4, O1/O2) at{" "}
            <span className="font-mono-meta text-sm" style={{ color: "var(--ink)" }}>
              128 Hz
            </span>{" "}
            while children counted cartoon characters (5–16 per image) presented
            back-to-back to maintain continuous visual-attention load.
          </p>
        </div>
      </EditorialSection>

      {/* ── 02 / TWO METHODOLOGIES HEAD-TO-HEAD ── */}
      <EditorialSection
        index="02"
        label="Methodology"
        title="Hand-crafted time-domain features vs. raw-signal CNN."
      >
        <div className="space-y-6">
          <div className="space-y-4 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
            <p>
              Using Python&apos;s{" "}
              <strong style={{ color: "var(--ink)" }} className="font-medium">
                MNE library
              </strong>
              , I cleaned channel metadata, constructed{" "}
              <code className="font-mono-meta text-sm">RawArray</code> objects at
              128 Hz, and segmented continuous recordings into{" "}
              <strong style={{ color: "var(--ink)" }} className="font-medium">
                6-second epochs with a 1-second overlap
              </strong>
              , tracking subject group indices carefully. From there, I pitted
              two distinct pipelines against each other under 10-fold
              cross-validation:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div
              className="rounded-xl border p-6 space-y-3"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              <p
                className="font-mono-meta text-xs uppercase tracking-[0.08em]"
                style={{ color: "var(--project-accent)" }}
              >
                Path A · Statistical Feature Engineering
              </p>
              <h3 className="font-medium text-lg">7 Classifiers × 6 Scalers</h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--ink-secondary)" }}
              >
                Extracted time-domain statistics per channel per epoch — mean,
                standard deviation, variance, peak-to-peak, min/max, arg-min/max,
                root-mean-square, absolute difference, skewness, and kurtosis —
                and swept each classifier across MinMax, Standard, MaxAbs,
                PowerTransformer, QuantileTransformer, and Normalizer scalers.
                LightGBM + StandardScaler led at{" "}
                <strong style={{ color: "var(--ink)" }}>98.40%</strong>.
              </p>
            </div>

            <div
              className="rounded-xl border p-6 space-y-3"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              <p
                className="font-mono-meta text-xs uppercase tracking-[0.08em]"
                style={{ color: "var(--project-accent)" }}
              >
                Path B · End-to-End Representation Learning
              </p>
              <h3 className="font-medium text-lg">5-Block 1D Convolutional Network</h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--ink-secondary)" }}
              >
                Fed raw 19-channel EEG epochs into five stacked blocks of{" "}
                <code className="font-mono-meta text-xs">
                  Conv1D(5, k=3) → BatchNorm → LeakyReLU → MaxPool1D(2) → Dropout(0.4)
                </code>
                , followed by Flatten → Dense(48) → Dense(32) → Sigmoid(1) with
                Adam (<code className="font-mono-meta text-xs">lr = 0.0003</code>).
                Accuracy climbed from 78.76% at 50 epochs to{" "}
                <strong style={{ color: "var(--ink)" }}>98.53%</strong> at 3,000
                epochs.
              </p>
            </div>
          </div>
        </div>
      </EditorialSection>

      {/* ── 03 / HOW THIS CONNECTS TO DESIGN ── */}
      <EditorialSection
        index="03"
        label="Reflection"
        title="How signal-level research still shapes my UX work."
      >
        <div className="space-y-5 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
          <EditorialCallout quote="Watching a neural network discover spatial-temporal features I hadn't thought to engineer by hand taught me humility in front of real data — a habit I carried straight into user research." />

          <p>
            Even though I wrote this thesis before transitioning full-time into
            product and interaction design, two things from it show up in my
            work every week. First, methodological discipline: checking for
            overfitting, cross-validating claims, and separating signal from
            wishful thinking. Second, studying childhood ADHD at the level of
            sustained visual attention gave me a concrete appreciation for how
            cognitive load, visual clutter, and pacing affect neurodivergent
            users on everyday screens.
          </p>
        </div>
      </EditorialSection>

      <NextProjectNav currentSlug="eeg-adhd" />
    </article>
  )
}
