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
  title: "Talos Care — Conversational AI Pre-Screening",
  description:
    "Case study by Garv Malik. Talos Care is a zero-backend multimodal voice and chat pre-screening web app that helps patients share sensitive symptoms before a doctor's visit.",
  alternates: { canonical: "https://garvmalik.lol/projects/talos" },
  openGraph: {
    title: "Talos Care — Garv Malik",
    description:
      "Voice and chat pre-screening agent built with Groq API, Web Speech API, and client-side QR clinical handoff.",
    url: "https://garvmalik.lol/projects/talos",
    type: "article",
  },
}

const TALOS_SCREENS = [
  { file: "home.png", label: "01 · Home & Triage Entry" },
  { file: "chat-welcome.png", label: "02 · Session Consent" },
  { file: "chat-typing.png", label: "03 · Guided Text Input" },
  { file: "voice-listening.png", label: "04 · Voice Orb — Listening" },
  { file: "voice-thinking.png", label: "05 · Voice Orb — Processing" },
  { file: "chat-conversation.png", label: "06 · Dynamic Quick Replies" },
  { file: "chat-summary.png", label: "07 · Patient Review Gate" },
  { file: "past-summaries.png", label: "08 · On-Device History" },
  { file: "emergency.png", label: "09 · Crisis Escalation" },
  { file: "settings.png", label: "10 · Voice & 10-Language Setup" },
]

