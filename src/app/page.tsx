"use client"
import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { useGSAP } from '@gsap/react'
// Fix: removed duplicate useTheme and T — now imported from _shared
import { useTheme, T, ThemeToggle, useFocusTrap } from './projects/_shared'
import Work from './home/Work'
import FluidBackground from './cinematic/FluidBackground'
import { usePageTransition } from './cinematic/PageTransition'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

/* ── Marquee ─────────────────────────────────────────────────────────────── */
const Marquee = ({ items, speed = 40, reverse = false, textColor }: {
  items: string[], speed?: number, reverse?: boolean, textColor: string
}) => {
  const trackRef = useRef<HTMLDivElement>(null)
  const [reduced, setReduced] = useState(false)
  useEffect(() => { setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches) }, [])
  useEffect(() => {
    const track = trackRef.current
    if (!track || reduced) return
    const w = track.scrollWidth / 2
    const tween = gsap.fromTo(track, { x: reverse ? -w : 0 }, { x: reverse ? 0 : -w, duration: w / speed, ease: 'none', repeat: -1 })
    return () => { tween.kill() }
  }, [speed, reverse, reduced])
  return (
    <div className="overflow-hidden whitespace-nowrap select-none py-2" aria-hidden="true">
      <div ref={trackRef} className="inline-flex">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="inline-flex items-center text-[11px] uppercase font-mono tracking-[0.3em] px-8" style={{ color: textColor }}>
            {item}<span className="ml-8 text-[#ff4d00]" aria-hidden="true">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ── Layered hero text ───────────────────────────────────────────────────── */
const LayeredText = ({ text, className = '', color }: { text: string, className?: string, color: string }) => (
  <span className={`flex flex-wrap ${className}`}>
    {text.split('').map((char, i) => (
      <span key={i} className="hero-letter relative inline-flex justify-center overflow-hidden" style={{ width: char === ' ' ? '0.3em' : 'auto' }} aria-hidden="true">
        <span className="layered-bottom opacity-0" style={{ color }}>{char}</span>
        <span className="absolute top-0 left-0 w-full h-full layered-top" style={{ color }}>{char}</span>
      </span>
    ))}
  </span>
)

/* ── List row ────────────────────────────────────────────────────────────── */
const ListRow = ({ label, value, borderColor, textColor, labelColor }: {
  label: string, value: string, borderColor: string, textColor: string, labelColor: string
}) => (
  // Issue 3 fix: increased label from 9px→11px, value from 11px→13px for readability
  <div className="split-item flex justify-between items-baseline py-3.5 border-b transition-colors duration-300" style={{ borderColor }}>
    <dt className="text-[11px] uppercase font-mono tracking-[0.2em] flex-shrink-0 mr-6" style={{ color: labelColor }}>{label}</dt>
    <dd className="text-[13px] uppercase tracking-wide font-mono text-right leading-snug" style={{ color: textColor }}>{value}</dd>
  </div>
)

/* ── Luminous email — the footer's hero interaction ──────────────────────────
 * Reveal: Sui-style scramble/decode when scrolled into view (once).
 * Hover: a travelling light sweeps across the glyphs (background-clip
 *   text + background-position — compositor-friendly) while a soft glow
 *   swells behind; on leave the glow fades slowly, never snaps.
 * Click: copies the address — the glow briefly intensifies and the
 *   "Copied" confirmation emerges out of it, then everything settles. */
const LuminousEmail = ({ text, theme, c }: { text: string, theme: 'dark' | 'light', c: typeof T.dark }) => {
  const btnRef  = useRef<HTMLButtonElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const copiedRef = useRef<HTMLDivElement>(null)
  const liveRef = useRef<HTMLSpanElement>(null)
  const rafRef = useRef(0)
  const runningRef = useRef(false)
  const litOff = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const [reduced, setReduced] = useState(false)
  useEffect(() => { setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches) }, [])

  const scramble = () => {
    if (!textRef.current || runningRef.current || reduced) return
    runningRef.current = true
    const GLYPHS = '#@$%&/<>[]{}=+*^?!;:0123456789XKWZ'
    const spans = Array.from(textRef.current.children) as HTMLElement[]
    const start = performance.now()
    const dur = 950
    const step = (now: number) => {
      const t = now - start
      for (let i = 0; i < spans.length; i++) {
        const lockAt = 120 + (i / spans.length) * (dur - 320)
        if (t >= lockAt) {
          spans[i].textContent = text[i]
          spans[i].style.color = ''          // inherit base color from parent
        } else {
          spans[i].textContent = GLYPHS[(Math.random() * GLYPHS.length) | 0]
          spans[i].style.color = '#ff4d00'
        }
      }
      if (t < dur) {
        rafRef.current = requestAnimationFrame(step)
      } else {
        spans.forEach((s, i) => { s.textContent = text[i]; s.style.color = '' })
        runningRef.current = false
      }
    }
    rafRef.current = requestAnimationFrame(step)
  }

  // Run the decode once when the email first scrolls into view
  useEffect(() => {
    if (!textRef.current || reduced) return
    const io = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { scramble(); io.disconnect() }
    }, { threshold: 0.4 })
    io.observe(textRef.current)
    return () => { io.disconnect(); cancelAnimationFrame(rafRef.current) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])

  const onEnter = () => {
    if (reduced) return
    clearTimeout(litOff.current)
    btnRef.current?.classList.add('lit')
    if (glowRef.current) gsap.to(glowRef.current, { opacity: 0.8, scale: 1, duration: 0.6, ease: 'power2.out' })
  }
  const onLeave = () => {
    if (reduced) return
    // the glow lingers — light fades, never disappears instantly
    if (glowRef.current) gsap.to(glowRef.current, { opacity: 0, duration: 1.1, ease: 'power2.inOut' })
    litOff.current = setTimeout(() => btnRef.current?.classList.remove('lit'), 350)
  }
  const onCopy = async () => {
    const email = text.toLowerCase()
    try { await navigator.clipboard.writeText(email) }
    catch { window.location.href = `mailto:${email}`; return }
    if (liveRef.current) liveRef.current.textContent = 'Email address copied to clipboard'
    if (reduced) return
    if (glowRef.current) {
      gsap.timeline()
        .to(glowRef.current, { opacity: 1, scale: 1.12, duration: 0.25, ease: 'power2.out' })
        .to(glowRef.current, { opacity: 0.5, scale: 1, duration: 0.9, ease: 'power2.inOut' })
    }
    if (copiedRef.current) {
      gsap.timeline()
        .fromTo(copiedRef.current,
          { opacity: 0, y: 10, scale: 0.92, filter: 'blur(6px)' },
          { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.45, ease: 'power4.out' })
        .to(copiedRef.current, { opacity: 0, y: -6, duration: 0.6, ease: 'power2.in' }, '+=1.3')
    }
  }

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={onCopy}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      aria-label={`Copy email address ${text.toLowerCase()}`}
      className="lum-email text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff4d00] rounded py-1 cursor-pointer"
    >
      <div ref={glowRef} className="lum-glow" aria-hidden="true" />
      <div ref={copiedRef} className="lum-copied font-mono text-[10px] uppercase tracking-[0.3em] font-bold" style={{ color: c.accentText }} aria-hidden="true">
        Copied to clipboard ✓
      </div>
      <span ref={liveRef} role="status" aria-live="polite" className="sr-only" />
      <div
        ref={textRef}
        aria-hidden="true"
        className="lum-text text-[6vw] md:text-[3.2vw] font-bold uppercase leading-none tracking-tighter flex flex-wrap"
        style={{
          color: c.text,
          '--lum-base': c.text,
          '--lum-bright': theme === 'dark' ? '#fff3e8' : '#ff5a10',
        } as React.CSSProperties}
      >
      {text.split('').map((char, i) => <span key={i} className="inline-block">{char === ' ' ? '\u00A0' : char}</span>)}
      </div>
    </button>
  )
}

