"use client"
import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  useTheme, T,
  ThemeToggle, SiteNav, BackButton, ProjectNav,
  Stat, SectionHeading, Card, Tag, SkipLink,
  Glance, Decision, PhoneShot, ScreenStrip, Figure,
} from '../_shared'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

// Brand tokens — defined outside component to avoid recreation on every render
const TALOS_BRAND = {
  primary:   '#386641',   // deep forest green — fills and large display type
  primaryText: '#6fa87a', // same hue, lightened for small text on near-black
  secondary: '#5B9B43',   // lighter sage green
  tertiary:  '#A7C957',   // yellow-green accent
  bg:        '#080c08',   // near-black with green tint
  bgLight:   '#F8F3E6',   // warm parchment (app's light bg)
  glow:      'rgba(56,102,65,0.22)',
}

// Light-theme variant — same hues, darkened for contrast on the cream background
const TALOS_BRAND_LIGHT = {
  primary: '#26452c',
  primaryText: '#26452c',
  secondary: '#345a26',
  tertiary: '#526329',
  bg: '#080c08',
  bgLight: '#F8F3E6',
  glow: 'rgba(56,102,65,0.22)',
}

// The doctor's view in the live app, filled with made-up sample data. The whole
// summary sits in the URL fragment, so this link needs no backend or API key.
const SAMPLE_SUMMARY = 'https://garvmalik.github.io/talos-app/html/view-summary.html#N4IglgJiBcIAoBUC0BlAggWTgGQKIgBoQIBDAFwFMYQUSBbABwBsKACUskwkMsMl6ijIAnCgGcxSAEoUm5ChFYoWFBqzjCA9gCMWdMdwB2mygegBteOTAVDZVqIabhZMaxGaArrrYAzEkxMYIYA5qwkYipqmoasdJpi9oZgIQAWrqy+zuHaXvZkqaJsAO4UFADWYgSsQYblCu6arImiEjl5rMXO5QB03HDWtvYQ4gDGwmDa4u5gohCG4m4QnhOh7qlspACe4YaKTJqlwqyjMaNDwtYx1ZeUihFxmiO3FH1EA7xDrMam4c10ARYxxIDAYFF4lHWJFinjEngCu0UqQeo2h50CDTEmjobCxozACOY0LEbysnzsrGRbhENkUFAAbrZgmFigFKtViqkwKNUpTZNFYlicewSFsSf1BhSGKJfBRhHNviZGrsxEd1mwAI6ecS8GLtTz2AKnVKaJisWGvEAAXSIJBCVFgAGYACzcHEQblXQxmEAAORibEczjuIAAvkA'

const link = 'underline underline-offset-4 hover:opacity-70 transition-opacity'

