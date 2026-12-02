import type { Metadata } from "next"
import {
  CaseStudyBody,
  CaseStudyHeader,
  NextProjectNav,
  PullInsight,
  StoryBlock,
} from "@/components/CaseStudyPrimitives"

export const metadata: Metadata = {
  title: "EEG-Based ADHD Classification, B.Tech CS Thesis",
  description:
    "Undergraduate Computer Science thesis by Garv Malik (BML Munjal University, 2024). Benchmarking seven classical ML classifiers and a 5-block 1D CNN (98.53% accuracy) on 19-channel EEG signals from 121 children.",
  alternates: { canonical: "https://garvmalik.lol/projects/eeg-adhd" },
  openGraph: {
    title: "EEG-Based ADHD Classification · Garv Malik",
    description:
      "Detecting childhood ADHD from 19-channel EEG recordings with MNE-Python, LightGBM, and a 5-block 1D CNN (98.53% 10-fold CV accuracy).",
    url: "https://garvmalik.lol/projects/eeg-adhd",
    type: "article",
  },
}

const CLASSIFIERS = [
  { name: "5-Block 1D CNN (raw EEG, 3,000 epochs)", acc: 98.53, label: "98.53%", highlight: true },
  { name: "LightGBM + StandardScaler (time-domain features)", acc: 98.4, label: "98.40%", highlight: true },
  { name: "XGBoost Classifier", acc: 97.8, label: "97.80%", highlight: false },
  { name: "Gradient Boosting", acc: 95.0, label: "95.00%", highlight: false },
  { name: "Logistic Regression", acc: 91.0, label: "91.00%", highlight: false },
  { name: "AdaBoost", acc: 90.0, label: "90.00%", highlight: false },
  { name: "Random Forest", acc: 81.0, label: "81.00%", highlight: false },
  { name: "Extra Trees", acc: 75.0, label: "75.00%", highlight: false },
]

