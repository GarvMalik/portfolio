"use client"
import { useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  useTheme, T,
  ThemeToggle, SiteNav, BackButton, ProjectNav,
  Stat, SectionHeading, Card, Tag, SkipLink,
  Glance, PhoneShot, Figure,
} from '../_shared'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

// Brand tokens — defined outside component to avoid recreation on every render
const MYTOWN_BRAND = {
  primary:   '#FF844B',
  secondary: '#55A6EC',
  tertiary:  '#28285F',
  bg:        '#0d1318',
  glow:      'rgba(255,132,75,0.15)',
}

// Light-theme variant — same hues, darkened for contrast on the cream background
const MYTOWN_BRAND_LIGHT = {
  primary: '#934720',
  secondary: '#3a71a0',
  tertiary: '#1b1b41',
  bg: '#0d1318',
  glow: 'rgba(255,132,75,0.15)',
}

export default function MyTownPage() {
  const container = useRef<HTMLDivElement>(null)
  const { theme, toggle } = useTheme()
  const c = T[theme]
  const tr = 'transition-colors duration-300'

  const brand = theme === 'dark' ? MYTOWN_BRAND : MYTOWN_BRAND_LIGHT

  useGSAP(() => {
    const reduced = typeof window !== 'undefined'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      gsap.set(['.project-hero-title span', '.project-fade-in', '.section-block'], { clearProps: 'transform,opacity' })
      return
    }
    gsap.fromTo('.project-hero-title span',
      { yPercent: 110 },
      { yPercent: 0, duration: 1.2, stagger: 0.04, ease: 'power4.out', delay: 0.1 }
    )
    gsap.fromTo('.project-fade-in',
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out', delay: 0.5 }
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
      className={`min-h-screen overflow-x-hidden selection:text-black ${tr}`}
      style={{ background: c.bg, color: c.text, '--accent-hover': c.accentText } as React.CSSProperties}
    >
      <SkipLink />
      <h1 className="sr-only">MyTown Relocation — service design for international students in Finland. Case study by Garv Malik.</h1>
      <SiteNav c={c} projectName="MyTown" />
      <ThemeToggle theme={theme} toggle={toggle} c={c} />

      {/* ── HERO ── */}
      <section
        id="main-content"
        className={`relative min-h-[70vh] flex flex-col justify-end px-6 md:px-16 pb-16 pt-28 border-b overflow-hidden ${tr}`}
        style={{ borderColor: c.border, background: theme === 'dark' ? brand.bg : c.bg }}
        aria-label="MyTown — project hero"
      >
        <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at 20% 60%, ${brand.glow} 0%, transparent 65%)` }} aria-hidden="true" />

        <div className="project-fade-in mb-8 relative z-10">
          <BackButton c={c} />
        </div>

        {/* Real MyTown logo */}
        <div className="project-fade-in mb-6 relative z-10">
          <Image
            src="/mytown-logo.png"
            alt="MyTown"
            width={160}
            height={100}
            className="h-16 w-auto"
            style={{ filter: theme === 'dark' ? 'brightness(1)' : 'none' }}
          />
        </div>

        <div className="overflow-hidden mb-2 relative z-10">
          <div className="project-hero-title flex flex-wrap" aria-hidden="true">
            {'MYTOWN'.split('').map((char, i) => (
              <span key={i} className="inline-block text-[14vw] md:text-[11vw] font-black uppercase leading-[0.85] tracking-tighter" style={{ color: brand.secondary }}>{char}</span>
            ))}
          </div>
        </div>
        <div className="overflow-hidden mb-8 relative z-10">
          <div className="project-hero-title flex flex-wrap" aria-hidden="true">
            {'RELOCATION'.split('').map((char, i) => (
              <span key={i} className="inline-block text-[7vw] md:text-[5.5vw] font-black uppercase leading-[0.9] tracking-tighter" style={{ color: brand.primary }}>{char}</span>
            ))}
          </div>
        </div>

        <p className="project-fade-in font-mono text-sm max-w-xl leading-relaxed mb-6 relative z-10" style={{ color: c.textMuted }}>
          <span style={{ color: c.text }}>You&apos;ve just moved to Finland. What do you do first?</span> MyTown is an app concept that turns an international student&apos;s first weeks into one ordered checklist, with local events and a support hub.
        </p>
        <div className="project-fade-in flex flex-wrap gap-2 relative z-10">
          {['Product Design', 'Service Concept', 'Figma', 'UX Research', 'Co-creation'].map(tag => (
            <Tag key={tag} label={tag} c={c} />
          ))}
        </div>
      </section>

      {/* ── META ── */}
      <section className={`grid grid-cols-2 md:grid-cols-4 border-b ${tr}`} style={{ borderColor: c.border }}>
        {[
          { label: 'Role',     value: 'UI/UX designer' },
          { label: 'Type',     value: 'Group project in service design, Tampere University' },
          { label: 'Methods',  value: 'Interviews, co-creation workshop, affinity mapping, journey map' },
          { label: 'Tools',    value: 'Figma, Whiteboard' },
        ].map((s, i) => (
          <div key={s.label} className={`px-6 md:px-12 ${tr} ${i % 2 === 0 ? 'border-r' : ''} ${i === 1 ? 'md:border-r' : ''}`} style={{ borderColor: c.border }}>
            <Stat label={s.label} value={s.value} c={c} />
          </div>
        ))}
      </section>

      {/* ── AT A GLANCE ── */}
      <Glance c={c} accent={brand.primary} items={[
        { label: 'Problem', text: 'New international students have to register, open a bank account, get a SIM card and find their way around, all at once. The information exists, but nobody tells them the order.' },
        { label: 'My part', text: 'I ran the co-creation workshop with a teammate, analysed the results, designed screens in Figma with the team, and developed the design system.' },
        { label: 'Result',  text: 'A high-fidelity Figma prototype, reviewed with a heuristic evaluation and a cognitive walkthrough. It is a concept, so it has not been launched or tested with students.' },
      ]} />

      {/* ── WISH → SCREEN ── */}
      <section className={`border-b px-6 md:px-16 pt-14 pb-16 ${tr}`} style={{ borderColor: c.border }} aria-labelledby="wishes">
        <h2 id="wishes" className="text-xl md:text-2xl font-black uppercase leading-tight tracking-tight mb-3" style={{ color: c.text, fontFamily: 'inherit', fontWeight: 800 }}>
          What students wished for, and what we designed
        </h2>
        <p className="font-mono text-sm leading-relaxed max-w-2xl mb-10" style={{ color: c.textMuted }}>
          The quotes are notes from our workshop. The screens are from the Figma prototype. Click one to enlarge it.
        </p>
        <div className="flex gap-8 overflow-x-auto snap-x pb-2 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-y-14 sm:overflow-visible">
          {[
            { q: 'a checklist for important things to do before and after you arrive', d: 'A first-week checklist on the home screen, so the first question is already answered.', src: 'home', alt: 'MyTown home screen with a First Week Checklist: get a SIM card, register at DVV, get the Poliisi card, get your public transport card', cap: 'Home' },
            { q: 'A step by step guide for getting your documents in order', d: 'One guide per task, with steps to tick off and the documents you may need.', src: 'sim', alt: 'Get a SIM card guide with numbered steps: choose your operator, pick prepaid or subscription, buy and activate your SIM', cap: 'Step-by-step guide' },
            { q: 'Encouraging content to participate in events and meet new people', d: 'Events from the university and student groups in one list, with filters.', src: 'events', alt: 'Events screen listing university and student group events with organiser and date', cap: 'Events' },
            { q: 'some kind of open faq thread section', d: 'A support hub with common questions answered and sorted by topic.', src: 'support', alt: 'Support hub with frequently asked questions sorted into registration, housing, banking, transport and academic topics', cap: 'Support hub' },
          ].map(x => (
            <div key={x.src} className="flex flex-col flex-shrink-0 w-[240px] snap-start sm:w-auto">
              <blockquote className="border-l-2 pl-4 mb-4 font-mono text-sm leading-relaxed min-h-[92px]" style={{ borderColor: brand.primary, color: c.text }}>
                &ldquo;{x.q}&rdquo;
              </blockquote>
              <p className="font-mono text-sm leading-relaxed mb-6 min-h-[92px]" style={{ color: c.textMuted }}>{x.d}</p>
              <PhoneShot c={c} src={`/mytown/${x.src}.jpg`} width={720} height={1690} alt={x.alt} caption={x.cap} />
            </div>
          ))}
        </div>
      </section>

      <div className="px-6 md:px-16 py-20 max-w-7xl mx-auto space-y-28">

        {/* ── PROBLEM ── */}
        <div className="section-block">
          <SectionHeading num="01" title="The Problem" c={c} />
          <div className="grid md:grid-cols-2 gap-10 md:gap-16">
            <p className="text-xl md:text-2xl font-black uppercase leading-tight tracking-tight" style={{ color: c.text }}>
              Students didn&apos;t lack information. They lacked an order to do things in.
            </p>
            <div className="space-y-4 font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
              <p>
                The answers were spread across university websites, emails, group chats and word of mouth. Students leaned on friends and tutors, or learned by trial and error.
              </p>
              <p>
                Our journey map showed stress peaking on arrival, when official tasks such as registering with the population office (DVV) and opening a bank account pile up.
              </p>
            </div>
          </div>
        </div>

        {/* ── RESEARCH ── */}
        <div className="section-block">
          <SectionHeading num="02" title="What Students Told Us" c={c} />
          <p className="font-mono text-sm leading-relaxed max-w-2xl mb-10" style={{ color: c.textMuted }}>
            The team interviewed EU and non-EU students. Then a teammate and I ran a co-creation workshop with four students who had recently arrived, three in the room and one online. They wrote down what was hard, what worked and what they wished they&apos;d had, and we grouped the notes together.
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
              'Opening up a bank account required a lot of information',
              'Street & building signs, names, everything was in Finnish, no English at all',
              'Everything is unfamiliar',
              'No friends to hang out with',
            ].map(q => (
              <blockquote key={q} className="border-l-2 pl-4 py-1" style={{ borderColor: brand.primary }}>
                <p className="font-mono text-sm leading-relaxed" style={{ color: c.text }}>&ldquo;{q}&rdquo;</p>
              </blockquote>
            ))}
          </div>
          <Figure c={c} src="/mytown/workshop.jpg" width={2200} height={1335}
            alt="Workshop board titled What I wish I had, with blue notes in four columns, one per student. Notes ask for a checklist, a step-by-step guide for documents, an event calendar, maps and a FAQ thread."
            caption="The workshop board: “What I wish I had”, one column per student. Click to read the notes." />
        </div>

        {/* ── WHAT WE LEFT OUT ── */}
        <div className="section-block">
          <SectionHeading num="03" title="What We Chose Not to Build" c={c} />
          <div className="grid md:grid-cols-2 gap-10 md:gap-16">
            <p className="text-xl md:text-2xl font-black uppercase leading-tight tracking-tight" style={{ color: c.text }}>
              No new map app. No new chat app.
            </p>
            <div className="space-y-4 font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
              <p>
                Students kept mentioning Google Maps and Telegram. When we asked why, the reason wasn&apos;t the tools. It was trust: a friend had recommended them.
              </p>
              <p>
                So MyTown adds guidance around the services people already use, and doesn&apos;t try to replace them.
              </p>
            </div>
          </div>
        </div>

        {/* ── STRUCTURE ── */}
        <div className="section-block">
          <SectionHeading num="04" title="Sketch to Structure" c={c} />
          <p className="font-mono text-sm leading-relaxed max-w-2xl mb-10" style={{ color: c.textMuted }}>
            We settled the structure before the visuals. Hand-drawn wireframes helped us work out the order of content, and the sitemap kept navigation to a few clear areas: discover, student life and events, and the support hub.
          </p>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <Figure c={c} src="/mytown/wireframes.jpg" width={1550} height={1042}
              alt="Hand-drawn wireframes of the events list, the events list filtered by university, and the filter screen"
              caption="Early events wireframes. The final events screen is at the top of this page." />
            <Figure c={c} src="/sitemap.png" width={1910} height={977}
              alt="Sitemap: landing page, home page, then Discover, Student Life and Events, and Support Hub with help, guides, FAQs and about us"
              caption="The sitemap." />
          </div>
        </div>

        {/* ── DESIGN SYSTEM ── */}
        <div className="section-block">
          <SectionHeading num="05" title="The Design System" c={c} />
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 mb-12">
            <p className="text-xl md:text-2xl font-black uppercase leading-tight tracking-tight" style={{ color: c.text }}>
              Several designers, one set of rules.
            </p>
            <div className="space-y-4 font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
              <p>
                I developed the design system so the group could design screens in parallel and still end up with one product. Colours are named by their job, such as <span style={{ color: c.text }}>color_text_primary</span>, not by hex value.
              </p>
              <p>
                Buttons, inputs, switches and checkboxes come with their states built in: default, focused, pressed, disabled and error. The typeface is Nunito, chosen because it is friendly and easy to read.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 items-start">
            <Figure c={c} src="/mytown/ds-colors.jpg" width={1800} height={2171} alt="Colour tokens: primary, secondary, tertiary, text, danger and success colours, and a grey palette" caption="Colour tokens" />
            <Figure c={c} src="/mytown/ds-buttons.jpg" width={1800} height={1800} alt="Button system with primary, secondary, outline, ghost and danger buttons in several sizes and states" caption="Buttons: types, sizes and states" />
            <Figure c={c} src="/mytown/ds-forms.jpg" width={1800} height={1024} alt="Form controls: outlined and filled inputs, switches, radio buttons and checkboxes in each state" caption="Form controls" />
          </div>
        </div>

        {/* ── CHECKING ── */}
        <div className="section-block">
          <SectionHeading num="06" title="Checking the Design" c={c} />
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { t: 'What we checked', d: 'We reviewed the prototype with a heuristic evaluation and a cognitive walkthrough. That led to a simpler onboarding flow and a clearer order in the first-week checklist.' },
              { t: 'What’s still open', d: 'Four workshop participants is a small group, and no student has tried the prototype. The first thing to test is whether a newly arrived student can finish one task, such as getting a SIM card, without asking a friend.' },
            ].map(x => (
              <Card key={x.t} c={c} accentBorder={brand.primary}>
                <h3 className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: brand.primary, fontFamily: 'inherit', fontWeight: 800 }}>{x.t}</h3>
                <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>{x.d}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* ── LEARNED ── */}
        <div className="section-block border-t pt-14" style={{ borderColor: c.border }}>
          <SectionHeading num="07" title="What I Learned" c={c} />
          <div className="max-w-2xl space-y-4 font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
            <p>
              I come from computer science, so I tend to jump to solutions. This project taught me to stay with the question longer.
            </p>
            <p>
              Asking &ldquo;why Telegram?&rdquo; once more than felt necessary is what saved us from building something nobody needed.
            </p>
          </div>
        </div>

        <ProjectNav
          prev={{ label: 'CityLoop', href: '/projects/cityloop' }}
          next={{ label: 'PlayPal',  href: '/projects/playpal'  }}
          c={c}
        />
      </div>
    </main>
  )
}
