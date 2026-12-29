"use client"
import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  useTheme, T,
  ThemeToggle, SiteNav, BackButton, ProjectNav,
  Stat, SectionHeading, ProcessStep, Card, Tag, SkipLink, ScreenStrip, Figure,
  Glance, Decision, PhoneShot,
} from '../_shared'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

// Valo brand tokens (from the app's tokens.css). Fjord blue is the interaction
// accent; amber is reserved for sunlight, exactly as in the product.
const VALO_BRAND = {
  primary: '#8CC3CF',   // fjord, dark-mode value
  sun:     '#E2A33D',   // sunlight amber
  ink:     '#EBE8E1',
  bg:      '#0c0f0e',
  glow:    'rgba(226,163,61,0.16)',
}
// Light theme: darker variants that keep ≥ 4.5:1 on the cream page background
const VALO_BRAND_LIGHT = {
  primary: '#22505D',
  sun:     '#8A5A12',
  ink:     '#1B1E1D',
  bg:      '#0c0f0e',
  glow:    'rgba(226,163,61,0.16)',
}

// The seven light phases that drive Valo's day timeline, night → day → night
const PHASES = [
  { w: 227, c: '#1d2131' }, { w: 68, c: '#2d3352' }, { w: 68, c: '#414a7a' },
  { w: 68, c: '#7c8bbf' }, { w: 68, c: '#4b62a3' }, { w: 182, c: '#e5b052' },
  { w: 318, c: '#efe6d0' }, { w: 182, c: '#e5b052' }, { w: 68, c: '#4b62a3' },
  { w: 68, c: '#7c8bbf' }, { w: 68, c: '#414a7a' }, { w: 68, c: '#2d3352' },
  { w: 227, c: '#1d2131' },
]

// The app's labels for how certain a value is
const PROVENANCE = [
  { l: 'Calculated',     bg: '#e6e2f3', fg: '#3b3466', d: 'Exact astronomy for a flat, open horizon.' },
  { l: 'Forecast',       bg: '#dcebef', fg: '#22505d', d: 'A weather model’s prediction. It can change.' },
  { l: 'Estimate',       bg: '#dcebef', fg: '#22505d', i: true, d: 'From elevation data: hills, but not trees or buildings.' },
  { l: 'Interpretation', bg: '#f3e5cc', fg: '#6b4510', d: 'Valo’s reading of the data. A suggestion.' },
  { l: 'Your setting',   bg: '#e4e8e1', fg: '#2f3a2c', d: 'Something you chose, like your camera direction.' },
]
const ProvenanceTag = ({ t }: { t: (typeof PROVENANCE)[number] }) => (
  <span className="inline-block px-2 py-1 text-[11px] font-semibold" style={{ background: t.bg, color: t.fg, borderRadius: 2, fontStyle: t.i ? 'italic' : 'normal' }}>{t.l}</span>
)