export default function TalosCare() {
  const container = useRef<HTMLDivElement>(null)
  const { theme, toggle } = useTheme()
  const c = T[theme]
  const tr = 'transition-colors duration-300'
  const brand = theme === 'dark' ? TALOS_BRAND : TALOS_BRAND_LIGHT

  useGSAP(() => {
    ScrollTrigger.getAll().forEach(t => t.kill())
    // Arrived via the cinematic route transition? Hold the entrance until the veil lifts.
    const td = typeof window !== 'undefined' && window.__ptActive ? 0.75 : 0
    const reduced = typeof window !== 'undefined'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      gsap.set(['.project-hero-title span', '.project-fade-in', '.section-block'], { clearProps: 'transform,opacity' })
      return
    }
    gsap.fromTo('.project-hero-title span',
      { yPercent: 110 },
      { yPercent: 0, duration: 1.2, stagger: 0.04, ease: 'power4.out', delay: td + 0.1 }
    )
    gsap.fromTo('.project-fade-in',
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out', delay: td + 0.5 }
    )
    gsap.utils.toArray<HTMLElement>('.section-block').forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 82%' } }
      )
    })
  }, { scope: container })

  return (
    <main
      ref={container}
      className={`min-h-screen overflow-x-hidden ${tr}`}
      style={{ background: c.bg, color: c.text, '--accent-hover': c.accentText, '--brand-hover': brand.secondary } as React.CSSProperties}
    >
      <SkipLink />
      <h1 className="sr-only">Talos Care — conversational AI medical pre-screening agent. Case study by Garv Malik.</h1>
      <SiteNav c={c} projectName="Talos Care" />
      <ThemeToggle theme={theme} toggle={toggle} c={c} />

      {/* ── HERO ── */}
      <section
        id="main-content"
        className={`relative min-h-[70vh] flex flex-col justify-end px-6 md:px-16 pb-16 pt-28 border-b overflow-hidden ${tr}`}
        style={{ borderColor: c.border, background: theme === 'dark' ? brand.bg : c.bg }}
        aria-label="Talos Care — project hero"
      >
        {/* Radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse at 25% 55%, ${brand.glow} 0%, transparent 65%)` }}
          aria-hidden="true"
        />

        {/* Decorative ECG / heartbeat line — visual nod to health/clinical context */}
        <div className="hidden md:block absolute right-16 top-28 pointer-events-none opacity-25 z-0" aria-hidden="true">
          <svg width="280" height="80" viewBox="0 0 280 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polyline
              points="0,40 30,40 45,40 55,10 65,70 75,20 85,55 95,40 130,40 160,40 175,40 185,15 195,65 205,25 215,50 225,40 280,40"
              stroke={brand.secondary}
              strokeWidth="1.8"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="project-fade-in mb-8 relative z-10">
          <BackButton c={c} />
        </div>

        {/* Course label */}
        <p
          className="project-fade-in mb-4 relative z-10 text-[9px] uppercase font-mono tracking-[0.3em]"
          style={{ color: brand.secondary }}
        >
          HTI.560 Conversational AI · Tampere University
        </p>

        <div className="overflow-hidden mb-1 relative z-10">
          <div className="project-hero-title flex flex-wrap" aria-hidden="true">
            {'TALOS'.split('').map((char, i) => (
              <span key={i} className="inline-block text-[18vw] md:text-[11vw] font-black uppercase leading-[0.85] tracking-tighter"
                style={{ color: brand.primary }}>{char}</span>
            ))}
          </div>
        </div>
        <div className="overflow-hidden mb-8 relative z-10">
          <div className="project-hero-title flex flex-wrap" aria-hidden="true">
            {'CARE'.split('').map((char, i) => (
              <span key={i} className="inline-block text-[18vw] md:text-[11vw] font-black uppercase leading-[0.85] tracking-tighter"
                style={{ color: c.text }}>{char}</span>
            ))}
          </div>
        </div>

        <p
          className="project-fade-in font-mono text-sm max-w-xl leading-relaxed mb-6 relative z-10"
          style={{ color: c.textMuted }}
        >
          <span style={{ color: c.text }}>Some symptoms are hard to say out loud.</span> Talos is a chat and voice assistant that asks sensitive health questions before the appointment. The patient reads and approves a summary, then shows it to the doctor as a QR code.
        </p>
        <div className="project-fade-in flex flex-wrap gap-2 mb-8 relative z-10">
          {['Conversational UX', 'Voice Design', 'AI Integration', 'Accessibility', 'Figma', 'JavaScript'].map(tag => (
            <Tag key={tag} label={tag} c={c} />
          ))}
        </div>

        {/* Live app CTA */}
        <div className="project-fade-in flex flex-wrap gap-3 relative z-10">
          <a
            href="https://garvmalik.github.io/talos-app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-5 py-2.5 text-[10px] font-mono uppercase tracking-[0.2em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 rounded-sm"
            style={{ background: brand.primary, color: '#fff' }}
            aria-label="Open Talos Care live app"
          >
            View Live App ↗
          </a>
          <a
            href="https://github.com/GarvMalik/talos-app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-5 py-2.5 border text-[10px] font-mono uppercase tracking-[0.2em] hover-brand hover-brand-border transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 rounded-sm"
            style={{ borderColor: c.border, color: c.textMuted }}
            aria-label="View source code on GitHub"
          >
            GitHub →
          </a>
        </div>
        <p className="project-fade-in font-mono text-xs leading-relaxed max-w-xl mt-5 relative z-10" style={{ color: c.textMuted }}>
          The AI chat needs a free Groq key, which I don&apos;t publish. No key? <a href={SAMPLE_SUMMARY} target="_blank" rel="noopener noreferrer" className={link} style={{ color: brand.secondary }}>Open a sample of what the doctor sees</a>, or <a href="mailto:thegarvmalik@gmail.com" className={link} style={{ color: brand.secondary }}>ask me for a walkthrough</a>.
        </p>
      </section>

      {/* ── META ── */}
      <section className={`grid grid-cols-2 md:grid-cols-4 border-b ${tr}`} style={{ borderColor: c.border }}>
        {[
          { label: 'Role',     value: 'UX engineer & system architect' },
          { label: 'Team',     value: 'Four students, with Harshith Arava, Vishakha Thakur and Donya Davoodi' },
          { label: 'Course',   value: 'HTI.560 Conversational AI · Jan – May 2026' },
          { label: 'Tools',    value: 'Figma · JavaScript · Groq API · Web Speech API' },
        ].map((s, i) => (
          <div key={s.label} className={`px-6 md:px-12 ${tr} ${i % 2 === 0 ? 'border-r' : ''} ${i === 1 ? 'md:border-r' : ''}`}
            style={{ borderColor: c.border }}>
            <Stat label={s.label} value={s.value} c={c} />
          </div>
        ))}
      </section>

      {/* ── AT A GLANCE ── */}
      <Glance c={c} accent={brand.secondary} items={[
        { label: 'Problem', text: 'Patients hold back details about mental health, substance use or sex because they fear being judged. A short appointment leaves little time to build trust.' },
        { label: 'My part', text: 'The system architecture, the AI integration, the prompts that shape the conversation, and deployment. After the course I kept building: QR handoff, ten languages and an accessibility pass.' },
        { label: 'Result',  text: 'A working web app, demonstrated live to the course staff. It has not been tested with patients yet, and that is the next step.' },
      ]} />

      {/* ── APP SCREENS ── */}
      <div className={`border-b px-6 md:px-16 pt-12 pb-14 ${tr}`} style={{ borderColor: c.border }}>
        <p className="font-mono text-xs mb-6" style={{ color: c.textMuted }}>
          Screens from the working app. Scroll sideways, click to enlarge.
        </p>
        <ScreenStrip c={c} width={190} height={412} screens={[
          { src: '/talos/home.png',              label: 'Home' },
          { src: '/talos/chat-welcome.png',      label: 'First question' },
          { src: '/talos/chat-conversation.png', label: 'End of the chat' },
          { src: '/talos/voice-listening.png',   label: 'Voice mode' },
          { src: '/talos/chat-summary.png',      label: 'Review the summary' },
          { src: '/talos/qr-handoff.jpg',        label: 'Show the doctor' },
          { src: '/talos/emergency.png',         label: 'Emergency contacts' },
          { src: '/talos/settings.png',          label: 'Settings' },
        ]} />
      </div>

      <div className="px-6 md:px-16 py-20 max-w-7xl mx-auto space-y-28">

        {/* ── THE PROBLEM ── */}
        <div className="section-block">
          <SectionHeading num="01" title="The Problem" c={c} />
          <div className="grid md:grid-cols-2 gap-10 md:gap-16">
            <p className="text-xl md:text-2xl font-black uppercase leading-tight tracking-tight" style={{ color: c.text }}>
              People leave things out when they talk to a doctor. Often the reason is shame.
            </p>
            <div className="space-y-4 font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
              <p>
                People already tell AI tools things they find hard to say, and{' '}
                <a href="https://doi.org/10.1136/bmj.s124" target="_blank" rel="noopener noreferrer" className={link} style={{ color: brand.secondary }}>an editorial in The BMJ</a>{' '}
                argues that clinicians need to adapt.
              </p>
              <p>
                We asked whether an assistant could collect those details before the appointment, without judging, without diagnosing, and with the patient in control of what the doctor sees.
              </p>
            </div>
          </div>
        </div>

        {/* ── DECISIONS ── */}
        <div className="section-block">
          <SectionHeading num="02" title="Four Decisions That Shaped It" c={c} />
          <div className="space-y-20 md:space-y-24">

            <Decision c={c} title="Acknowledge the answer. Don’t perform sympathy."
              media={<PhoneShot c={c} src="/talos/voice-listening.png" width={658} height={1434}
                alt="Talos voice mode. Talos says: Thanks for sharing. How long have you been experiencing this decrease in appetite?"
                caption="Voice mode: a short acknowledgement, then the next question." />}>
              <p>
                In <a href="https://doi.org/10.1145/3613904.3641913" target="_blank" rel="noopener noreferrer" className={link} style={{ color: brand.secondary }}>a CHI 2024 study with 33 clinic patients</a>, an AI chatbot sometimes used so much empathetic language that it seemed insincere.
              </p>
              <p>
                So Talos keeps it short. It says &ldquo;I understand&rdquo; or &ldquo;Thanks for sharing&rdquo;, and moves on. It doesn&apos;t claim feelings it can&apos;t have.
              </p>
            </Decision>

            <Decision c={c} flip title="Never force a yes or a no."
              media={<PhoneShot c={c} src="/talos/chat-welcome.png" width={658} height={1434}
                alt="First chat screen with suggested answers Anxiety, Feeling down, Sleep issues and Stress, and the buttons Prefer not to answer and Skip this question"
                caption="Suggested answers above, two ways out below." />}>
              <p>
                &ldquo;I guess… maybe?&rdquo; is a normal answer to a health question. Every question comes with two to four suggested answers and a text field, so nobody has to find the right words first.
              </p>
              <p>
                In the text chat, &ldquo;Prefer not to answer&rdquo; and &ldquo;Skip this question&rdquo; stay on screen the whole time. The first message also says that skipping is fine.
              </p>
            </Decision>

            <Decision c={c} title="Talos asks. It doesn’t diagnose."
              media={
                <figure>
                  <div className="border p-6 space-y-4" style={{ borderColor: c.border, background: c.cardBg }}>
                    {[
                      ['Single focus', 'Ask exactly ONE question at a time.'],
                      ['Zero diagnosis', 'Do not label conditions. Focus on symptoms, feelings, and intensity.'],
                      ['Crisis safety', 'If self-harm is mentioned, provide emergency contacts immediately, then continue.'],
                      ['Handling refusals', 'If they skip, say “No problem, let’s move on” and ask the next point.'],
                    ].map(([k, v]) => (
                      <div key={k} className="border-l-2 pl-4" style={{ borderColor: brand.secondary }}>
                        <p className="font-mono text-[11px] uppercase tracking-widest mb-1" style={{ color: brand.secondary }}>{k}</p>
                        <p className="font-mono text-sm leading-relaxed" style={{ color: c.text }}>{v}</p>
                      </div>
                    ))}
                  </div>
                  <figcaption className="font-mono text-[11px] leading-relaxed mt-3" style={{ color: c.textMuted }}>Four of the rules in the prompt that runs the live app.</figcaption>
                </figure>
              }>
              <p>
                The hardest part was the line between collecting information and giving medical advice. I wrote that line into the prompt as rules, and revised them many times while we built the chat.
              </p>
              <p>
                Complex medical questions are passed back to the professional. Emergency numbers have their own screen, one tap from home.
              </p>
            </Decision>

            <Decision c={c} flip title="Nobody knows their doctor’s email."
              media={<PhoneShot c={c} src="/talos/qr-handoff.jpg" width={786} height={1713}
                alt="Handoff screen titled Show This To Your Doctor, with a QR code and options to share a link, copy it or download a PDF"
                caption="The handoff screen, with sample data." />}>
              <p>
                Our plan was to email the summary to the doctor. Then we asked a simple question: which patient knows that address? So I replaced email with a QR code that the doctor scans at the appointment.
              </p>
              <p>
                The whole summary is packed into the link, in a part of the address that browsers never send to a server. The handoff uploads nothing.
              </p>
              <p>
                <a href={SAMPLE_SUMMARY} target="_blank" rel="noopener noreferrer" className={link} style={{ color: brand.secondary }}>Open the doctor&apos;s view with sample data ↗</a>
              </p>
            </Decision>

            <Figure c={c} src="/talos/doctor-view.jpg" width={1400} height={922}
              alt="The doctor's view: a one-page clinical document titled Stress-Related Sleep Problems, with patient ID, age, medications and five short notes"
              caption="What the doctor sees after scanning: one page, ready to print. Sample data." />
          </div>
        </div>

        {/* ── UNDER THE HOOD ── */}
        <div className="section-block">
          <SectionHeading num="03" title="Under the Hood" c={c} />
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { t: 'Conversation', d: 'Llama 4 Scout on Groq asks 15 to 20 questions. It replies in a fixed JSON format, so each answer also brings the buttons for the next question.' },
              { t: 'Voice',        d: 'Whisper turns speech into text, and ElevenLabs or the browser’s own voice reads replies aloud. Listening stops by itself after about two seconds of silence.' },
              { t: 'Privacy',      d: 'There is no database. Summaries stay in the browser and are deleted after 30 days. Chat text and recordings do go to Groq, and spoken replies to ElevenLabs if that voice is on.' },
            ].map(x => (
              <Card key={x.t} c={c} accentBorder={brand.primary}>
                <h3 className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: brand.secondary, fontFamily: 'inherit', fontWeight: 800 }}>{x.t}</h3>
                <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>{x.d}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* ── WHO DID WHAT ── */}
        <div className="section-block">
          <SectionHeading num="04" title="Who Did What" c={c} />
          <div className="grid md:grid-cols-2 gap-10 md:gap-16">
            <div>
              <h3 className="text-xl font-black uppercase tracking-tight mb-4" style={{ color: c.text, fontFamily: 'inherit', fontWeight: 800 }}>Me</h3>
              <ul className="space-y-3 font-mono text-sm leading-relaxed list-disc pl-5" style={{ color: c.textMuted }}>
                <li>In the course: system architecture, AI integration, prompt design and deployment.</li>
                <li>After the course: the QR handoff, the interface in ten languages, an optional intake form, automatic deletion after 30 days, and an accessibility pass.</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-black uppercase tracking-tight mb-4" style={{ color: c.text, fontFamily: 'inherit', fontWeight: 800 }}>The team</h3>
              <ul className="space-y-3 font-mono text-sm leading-relaxed list-disc pl-5" style={{ color: c.textMuted }}>
                <li>Harshith Arava: front-end development and responsive styling.</li>
                <li>Vishakha Thakur: voice output and error recovery.</li>
                <li>Donya Davoodi: local storage, privacy and evaluation measures.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ── LIMITS & NEXT ── */}
        <div className="section-block">
          <SectionHeading num="05" title="What It Doesn’t Prove Yet" c={c} />
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { t: 'No patient testing', d: 'We don’t know yet whether people really share more with Talos. The next step is to compare it with a standard intake form and measure how easy it feels to open up.' },
              { t: 'Skipping by voice',  d: 'Voice mode has no visible skip button. The patient has to say it, which is the wrong moment to ask for extra effort.' },
              { t: 'Outside services',   d: 'The AI runs on a third-party service. A real clinic would need a data-processing agreement, or a model that runs on its own systems.' },
            ].map(x => (
              <Card key={x.t} c={c} accentBorder={brand.primary}>
                <h3 className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: brand.secondary, fontFamily: 'inherit', fontWeight: 800 }}>{x.t}</h3>
                <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>{x.d}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* ── LEARNED ── */}
        <div className="section-block border-t pt-14" style={{ borderColor: c.border }}>
          <SectionHeading num="06" title="What I Learned" c={c} />
          <div className="max-w-2xl space-y-4 font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
            <p>
              Writing a prompt is interaction design. Getting safe, predictable, one-question-at-a-time dialogue took weeks of small changes, not one good paragraph.
            </p>
            <p>
              I now design the unhappy path as carefully as the happy one. When the user may be anxious or in pain, an error message or a loading state is part of the care.
            </p>
          </div>
        </div>

        <ProjectNav
          prev={{ label: 'Noise Study', href: '/projects/noise-experiment' }}
          next={{ label: 'EEG ADHD Thesis', href: '/projects/eeg-adhd' }}
          c={c}
        />
      </div>
    </main>
  )
}