/* ── Theme toggle ────────────────────────────────────────────────────────────
 * WCAG 4.1.2: aria-label describes action, not state
 * WCAG 2.4.7: focus-visible ring
 * WCAG 2.5.5: 48×48px touch target
 */
/* ── Main page ───────────────────────────────────────────────────────────── */
export default function Home() {
  const container = useRef<HTMLDivElement>(null)
  const { startPageTransition } = usePageTransition()
  const [isMobile, setIsMobile] = useState(false)

  // ── View Project → cinematic route transition ──
  // Plain left-clicks get the curtain; modified clicks (new tab, etc.)
  // keep native link behaviour. Frame 1: 120ms press feedback first.
  const onViewProject = (e: React.MouseEvent<HTMLAnchorElement>, href: string, accent: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    gsap.to(e.currentTarget.closest('article, li') ?? e.currentTarget, { scale: 0.99, duration: 0.12, ease: 'power1.out', yoyo: true, repeat: 1 })
    startPageTransition(href, accent)
  }
  // Set isMobile after mount (useEffect is client-only — safe for SSR/hydration)
  // Also handles orientation changes
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check() // run immediately on mount
    window.addEventListener('resize', check, { passive: true })
    return () => window.removeEventListener('resize', check)
  }, [])
  const [reduced, setReduced] = useState(false)
  
  // Navigation State from page (2).tsx
  const [menuOpen, setMenuOpen] = useState(false)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  useFocusTrap(mobileMenuRef, menuOpen)
  const [activeSection, setActiveSection] = useState('main-content')
  
  const { theme, toggle } = useTheme()
  const c = T[theme]

  // Fix: seed activeSection from URL hash on first paint so the correct
  // nav link is highlighted immediately, before the user scrolls.
  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    const valid = ['main-content', 'projects', 'manifesto', 'about-skills', 'about', 'contact']
    if (hash && valid.includes(hash)) setActiveSection(hash)
  }, [])

  // Detect reduced-motion (client-side only to avoid SSR mismatch)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // Scrollspy — highlights the active nav link based on visible section
  useEffect(() => {
    const ids = ['main-content', 'projects', 'manifesto', 'about-skills', 'about', 'contact']
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id) }),
      // A thin band at mid-screen: works for sections of any height
      { rootMargin: '-45% 0px -54% 0px' }
    )
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  // Close mobile menu on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  // Lightweight CSS parallax for hero on mobile — rAF-throttled to prevent layout thrash on Safari
  useEffect(() => {
    if (!isMobile || reduced) return
    let rafId = 0
    const onScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY
        const garv  = document.querySelector<HTMLElement>('.hero-garv')
        const malik = document.querySelector<HTMLElement>('.hero-malik')
        if (garv)  garv.style.transform  = `translateY(${y * -0.18}px)`
        if (malik) malik.style.transform = `translateY(${y * -0.10}px)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(rafId)
    }
  }, [isMobile, reduced])

  // ── Sui-style depth-of-field headline ──────────────────────────────────
  // Letters near the cursor stay sharp; letters further away soften with a
  // CSS blur (not an SVG filter — Safari-safe). Desktop fine-pointers only.
  useEffect(() => {
    if (isMobile || reduced) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    const hero = document.querySelector<HTMLElement>('.hero-section')
    if (!hero) return
    const letters = Array.from(hero.querySelectorAll<HTMLElement>('.hero-letter'))
    if (!letters.length) return

    const targets = new Float32Array(letters.length)
    const current = new Float32Array(letters.length)
    const centers = new Float32Array(letters.length)
    let raf = 0
    let hovering = false

    const measure = () => letters.forEach((el, i) => {
      const r = el.getBoundingClientRect()
      centers[i] = r.left + r.width / 2
    })
    measure()
    window.addEventListener('resize', measure, { passive: true })

    // Letters are clipped by overflow:hidden; blur bleeds past the glyph
    // box, so release the clip. Re-measure once the web font has swapped in.
    letters.forEach(el => { el.style.overflow = 'visible' })
    document.fonts?.ready.then(measure)

    const tick = () => {
      let settling = false
      for (let i = 0; i < letters.length; i++) {
        current[i] += (targets[i] - current[i]) * 0.14
        if (Math.abs(targets[i] - current[i]) > 0.04) settling = true
        const b = current[i]
        letters[i].style.filter = b < 0.08 ? '' : `blur(${b.toFixed(2)}px)`
        letters[i].style.opacity = String(1 - Math.min(b, 6) * 0.055)
      }
      raf = settling || hovering ? requestAnimationFrame(tick) : 0
    }
    const onMove = (e: MouseEvent) => {
      hovering = true
      const vw = window.innerWidth
      for (let i = 0; i < letters.length; i++) {
        const d = Math.abs(centers[i] - e.clientX) / vw          // 0..1
        targets[i] = Math.min(6, Math.max(0, (d - 0.05) * 13))   // sharp window near cursor
      }
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const onLeave = () => {
      hovering = false
      targets.fill(0)
      if (!raf) raf = requestAnimationFrame(tick)
    }
    hero.addEventListener('mousemove', onMove, { passive: true })
    hero.addEventListener('mouseleave', onLeave)
    return () => {
      hero.removeEventListener('mousemove', onMove)
      hero.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('resize', measure)
      cancelAnimationFrame(raf)
      letters.forEach(el => { el.style.filter = ''; el.style.opacity = '' })
    }
  }, [isMobile, reduced])

  // ── Footer motion surface — one connected interactive environment ──
  // The cursor carries light: a bloom lags behind it (quickTo inertia),
  // nearby links warm up by proximity, hovered zones take focus, and
  // underlines grow from wherever the cursor actually entered the link.
  useEffect(() => {
    if (isMobile || reduced) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    const footer = document.querySelector<HTMLElement>('.footer-section')
    if (!footer) return
    const light = footer.querySelector<HTMLElement>('.footer-cursor-light')
    const links = Array.from(footer.querySelectorAll<HTMLElement>('.footer-link'))
    const zones = Array.from(footer.querySelectorAll<HTMLElement>('[data-zone]'))

    // Cursor-carried light — interpolated, never directly mapped
    const xTo = light ? gsap.quickTo(light, 'x', { duration: 0.7, ease: 'power3' }) : null
    const yTo = light ? gsap.quickTo(light, 'y', { duration: 0.7, ease: 'power3' }) : null
    let seeded = false
    let raf = 0
    let mx = 0, my = 0

    const proximity = () => {
      raf = 0
      // nearby elements brighten — interaction radius well beyond the element
      for (const l of links) {
        const lr = l.getBoundingClientRect()
        const fr = footer.getBoundingClientRect()
        const d = Math.hypot(lr.left - fr.left + lr.width / 2 - mx, lr.top - fr.top + lr.height / 2 - my)
        const p = Math.max(0, 1 - d / 320)
        l.style.opacity = String(0.8 + p * 0.2)
      }
    }
    const onMove = (e: MouseEvent) => {
      const r = footer.getBoundingClientRect()
      mx = e.clientX - r.left
      my = e.clientY - r.top
      if (light && !seeded) { gsap.set(light, { x: mx, y: my }); seeded = true }
      xTo?.(mx); yTo?.(my)
      if (!raf) raf = requestAnimationFrame(proximity)
    }
    const onEnter = () => { if (light) gsap.to(light, { opacity: 1, duration: 0.6, ease: 'power2.out' }) }
    const onLeave = () => {
      if (light) gsap.to(light, { opacity: 0, duration: 0.9, ease: 'power2.inOut' })
      links.forEach(l => gsap.to(l, { opacity: 1, duration: 0.5, ease: 'power2.out' }))
      zones.forEach(z => gsap.to(z, { opacity: 1, duration: 0.5, ease: 'power2.out' }))
    }
    footer.addEventListener('mousemove', onMove, { passive: true })
    footer.addEventListener('mouseenter', onEnter)
    footer.addEventListener('mouseleave', onLeave)

    // Zone emphasis: hovered 100%, adjacent ~90%, rest ~80%
    const zoneCleanups: Array<() => void> = []
    zones.forEach((z, zi) => {
      const on = () => zones.forEach((o, oi) => gsap.to(o, {
        opacity: o === z ? 1 : Math.abs(oi - zi) === 1 ? 0.9 : 0.8,
        duration: 0.45, ease: 'power2.out',
      }))
      z.addEventListener('mouseenter', on)
      zoneCleanups.push(() => z.removeEventListener('mouseenter', on))
    })

    // Per-link layers: underline grows from the cursor's entry point,
    // gentle lift + tilt, and neighbors react just enough to connect
    const linkCleanups: Array<() => void> = []
    links.forEach((link, i) => {
      const ul = link.querySelector<HTMLElement>('.fl-underline')
      const neighbors = [links[i - 1], links[i + 1]].filter(Boolean) as HTMLElement[]
      const enter = (e: MouseEvent) => {
        if (ul) {
          const lr = link.getBoundingClientRect()
          ul.style.transformOrigin = `${((e.clientX - lr.left) / lr.width) * 100}% 50%`
          gsap.to(ul, { scaleX: 1, duration: 0.45, ease: 'power4.out' })
        }
        gsap.to(link, { y: -3, rotate: 1.2, duration: 0.45, ease: 'power4.out' })
        gsap.to(neighbors, { y: -1, duration: 0.5, ease: 'power3.out' })
      }
      const leave = () => {
        // underline retracts toward its entry point — never disappears instantly
        if (ul) gsap.to(ul, { scaleX: 0, duration: 0.4, ease: 'power2.inOut' })
        gsap.to(link, { y: 0, rotate: 0, duration: 0.55, ease: 'power3.out' })
        gsap.to(neighbors, { y: 0, duration: 0.5, ease: 'power3.out' })
      }
      link.addEventListener('mouseenter', enter)
      link.addEventListener('mouseleave', leave)
      linkCleanups.push(() => {
        link.removeEventListener('mouseenter', enter)
        link.removeEventListener('mouseleave', leave)
      })
    })

    return () => {
      footer.removeEventListener('mousemove', onMove)
      footer.removeEventListener('mouseenter', onEnter)
      footer.removeEventListener('mouseleave', onLeave)
      zoneCleanups.forEach(fn => fn())
      linkCleanups.forEach(fn => fn())
      cancelAnimationFrame(raf)
      links.forEach(l => { l.style.opacity = '' })
    }
  }, [isMobile, reduced])

  // GSAP scroll animations
  useGSAP(() => {
    // Kill all existing ScrollTriggers before re-registering — prevents
    // desktop pinning from competing with native mobile scroll
    // during the isMobile state flip after hydration.
    ScrollTrigger.getAll().forEach(t => t.kill())

    if (reduced) {
      // Several hidden states are Tailwind classes, not inline styles —
      // clearProps can't reveal those, so set explicit visible values.
      gsap.set('.quote-line', { y: 0 })
      gsap.set('.center-line', { height: '100%' })
      gsap.set(['.manifesto-sub', '.split-header', '.split-item', '.footer-email'], { opacity: 1, y: 0 })
      return
    }

    if (!isMobile) {
      // ── DESKTOP: full scrub parallax + pinning ──
      const heroTrigger = { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('.hero-garv',  { y: -420, ease: 'none', scrollTrigger: heroTrigger })
      gsap.to('.hero-malik', { y: -240, ease: 'none', scrollTrigger: heroTrigger })

      // Manifesto: pinned reveal with scrub
      const mTl = gsap.timeline({ scrollTrigger: { trigger: '.manifesto-section', pin: true, start: 'top top', end: '+=160%', scrub: 1.2 } })
      mTl.to('.quote-line', { y: '0%', stagger: 0.4, ease: 'power3.out', duration: 1 })
         .to('.manifesto-sub', { opacity: 1, y: 0, duration: 0.6 }, '-=0.2')

      // Split section: scrub reveal
      const sTl = gsap.timeline({ scrollTrigger: { trigger: '.split-section', start: 'top 65%', end: 'bottom 85%', scrub: 1 } })
      sTl.to('.center-line', { height: '100%', ease: 'none', duration: 2 })
         .to('.split-header', { opacity: 1, y: 0, stagger: 0.15, duration: 1 }, '<0.3')
         .to('.split-item',   { opacity: 1, y: 0, stagger: 0.08, duration: 0.8 }, '<0.4')
    } else {
      // ── MOBILE: trigger-based animations — NO scrub, NO pin on manifesto/split ──

      // Manifesto: lines stagger in when section enters viewport, one-shot
      gsap.fromTo('.quote-line',
        { y: '100%' },
        { y: '0%', stagger: 0.12, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: '.manifesto-section', start: 'top 75%', once: true } }
      )
      gsap.fromTo('.manifesto-sub',
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 0.5,
          scrollTrigger: { trigger: '.manifesto-section', start: 'top 75%', once: true } }
      )

      // Split section: simple stagger fade-up, no scrub
      gsap.fromTo('.center-line',
        { height: '0%' },
        { height: '100%', duration: 0.8, ease: 'power2.out',
          scrollTrigger: { trigger: '.split-section', start: 'top 70%', once: true } }
      )
      gsap.fromTo('.split-header',
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.6, ease: 'power3.out',
          scrollTrigger: { trigger: '.split-section', start: 'top 70%', once: true } }
      )
      gsap.fromTo('.split-item',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, stagger: 0.06, duration: 0.5, ease: 'power2.out', delay: 0.2,
          scrollTrigger: { trigger: '.split-section', start: 'top 70%', once: true } }
      )
    }

    // ── Shared trigger-based animations — same on all devices ──
    gsap.fromTo('.footer-email',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.footer-section', start: 'top 80%', once: true } }
    )
  }, { scope: container, dependencies: [isMobile, reduced] })

  const MARQUEE_ITEMS = ['UX/UI Designer', 'Open to Work', 'Tampere, Finland', 'Interaction Design', 'User Research', 'Figma', 'Design Systems', 'Prototyping']
  const ctaBorder = theme === 'dark' ? 'rgba(255,255,255,0.28)' : 'rgba(0,0,0,0.32)'

  return (
    <main ref={container} className="overflow-x-hidden selection:bg-[#ff4d00] selection:text-black transition-colors duration-300" style={{ background: c.bg, color: c.text, '--accent-hover': c.accentText } as React.CSSProperties}>
      {/* WCAG 2.4.1 Bypass Blocks — skip link */}
      <a href="#main-content" className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-[99999] focus-visible:px-4 focus-visible:py-2 focus-visible:bg-[#ff4d00] focus-visible:text-black focus-visible:font-mono focus-visible:text-sm focus-visible:uppercase focus-visible:tracking-widest focus-visible:rounded">
        Skip to main content
      </a>

      <ThemeToggle theme={theme} toggle={toggle} c={c} />

      {/* ── NAVIGATION ──────────────────────────────────────────────────── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-8 transition-colors duration-300"
        aria-label="Site navigation"
        style={{
          background: c.navBg,
          backdropFilter: 'blur(10px)',
          borderBottom: `1px solid ${c.border}`,
          height: '52px',
        }}
      >
        {/* Logo / name */}
        <a
          href="#main-content"
          onClick={e => { e.preventDefault(); document.getElementById('main-content')?.scrollIntoView({ behavior: 'smooth' }) }}
          className="text-[9px] uppercase font-mono italic tracking-[0.25em] hover:opacity-70 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff4d00] rounded py-2"
          style={{ color: c.accentText }}
          aria-label="Garv Malik — scroll to top"
        >
          / Garv Malik
        </a>

        {/* Centre nav links — desktop only */}
        <div className="hidden md:flex items-center gap-10">
          {[
            { label: 'Home',   id: 'main-content' },
            { label: 'Work',     id: 'projects'    },
            { label: 'Approach', id: 'about-skills' },
            { label: 'About',    id: 'about'        },
            { label: 'Contact',  id: 'contact'      },
          ].map(({ label, id }) => {
            const isActive = activeSection === id
            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={e => {
                  e.preventDefault()
                  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="relative px-3 py-1 text-[10px] uppercase font-mono tracking-[0.25em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4d00] rounded"
                style={{ color: isActive ? c.accentText : c.textMuted }}
                aria-current={isActive ? 'true' : undefined}
              >
                {label}
                {/* Active indicator dot */}
                {isActive && (
                  <span
                    className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#ff4d00]"
                    aria-hidden="true"
                  />
                )}
              </a>
            )
          })}
        </div>

        {/* Right side: year + mobile menu toggle */}
        <div className="flex items-center gap-4">
          <span className="text-[9px] uppercase font-mono italic tracking-[0.25em] hidden md:inline mr-14" style={{ color: c.accentText }} aria-hidden="true">
            2026
          </span>

          {/* Mobile hamburger — gap-1.5 = 6px between 1.5px lines.
               X requires translateY of 7.5px (line height + gap). */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4d00] rounded"
            onClick={e => { e.currentTarget.focus(); setMenuOpen(o => !o) }}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span
              className="block w-5 h-[1.5px] transition-all duration-300 origin-center"
              style={{
                background: '#ff4d00',
                transform: menuOpen ? 'translateY(7.5px) rotate(45deg)' : 'none',
              }}
            />
            <span
              className="block w-5 h-[1.5px] transition-all duration-300"
              style={{
                background: '#ff4d00',
                opacity: menuOpen ? 0 : 1,
                transform: menuOpen ? 'scaleX(0)' : 'none',
              }}
            />
            <span
              className="block w-5 h-[1.5px] transition-all duration-300 origin-center"
              style={{
                background: '#ff4d00',
                transform: menuOpen ? 'translateY(-7.5px) rotate(-45deg)' : 'none',
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen menu overlay.
          inert (not just aria-hidden) when closed: aria-hidden alone
          hides content from screen readers but does not stop keyboard
          Tab from reaching the invisible links inside — inert makes the
          subtree genuinely unfocusable. useFocusTrap cycles Tab while open. */}
      <div
        ref={mobileMenuRef}
        className="md:hidden fixed inset-0 z-[49] flex flex-col justify-center items-start px-8 transition-all duration-300"
        style={{
          background: c.navBg,
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'all' : 'none',
          transform: menuOpen ? 'none' : 'translateY(-8px)',
        }}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        {[
          { label: 'Home',    id: 'main-content' },
          { label: 'Work',    id: 'projects'     },
          { label: 'Approach', id: 'about-skills' },
          { label: 'About',   id: 'about'        },
          { label: 'Contact', id: 'contact'      },
        ].map(({ label, id }, idx) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={e => {
              e.preventDefault()
              document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
              setMenuOpen(false)
            }}
            className="text-[11vw] font-black uppercase tracking-tight leading-tight transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff4d00] rounded"
            style={{
              color: activeSection === id ? c.accentText : c.text,
              transitionDelay: menuOpen ? `${idx * 40}ms` : '0ms',
            }}
          >
            {label}
          </a>
        ))}
        <div className="mt-10 flex gap-6">
          {[
            { label: 'Github',   href: 'https://github.com/garvmalik' },
            { label: 'LinkedIn', href: 'https://linkedin.com/in/thegarvmalik' },
            { label: 'Behance',  href: 'https://www.behance.net/garvmalik' },
          ].map(link => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.label} — opens in a new tab`}
              className="text-[9px] font-mono uppercase tracking-[0.25em] hover-accent transition-colors duration-200 py-2.5 px-1"
              style={{ color: c.textMuted }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>

     {/* ── HERO ── */}
      <section id="main-content" className="hero-section relative min-h-[92svh] flex flex-col justify-center pt-24 pb-20 px-6 md:px-16 overflow-hidden transition-colors duration-300 scroll-mt-[52px]" style={{ background: c.bg }} aria-label="Hero Garv Malik, UX UI Designer">
        
        {/* Living background — 4-layer fluid gradient, animates forever */}
        <FluidBackground theme={theme} />

        <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background: c.border }} aria-hidden="true" />
        <div className="absolute top-16 left-6 md:left-10 text-[9px] uppercase font-mono italic tracking-[0.25em]" style={{ color: c.accentText }} aria-hidden="true">/ Home / P. 001</div>
        {/* Name: one line on desktop, stacked on phones */}
        <div className="hero-name-wrap flex flex-col md:flex-row items-start md:gap-[2.5vw] relative z-10 w-full" aria-hidden="true">
          <div className="hero-garv">
            <LayeredText text="GARV"  className="text-[27vw] md:text-[min(15.5vw,38svh)] leading-[0.82] font-black uppercase tracking-tighter" color={c.text} />
          </div>
          <div className="hero-malik">
            <LayeredText text="MALIK" className="text-[27vw] md:text-[min(15.5vw,38svh)] leading-[0.82] font-black uppercase tracking-tighter" color={c.accentText} />
          </div>
        </div>

        {/* What I do, in one sentence */}
        <h1 className="relative z-10 mt-8 md:mt-10 max-w-[24ch] text-[1.6rem] md:text-[clamp(1.9rem,3vw,2.9rem)] font-bold tracking-tight" style={{ color: c.text, fontFamily: 'var(--font-jetbrains), monospace', lineHeight: 1.2 }}>
          <span className="sr-only">Garv Malik: </span>UX/UI designer who takes ideas from first research to working product.
        </h1>
        <p className="relative z-10 mt-5 max-w-[62ch] text-sm md:text-base leading-relaxed" style={{ color: c.textMuted }}>
          I study Human-Technology Interaction at Tampere University, and I’m looking for internships and junior roles in Finland and Europe.
        </p>

        {/* Hero CTAs */}
        <div className="relative z-10 flex flex-wrap items-center gap-3 md:gap-4 mt-8">
          <a
            href="#projects"
            onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="inline-flex items-center gap-2 px-5 py-3 border text-[13px] font-bold transition-opacity duration-200 hover:opacity-85 rounded-sm"
            style={{ background: c.accentText, borderColor: c.accentText, color: theme === 'dark' ? '#050505' : '#ffffff' }}
          >
            See my work <span aria-hidden="true">↓</span>
          </a>
          <a
            href="/garv-malik-cv.pdf"
            download
            className="inline-flex items-center gap-2 px-5 py-3 border text-[13px] hover-accent-border hover-accent transition-colors duration-200 rounded-sm"
            style={{ borderColor: ctaBorder, color: c.text }}
          >
            Download CV
          </a>
          <a
            href="mailto:thegarvmalik@gmail.com"
            className="inline-flex items-center gap-2 px-5 py-3 border text-[13px] hover-accent-border hover-accent transition-colors duration-200 rounded-sm"
            style={{ borderColor: ctaBorder, color: c.text }}
          >
            Email me
          </a>
        </div>

        <div className="absolute bottom-0 left-0 right-0 border-t" style={{ borderColor: c.border }}>
          <Marquee items={MARQUEE_ITEMS} speed={35} textColor={c.textMuted} />
        </div>
      </section>

      {/* ── WORK ── */}
      <Work c={c} onView={onViewProject} />

      <div className="w-full bg-[#ff4d00] py-3 overflow-hidden" aria-hidden="true">
        <Marquee items={['Research-Led Design', 'Design Systems', 'Figma', 'Tampere, Finland', 'UX/UI Design']} speed={60} reverse textColor="#0d0c0a" />
      </div>

      {/* ── MANIFESTO ── */}
      <section id="manifesto" className="manifesto-section relative h-screen flex flex-col justify-center px-6 md:px-16 transition-colors duration-300" style={{ background: c.bg }} aria-label="Design philosophy">
        {/* Issue 1 fix: top-16 clears the fixed nav bar (~60px) */}
        <div className="absolute top-16 left-6 md:left-10 text-[9px] uppercase font-mono italic tracking-[0.25em]" style={{ color: c.accentText }} aria-hidden="true">/ Manifesto / P. 003</div>
        {/* Issue 4 fix:
            - Font switched to Bebas Neue (heading font) — eliminates JetBrains Mono
              monospace wide-spacing that made words look broken/gapped
            - tracking-normal instead of tracking-tighter — Bebas already has tight spacing
            - indent lines use pl-[8%] on the line's own div, not ml-% which was
              misaligning when combined with the overflow-hidden clip
            - Reduced gap between lines for denser, designed look
        */}
        <blockquote className="w-full max-w-7xl flex flex-col gap-0 pt-16">
          {[
            { text: 'Good design is not',        indent: false, col: c.text    },
            { text: 'what you see first.',        indent: false,  col: c.text    },
            { text: "It's what you don't notice", indent: false, col: c.text    },
            { text: 'while everything just works.', indent: false, col: c.accentText },
          ].map((line, i) => (
            <div
              key={i}
              className={`overflow-hidden leading-none ${line.indent ? 'pl-[8%] md:pl-[10%]' : ''}`}
            >
              <p
                className="quote-line translate-y-full uppercase leading-[0.92] text-[10vw] md:text-[8vw]"
                style={{
                  color: line.col,
                  fontFamily: "'Bebas Neue', sans-serif",
                  letterSpacing: '0.01em',
                  fontWeight: 400,
                }}
              >
                {line.text}
              </p>
            </div>
          ))}
          <div className="overflow-hidden mt-8 ml-auto">
            <p className="manifesto-sub opacity-0 translate-y-4 text-[9px] font-mono uppercase tracking-[0.3em] text-right max-w-xs leading-loose" style={{ color: c.textMuted }}>
              — A belief in invisible craft.<br />In clarity over complexity. In design that earns trust.
            </p>
          </div>
        </blockquote>
      </section>

      {/* ── SPLIT — What I Build / What Moves Me ── */}
      <section id="about-skills" className="split-section relative min-h-screen w-full border-t flex flex-col md:flex-row px-6 md:px-16 py-28 md:py-36 gap-16 md:gap-0 transition-colors duration-300 scroll-mt-[52px]" style={{ background: c.bg, borderColor: c.border }} aria-label="Skills and values">
        <div className="absolute top-16 left-6 md:left-10 text-[9px] uppercase font-mono italic tracking-[0.25em]" style={{ color: c.accentText }} aria-hidden="true">/ Approach / P. 004</div>
        <div className="center-line absolute left-1/2 top-0 w-[1px] h-0 -translate-x-1/2 hidden md:block" style={{ background: 'rgba(255,77,0,0.22)' }} aria-hidden="true" />
        <div className="w-full md:w-1/2 md:pr-20 flex flex-col justify-center pt-16 md:pt-0">
          <p className="split-header opacity-0 translate-y-6 text-[9px] uppercase mb-5 font-mono tracking-[0.3em]" style={{ color: c.accentText }} aria-hidden="true">What I Do</p>
          <h2 className="split-header opacity-0 translate-y-6 text-6xl md:text-7xl font-black uppercase leading-[0.88] mb-10 tracking-tight" style={{ color: c.text }}>What<br />I Build</h2>
          <dl className="flex flex-col">
            <ListRow label="Design"  value="UX/UI · Design Systems"      borderColor={c.border} textColor={c.textMuted} labelColor={c.accentText} />
            <ListRow label="Process" value="User Flows · Prototyping"     borderColor={c.border} textColor={c.textMuted} labelColor={c.accentText} />
            <ListRow label="Tools"   value="Figma · Miro · Mural"         borderColor={c.border} textColor={c.textMuted} labelColor={c.accentText} />
            <ListRow label="Research" value="Interviews · Testing · Affinity Mapping" borderColor={c.border} textColor={c.textMuted} labelColor={c.accentText} />
          </dl>
        </div>
        <div className="w-full md:w-1/2 md:pl-20 flex flex-col justify-center">
          <p className="split-header opacity-0 translate-y-6 text-[9px] uppercase mb-5 font-mono tracking-[0.3em]" style={{ color: c.accentText }} aria-hidden="true">What Drives Me</p>
          <h2 className="split-header opacity-0 translate-y-6 text-6xl md:text-7xl font-black uppercase leading-[0.88] mb-10 tracking-tight" style={{ color: c.text }}>What<br />Moves Me</h2>
          <dl className="flex flex-col">
            <ListRow label="Principle"     value="Human-centered clarity"        borderColor={c.border} textColor={c.textMuted} labelColor={c.accentText} />
            <ListRow label="Interest"      value="Emotional interaction"          borderColor={c.border} textColor={c.textMuted} labelColor={c.accentText} />
            <ListRow label="Curious about" value="Behavior and research"          borderColor={c.border} textColor={c.textMuted} labelColor={c.accentText} />
            <ListRow label="Goal"          value="Interfaces that feel intuitive" borderColor={c.border} textColor={c.textMuted} labelColor={c.accentText} />
          </dl>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="about-section relative min-h-screen flex flex-col justify-center px-6 md:px-16 py-28 border-t overflow-hidden transition-colors duration-300 scroll-mt-[52px]" style={{ background: c.bg, borderColor: c.border }} aria-label="About Garv Malik">
        <div className="absolute top-16 left-6 md:left-10 text-[9px] uppercase font-mono italic tracking-[0.25em]" style={{ color: c.accentText }} aria-hidden="true">/ About / P. 005</div>

        {/* WHO AM I */}
        <h2 className="flex flex-col mb-8 md:mb-12 pt-16 md:pt-6" aria-label="Who am I">
          <span className="text-[22vw] md:text-[11vw] font-black uppercase leading-[0.82] tracking-[-0.02em]" style={{ color: c.text, fontFamily: "'Bebas Neue', sans-serif" }}>WHO</span>
          <span className="text-[22vw] md:text-[11vw] font-black uppercase leading-[0.82] tracking-[-0.02em]" style={{ color: c.accentText, fontFamily: "'Bebas Neue', sans-serif" }}>AM I</span>
        </h2>

        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-14 md:gap-20 items-center">
          <ul className="flex flex-col gap-4" aria-label="Credentials">
            {['M.Sc. Human-Technology Interaction', 'Tampere University, Finland', 'UX/UI Design · Research · Accessibility'].map(item => (
              <li key={item} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#ff4d00] flex-shrink-0" aria-hidden="true" />
                <span className="text-[11px] font-mono uppercase tracking-[0.22em]" style={{ color: c.textMuted }}>{item}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-5">
            <p className="text-base md:text-lg font-mono leading-relaxed" style={{ color: c.text }}>I'm Garv — a UI/UX Designer with a background in Computer Science, currently pursuing a Master's in Human-Technology Interaction at Tampere University, Finland.</p>
            <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>I like taking something that feels complicated and making it feel obvious in hindsight. Most of my projects start the same way — talking to people, watching where they actually get stuck, before a single screen gets designed. I've built a mood-based city discovery app, a relocation guide for international students, a sports meetup platform, a voice AI that helps patients say the things they're too embarrassed to tell their doctor, and most recently two weather apps: one for photographers, one for aurora watchers. Different problems, same instinct: figure out what's actually in someone's way, then get out of it.</p>

            <blockquote className="border-l-2 border-[#ff4d00] pl-4">
              <p className="font-mono text-sm italic" style={{ color: c.text }}>"Good design removes itself from the conversation." — that's what I'm working towards.</p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ── FOOTER — interactive motion surface ──
          Calm motion: slow fluid
          layers idle underneath, a cursor-carried light with inertia,
          zone emphasis, and layered link interactions. */}
      <footer id="contact" className="footer-section min-h-screen flex flex-col justify-center px-6 md:px-16 border-t relative overflow-hidden transition-colors duration-300 scroll-mt-[52px]" style={{ background: c.bg, borderColor: c.border }} aria-label="Contact and social links">
        {/* Ambient layers — mesh drift 52s/61s, bloom 19s, noise */}
        <FluidBackground theme={theme} slow />
        {/* Cursor-carried light — GSAP quickTo gives it soft lag */}
        <div className="footer-cursor-light" aria-hidden="true" />

        <div className="absolute top-16 left-6 md:left-10 text-[9px] uppercase font-mono italic tracking-[0.25em]" style={{ color: c.accentText }} aria-hidden="true">/ Contact / P. 006</div>
        <div className="footer-plus absolute right-6 md:right-10 top-1/2 text-[22vw] font-black leading-none select-none pointer-events-none" style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.03)' }} aria-hidden="true">+</div>

        <div className="footer-email opacity-0 mt-20 mb-10 relative z-10" data-zone="email">
          <p className="text-[11px] font-mono uppercase tracking-[0.25em] mb-6 font-bold" style={{ color: c.accentText }}>Open to UX/UI internships and junior roles in Finland and Europe.</p>
          <LuminousEmail text="THEGARVMALIK@GMAIL.COM" theme={theme} c={c} />
          <a
            href="mailto:thegarvmalik@gmail.com"
            className="footer-link inline-block mt-4 text-[10px] font-mono uppercase tracking-[0.25em] hover-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4d00] rounded py-1.5 px-1"
            style={{ color: c.textFaint }}
          >
            or open mail app ↗
            <span className="fl-underline" aria-hidden="true" />
            <span className="fl-glow" aria-hidden="true" />
          </a>
        </div>
        <div className="w-full h-[1px] mb-10 relative z-10" style={{ background: c.border }} aria-hidden="true" />
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 relative z-10" data-zone="links">
          <nav className="flex flex-wrap gap-6 md:gap-8" aria-label="Social and professional links">
            {[
              { label: 'Github',   href: 'https://github.com/garvmalik',         display: 'Github ↗' },
              { label: 'LinkedIn', href: 'https://linkedin.com/in/thegarvmalik', display: 'LinkedIn ↗' },
              { label: 'Behance',  href: 'https://www.behance.net/garvmalik',    display: 'Behance ↗' },
            ].map(link => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
                aria-label={`${link.label} — opens in a new tab`}
                className="footer-link text-[11px] font-mono uppercase tracking-[0.2em] hover-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4d00] rounded py-1.5 px-1"
                style={{ color: c.textMuted }}>
                {link.display}
                <span className="fl-underline" aria-hidden="true" />
                <span className="fl-glow" aria-hidden="true" />
              </a>
            ))}
            <a
              href="/garv-malik-cv.pdf"
              download
              aria-label="Download CV PDF"
              className="footer-link text-[11px] font-mono uppercase tracking-[0.2em] hover-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4d00] rounded py-1.5 px-1"
              style={{ color: c.textMuted }}
            >
              CV ↓
              <span className="fl-underline" aria-hidden="true" />
              <span className="fl-glow" aria-hidden="true" />
            </a>
          </nav>
          <p className="text-[11px] font-mono uppercase tracking-[0.2em]" style={{ color: c.textMuted }}>© 2026 Garv Malik</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 border-t py-1" style={{ borderColor: c.border }} data-zone="meta" aria-hidden="true">
          <Marquee items={['Open to Work', 'Internships & Junior Roles', 'Finland & Europe', 'Interaction Design', 'Research-Led', 'Tampere, Finland']} speed={30} textColor={c.textFaint} />
        </div>
      </footer>
    </main>
  )
}