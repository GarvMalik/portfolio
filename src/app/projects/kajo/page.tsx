"use client"
import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  useTheme, T,
  ThemeToggle, SiteNav, BackButton, ProjectNav,
  Stat, SectionHeading, ProcessStep, Card, Tag, SkipLink, ScreenStrip, Figure,
} from '../_shared'
import { VerdictDemo } from './VerdictDemo'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

// Kajo brand tokens (from the app's tokens.css)
const KAJO_BRAND = {
  aurora:  '#72E3B4',   // aurora green — outlook levels, positive states
  ice:     '#92C9EF',   // icy blue
  red:     '#FF8A7D',   // night-vision text
  bg:      '#070b14',
  glow:    'rgba(114,227,180,0.14)',
}
// Light theme: darker variants that keep ≥ 4.5:1 on the cream page background
const KAJO_BRAND_LIGHT = {
  aurora:  '#1D6B4B',
  ice:     '#24597F',
  red:     '#A8321F',
  bg:      '#070b14',
  glow:    'rgba(114,227,180,0.14)',
}

export default function Kajo() {
  const container = useRef<HTMLDivElement>(null)
  const { theme, toggle } = useTheme()
  const c = T[theme]
  const tr = 'transition-colors duration-300'
  const brand = theme === 'dark' ? KAJO_BRAND : KAJO_BRAND_LIGHT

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
      style={{ background: c.bg, color: c.text, '--accent-hover': c.accentText, '--brand-hover': brand.aurora } as React.CSSProperties}
    >
      <SkipLink />
      <h1 className="sr-only">Kajo — an honest Northern Lights and viewing-weather outlook for Finland. Case study by Garv Malik.</h1>
      <SiteNav c={c} projectName="Kajo" />
      <ThemeToggle theme={theme} toggle={toggle} c={c} />

      {/* ── HERO ── */}
      <section
        id="main-content"
        className={`relative min-h-[70vh] flex flex-col justify-end px-6 md:px-16 pb-16 pt-28 border-b overflow-hidden ${tr}`}
        style={{ borderColor: c.border, background: theme === 'dark' ? brand.bg : c.bg }}
        aria-label="Kajo — project hero"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse at 30% 40%, ${brand.glow} 0%, transparent 62%)` }}
          aria-hidden="true"
        />

        {/* Decorative aurora ribbon — echoes the Kajo cover */}
        <svg className="absolute inset-x-0 top-16 w-full h-[45%] pointer-events-none z-0" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 330 C 300 140, 620 130, 900 190 S 1300 120, 1440 30 L 1440 110 C 1300 190, 1100 260, 900 250 S 320 230, 0 400 Z"
            fill={KAJO_BRAND.aurora} opacity={theme === 'dark' ? 0.16 : 0.22} />
          <path d="M0 400 C 320 230, 620 240, 900 250 S 1300 190, 1440 110"
            fill="none" stroke={KAJO_BRAND.aurora} strokeWidth="2" opacity={theme === 'dark' ? 0.55 : 0.7} />
          <path d="M1210 60 l7 18 18 7 -18 7 -7 18 -7 -18 -18 -7 18 -7z" fill={theme === 'dark' ? '#eaf0f8' : '#24597F'} opacity="0.7" />
        </svg>

        <div className="project-fade-in mb-8 relative z-10">
          <BackButton c={c} />
        </div>

        <p className="project-fade-in mb-4 relative z-10 text-[9px] uppercase font-mono tracking-[0.3em]" style={{ color: brand.aurora }}>
          Personal project · Designed and directed by me · Built with AI tools
        </p>

        <div className="overflow-hidden mb-8 relative z-10">
          <div className="project-hero-title flex flex-wrap" aria-hidden="true">
            {'KAJO'.split('').map((char, i) => (
              <span key={i} className="inline-block text-[22vw] md:text-[13vw] font-black uppercase leading-[0.85] tracking-tighter"
                style={{ color: i === 0 ? brand.aurora : c.text }}>{char}</span>
            ))}
          </div>
        </div>

        <p className="project-fade-in font-mono text-sm max-w-xl leading-relaxed mb-6 relative z-10" style={{ color: c.textMuted }}>
          <span style={{ color: c.text }}>Is it worth going outside tonight?</span> Kajo is a Northern Lights and viewing-weather outlook for Finland. It gives one clear answer, keeps the evidence one tap away, and never pretends to know more than the data does.
        </p>
        <div className="project-fade-in flex flex-wrap gap-2 mb-8 relative z-10">
          {['Product Design', 'Design System', 'Data Visualisation', 'Accessibility', 'AI-assisted build'].map(tag => (
            <Tag key={tag} label={tag} c={c} />
          ))}
        </div>

        <div className="project-fade-in flex flex-wrap gap-3 relative z-10">
          <a
            href="https://kajo.garv-malik.workers.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-5 py-2.5 text-[10px] font-mono uppercase tracking-[0.2em] transition-opacity duration-200 hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 rounded-sm"
            style={{ background: brand.aurora, color: theme === 'dark' ? '#070b14' : '#fff' }}
            aria-label="View live app: Kajo (opens in a new tab)"
          >
            View Live App ↗
          </a>
          <a
            href="https://github.com/GarvMalik/kajo-aurora"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-5 py-2.5 border text-[10px] font-mono uppercase tracking-[0.2em] hover-brand hover-brand-border transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 rounded-sm"
            style={{ borderColor: c.border, color: c.textMuted }}
            aria-label="View Kajo source code on GitHub (opens in a new tab)"
          >
            GitHub →
          </a>
          <a
            href="https://www.figma.com/design/WWlCwzVc9l3vmAXdhkktKU/Kajo-Design-System?node-id=2-7"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-5 py-2.5 border text-[10px] font-mono uppercase tracking-[0.2em] hover-brand hover-brand-border transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 rounded-sm"
            style={{ borderColor: c.border, color: c.textMuted }}
            aria-label="Open the Kajo design system in Figma (opens in a new tab)"
          >
            Figma →
          </a>
        </div>
      </section>

      {/* ── META ── */}
      <section className={`grid grid-cols-2 md:grid-cols-4 border-b ${tr}`} style={{ borderColor: c.border }}>
        {[
          { label: 'Role',     value: 'Solo: product design and direction' },
          { label: 'Timeline', value: 'Nov – Dec 2026' },
          { label: 'Platform', value: 'Phone-first web app · installable PWA' },
          { label: 'Tools',    value: 'Figma · Claude Code · React · Cloudflare' },
        ].map((s, i) => (
          <div key={s.label} className={`px-6 md:px-12 ${tr} ${i % 2 === 0 ? 'border-r' : ''} ${i === 1 ? 'md:border-r' : ''}`}
            style={{ borderColor: c.border }}>
            <Stat label={s.label} value={s.value} c={c} />
          </div>
        ))}
      </section>

      {/* ── COVER ── */}
      <div className={`border-b px-6 md:px-16 py-12 ${tr}`} style={{ borderColor: c.border }}>
        <div className="max-w-6xl mx-auto">
          <Figure
            src="/kajo/cover.jpg"
            alt="Kajo Design System cover: a green aurora ribbon across a dark night sky above the Kajo logo and title"
            caption="Cover of the Kajo design system in Figma."
            width={1920} height={1080} c={c}
          />
        </div>
      </div>

      {/* ── APP SCREENS ── */}
      <div className={`border-b ${tr}`} style={{ borderColor: c.border }}>
        <div className="px-6 md:px-16 pt-12 pb-14 space-y-10">
          <div>
            <p className="text-[8px] uppercase font-mono tracking-[0.3em] mb-1" style={{ color: brand.aurora }}>Phone</p>
            <p className="font-mono text-[10px] mb-6" style={{ color: c.textFaint }}>
              Live data from Rovaniemi, December 2026 (a cloudy night, so the honest answer was “not favourable”). Scroll sideways, click to enlarge.
            </p>
            <ScreenStrip c={c} width={175} height={379} screens={[
              { src: '/kajo/tonight-night-mobile.jpg',       label: 'Tonight' },
              { src: '/kajo/tonight-nightvision-mobile.jpg', label: 'Tonight — night vision' },
              { src: '/kajo/forecast-night-mobile.jpg',      label: 'Forecast' },
              { src: '/kajo/weather-night-mobile.jpg',       label: 'Weather' },
              { src: '/kajo/map-night-mobile.jpg',           label: 'Map' },
              { src: '/kajo/compare-night-mobile.jpg',       label: 'Compare places' },
            ]} />
          </div>
          <div>
            <p className="text-[8px] uppercase font-mono tracking-[0.3em] mb-6" style={{ color: brand.aurora }}>Desktop</p>
            <ScreenStrip c={c} width={400} height={269} screens={[
              { src: '/kajo/tonight-night-desktop.jpg',       label: 'Tonight' },
              { src: '/kajo/tonight-nightvision-desktop.jpg', label: 'Tonight — night vision' },
              { src: '/kajo/forecast-night-desktop.jpg',      label: 'Forecast timeline' },
              { src: '/kajo/weather-night-desktop.jpg',       label: 'Multi-model weather' },
              { src: '/kajo/map-night-desktop.jpg',           label: 'Aurora oval map' },
              { src: '/kajo/science-night-desktop.jpg',       label: 'Science' },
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
                “40 % chance of aurora” sounds precise. It isn’t.
              </p>
              <blockquote className="border-l-2 pl-4 mt-6" style={{ borderColor: brand.aurora }}>
                <p className="font-mono text-sm italic" style={{ color: c.textMuted }}>
                  In Finland, the deciding factor is often the clouds, not the space weather.
                </p>
              </blockquote>
            </div>
            <div className="space-y-4">
              <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
                Most aurora apps show a single percentage built from the global Kp index. That number is not calibrated, it ignores whether the sky is cloudy or dark enough, and it says nothing about how reliable it is.
              </p>
              <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
                And the context of use is harsh: people check the app outdoors, at night, in the cold, wearing gloves, with eyes that have just adjusted to the dark. A bright white screen ruins that in a second.
              </p>
            </div>
          </div>
        </div>

        {/* ── PRINCIPLES ── */}
        <div className="section-block">
          <SectionHeading num="02" title="Design Principles" c={c} />
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { t: 'Honest before impressive',  d: 'The outlook is a five-step scale from “Very low” to “Highly promising”, not a percentage. A calibration gate blocks percentages until historical accuracy is proven. Confidence is shown separately, and every number shows its source and age.' },
              { t: 'Three independent questions', d: 'Is there aurora activity at your latitude? Can you see the sky? Is it dark enough? Each is answered on its own before they are combined, so a strong aurora can never override an overcast sky.' },
              { t: 'Answer first, detail on demand', d: 'Tonight opens with one plain-English verdict and at most two next steps. Space weather and sources sit in one-line disclosures for people who want them.' },
              { t: 'Built for the cold and the dark', d: 'A red Night-vision mode with no blue, green or white light. 44 px targets for gloved hands, press feedback that does not rely on hover, and no motion under reduced-motion settings.' },
            ].map((p, i) => (
              <Card key={p.t} c={c} accentBorder={brand.aurora}>
                <p className="font-mono text-[10px] mb-2" style={{ color: c.textFaint }}>0{i + 1}</p>
                <p className="text-[9px] uppercase font-mono tracking-widest mb-2" style={{ color: brand.aurora }}>{p.t}</p>
                <p className="font-mono text-xs leading-relaxed" style={{ color: c.textMuted }}>{p.d}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* ── DESIGNING THE ANSWER ── */}
        <div className="section-block">
          <SectionHeading num="03" title="Designing the Answer" c={c} />
          <div className="grid md:grid-cols-[1fr_1.1fr] gap-10 items-start">
            <div className="space-y-6">
              <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
                The Tonight screen had to work as a single glance. The verdict comes first in large type, then the viewing outlook as a five-segment meter, then a separate confidence signal. The three dimension cards underneath (activity, sky, darkness) each link to their own detail page.
              </p>
              <div className="flex gap-3">
                {/* Outlook meter, rebuilt from the component */}
                <div className="border p-4 flex-1" style={{ borderColor: c.border, background: c.cardBg }}>
                  <p className="text-[8px] uppercase font-mono tracking-[0.25em] mb-3" style={{ color: c.textFaint }}>Viewing outlook</p>
                  <div className="flex gap-1 mb-2" role="img" aria-label="Outlook meter: 4 of 5 segments filled, Promising">
                    {[0, 1, 2, 3, 4].map(n => (
                      <div key={n} className="h-1.5 flex-1 rounded-full" style={{ background: n < 4 ? brand.aurora : 'transparent', border: `1px solid ${n < 4 ? brand.aurora : c.border}` }} />
                    ))}
                  </div>
                  <p className="font-mono text-xs" style={{ color: c.text }}>Promising</p>
                </div>
                <div className="border p-4 flex-1" style={{ borderColor: c.border, background: c.cardBg }}>
                  <p className="text-[8px] uppercase font-mono tracking-[0.25em] mb-3" style={{ color: c.textFaint }}>Confidence</p>
                  <div className="flex items-end gap-0.5 mb-2 h-3" aria-hidden="true">
                    {[5, 8, 11].map((h, n) => <div key={n} className="w-1.5" style={{ height: h, background: c.text }} />)}
                  </div>
                  <p className="font-mono text-xs" style={{ color: c.text }}>High confidence</p>
                </div>
              </div>
              <div className="space-y-6">
                {[
                  { f: 'Forecast', d: 'An hour-by-hour timeline with outlook, activity, cloud, darkness and Moon rows, a “jump to peak” button and the NOAA 3-hour Kp chart.' },
                  { f: 'Weather', d: 'Four cloud models (MET Norway MEPS, MET Nordic, ECMWF, ICON) with an agreement chart, plus the nearest FMI station observation.' },
                  { f: 'Cloud-gap finder', d: 'Suggests a clearer place within 120 km only when every model agrees, with road-safety notes.' },
                  { f: 'Local-first privacy', d: 'No account. Settings stay in the browser, location is rounded on the device, and notifications are checked on the device with quiet hours.' },
                ].map(x => <ProcessStep key={x.f} step={x.f} body={x.d} c={c} accentBorder={brand.aurora} />)}
              </div>
            </div>
            <Figure
              src="/kajo/tonight-night-desktop.jpg"
              alt="Kajo Tonight page on desktop: verdict card reading Not favourable tonight with a viewing outlook meter, forecast confidence and the most promising window, above three dimension cards"
              caption="Tonight on desktop. On a cloudy night the app says so plainly, even though aurora activity was moderate."
              width={1280} height={860} c={c}
            />
          </div>

          {/* Why the three dimensions are multiplied */}
          <div className="grid md:grid-cols-2 gap-10 items-start mt-14">
            <div className="space-y-4">
              <p className="text-xl md:text-2xl font-black uppercase leading-tight tracking-tight mb-5" style={{ color: c.text }}>
                Why a strong aurora can still mean “stay in”
              </p>
              <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
                The three dimensions are multiplied, not averaged. An average would let a spectacular aurora make up for a solid layer of cloud, and nobody can see through cloud. Try it with the sliders.
              </p>
              <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
                The trade-off is caution: Kajo will say no on some nights when a short gap opens. That is why “Keep watching” exists as its own answer.
              </p>
            </div>
            <VerdictDemo c={c} accent={brand.aurora} />
          </div>
        </div>

        {/* ── NIGHT VISION ── */}
        <div className="section-block">
          <SectionHeading num="04" title="Night Vision" c={c} />
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <p className="text-xl md:text-2xl font-black uppercase leading-tight tracking-tight mb-5" style={{ color: brand.red }}>
                One switch turns the whole interface red.
              </p>
              <p className="font-mono text-sm leading-relaxed mb-4" style={{ color: c.textMuted }}>
                Red light preserves dark adaptation, so Night-vision mode removes every blue, green and white pixel. Because every fill, stroke, text colour and shadow is bound to a semantic token, the same components switch with no manual recolouring, in code and in Figma.
              </p>
              <p className="font-mono text-sm leading-relaxed mb-8" style={{ color: c.textMuted }}>
                The hard part was keeping it readable. Contrast was checked for every text level on every surface in both modes.
              </p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { k: '8.3:1', v: 'Primary text' },
                  { k: '6.4:1', v: 'Secondary text' },
                  { k: '4.9:1', v: 'Tertiary text' },
                ].map(s => (
                  <div key={s.v} className="border p-3" style={{ borderColor: c.border, background: c.cardBg }}>
                    <p className="text-xl font-black" style={{ color: brand.red }}>{s.k}</p>
                    <p className="font-mono text-[10px] leading-snug" style={{ color: c.textMuted }}>{s.v}, night vision</p>
                  </div>
                ))}
              </div>
            </div>
            <Figure
              src="/kajo/night-vision-preview.jpg"
              alt="Figma live preview: identical Kajo component instances in two frames, the left in the Night palette and the right switched to the red Night-vision palette"
              caption="Live preview in Figma: the same instances, with only the Color mode switched on the right."
              width={1000} height={1271} c={c}
            />
          </div>
        </div>

        {/* ── EVIDENCE ── */}
        <div className="section-block">
          <SectionHeading num="05" title="Evidence, Not Vibes" c={c} />
          <p className="font-mono text-sm leading-relaxed max-w-2xl mb-8" style={{ color: c.textMuted }}>
            Since clouds decide most nights, I had the cloud forecast backtested before trusting it: 5 Finnish sites, 1,420 dark hours, forecasts issued 24 hours ahead. Combining the models beat every single model.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { s: '0.093', l: 'Brier score', d: 'Lower is better' },
              { s: '+0.50', l: 'Skill vs climatology', d: 'Half the error of guessing from averages' },
              { s: '0.043', l: 'Calibration error', d: 'Stated chances match outcomes' },
              { s: '0.92',  l: 'ROC AUC', d: 'Separates clear from cloudy hours' },
            ].map(o => (
              <Card key={o.l} c={c} accentBorder={brand.aurora}>
                <p className="text-2xl md:text-3xl font-black mb-1" style={{ color: brand.aurora }}>{o.s}</p>
                <p className="text-[9px] uppercase font-mono tracking-widest mb-2" style={{ color: c.text }}>{o.l}</p>
                <p className="font-mono text-[10px] leading-relaxed" style={{ color: c.textMuted }}>{o.d}</p>
              </Card>
            ))}
          </div>
          <div className="border-l-2 pl-4 py-1 mb-10" style={{ borderColor: brand.ice }}>
            <p className="font-mono text-xs leading-relaxed" style={{ color: c.textMuted }}>
              <span className="font-bold" style={{ color: brand.ice }}>Caveat — </span>
              one month, five sites and hours that are not independent of each other. That is why the app shows an outlook scale and not a percentage: the data is promising, but not yet enough to put a number on it.
            </p>
          </div>
          <Figure
            src="/kajo/weather-night-desktop.jpg"
            alt="Kajo Weather page on desktop showing the cloud forecast from several weather models with an agreement chart"
            caption="Weather page: cloud layers from several models, with a chart of how closely they agree."
            width={1280} height={860} c={c}
          />
        </div>

        {/* ── DESIGN SYSTEM ── */}
        <div className="section-block">
          <SectionHeading num="06" title="Design System" c={c} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { k: '217', v: 'variables in 6 collections' },
              { k: '29',  v: 'component sets, 132 variants' },
              { k: '42',  v: 'icons from the app’s own SVGs' },
              { k: '0',   v: 'unbound paints or unstyled text' },
            ].map(s => (
              <div key={s.v} className="border p-4" style={{ borderColor: c.border, background: c.cardBg }}>
                <p className="text-3xl font-black" style={{ color: brand.aurora }}>{s.k}</p>
                <p className="font-mono text-[10px] leading-snug" style={{ color: c.textMuted }}>{s.v}</p>
              </div>
            ))}
          </div>
          <div className="grid md:grid-cols-[1.1fr_1fr] gap-10 items-start">
            <Figure
              src="/kajo/compositions.jpg"
              alt="Kajo compositions in Figma: Tonight hero variants, aurora activity, sky visibility and darkness dimension cards, and place comparison tiles"
              caption="Compositions built only from component instances."
              width={1552} height={1920} c={c}
            />
            <div className="space-y-8">
              {[
                { step: 'Built from the code, not beside it', body: 'Every non-primitive variable has CSS code syntax matching the app’s tokens.css, and each has an explicit scope. The Tonight template is assembled only from component instances at 1280 px and 390 px.' },
                { step: 'A decision worth telling', body: 'The code makes soft tints with CSS color-mix(), but Figma drops partial opacity on variable-bound fills inside instances. So the system uses alpha primitives and semantic “soft” tokens, such as status/positive-soft, that resolve correctly in both modes.' },
                { step: 'Shadows change mode too', body: 'Both elevation styles bind their shadow colour to variables, so even shadows change with Night vision.' },
                { step: 'Audited to zero', body: 'Zero unbound solid paints, unstyled text layers, duplicate names or missing descriptions. The 21 gradients (logo, hero glow, skeleton) are a documented exception.' },
              ].map(p => <ProcessStep key={p.step} step={p.step} body={p.body} c={c} accentBorder={brand.aurora} />)}
            </div>
          </div>
        </div>

        {/* ── QUALITY ── */}
        <div className="section-block">
          <SectionHeading num="07" title="Iterating With Audits" c={c} />
          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
                I ran five structured audit rounds with AI tools: data integrity, accessibility, feedback, flow simplification, visual polish, and a combined design, usability and technical review. Each round was fixed and re-verified with linting, type checks, unit tests and end-to-end tests before the next began.
              </p>
              <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
                axe-core runs WCAG 2.2 AA checks on 8 of the 9 routes in both themes, plus the dialogs in red mode; the map is the one route left out. Layouts are checked for overflow at 320 px and 375 px.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { s: '124', l: 'Unit & integration tests' },
                { s: '162', l: 'Playwright runs (desktop + Pixel 7)' },
                { s: '5',   l: 'Audit-and-fix rounds' },
                { s: '2',   l: 'Themes scanned with axe' },
              ].map(o => (
                <Card key={o.l} c={c} accentBorder={brand.aurora}>
                  <p className="text-3xl font-black mb-1" style={{ color: brand.aurora }}>{o.s}</p>
                  <p className="text-[9px] uppercase font-mono tracking-widest" style={{ color: c.text }}>{o.l}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* What the audits caught */}
          <div className="mt-14">
            <p className="text-xl md:text-2xl font-black uppercase leading-tight tracking-tight mb-5" style={{ color: c.text }}>
              The worst bugs looked like good design
            </p>
            <p className="font-mono text-sm leading-relaxed max-w-2xl mb-8" style={{ color: c.textMuted }}>
              The findings that mattered most weren’t visual. The screen looked calm and confident while telling people something false.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { t: 'The wrong city’s weather', was: 'After switching from Helsinki to Inari, the app could show Helsinki’s clouds and verdict under Inari’s name while new data loaded. If loading failed, they stayed.', now: 'Old data is never carried over to a new place, and a test guards it.' },
                { t: '“Too bright” in November', was: 'At 08:07 the app judged the last minutes of morning twilight as “tonight”, and told people the season starts in August.', now: 'After dawn, Kajo moves on to the coming night, which is when people make plans.' },
                { t: '“Quiet”, beside an alert', was: 'The source feed resets to zero every three hours. Kajo showed Kp 0.0 and “Quiet” next to a recent alert for Kp 4.', now: 'Those resets are ignored, and a recent alert changes the wording.' },
              ].map(b => (
                <Card key={b.t} c={c} accentBorder={brand.aurora}>
                  <p className="font-mono text-sm font-bold mb-3" style={{ color: c.text }}>{b.t}</p>
                  <p className="font-mono text-xs leading-relaxed mb-3" style={{ color: c.textMuted }}><span className="font-bold" style={{ color: c.text }}>Before: </span>{b.was}</p>
                  <p className="font-mono text-xs leading-relaxed" style={{ color: c.textMuted }}><span className="font-bold" style={{ color: brand.aurora }}>Now: </span>{b.now}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Before and after */}
          <div className="grid md:grid-cols-2 gap-10 items-start mt-14">
            <div className="grid grid-cols-2 gap-4 max-w-xl">
              <Figure
                src="/kajo/forecast-first-version.jpg"
                alt="First version of the Forecast screen on a phone: three summary cards fill the screen before the timeline"
                caption="First version"
                width={780} height={1688} c={c}
              />
              <Figure
                src="/kajo/forecast-current-version.jpg"
                alt="Current Forecast screen on a phone: the hour-by-hour timeline sits directly under the title, with a Jump to peak button"
                caption="After the audits"
                width={780} height={1688} c={c}
              />
            </div>
            <div className="space-y-4">
              <p className="text-xl md:text-2xl font-black uppercase leading-tight tracking-tight mb-5" style={{ color: c.text }}>
                Then I cut it back
              </p>
              <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
                The first version explained everything at once. Tonight stacked solar-wind readings under the answer, and Forecast put three cards above the chart people came for. Now the science sits in one-line summaries and the chart comes first.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { s: '610 → 347', l: 'Words visible on the Tonight page' },
                  { s: '1083 → 429', l: 'Pixels before the forecast timeline starts, on an 844 px tall phone' },
                ].map(o => (
                  <Card key={o.s} c={c} accentBorder={brand.aurora}>
                    <p className="text-2xl font-black mb-2 whitespace-nowrap" style={{ color: brand.aurora }}>{o.s}</p>
                    <p className="font-mono text-xs leading-relaxed" style={{ color: c.textMuted }}>{o.l}</p>
                  </Card>
                ))}
              </div>
              <p className="font-mono text-xs leading-relaxed" style={{ color: c.textMuted }}>
                Both versions rendered with the same recorded data. This describes the layout, not whether people decide faster. That still needs testing.
              </p>
            </div>
          </div>
        </div>

        {/* ── ARCHITECTURE ── */}
        <div className="section-block">
          <SectionHeading num="08" title="How It's Built" c={c} />
          <p className="font-mono text-sm leading-relaxed max-w-2xl mb-8" style={{ color: c.textMuted }}>
            I made the design decisions: what the app should answer, how it should look, and what it should refuse to claim. AI tools, including Claude Code, wrote the code and helped with the audits and the Figma design system.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { layer: 'Engine', value: 'Pure TypeScript', detail: 'Night window and darkness, aurora activity models (OVATION, Kp, FMI magnetometers), multi-model cloud estimate, confidence logic and the cloud-gap finder. No network or DOM code, so it is fully unit-tested.' },
              { layer: 'Worker', value: 'Cloudflare Workers + zod', detail: 'Proxies and validates NOAA SWPC, FMI, MET Norway and Open-Meteo. Layered caching with stale-if-error, rate limiting and API-key redaction.' },
              { layer: 'Client', value: 'React 19 · TanStack Query', detail: 'Local-first store, a service worker for offline use (clearly labelled “not a live forecast”), token-based CSS and a lazy-loaded MapLibre map.' },
            ].map(s => (
              <Card key={s.layer} c={c}>
                <p className="text-[8px] uppercase font-mono tracking-[0.3em] mb-1" style={{ color: brand.aurora }}>{s.layer}</p>
                <p className="font-mono text-sm font-bold mb-2" style={{ color: c.text }}>{s.value}</p>
                <p className="font-mono text-xs leading-relaxed" style={{ color: c.textMuted }}>{s.detail}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* ── REFLECTION ── */}
        <div className="section-block border-t pt-14" style={{ borderColor: c.border }}>
          <SectionHeading num="09" title="Reflection & Next Steps" c={c} />
          <div className="max-w-2xl space-y-4 mb-10">
            <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
              The most useful thing Kajo does is say “not tonight” clearly. On the night these screenshots were taken, aurora activity was moderate, the kind of reading a Kp-based percentage can make look encouraging. The sky over Rovaniemi was 98 % cloud, and Kajo said so first.
            </p>
            <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
              Designing for the actual moment of use (dark, cold, gloves on) shaped more decisions than any visual trend did. Night vision, large targets and the answer-first layout all came from picturing someone standing in a snowy field at 23:00.
            </p>
            <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>
              <span className="font-bold" style={{ color: c.text }}>What I don’t know yet: </span>
              that person is still an assumption. I haven’t tested Kajo with users, and nobody has tried the red mode under a real sky. The cloud forecast has one month of evidence, and the aurora part has not been verified.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { l: 'Test it with people', d: 'Show five or six people a “moderate, low confidence” verdict and ask what they would do. The riskiest idea is that they accept it where they expect a percentage.' },
              { l: 'Server push alerts', d: 'Notify people when tonight’s outlook improves, without the app being open.' },
              { l: 'More calibration data', d: 'A full season across more sites, before any percentage is allowed on screen.' },
            ].map(x => (
              <div key={x.l} className="border p-5" style={{ borderColor: c.border, background: c.cardBg }}>
                <p className="text-[8px] uppercase font-mono tracking-widest mb-1" style={{ color: brand.aurora }}>Next</p>
                <p className="font-mono text-xs font-bold mb-1" style={{ color: c.text }}>{x.l}</p>
                <p className="font-mono text-xs leading-relaxed" style={{ color: c.textMuted }}>{x.d}</p>
              </div>
            ))}
          </div>
          <p className="font-mono mt-10" style={{ fontSize: '10px', color: c.textFaint }}>
            Data: NOAA Space Weather Prediction Center; Finnish Meteorological Institute open data (CC BY 4.0); MET Norway; Open-Meteo.com (CC BY 4.0); GeoNames (CC BY 4.0). Map © OpenFreeMap, OpenMapTiles and OpenStreetMap contributors.
          </p>
        </div>

        <ProjectNav
          prev={{ label: 'Valo', href: '/projects/valo' }}
          c={c}
        />
      </div>
    </main>
  )
}
