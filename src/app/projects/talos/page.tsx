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

export const metadata: Metadata = buildCaseStudyMetadata("talos", {
  title: "Talos Care, Conversational AI Pre-Screening",
  description:
    "Case study by Garv Malik. Talos Care is a zero-backend multimodal voice and chat pre-screening web app that helps patients share sensitive symptoms before a doctor's visit.",
  ogDescription:
    "Voice and chat pre-screening agent built with Groq API, Web Speech API, and offline QR clinical handoff.",
})

const TALOS_SCREENS: { file: string; label: string; tallScroll?: boolean }[] = [
  { file: "home.png", label: "Home & triage" },
  { file: "chat-welcome.png", label: "Session consent" },
  { file: "voice-listening.png", label: "Voice listening" },
  { file: "voice-thinking.png", label: "Processing state" },
  { file: "chat-typing.png", label: "Text input" },
  { file: "chat-conversation.png", label: "Dynamic tap replies" },
  { file: "chat-summary.png", label: "Patient review gate" },
  { file: "past-summaries.png", label: "On-device history" },
  { file: "emergency.png", label: "Crisis escalation", tallScroll: true },
  { file: "settings.png", label: "10-language setup", tallScroll: true },
]

export default function TalosCaseStudy() {
  return (
    <article>
      <CaseStudyHeader
        title={
          <>
            Helping patients say what they are{" "}
            <span className="italic">too uncomfortable to tell a doctor</span>{" "}
            face to face
          </>
        }
        summary="Talos Care is a zero-backend voice and chat web app for pre-appointment symptom intake. Patients speak or tap privately in ten languages, review every line of the generated summary, and hand it to their doctor at the clinic via an offline QR code."
        meta={[
          { label: "Role", value: "UX Engineer & System Architect" },
          { label: "Course", value: "HTI.560, Tampere University (2026)" },
          {
            label: "Team",
            value: "With H. Arava, V. Thakur & D. Davoodi",
          },
        ]}
        links={[
          { label: "Live web app", href: "https://garvmalik.github.io/talos-app" },
          { label: "GitHub", href: "https://github.com/GarvMalik/talos-app" },
        ]}
      />

      {/* Full-width dark clinical stage */}
      <div className="site-frame max-w-6xl pb-10">
        <div
          className="rounded-2xl p-6 sm:p-10 space-y-5 text-white"
          style={{ backgroundColor: "#0B130D" }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-white/60">
            <span>Ten screens from the deployed browser app</span>
            <span>Scroll horizontally · Click any screen to enlarge</span>
          </div>

          <div className="flex gap-4 sm:gap-5 overflow-x-auto pb-2 snap-x snap-mandatory">
            {TALOS_SCREENS.map((s, idx) => (
              <div
                key={s.file}
                className="flex-shrink-0 w-[185px] sm:w-[210px] snap-start space-y-2"
              >
                <LightboxTrigger
                  src={`/talos/${s.file}`}
                  alt={`Talos Care: ${s.label}`}
                  caption={`Talos Care · ${s.label}`}
                  tallScroll={s.tallScroll}
                >
                  <div className="aspect-[9/19.5] overflow-hidden rounded-[18px] border border-white/15 bg-[#101210] shadow-xl">
                    <Image
                      src={`/talos/${s.file}`}
                      alt={s.label}
                      width={330}
                      height={715}
                      sizes="210px"
                      priority={idx < 4}
                      className="w-full h-full object-cover object-top block"
                    />
                  </div>
                </LightboxTrigger>
                <p className="text-xs text-white/70 truncate">{s.label}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-white/55 pt-1">
            Because Talos runs with zero backend servers, live LLM turns in the
            hosted demo use a user-supplied Groq API key in Settings, or you can{" "}
            <a href="mailto:thegarvmalik@gmail.com" className="underline text-white/85">
              email me
            </a>{" "}
            for a live walkthrough.
          </p>
        </div>
      </div>

      <CaseStudyBody
        chapters={[
          { id: "context", label: "Clinical gap" },
          { id: "tone", label: "Why fake empathy fails" },
          { id: "handoff", label: "The QR handoff pivot" },
          { id: "voice", label: "Voice & guardrails" },
          { id: "lessons", label: "What broke & what stuck" },
        ]}
      >
        <StoryBlock
          id="context"
          heading="A fifteen-minute slot rarely builds enough trust for stigmatized symptoms"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              During short primary-care visits, patients routinely soften or
              leave out symptoms involving sexual health, substance use, mood,
              or early memory slips because they worry the clinician will judge
              them morally.
            </p>
            <p>
              Medical ethics research on the Automaton Effect shows a useful
              flip side: people disclose sensitive facts more candidly to
              machines specifically because software cannot judge them socially.
              Our goal was to use that openness before the appointment while
              keeping a hard boundary between symptom intake and clinical
              diagnosis.
            </p>
          </div>

          <PullInsight source="Charlotte Blease, The BMJ (2024)">
            Patients are often more willing to disclose stigmatized information
            to a machine because it lacks the capacity to judge socially.
          </PullInsight>
        </StoryBlock>

        <StoryBlock
          id="tone"
          heading="Why performative chatbot sympathy creeps patients out"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              A common instinct in health UX is making chatbots sound warm:
              &ldquo;I&apos;m so sorry you are going through that.&rdquo; CHI
              2024 findings by Lyu et al. showed the opposite: patients rated
              synthetic sympathy as hollow and unsettling, whereas calm,
              matter-of-fact clinical acknowledgment earned higher trust.
            </p>
            <p>
              That research rewrote our dialogue scripting. Talos never performs
              emotion, never traps someone in a rigid yes/no binary on murky
              symptoms, and keeps a persistent{" "}
              <strong style={{ color: "var(--ink)" }} className="font-medium">
                Prefer not to answer
              </strong>{" "}
              escape hatch visible on every turn.
            </p>
          </div>

          {/* Clean side-by-side dialogue comparison */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t max-w-3xl"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="space-y-3 text-sm">
              <p className="font-medium" style={{ color: "var(--ink)" }}>
                Handling vague answers without forcing a binary
              </p>
              <div className="space-y-2.5" style={{ color: "var(--ink-secondary)" }}>
                <p>
                  <strong style={{ color: "var(--ink)" }}>Talos:</strong> Have
                  you felt noticeably lower energy over the past two weeks?
                </p>
                <p>
                  <strong style={{ color: "var(--ink)" }}>Patient:</strong> I
                  guess maybe? I don&apos;t know if it counts as medical.
                </p>
                <p>
                  <strong style={{ color: "var(--ink)" }}>Talos:</strong> It can
                  be hard to tell. Would you like to mark Unsure, or describe
                  how it affects your day?
                </p>
                <p>
                  <strong style={{ color: "var(--ink)" }}>Patient:</strong>{" "}
                  I&apos;ve been sleeping much longer than normal.
                </p>
                <p>
                  <strong style={{ color: "var(--ink)" }}>Talos:</strong>{" "}
                  Recorded for your doctor&apos;s summary.
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <p className="font-medium" style={{ color: "var(--ink)" }}>
                Framing sensitive mood questions with upfront autonomy
              </p>
              <div className="space-y-2.5" style={{ color: "var(--ink-secondary)" }}>
                <p>
                  <strong style={{ color: "var(--ink)" }}>Talos:</strong> Next
                  are a few questions about mood. You can skip any question
                  whenever you prefer.
                </p>
                <p>
                  <strong style={{ color: "var(--ink)" }}>Patient:</strong>{" "}
                  Talking to people just feels exhausting lately.
                </p>
                <p>
                  <strong style={{ color: "var(--ink)" }}>Talos:</strong>{" "}
                  I&apos;ve noted that context so your doctor has it before you
                  arrive.
                </p>
              </div>
            </div>
          </div>
        </StoryBlock>

        <StoryBlock
          id="handoff"
          heading="Killing 'Email your doctor' once we asked whether anyone knows their doctor's email"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              Our early flow ended with an email handoff, until a simple reality
              check stopped us: almost no patient knows their doctor&apos;s
              direct email address, and sending sensitive symptom text through
              third-party mail servers creates an immediate privacy liability.
            </p>
            <p>
              I replaced the entire mechanism with an offline QR handoff. Once
              the patient approves the structured summary, the payload is
              compressed via <code className="font-tabular text-sm">lz-string</code>{" "}
              into the URL hash fragment (<code className="font-tabular text-sm">#...</code>)
              of a link encoded inside a QR code. At the appointment, the doctor
              scans the patient&apos;s phone and reads a formatted intake note
              on their own screen. Because URL hash fragments never leave the
              browser in HTTP requests, zero patient health data ever touches a
              server.
            </p>
          </div>
        </StoryBlock>

        <StoryBlock
          id="voice"
          heading="Continuous voice listening with automatic tap fallback under 60% confidence"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              Speaking works well when describing nuanced symptoms alone at
              home; tapping is safer on a bus or when someone&apos;s voice
              shakes. Using Groq&apos;s Llama-4-Scout in strict JSON mode, each
              turn generates one clinical question plus context-specific tap
              options at the same time.
            </p>
            <p>
              If Web Speech API transcription confidence drops below 60%, Talos
              quietly shifts focus to the on-screen tap replies instead of
              repeating &ldquo;Sorry, I didn&apos;t catch that.&rdquo; Whisper
              speech input, LLM prompts, and interface strings stay locked
              together across ten languages, with an animated countdown and
              auto-retry banner if API rate limits hit.
            </p>
          </div>
        </StoryBlock>

        <StoryBlock
          id="lessons"
          heading="Rewriting the audio state machine mid-project"
        >
          <div
            className="space-y-4 text-base sm:text-[17px] leading-[1.7] max-w-[63ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <p>
              As UX Engineer and System Architect on our four-person team, I
              owned the zero-backend architecture, Groq JSON prompt guardrails,
              the voice orb state machine, the QR URL-fragment encoder,
              ten-language localization sync, and the Figma component states.
            </p>
            <p>
              Halfway through the build, rapid switching between voice and text
              caused overlapping speech synthesis and open microphone streams. I
              had to scrap and rewrite the audio state machine so every mode
              change deterministically tore down active streams before starting
              the next turn. Building for anxious patients made one lesson
              stick: fallback paths, silences, and opt-outs are where trust is
              actually won or lost.
            </p>
          </div>
        </StoryBlock>
      </CaseStudyBody>

      <NextProjectNav currentSlug="talos" />
    </article>
  )
}