export default function Valo() {
  const container = useRef<HTMLDivElement>(null)
  const { theme, toggle } = useTheme()
  const c = T[theme]
  const tr = 'transition-colors duration-300'
  const brand = theme === 'dark' ? VALO_BRAND : VALO_BRAND_LIGHT

  useGSAP(() => {
    ScrollTrigger.getAll().forEach(t => t.kill())
    const td = typeof window !== 'undefined' && window.__ptActive ? 0.75 : 0
    const reduced = typeof window !== 'undefined'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      gsap.set(['.project-hero-title span', '.project-fade-in', '.section-block'], { clearProps: 'all' })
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
      style={{ background: c.bg, color: c.text, '--accent-hover': c.accentText, '--brand-hover': brand.primary } as React.CSSProperties}
    >
      <SkipLink />
      <h1 className="sr-only">Valo — light and weather planning for photographers. Case study by Garv Malik.</h1>
      <SiteNav c={c} projectName="Valo" />
      <ThemeToggle theme={theme} toggle={toggle} c={c} />

      {/* ── HERO ── */}
      <section
        id="main-content"
        className={`relative min-h-[70vh] flex flex-col justify-end px-6 md:px-16 pb-16 pt-28 border-b overflow-hidden ${tr}`}
        style={{ borderColor: c.border, background: theme === 'dark' ? brand.bg : c.bg }}
        aria-label="Valo — project hero"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse at 78% 30%, ${brand.glow} 0%, transparent 60%)` }}
          aria-hidden="true"
        />

        {/* Decorative half sun on a horizon — Valo's mark */}
        <div className="hidden md:block absolute right-16 top-28 pointer-events-none opacity-60 z-0" aria-hidden="true">
          <svg width="200" height="120" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 90 A60 60 0 0 1 160 90 Z" fill={VALO_BRAND.sun} opacity="0.85" />
            <line x1="10" y1="92" x2="190" y2="92" stroke={brand.ink} strokeWidth="6" strokeLinecap="round" />
            <line x1="40" y1="110" x2="150" y2="110" stroke={brand.ink} strokeWidth="5" strokeLinecap="round" opacity="0.55" />
          </svg>
        </div>

        <div className="project-fade-in mb-8 relative z-10">
          <BackButton c={c} />
        </div>

        <p className="project-fade-in mb-4 relative z-10 text-[9px] uppercase font-mono tracking-[0.3em]" style={{ color: brand.primary }}>
          Personal project · Designed and directed by me · Built with AI tools
        </p>

        <div className="overflow-hidden mb-8 relative z-10">
          <div className="project-hero-title flex flex-wrap" aria-hidden="true">
            {'VALO'.split('').map((char, i) => (
              <span key={i} className="inline-block text-[22vw] md:text-[13vw] font-black uppercase leading-[0.85] tracking-tighter"
                style={{ color: i === 0 ? brand.sun : c.text }}>{char}</span>
            ))}
          </div>
        </div>

        <p className="project-fade-in font-mono text-sm max-w-xl leading-relaxed mb-6 relative z-10" style={{ color: c.textMuted }}>
          <span style={{ color: c.text }}>When will the light be right?</span> Valo puts the sun, moon and stars next to the forecast sky, and explains what that means for your kind of photography, without hiding the data behind a score. <em>Valo</em> is Finnish for &ldquo;light&rdquo;.
        </p>
        <div className="project-fade-in flex flex-wrap gap-2 mb-8 relative z-10">
          {['Product Design', 'UX Research', 'Design System', 'Accessibility', 'AI-assisted build'].map(tag => (
            <Tag key={tag} label={tag} c={c} />
          ))}
        </div>

        <div className="project-fade-in flex flex-wrap gap-3 relative z-10">
          <a
            href="https://valo.garv-malik.workers.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-5 py-2.5 text-[10px] font-mono uppercase tracking-[0.2em] transition-opacity duration-200 hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 rounded-sm"
            style={{ background: brand.primary, color: theme === 'dark' ? '#0c0f0e' : '#fff' }}
            aria-label="Open the Valo live app (opens in a new tab)"
          >
            View Live App ↗
          </a>
          <a
            href="https://github.com/GarvMalik/Valo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-5 py-2.5 border text-[10px] font-mono uppercase tracking-[0.2em] hover-brand hover-brand-border transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 rounded-sm"
            style={{ borderColor: c.border, color: c.textMuted }}
            aria-label="View Valo source code on GitHub (opens in a new tab)"
          >
            GitHub →
          </a>
          <a
            href="https://www.figma.com/design/nEayVKui7mi2kyMDu7CS86/Valo-Design-System?node-id=0-1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-5 py-2.5 border text-[10px] font-mono uppercase tracking-[0.2em] hover-brand hover-brand-border transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 rounded-sm"
            style={{ borderColor: c.border, color: c.textMuted }}
            aria-label="Open the Valo design system in Figma (opens in a new tab)"
          >
            Figma →
          </a>
        </div>
      </section>

      {/* ── META ── */}
      <section className={`grid grid-cols-2 md:grid-cols-4 border-b ${tr}`} style={{ borderColor: c.border }}>
        {[
          { label: 'Role',     value: 'Solo: product design and direction' },
          { label: 'Developed', value: 'Dec 2026' },
          { label: 'Platform', value: 'Responsive web app · installable PWA' },
          { label: 'Tools',    value: 'Figma · Claude Code · React · MapLibre' },
        ].map((s, i) => (
          <div key={s.label} className={`px-6 md:px-12 ${tr} ${i % 2 === 0 ? 'border-r' : ''} ${i === 1 ? 'md:border-r' : ''}`}
            style={{ borderColor: c.border }}>
            <Stat label={s.label} value={s.value} c={c} />
          </div>
        ))}
      </section>

      {/* ── AT A GLANCE ── */}
      <Glance c={c} accent={brand.primary} items={[
        { label: 'Problem', text: 'Planning a photo shoot takes one app for the sun, one for the weather and one for the moon. The apps that combine them often reduce it all to a score that hides its reasons.' },
        { label: 'My part', text: 'The concept, the product requirements, every design decision and the direction of the build. AI tools, including Claude Code, wrote the code.' },
        { label: 'Result',  text: 'A live, installable web app that covers day and night, with no account. It is backed by 303 unit and integration tests and 102 browser tests.' },
      ]} />

      {/* ── COVER ── */}
      <div className={`border-b px-6 md:px-16 py-12 ${tr}`} style={{ borderColor: c.border }}>
        <div className="max-w-6xl mx-auto">
          <Figure
            src="/valo/cover.jpg"
            alt="Valo Design System cover: the Valo half-sun logo, the title, and a horizontal band of the seven light-phase colours from night through golden hour to day"
            caption="Cover of the Valo design system in Figma. The band is the day's light phases, the same colours that drive the app's timeline."
            width={1920} height={1080} c={c}
          />
        </div>
      </div>

      {/* ── APP SCREENS ── */}
      <div className={`border-b ${tr}`} style={{ borderColor: c.border }}>
        <div className="px-6 md:px-16 pt-12 pb-14 space-y-10">
          <div>
            <p className="text-[8px] uppercase font-mono tracking-[0.3em] mb-1" style={{ color: brand.primary }}>Desktop</p>
            <p className="font-mono text-[10px] mb-6" style={{ color: c.textFaint }}>
              Screens from the running app. Scroll sideways, click to enlarge.
            </p>
            <ScreenStrip c={c} width={400} height={281} screens={[
              { src: '/valo/day-light-desktop.jpg',        label: 'Day view — light' },
              { src: '/valo/day-dark-desktop.jpg',         label: 'Day view — dark' },
              { src: '/valo/map-light-desktop.jpg',        label: 'Map: sun and moon' },
              { src: '/valo/stars-dark-desktop.jpg',       label: 'Map: stars — dark' },
              { src: '/valo/stars-light-desktop.jpg',      label: 'Map: stars' },
              { src: '/valo/map-dark-desktop.jpg',         label: 'Map: sun and moon — dark' },
              { src: '/valo/outlook-light-desktop.jpg',    label: '10-day outlook' },
              { src: '/valo/dialog-light-desktop.jpg',     label: 'Place search' },
              { src: '/valo/onboarding-light-desktop.jpg', label: 'Onboarding' },
              { src: '/valo/settings-light-desktop.jpg',   label: 'Settings' },
            ]} />
          </div>
          <div>
            <p className="text-[8px] uppercase font-mono tracking-[0.3em] mb-6" style={{ color: brand.primary }}>Phone</p>
            <ScreenStrip c={c} width={175} height={379} screens={[
              { src: '/valo/day-light-mobile.jpg',      label: 'Day' },
              { src: '/valo/day-dark-mobile.jpg',       label: 'Day — dark' },
              { src: '/valo/map-light-mobile.jpg',      label: 'Map' },
              { src: '/valo/stars-dark-mobile.jpg',     label: 'Star map' },
              { src: '/valo/stars-panel-dark-mobile.jpg', label: 'Star trails' },
              { src: '/valo/outlook-light-mobile.jpg',  label: 'Outlook' },
              { src: '/valo/settings-light-mobile.jpg', label: 'Settings' },
            ]} />
          </div>
        </div>
      </div>

      <div className="px-6 md:px-16 py-20 max-w-7xl mx-auto space-y-28">

        {/* ── THE PROBLEM ── */}
        <div className="section-block">
          <SectionHeading num="01" title="The Problem" c={c} />
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <p className="text-xl md:text-2xl font-black uppercase leading-tight tracking-tight mb-5" style={{ color: c.text }}>
                Photographers juggle three apps, then trust a score that hides its reasoning.
              </p>
              <blockquote className="border-l-2 pl-4 mt-6" style={{ borderColor: brand.sun }}>
                <p className="font-mono text-sm italic" style={{ color: c.textMuted }}>
                  Overcast is bad news for a landscape and perfect for a portrait. There is no universal &ldquo;good weather&rdquo;.
                </p>
              </blockquote>
            </div>
            <div className="space-y-4">
              <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
                Planning a shoot usually means one app for sunrise and golden hour, another for the weather and a third for the moon. The tools that combine them tend to squeeze everything into a single &ldquo;photo score&rdquo;.
              </p>
              <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
                That score hides <em>why</em> a time is good, and it sounds more certain than any forecast can be. It also assumes everyone wants the same light. I wanted a tool that shows the evidence and lets the photographer decide.
              </p>
            </div>
          </div>
        </div>

        {/* ── PRINCIPLES ── */}
        <div className="section-block">
          <SectionHeading num="02" title="Design Principles" c={c} />
          <p className="font-mono text-sm leading-relaxed max-w-2xl mb-8" style={{ color: c.textMuted }}>
            These went into the product requirements before any screen was designed, and I used them to settle every argument later.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { t: 'Information first',            d: 'Everything a suggestion uses is visible on its own. Valo works fully with suggestions turned off.' },
              { t: 'No universal “good weather”', d: 'The reading depends on what you shoot. Nine photography profiles change how the same sky is interpreted.' },
              { t: 'Suggestions stay optional',    d: 'They sit below the data, can be hidden with one click, and never dominate the layout.' },
              { t: 'Honest about uncertainty',     d: 'Every value is labelled Calculated, Forecast, Estimate, Interpretation or Your setting.' },
              { t: 'Never make data up',           d: 'A missing value says why it is missing. Null is never drawn as zero.' },
              { t: 'Colour never works alone',     d: 'Phase bands have text labels, ratings use pips plus words, and cautions start with “Caution:”.' },
            ].map(p => (
              <Card key={p.t} c={c} accentBorder={brand.primary}>
                <div className="w-6 h-[2px] mb-4" style={{ background: brand.sun }} aria-hidden="true" />
                <p className="text-[9px] uppercase font-mono tracking-widest mb-2" style={{ color: brand.primary }}>{p.t}</p>
                <p className="font-mono text-xs leading-relaxed" style={{ color: c.textMuted }}>{p.d}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* ── DECISIONS ── */}
        <div className="section-block">
          <SectionHeading num="03" title="Four Decisions That Shaped It" c={c} />
          <div className="space-y-20 md:space-y-24">

            <Decision c={c} title="One time axis instead of three apps."
              media={<Figure c={c} src="/valo/day-light-desktop.jpg" width={1280} height={900}
                alt="Valo day view for Tampere: a timeline with light phases (night, nautical, golden, day), sun and moon elevation curves, cloud cover at three heights, precipitation, wind and temperature, with a marker at the current time"
                caption="Day view. Everything lines up under the same hour." />}>
              <p>
                Good light needs several things at once: a low sun, the right cloud, no rain. Switching between apps means holding all of that in your head.
              </p>
              <p>
                So light phases, sun and moon elevation, cloud at three heights, rain, wind and temperature share one timeline. You pick a time once and read down.
              </p>
            </Decision>

            <Decision c={c} flip title="Say how certain each number is."
              media={
                <figure>
                  <dl className="border p-6 space-y-4" style={{ borderColor: c.border, background: c.cardBg }}>
                    {PROVENANCE.map(t => (
                      <div key={t.l} className="grid sm:grid-cols-[8.5rem_1fr] gap-x-4 gap-y-2 items-start">
                        <dt><ProvenanceTag t={t} /></dt>
                        <dd className="font-mono text-sm leading-relaxed" style={{ color: c.text }}>{t.d}</dd>
                      </div>
                    ))}
                  </dl>
                  <figcaption className="font-mono text-[11px] leading-relaxed mt-3" style={{ color: c.textMuted }}>The five labels used across the app.</figcaption>
                </figure>
              }>
              <p>
                Sunset can be calculated to the minute. Tomorrow&apos;s cloud can&apos;t. A single &ldquo;photo score&rdquo; mixes the two and makes the guess look as solid as the fact.
              </p>
              <p>
                I left the score out. Each value carries a label for where it comes from, and suggestions list their reasons so you can disagree with them.
              </p>
            </Decision>

            <Decision c={c} title="One map, two questions."
              media={<Figure c={c} src="/valo/stars-dark-desktop.jpg" width={1280} height={900}
                alt="Valo star map for La Palma: a line to the celestial pole in the north, a line to the Milky Way core in the south, a dashed line where it is first visible, and a shaded wedge for the camera's view"
                caption="Stars view, La Palma in July. The names on the map match the key below it." />}>
              <p>
                By day you ask where the light comes from. At night you ask where to point for the stars. Showing both at once would put up to nine directions around one pin.
              </p>
              <p>
                A switch separates them. Choosing Stars changes the lines, the key, the time shortcuts and the panel together, so everything on screen answers the same question.
              </p>
            </Decision>

            <Decision c={c} flip title="Point the phone, not a slider."
              media={<PhoneShot c={c} src="/valo/stars-panel-dark-mobile.jpg" width={585} height={1266}
                alt="Stars panel on a phone: Dark sky, a diagram of star trails with the text Stars move up and to the right, 11 degrees from level, and a sharp-star limit of 14 seconds"
                caption="The trails your camera would record, and the longest exposure before stars blur." />}>
              <p>
                Few people know their camera faces 170°. Everyone can point. With &ldquo;Use phone compass&rdquo;, turning the phone turns the camera view on the map and redraws the star trails for that direction.
              </p>
              <p>
                A compass points to magnetic north, but a map uses true north. In Tampere they differ by about 10°, so Valo corrects for it.
              </p>
            </Decision>
          </div>
        </div>

        {/* ── KEY FEATURES ── */}
        <div className="section-block">
          <SectionHeading num="04" title="What It Does" c={c} />
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { f: 'Day timeline',            d: 'A real slider: arrows, Page Up/Down, Home/End and “N” for now. Below it: conditions at the selected time, a sun compass, daylight events, moon and night, and an hourly table.' },
              { f: 'Light map',               d: 'Shows where the light comes from, with sunrise, sunset and shadow directions. Drag the pin, compare with your camera heading, and check when the sun actually clears the hills using elevation data.' },
              { f: 'Star planning',           d: 'Which way the stars move in your frame, where the celestial pole and the Milky Way are, when the sky is dark, and the longest exposure that keeps stars sharp with your lens.' },
              { f: 'Phone compass',           d: 'Hold the phone where the camera will point and Valo follows. It asks for a calibration when the reading is poor, and a manual change always takes over.' },
              { f: 'Photography opportunities', d: 'Optional, rule-based windows such as golden hour, dark sky or soft light. Each one lists its reasons and a forecast-confidence label, so you can disagree with it.' },
              { f: 'Outlook, places & plans', d: 'Up to 10 days side by side to pick the best one. Saved places and plans use undo instead of confirmation dialogs.' },
              { f: 'Beginner → Pro modes',    d: 'Beginners get plain-English guide notes next to the data; Pro keeps the interface dense for people who already know what “nautical twilight” means.' },
              { f: 'Private, installable',    d: 'An installable PWA that works offline with the last forecast. No account, no cookies, no analytics.' },
            ].map(x => (
              <Card key={x.f} c={c} accentBorder={brand.primary}>
                <p className="text-[9px] uppercase font-mono tracking-widest mb-2" style={{ color: brand.primary }}>{x.f}</p>
                <p className="font-mono text-xs leading-relaxed" style={{ color: c.textMuted }}>{x.d}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* ── DESIGN SYSTEM ── */}
        <div className="section-block">
          <SectionHeading num="05" title="Design System" c={c} />
          <div className="grid md:grid-cols-2 gap-10 mb-10">
            <div>
              <p className="text-xl md:text-2xl font-black uppercase leading-tight tracking-tight mb-5" style={{ color: c.text }}>
                A calm field almanac.
              </p>
              <p className="font-mono text-sm leading-relaxed mb-4" style={{ color: c.textMuted }}>
                Warm paper, graphite ink and hairlines instead of boxes. A cold fjord blue marks anything you can interact with, and amber is reserved for sunlight only. No gradients, no pill shapes, no decoration.
              </p>
              <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
                Instrument Sans with tabular figures carries the data; Newsreader, a serif, sets place names, times and headlines, which gives the app its almanac feel. After release, I used AI tools to turn the app’s CSS tokens into a Figma library, so design and code share one source of truth.
              </p>
            </div>
            <div>
              {/* Light-phase band, rebuilt from the tokens */}
              <p className="text-[8px] uppercase font-mono tracking-[0.3em] mb-3" style={{ color: c.textFaint }}>Light phases</p>
              <div className="flex h-6 w-full mb-2 overflow-hidden" role="img" aria-label="Light phase colours across a day: night, nautical twilight, civil twilight, blue hour, golden hour, day, then back again">
                {PHASES.map((p, i) => <div key={i} style={{ flexGrow: p.w, background: p.c }} />)}
              </div>
              <div className="flex justify-between font-mono mb-8" style={{ fontSize: '9px', color: c.textFaint }}>
                <span>Night</span><span>Blue</span><span>Golden</span><span>Day</span><span>Golden</span><span>Blue</span><span>Night</span>
              </div>

              {/* Provenance tags — the system's signature component */}
              <p className="text-[8px] uppercase font-mono tracking-[0.3em] mb-3" style={{ color: c.textFaint }}>Provenance tags</p>
              <div className="flex flex-wrap gap-2 mb-8">
                {PROVENANCE.map(t => <ProvenanceTag key={t.l} t={t} />)}
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { k: '201',   v: 'variables in 6 collections' },
                  { k: '27',    v: 'component sets, 158 variants' },
                  { k: '35',    v: 'icons, instance-swappable' },
                  { k: '80/80', v: 'contrast pairs pass AA' },
                ].map(s => (
                  <div key={s.v} className="border p-3" style={{ borderColor: c.border, background: c.cardBg }}>
                    <p className="text-2xl font-black" style={{ color: brand.sun }}>{s.k}</p>
                    <p className="font-mono text-[10px] leading-snug" style={{ color: c.textMuted }}>{s.v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <Figure src="/valo/day-light-desktop.jpg" alt="Valo day view in the light theme" caption="Light theme" width={1280} height={900} c={c} />
            <Figure src="/valo/day-dark-desktop.jpg" alt="The same Valo day view in the dark theme" caption="Dark theme: same tokens, every pair re-checked for contrast" width={1280} height={900} c={c} />
          </div>
        </div>

        {/* ── ACCESSIBILITY & QUALITY ── */}
        <div className="section-block">
          <SectionHeading num="06" title="Accessibility & Quality" c={c} />
          <p className="font-mono text-sm leading-relaxed max-w-2xl mb-8" style={{ color: c.textMuted }}>
            Built to WCAG 2.2 AA from the start rather than audited at the end. A timeline chart is usually where accessibility breaks, so it got the most attention.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { s: '303',    l: 'Unit & integration tests' },
              { s: '102',    l: 'Browser tests' },
              { s: '< 1 min', l: 'Sun times vs NASA JPL' },
              { s: '< 250 KB', l: 'First JS load (gzip)' },
            ].map(o => (
              <Card key={o.l} c={c} accentBorder={brand.primary}>
                <p className="text-2xl md:text-3xl font-black mb-1" style={{ color: brand.primary }}>{o.s}</p>
                <p className="text-[9px] uppercase font-mono tracking-widest" style={{ color: c.text }}>{o.l}</p>
              </Card>
            ))}
          </div>
          <div className="space-y-8">
            {[
              { step: 'The timeline is a real slider', body: 'It uses role="slider" with arrow, Page, Home/End and “N for now” keys, and an hourly table underneath as a text alternative to the chart.' },
              { step: 'Screen readers hear words, not symbols', body: 'Every value has spoken text, so “−3°” is read as “minus 3 degrees Celsius”. Focus returns to the trigger when a dialog closes, and targets are at least 24 px.' },
              { step: 'Automated checks in both themes', body: 'axe-core scans every page in light and dark mode, and a contrast script checks 80 colour-token pairs; every one passes.' },
              { step: 'Tested at the edges of the planet', body: 'Polar night, midnight sun and daylight-saving days are tested at 69.6° N, where most sun calculators quietly break.' },
            ].map(p => <ProcessStep key={p.step} step={p.step} body={p.body} c={c} accentBorder={brand.primary} />)}
          </div>
        </div>

        {/* ── ARCHITECTURE ── */}
        <div className="section-block">
          <SectionHeading num="07" title="How It's Built" c={c} />
          <p className="font-mono text-sm leading-relaxed max-w-2xl mb-8" style={{ color: c.textMuted }}>
            I made the design decisions: one shared timeline, no single score, and a label showing how certain each value is. AI tools, including Claude Code, wrote the code and helped with testing and the Figma library.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { layer: 'Interface',     value: 'React 19 · TypeScript · Vite', detail: 'Radix UI primitives for accessible dialogs and menus, TanStack Query for data, zustand for state.' },
              { layer: 'Domain',        value: 'Pure TypeScript',              detail: 'Astronomy, time zones and interpretation rules with no UI or network code, so they are fully unit-tested.' },
              { layer: 'Sun, moon & stars', value: 'Astronomy Engine',         detail: 'Runs on the device, so light and star calculations are instant and work offline.' },
              { layer: 'Map',           value: 'MapLibre GL + OpenFreeMap',    detail: 'Loaded only when you open the map, which keeps the first load small.' },
              { layer: 'API proxy',     value: 'Cloudflare Worker',            detail: 'Weather from Open-Meteo with MET Norway as fallback. Adds caching, validation and rate limiting, and keeps users’ IPs from the providers.' },
              { layer: 'Testing',       value: 'Vitest · Playwright · axe-core', detail: 'Separate suites for unit, integration, end-to-end and accessibility testing.' },
            ].map(s => (
              <Card key={s.layer} c={c}>
                <p className="text-[8px] uppercase font-mono tracking-[0.3em] mb-1" style={{ color: brand.primary }}>{s.layer}</p>
                <p className="font-mono text-sm font-bold mb-2" style={{ color: c.text }}>{s.value}</p>
                <p className="font-mono text-xs leading-relaxed" style={{ color: c.textMuted }}>{s.detail}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* ── WHAT'S NEXT ── */}
        <div className="section-block">
          <SectionHeading num="08" title="What's Next" c={c} />
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { l: 'Compare places',       d: 'Put two or three locations side by side for the same evening.' },
              { l: 'Opportunity calendar', d: 'See the best upcoming windows for your profile across the whole outlook.' },
              { l: 'Stars above the hills', d: 'Check when hills hide the Milky Way, using the elevation data the sun already uses.' },
              { l: 'Photo calculators',    d: 'Depth of field and exposure helpers that use the same conditions.' },
            ].map(x => (
              <div key={x.l} className="border p-5" style={{ borderColor: c.border, background: c.cardBg }}>
                <p className="text-[8px] uppercase font-mono tracking-widest mb-1" style={{ color: brand.primary }}>Planned</p>
                <p className="font-mono text-xs font-bold mb-1" style={{ color: c.text }}>{x.l}</p>
                <p className="font-mono text-xs leading-relaxed" style={{ color: c.textMuted }}>{x.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── REFLECTION ── */}
        <div className="section-block border-t pt-14" style={{ borderColor: c.border }}>
          <SectionHeading num="09" title="Reflection" c={c} />
          <div className="max-w-2xl space-y-4">
            <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
              The hardest design decision was the one I kept saying no to: a single score. It would have made the app look simpler and the screenshots more exciting. Leaving it out meant the layout itself had to do the explaining, which is where the provenance tags and the shared time axis came from.
            </p>
            <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
              Directing the build as well as the design also changed how I designed. When I could see exactly where a forecast value came from, labelling its certainty stopped feeling like a nice extra and became the core of the interface.
            </p>
          </div>
          <p className="font-mono mt-10" style={{ fontSize: '10px', color: c.textFaint }}>
            Weather data by Open-Meteo.com (CC BY 4.0) and MET Norway. Map © OpenFreeMap, OpenMapTiles and OpenStreetMap contributors. Astronomy by Astronomy Engine (MIT).
          </p>
        </div>

        <ProjectNav
          prev={{ label: 'EEG ADHD Thesis', href: '/projects/eeg-adhd' }}
          next={{ label: 'Kajo', href: '/projects/kajo' }}
          c={c}
        />
      </div>
    </main>
  )
}