export default function TalosCaseStudy() {
  const project = getProjectBySlug("talos")

  return (
    <article data-project="talos">
      <CaseHero
        project={project}
        kicker="Conversational UX · Voice Engineering · HTI.560"
        headline={
          <>
            Helping patients say what they are{" "}
            <span className="font-serif-editorial italic font-normal">
              too uncomfortable to tell a doctor
            </span>{" "}
            face to face.
          </>
        }
        intro="Talos Care is a live, zero-backend multimodal web app for pre-appointment symptom screening. Patients speak or tap at their own pace, review every line of the generated intake note, and hand it to their clinician via a scannable QR code."
        meta={[
          { label: "Role", value: "UX Engineer & System Architect" },
          { label: "Timeline", value: "Jan – May 2026 (HTI.560)" },
          {
            label: "Collaborators",
            value: "Harshith Arava, Vishakha Thakur, Donya Davoodi",
          },
          {
            label: "Stack",
            value: "Figma, Vanilla JS, Groq API, Web Speech API",
          },
        ]}
        actions={
          <>
            <a
              href="https://garvmalik.github.io/talos-app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--project-accent)",
                color: "#ffffff",
              }}
            >
              <span>Open live web app</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://github.com/GarvMalik/talos-app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm border transition-colors hover:border-[var(--border-strong)]"
              style={{
                borderColor: "var(--border)",
                color: "var(--ink)",
                backgroundColor: "var(--surface)",
              }}
            >
              <span>View source on GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
          </>
        }
      />

      {/* ── HERO VISUAL STAGE + 10-SCREEN GALLERY ── */}
      <Reveal>
        <section className="py-12 md:py-16">
          <div className="editorial-container space-y-6">
            <div
              className="rounded-2xl border p-6 sm:p-10"
              style={{
                backgroundColor: "var(--project-stage)",
                borderColor: "var(--border)",
              }}
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <p
                    className="font-mono-meta text-xs uppercase tracking-[0.09em] mb-1"
                    style={{ color: "var(--project-accent)" }}
                  >
                    Shipped Interface · 10 Screens
                  </p>
                  <p
                    className="text-sm"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    Captured directly from the deployed build. Click any frame to inspect full size.
                  </p>
                </div>
                <p
                  className="font-mono-meta text-xs"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Scroll horizontally →
                </p>
              </div>

              <div className="flex gap-4 sm:gap-5 overflow-x-auto pb-3 snap-x snap-mandatory">
                {TALOS_SCREENS.map((s, idx) => (
                  <div
                    key={s.file}
                    className="flex-shrink-0 w-[195px] sm:w-[220px] snap-start space-y-2.5"
                  >
                    <LightboxTrigger
                      src={`/talos/${s.file}`}
                      alt={`Talos Care — ${s.label}`}
                      caption={`Talos Care · ${s.label}`}
                    >
                      <div
                        className="aspect-[9/19.5] overflow-hidden rounded-[20px] border bg-[#101210]"
                        style={{
                          borderColor: "rgba(255,255,255,0.14)",
                          boxShadow: "var(--shadow-soft)",
                        }}
                      >
                        <Image
                          src={`/talos/${s.file}`}
                          alt={`Talos Care ${s.label}`}
                          width={330}
                          height={715}
                          priority={idx < 3}
                          className="w-full h-full object-cover object-top block preview-zoom"
                        />
                      </div>
                    </LightboxTrigger>
                    <p
                      className="font-mono-meta text-[11px] truncate"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Honest deployment note */}
            <div
              className="rounded-xl border px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
                color: "var(--ink-secondary)",
              }}
            >
              <p>
                <strong style={{ color: "var(--ink)" }} className="font-medium">
                  Note on live AI chat:
                </strong>{" "}
                Because Talos runs entirely in the browser with no backend proxy,
                live LLM turns require pasting a free Groq API key in Settings —
                or{" "}
                <a
                  href="mailto:thegarvmalik@gmail.com"
                  className="underline"
                  style={{ color: "var(--project-accent)" }}
                >
                  email me
                </a>{" "}
                for a live walkthrough.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── 01 / THE PROBLEM ── */}
      <EditorialSection
        index="01"
        label="Clinical Context"
        title="Patients edit the truth when they sit across from a doctor."
      >
        <div className="space-y-5 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
          <p>
            A standard primary-care appointment lasts around fifteen minutes.
            When symptoms touch sexual health, substance use, mood, or early
            memory lapses, patients regularly downplay or omit details — not
            because they want to mislead their doctor, but because admitting
            stigmatized symptoms to another person in a rushed room feels
            exposing.
          </p>

          <EditorialCallout
            quote="Patients are often more willing to disclose stigmatized information to a machine because it lacks the capacity to judge socially."
            attribution="Charlotte Blease, The BMJ (2024)"
          />

          <p>
            We wanted to test whether a pre-screening tool used privately before
            the visit could lean on this{" "}
            <strong style={{ color: "var(--ink)" }} className="font-medium">
              Automaton Effect
            </strong>{" "}
            while staying strictly on its side of the clinical line: gathering
            structured context for the doctor without ever pretending to
            diagnose.
          </p>
        </div>
      </EditorialSection>

      {/* ── 02 / RESEARCH & TONE ── */}
      <EditorialSection
        index="02"
        label="Research & Scripting"
        title="Why fake chatbot empathy backfires."
      >
        <div className="space-y-8">
          <div className="space-y-4 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
            <p>
              Most health chatbots default to scripted warmth —{" "}
              <em>&ldquo;I&apos;m so sorry you&apos;re going through that!&rdquo;</em>{" "}
              When we reviewed CHI 2024 research by Lyu et al., we found the
              exact opposite of that instinct: patients rated emotionally
              performative bots as insincere and unsettling, whereas calm,
              matter-of-fact{" "}
              <strong style={{ color: "var(--ink)" }} className="font-medium">
                clinical validation
              </strong>{" "}
              built higher trust.
            </p>
            <p>
              Combined with JMIR (2025) findings on patient autonomy, that gave
              our conversation design three non-negotiable rules: acknowledge
              without dramatizing, never trap someone in a binary yes/no on
              murky symptoms, and keep a{" "}
              <span className="font-mono-meta text-sm" style={{ color: "var(--ink)" }}>
                Prefer not to answer
              </span>{" "}
              action on screen at every step.
            </p>
          </div>

          {/* Dialogue Transcript Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                heading: "Transcript A · Low Energy & Ambiguity",
                turns: [
                  {
                    speaker: "Talos",
                    line: "Have you felt noticeably lower energy than usual over the past two weeks?",
                  },
                  {
                    speaker: "Patient",
                    line: "I guess… maybe? I don't know if it counts as medical.",
                  },
                  {
                    speaker: "Talos",
                    line: "It can be hard to tell. Would you like to mark 'Unsure', or describe how it shows up in your day?",
                  },
                  {
                    speaker: "Patient",
                    line: "I've been sleeping much longer than normal.",
                  },
                  {
                    speaker: "Talos",
                    line: "Noted — thank you. That gives your doctor useful context.",
                  },
                ],
              },
              {
                heading: "Transcript B · Mood & Opt-Out Framing",
                turns: [
                  {
                    speaker: "Talos",
                    line: "Next are a few questions about mood. You can skip any question at any time.",
                  },
                  {
                    speaker: "Patient",
                    line: "Okay.",
                  },
                  {
                    speaker: "Talos",
                    line: "Have you been pulling back from social plans or daily routines lately?",
                  },
                  {
                    speaker: "Patient",
                    line: "Talking to people just feels exhausting right now.",
                  },
                  {
                    speaker: "Talos",
                    line: "I've recorded that for your summary. Let's move to the last check.",
                  },
                ],
              },
            ].map((demo) => (
              <div
                key={demo.heading}
                className="rounded-xl border p-5 space-y-4"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <p
                  className="font-mono-meta text-[11px] uppercase tracking-[0.08em] pb-3 border-b"
                  style={{
                    color: "var(--project-accent)",
                    borderColor: "var(--border)",
                  }}
                >
                  {demo.heading}
                </p>
                <div className="space-y-3 text-sm">
                  {demo.turns.map((t, i) => (
                    <div
                      key={i}
                      className={`flex flex-col ${
                        t.speaker === "Patient" ? "items-end" : "items-start"
                      }`}
                    >
                      <span
                        className="font-mono-meta text-[10px] uppercase mb-1"
                        style={{ color: "var(--ink-muted)" }}
                      >
                        {t.speaker}
                      </span>
                      <p
                        className="px-3.5 py-2.5 rounded-xl max-w-[88%] leading-relaxed"
                        style={{
                          backgroundColor:
                            t.speaker === "Talos"
                              ? "var(--project-stage)"
                              : "var(--bg-subtle)",
                          color: "var(--ink)",
                        }}
                      >
                        {t.line}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Two Grounded Personas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                title: "Alex, 22 · Sexual health visit",
                detail:
                  "Intimidated by authority figures and worried about moral judgement. Needs explicit privacy guarantees and fast tap replies when speaking aloud feels awkward.",
              },
              {
                title: "Patricia, 65 · Early memory concerns",
                detail:
                  "Embarrassed about forgetting words and anxious about losing independence. Needs unhurried voice pacing, high contrast, and space to answer in her own phrasing.",
              },
            ].map((p) => (
              <div
                key={p.title}
                className="rounded-xl border p-5 space-y-2"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg-subtle)",
                }}
              >
                <h3 className="font-medium text-base">{p.title}</h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  {p.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </EditorialSection>

      {/* ── 03 / KEY DECISIONS & ARCHITECTURE ── */}
      <EditorialSection
        index="03"
        label="Key Decisions"
        title="Designing the system so patient data never touches a server."
      >
        <div className="space-y-6">
          {[
            {
              num: "Decision 01",
              heading: "Killing 'Email your doctor' in favour of an offline QR handoff",
              body: "Our initial flow ended with an email button — until we asked a basic question: does any patient actually know their doctor's direct email address? Almost nobody does. I redesigned the handoff so the approved summary is compressed via lz-string into the URL hash fragment (#...) of a shareable link encoded as a QR code. At the clinic, the doctor scans the patient's screen and gets a formatted intake sheet on their own device; because URL fragments are never sent in HTTP requests, clinical text never hits a server.",
            },
            {
              num: "Decision 02",
              heading: "Multimodal voice orb with <60% confidence fallback",
              body: "Speaking is natural for open-ended symptoms, while tapping is safer in a shared room or when someone's voice shakes. Using the Web Speech API with silence detection and three pitch-tuned voice options, Talos listens continuously — and whenever speech recognition confidence drops below 60%, it quietly surfaces context-specific tap options generated in JSON mode by Groq (Llama-4-Scout) so the patient never hits a 'Sorry, I didn't catch that' loop.",
            },
            {
              num: "Decision 03",
              heading: "Two-step closing gate & 10-language parity",
              body: "Prompt constraints force the model to ask one question per turn, block diagnostic speculation, and require explicit patient sign-off on the structured summary before generating a PDF or QR code. Whisper transcription, LLM prompts, and interface strings stay locked to whichever of the 10 supported languages the patient selects.",
            },
          ].map((d) => (
            <div
              key={d.num}
              className="rounded-xl border p-6 space-y-2.5"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              <p
                className="font-mono-meta text-xs uppercase tracking-[0.08em]"
                style={{ color: "var(--project-accent)" }}
              >
                {d.num}
              </p>
              <h3 className="text-lg font-medium tracking-tight">{d.heading}</h3>
              <p
                className="text-[15.5px] leading-[1.68]"
                style={{ color: "var(--ink-secondary)" }}
              >
                {d.body}
              </p>
            </div>
          ))}
        </div>
      </EditorialSection>

      {/* ── 04 / MY ROLE & REFLECTION ── */}
      <EditorialSection
        index="04"
        label="Contribution & Reflection"
        title="What I built — and what broke along the way."
      >
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { stat: "15–20", label: "Focused turns per intake session" },
              { stat: "10", label: "Synced voice + UI languages" },
              { stat: "0", label: "Backend databases storing health data" },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-xl border p-5"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg-subtle)",
                }}
              >
                <p
                  className="font-mono-meta text-3xl font-medium mb-1"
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

          <div className="space-y-4 text-base sm:text-[17px] leading-[1.7] prose-measure" style={{ color: "var(--ink-secondary)" }}>
            <p>
              As UX Engineer and System Architect on our four-person team, I
              owned the zero-backend privacy architecture, the Groq JSON-mode
              prompt constraints, the voice orb state machine, the{" "}
              <code className="font-mono-meta text-sm">lz-string</code> QR
              handoff, rate-limit recovery UI (countdown + auto-retry on HTTP
              429), 10-language UI sync, and the Figma state library.
            </p>
            <p>
              The hardest engineering lesson was audio state management: midway
              through the project, switching rapidly between voice and text
              caused overlapping speech synthesis and microphone streams. I had
              to tear down and rewrite the audio state machine from scratch so
              every transition cleanly cancelled active streams before opening a
              new one. Designing for anxious users taught me that error states,
              silences, and opt-outs aren&apos;t edge cases — they are the
              product.
            </p>
          </div>
        </div>
      </EditorialSection>

      <NextProjectNav currentSlug="talos" />
    </article>
  )
}