export default function EEGThesisCaseStudy() {
  return (
    <article>
      <CaseStudyHeader
        title={
          <>
            Detecting childhood ADHD from{" "}
            <span className="italic">19-channel brainwave recordings</span>{" "}
            without manual feature guesswork
          </>
        }
        summary="Before moving into Human-Technology Interaction, I wrote my undergraduate Computer Science thesis on neurodevelopmental screening, benchmarking seven classical classifiers against an end-to-end 1D Convolutional Neural Network on EEG data from 121 children."
        meta={[
          { label: "Role", value: "Sole Researcher & Author" },
          { label: "Timeline", value: "Mar to Jul 2024 · B.Tech Thesis" },
          { label: "Supervisor", value: "Dr. Devanjali Relan · BML Munjal Univ." },
          { label: "Stack", value: "Python, MNE, TensorFlow/Keras, LightGBM" },
        ]}
        links={[
          {
            label: "Download 25-page thesis (PDF)",
            href: "/garv-malik-thesis-eeg-adhd.pdf",
            download: true,
          },
        ]}
      />

      {/* High-contrast thesis benchmark figure */}
      <div className="site-frame max-w-6xl pb-10">
        <figure
          className="rounded-2xl p-6 sm:p-10 text-[#F3F4F6] space-y-10"
          style={{ backgroundColor: "#110E1B" }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x divide-white/12">
            {[
              {
                stat: "98.53%",
                accent: true,
                label: "Peak 5-block 1D CNN accuracy under 10-fold CV",
              },
              {
                stat: "98.40%",
                accent: true,
                label: "LightGBM + StandardScaler on time-domain features",
              },
              {
                stat: "121",
                accent: false,
                label: "Children aged 7 to 12 (61 ADHD, 60 control)",
              },
              {
                stat: "19 ch",
                accent: false,
                label: "Standard 10-20 scalp array sampled at 128 Hz",
              },
            ].map((m, idx) => (
              <div
                key={m.stat}
                className={
                  idx === 0
                    ? "md:pr-6 space-y-1.5"
                    : idx === 3
                      ? "md:pl-6 space-y-1.5"
                      : "md:px-6 space-y-1.5"
                }
              >
                <p
                  className="font-tabular text-3xl sm:text-4xl font-normal tracking-tight"
                  style={{ color: m.accent ? "#A78BFA" : "#F3F4F6" }}
                >
                  {m.stat}
                </p>
                <p className="text-xs leading-relaxed text-white/68">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/12 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
              <span className="font-medium text-white/90">
                10-fold cross-validated classification accuracy across all evaluated models
              </span>
              <span className="font-tabular text-white/55">
                80/20 split + 10-fold CV · 6 scalers swept per classical classifier
              </span>
            </div>

            <div className="space-y-3">
              {CLASSIFIERS.map((c) => (
                <div key={c.name} className="space-y-1">
                  <div className="flex justify-between gap-4 text-xs sm:text-sm">
                    <span
                      className={
                        c.highlight ? "font-medium text-white" : "text-white/70"
                      }
                    >
                      {c.name}
                    </span>
                    <span
                      className="font-tabular font-medium"
                      style={{ color: c.highlight ? "#A78BFA" : "rgba(255,255,255,0.68)" }}
                    >
                      {c.label}
                    </span>
                  </div>
                  <div className="h-2 rounded-sm overflow-hidden bg-white/10">
                    <div
                      className="h-full rounded-sm"
                      style={{
                        width: `${c.acc}%`,
                        backgroundColor: c.highlight ? "#A78BFA" : "rgba(255,255,255,0.34)",
                      }}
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
          { id: "dataset", label: "Clinical signal" },
          { id: "pipelines", label: "Two pipelines" },
          { id: "reflection", label: "Design takeaway" },
        ]}
      >
        <StoryBlock
          id="dataset"
          heading="Why sustained visual-attention EEG offers an objective signal alongside behavioural checklists"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              Early ADHD assessment still leans heavily on subjective
              observation and parent or teacher questionnaires that often score
              the same child differently. Because non-invasive
              electroencephalography records cortical electrical activity
              directly during sustained focus tasks, I tested how accurately
              gradient-boosted trees and deep convolutional networks could
              separate diagnosed children from healthy controls.
            </p>
            <p>
              I worked with a clinical dataset of{" "}
              <strong style={{ color: "var(--ink)" }} className="font-medium">
                121 children aged 7 to 12
              </strong>{" "}
              (61 diagnosed with ADHD by psychiatrists under DSM-5 criteria and
              60 healthy controls; 98 boys and 23 girls). Signals were recorded
              across 19 electrodes in the international 10-20 placement (Fz, Cz,
              Pz, Fp1/Fp2, F3/F4, F7/F8, C3/C4, T3/T4, T5/T6, P3/P4, O1/O2) at{" "}
              <span className="font-tabular" style={{ color: "var(--ink)" }}>
                128 Hz
              </span>{" "}
              while children counted cartoon characters (5 to 16 per image)
              presented continuously to sustain visual-attention load.
            </p>
          </div>
        </StoryBlock>

        <StoryBlock
          id="pipelines"
          heading="Pitting hand-engineered statistics against an end-to-end 1D convolutional network"
        >
          <p
            className="text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            Using Python&apos;s{" "}
            <strong style={{ color: "var(--ink)" }} className="font-medium">
              MNE library
            </strong>
            , I standardised channel metadata, built{" "}
            <code className="font-tabular text-sm">RawArray</code> structures at
            128 Hz, and sliced continuous recordings into{" "}
            <strong style={{ color: "var(--ink)" }} className="font-medium">
              6-second epochs with a 1-second overlap
            </strong>
            . I then evaluated two distinct modelling pipelines under 10-fold
            cross-validation:
          </p>

          <div
            className="pt-4 border-t grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="space-y-2">
              <h3
                className="font-medium text-lg"
                style={{ color: "var(--ink)" }}
              >
                1. Statistical feature engineering (7 classifiers × 6 scalers)
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--ink-secondary)" }}
              >
                Computed per-channel time-domain descriptors on every epoch,
                including mean, standard deviation, variance, peak-to-peak
                amplitude, min/max, arg-min/max, root-mean-square, absolute
                successive difference, skewness, and kurtosis. Sweeping each
                classifier across MinMax, Standard, MaxAbs, PowerTransformer,
                QuantileTransformer, and Normalizer scalers peaked with LightGBM
                + StandardScaler at{" "}
                <strong style={{ color: "var(--ink)" }}>98.40%</strong>.
              </p>
            </div>

            <div className="space-y-2">
              <h3
                className="font-medium text-lg"
                style={{ color: "var(--ink)" }}
              >
                2. Raw-epoch representation learning (5-block 1D CNN)
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--ink-secondary)" }}
              >
                Fed unengineered 19-channel epochs directly into five stacked
                blocks of{" "}
                <code className="font-tabular text-xs">
                  Conv1D(5, k=3) → BatchNorm → LeakyReLU → MaxPool1D(2) →
                  Dropout(0.4)
                </code>
                , followed by Dense(48), Dense(32), and a sigmoid output trained
                with Adam (<code className="font-tabular text-xs">lr = 0.0003</code>
                ). Validation accuracy climbed from 78.76% at 50 epochs to{" "}
                <strong style={{ color: "var(--ink)" }}>98.53%</strong> at 3,000
                epochs.
              </p>
            </div>
          </div>
        </StoryBlock>

        <StoryBlock
          id="reflection"
          heading="How signal-level research still shapes my UX work"
        >
          <PullInsight>
            Watching a convolutional network pick up spatial-temporal patterns I
            had not thought to code by hand taught me humility in front of raw
            evidence, a habit that carried straight into user research.
          </PullInsight>

          <p
            className="text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            Two habits from this thesis still show up in my design work every
            week: checking claims against holdout evidence rather than wishful
            thinking, and respecting how visual clutter, pacing, and sustained
            attention load affect neurodivergent people using everyday software.
          </p>
        </StoryBlock>
      </CaseStudyBody>

      <NextProjectNav currentSlug="eeg-adhd" />
    </article>
  )
}
