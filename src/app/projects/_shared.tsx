"use client"
/**
 * _shared.tsx — Shared theme system, tokens, and UI components
 * used across all three project detail pages.
 *
 * WCAG 2.1 AA contrast ratios (verified):
 *  dark  text #e6e2d3 / bg #050505       = 15.71:1 AAA ✓
 *  dark  muted #a09c8f / bg #050505      =  7.42:1 AA  ✓
 *  dark  accentText #ff4d00 / #050505    =  6.13:1 AA  ✓
 *  light text #0d0c0a / bg #f5f2ec       = 17.50:1 AAA ✓
 *  light muted #4a4742 / bg #f5f2ec      =  8.28:1 AA  ✓
 *  light accentText #c03000 / #f5f2ec    =  5.19:1 AA  ✓
 *  NOTE: decorative #ff4d00 on light bg = 2.98:1 — only used with aria-hidden
 */

import { useEffect, useRef, useState, useCallback } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import Image from 'next/image'

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

// ─── Focus trap ───────────────────────────────────────────────────────────────
// Shared by the mobile nav overlay and the image lightbox (WCAG 2.4.3,
// 2.1.2): while `active`, Tab/Shift+Tab cycle only within the container,
// focus moves in on open, and returns to whatever triggered it on close.
export function useFocusTrap(containerRef: React.RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    if (!active || !containerRef.current) return
    const container = containerRef.current
    const previouslyFocused = document.activeElement as HTMLElement | null

    const focusables = () => Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE))
      .filter(el => el.offsetParent !== null)   // skip anything hidden

    // Move focus in — prefer the first focusable element so keyboard
    // users land somewhere useful, not just on the container itself.
    const first = focusables()[0]
    first?.focus()

    const onKeydown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      const els = focusables()
      if (els.length === 0) return
      const firstEl = els[0]
      const lastEl = els[els.length - 1]
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault()
        lastEl.focus()
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault()
        firstEl.focus()
      }
    }
    container.addEventListener('keydown', onKeydown)
    return () => {
      container.removeEventListener('keydown', onKeydown)
      previouslyFocused?.focus()
    }
  }, [active, containerRef])
}

// ─── Theme hook ───────────────────────────────────────────────────────────────
export function useTheme() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    // Safe: localStorage only available client-side, useEffect never runs on server
    const stored = localStorage.getItem('gm-theme') as 'dark' | 'light' | null
    if (stored) setTheme(stored)
  }, [])

  const toggle = useCallback(() => {
    setTheme(prev => {
      const next = prev === 'dark' ? 'light' : 'dark'
      localStorage.setItem('gm-theme', next)
      return next
    })
  }, [])

  return { theme, toggle }
}

// ─── Design token map ─────────────────────────────────────────────────────────
export const T = {
  dark: {
    bg:          '#050505',
    surface:     '#0d0d0d',
    text:        '#e6e2d3',
    textMuted:   '#a09c8f',
    textFaint:   '#8a857a',
    accent:      '#ff4d00',
    // accentText: accessible orange for visible text — same as accent in dark (6.13:1)
    accentText:  '#ff4d00',
    border:      'rgba(255,255,255,0.07)',
    navBg:       'rgba(5,5,5,0.94)',
    toggleBg:    '#161616',
    toggleFg:    '#e6e2d3',
    cardBg:      '#080808',
  },
  light: {
    bg:          '#f5f2ec',
    surface:     '#eae7df',
    text:        '#0d0c0a',
    textMuted:   '#4a4742',
    textFaint:   '#625e57',
    accent:      '#ff4d00',
    // accentText: darker orange for visible text on light bg — 5.19:1 (WCAG AA ✓)
    // #ff4d00 on #f5f2ec is only 2.98:1 so we use #c03000 for text labels
    accentText:  '#c03000',
    border:      'rgba(0,0,0,0.10)',
    navBg:       'rgba(245,242,236,0.92)',
    toggleBg:    '#dedad2',
    toggleFg:    '#0d0c0a',
    cardBg:      '#eae7df',
  },
}
export type Tokens = typeof T.dark

// ─── Theme toggle ─────────────────────────────────────────────────────────────
// Sits inside the 52px top bar (left of the hamburger on mobile) so it never
// covers page content. z-51 = just above the nav, below lightboxes/overlays.
export const ThemeToggle = ({
  theme, toggle, c,
}: {
  theme: 'dark' | 'light', toggle: () => void, c: Tokens
}) => (
  <button
    onClick={toggle}
    aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    className="fixed top-[6px] right-[68px] md:right-7 z-[51] w-10 h-10 rounded-full border flex items-center justify-center transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4d00]"
    style={{ background: c.toggleBg, borderColor: 'rgba(255,77,0,0.35)' }}
  >
    {theme === 'dark' ? (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={c.toggleFg} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="5"/>
        <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
        <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
      </svg>
    ) : (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={c.toggleFg} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
      </svg>
    )}
  </button>
)

// ─── Site nav ─────────────────────────────────────────────────────────────────
export const SiteNav = ({ c, projectLinks, projectName }: {
  c: Tokens
  projectLinks?: { label: string; href: string }[]
  projectName?: string
}) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  useFocusTrap(menuRef, menuOpen)

  useEffect(() => {
    // Only attach Escape listener when menu is actually open — avoids
    // an always-on global keydown handler that fires on every keystroke.
    if (!menuOpen) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [menuOpen])

  const defaultLinks = [
    { label: 'Portfolio',        href: '/' },
    ...(projectLinks ?? [
      { label: 'CityLoop',       href: '/projects/cityloop'         },
      { label: 'MyTown',         href: '/projects/mytown'           },
      { label: 'PlayPal',        href: '/projects/playpal'          },
      { label: 'Noise & React',  href: '/projects/noise-experiment' },
      { label: 'Talos Care',     href: '/projects/talos'            },
      { label: 'EEG Thesis',     href: '/projects/eeg-adhd'         },
      { label: 'Valo',           href: '/projects/valo'             },
      { label: 'Kajo',           href: '/projects/kajo'             },
    ]),
  ]

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-8 transition-colors duration-300"
        style={{
          background: c.navBg,
          borderBottom: `1px solid ${c.border}`,
          backdropFilter: 'blur(12px)',
          height: '52px',
        }}
        aria-label="Site navigation"
      >
        <Link
          href="/"
          className="text-[9px] uppercase font-mono italic tracking-[0.25em] hover:opacity-70 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4d00] rounded py-2"
          style={{ color: c.accentText }}
        >
          / Garv Malik {projectName ? `/ ${projectName}` : '/ Vol. 1'}
        </Link>

        <div className="flex items-center gap-4">
          <span className="text-[9px] uppercase font-mono italic tracking-[0.25em] hidden md:inline mr-14" style={{ color: c.accentText }} aria-hidden="true">2026</span>

          {/* Mobile hamburger — gap-1.5 = 6px between 1.5px lines.
               X requires translateY of 7.5px (line height + gap). */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4d00] rounded"
            onClick={e => { e.currentTarget.focus(); setMenuOpen(o => !o) }}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span className="block w-5 h-[1.5px] transition-all duration-300 origin-center"
              style={{ background: '#ff4d00', transform: menuOpen ? 'translateY(7.5px) rotate(45deg)' : 'none' }} />
            <span className="block w-5 h-[1.5px] transition-all duration-300"
              style={{ background: '#ff4d00', opacity: menuOpen ? 0 : 1, transform: menuOpen ? 'scaleX(0)' : 'none' }} />
            <span className="block w-5 h-[1.5px] transition-all duration-300 origin-center"
              style={{ background: '#ff4d00', transform: menuOpen ? 'translateY(-7.5px) rotate(-45deg)' : 'none' }} />
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen overlay.
          inert (not just aria-hidden) when closed: aria-hidden alone
          hides content from screen readers but does NOT stop keyboard
          Tab from reaching the invisible links inside — inert makes the
          whole subtree genuinely unfocusable, matching what aria-hidden
          implies. useFocusTrap takes over Tab-cycling while open. */}
      <div
        ref={menuRef}
        className="md:hidden fixed inset-0 z-[49] flex flex-col justify-center items-start px-8 transition-all duration-300"
        style={{
          background: c.navBg,
          backdropFilter: 'blur(16px)',
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'all' : 'none',
          transform: menuOpen ? 'none' : 'translateY(-8px)',
        }}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        {defaultLinks.map(({ label, href }, idx) => (
          <Link
            key={href}
            href={href}
            onClick={() => setMenuOpen(false)}
            className="text-[11vw] font-black uppercase tracking-tight leading-tight transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff4d00] rounded hover-accent"
            style={{
              color: c.text,
              transitionDelay: menuOpen ? `${idx * 40}ms` : '0ms',
            }}
          >
            {label}
          </Link>
        ))}
        <div className="mt-10 flex gap-6">
          {[
            { label: 'Github',   href: 'https://github.com/garvmalik'         },
            { label: 'LinkedIn', href: 'https://linkedin.com/in/thegarvmalik' },
            { label: 'Behance',  href: 'https://www.behance.net/garvmalik'    },
          ].map(link => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.label} — opens in a new tab`}
              onClick={() => setMenuOpen(false)}
              className="text-[9px] font-mono uppercase tracking-[0.25em] hover-accent transition-colors duration-200 py-2.5 px-1"
              style={{ color: c.textMuted }}
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>
    </>
  )
}

// ─── Back button ──────────────────────────────────────────────────────────────
export const BackButton = ({ c }: { c: Tokens }) => (
  <Link
    href="/"
    className="inline-flex items-center gap-3 text-[9px] uppercase font-mono tracking-[0.3em] hover:opacity-70 transition-opacity group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff4d00] rounded"
    style={{ color: c.accentText }}
    aria-label="Back to portfolio homepage"
  >
    <span
      className="w-7 h-7 rounded-full border border-[#ff4d00] flex items-center justify-center group-hover:bg-[#ff4d00] transition-colors duration-200"
      aria-hidden="true"
    >
      <span className="text-[9px] text-[#ff4d00] group-hover:text-black transition-colors">←</span>
    </span>
    Back to Portfolio
  </Link>
)

// ─── Project navigation (prev / next) ─────────────────────────────────────────
// ─── Hire CTA — shown at the bottom of every project page ────────────────────
export const HireCTA = ({ c }: { c: Tokens }) => (
  <div
    className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-t py-10 transition-colors duration-300"
    style={{ borderColor: c.border }}
  >
    <div>
      <p className="text-[9px] uppercase font-mono tracking-[0.3em] mb-2" style={{ color: c.accentText }}>
        Open to UX/UI internships & junior roles — Finland & Europe
      </p>
      <p className="font-mono text-sm" style={{ color: c.textMuted }}>
        Interested in working together?
      </p>
    </div>
    <a
      href="mailto:thegarvmalik@gmail.com"
      className="inline-flex items-center gap-3 px-5 py-3 border text-[10px] font-mono uppercase tracking-[0.2em] hover-accent-border hover-accent transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4d00] rounded-sm"
      style={{ borderColor: c.border, color: c.textMuted }}
    >
      thegarvmalik@gmail.com
      <span className="text-[#ff4d00]">→</span>
    </a>
  </div>
)

export const ProjectNav = ({
  prev, next, c,
}: {
  prev?: { label: string; href: string }
  next?: { label: string; href: string }
  c: Tokens
}) => (
  <div className="section-block">
    <HireCTA c={c} />
    <div className="border-t pt-10 flex justify-between items-center" style={{ borderColor: c.border }}>
    {prev ? (
      <Link
        href={prev.href}
        className="flex items-center gap-3 text-[9px] uppercase font-mono tracking-[0.3em] hover-accent transition-colors duration-200 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4d00] rounded"
        style={{ color: c.textMuted }}
      >
        <span className="w-6 h-6 rounded-full border flex items-center justify-center group-hover-accent-border transition-colors" style={{ borderColor: c.border }} aria-hidden="true">
          <span className="text-[8px]">←</span>
        </span>
        {prev.label}
      </Link>
    ) : <BackButton c={c} />}

    {next && (
      <Link
        href={next.href}
        className="flex items-center gap-3 text-[9px] uppercase font-mono tracking-[0.3em] hover-accent transition-colors duration-200 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4d00] rounded"
        style={{ color: c.textMuted }}
        aria-label={`Next project: ${next.label}`}
      >
        {next.label}
        <span className="w-6 h-6 rounded-full border flex items-center justify-center group-hover-accent-border transition-colors" style={{ borderColor: c.border }} aria-hidden="true">
          <span className="text-[8px]">→</span>
        </span>
      </Link>
    )}
    </div>
  </div>
)

// ─── Stat row (project metadata) ──────────────────────────────────────────────
export const Stat = ({
  label, value, c,
}: {
  label: string, value: string, c: Tokens
}) => (
  <div className="flex flex-col gap-2 py-6 transition-colors duration-300">
    <span className="text-[9px] uppercase font-mono tracking-[0.3em]" style={{ color: c.accentText }}>{label}</span>
    <span className="text-sm font-mono leading-snug" style={{ color: c.textMuted }}>{value}</span>
  </div>
)

// ─── Section heading ──────────────────────────────────────────────────────────
export const SectionHeading = ({
  num, title, c,
}: {
  num: string, title: string, c: Tokens
}) => (
  <div className="flex items-center gap-4 mb-8">
    <span className="text-[9px] font-mono tracking-[0.3em]" style={{ color: c.accentText }} aria-hidden="true">{num}</span>
    <div className="flex-1 h-[1px] transition-colors duration-300" style={{ background: c.border }} aria-hidden="true" />
    <h2 className="text-[11px] uppercase font-mono tracking-[0.25em]" style={{ color: c.textMuted }}>{title}</h2>
  </div>
)

// ─── Process step ─────────────────────────────────────────────────────────────
// Note: onMouseEnter/Leave mutate style directly — intentional, avoids
// a state update + re-render just for a hover color change.
export const ProcessStep = ({
  step, body, c, accentBorder = '#ff4d00',
}: {
  step: string, body: string, c: Tokens, accentBorder?: string
}) => (
  <div
    className="border-l pl-8 transition-colors duration-300"
    style={{ borderColor: c.border }}
    onMouseEnter={e => (e.currentTarget.style.borderColor = accentBorder + '66')}
    onMouseLeave={e => (e.currentTarget.style.borderColor = c.border)}
  >
    <p className="text-[9px] uppercase font-mono tracking-[0.3em] mb-2" style={{ color: c.accentText }}>{step}</p>
    <p className="font-mono text-sm leading-relaxed" style={{ color: c.textMuted }}>{body}</p>
  </div>
)

// ─── Card ─────────────────────────────────────────────────────────────────────
export const Card = ({
  children, c, accentBorder,
}: {
  children: React.ReactNode, c: Tokens, accentBorder?: string
}) => (
  <div
    className="border p-5 transition-colors duration-300"
    style={{ borderColor: c.border, background: c.cardBg }}
    onMouseEnter={e => { if (accentBorder) e.currentTarget.style.borderColor = accentBorder + '55' }}
    onMouseLeave={e => (e.currentTarget.style.borderColor = c.border)}
  >
    {children}
  </div>
)

// ─── Tag pill ─────────────────────────────────────────────────────────────────
export const Tag = ({ label, c }: { label: string, c: Tokens }) => (
  <span
    className="px-3 py-1 border text-[9px] font-bold uppercase font-mono tracking-widest transition-colors duration-200"
    style={{ borderColor: c.border, color: c.textMuted }}
  >
    {label}
  </span>
)

// ─── Persona grid ─────────────────────────────────────────────────────────────
export const PersonaGrid = ({
  columns, c,
}: {
  columns: { heading: string, items: string[] }[]
  c: Tokens
}) => (
  <div className="grid md:grid-cols-3 gap-8">
    {columns.map(col => (
      <div key={col.heading}>
        <p className="text-[9px] uppercase font-mono tracking-widest mb-3" style={{ color: c.textFaint }}>{col.heading}</p>
        <div className="space-y-1">
          {col.items.map(item => (
            <p key={item} className="text-xs font-mono leading-relaxed" style={{ color: c.textMuted }}>— {item}</p>
          ))}
        </div>
      </div>
    ))}
  </div>
)

// ─── Lightbox image ───────────────────────────────────────────────────────────
// Wraps any image (or image-containing element) in a click-to-expand control.
// Clicking opens a fullscreen viewer; Esc, backdrop click, or ✕ closes it.
export const LightboxImage = ({ src, alt, caption, children, className = '' }: {
  src: string
  alt: string
  caption?: string
  children: React.ReactNode
  className?: string
}) => {
  const [open, setOpen] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  useFocusTrap(dialogRef, open)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={e => { e.currentTarget.focus(); setOpen(true) }}
        className={`block w-full text-left cursor-zoom-in relative group/zoom focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4d00] ${className}`}
        aria-label={`Enlarge image: ${alt}`}
      >
        {children}
        <span
          className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center text-[12px] opacity-0 group-hover/zoom:opacity-100 transition-opacity duration-200 pointer-events-none"
          style={{ background: 'rgba(0,0,0,0.65)', color: '#fff' }}
          aria-hidden="true"
        >
          ⤢
        </span>
      </button>
      {open && createPortal(
        <div
          ref={dialogRef}
          className="fixed inset-0 z-[99990] flex flex-col items-center justify-center p-4 md:p-10"
          style={{ background: 'rgba(3,3,3,0.94)' }}
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={alt}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            className="max-w-[94vw] max-h-[84vh] object-contain lightbox-pop"
            onClick={e => e.stopPropagation()}
          />
          {caption && (
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: 'rgba(255,255,255,0.6)' }}>
              {caption}
            </p>
          )}
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close image viewer"
            className="absolute top-4 right-4 md:top-6 md:right-6 w-11 h-11 rounded-full border flex items-center justify-center text-base transition-colors hover-accent-border hover-accent"
            style={{ borderColor: 'rgba(255,255,255,0.3)', color: 'rgba(255,255,255,0.85)' }}
          >
            ✕
          </button>
        </div>,
        document.body
      )}
    </>
  )
}

// ─── Skip to content link ─────────────────────────────────────────────────────
export const SkipLink = () => (
  <a
    href="#main-content"
    className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[99999] focus:px-4 focus:py-2 focus:bg-[#ff4d00] focus:text-black focus:font-mono focus:text-sm focus:uppercase focus:tracking-widest focus:rounded"
  >
    Skip to content
  </a>
)

// ─── Screenshot strip ─────────────────────────────────────────────────────────
// Horizontal, snap-scrolling row of click-to-expand screenshots. Used by the
// newer case studies (Valo, Kajo) that have both desktop and phone captures.
export const ScreenStrip = ({ screens, width, height, c }: {
  screens: { src: string; label: string }[]
  width: number
  height: number
  c: Tokens
}) => (
  <div
    className="flex gap-4 overflow-x-auto pb-2"
    style={{ scrollSnapType: 'x mandatory', msOverflowStyle: 'none', scrollbarWidth: 'none' }}
  >
    {screens.map(screen => (
      <div key={screen.src} className="flex-shrink-0 flex flex-col gap-2.5" style={{ scrollSnapAlign: 'start' }}>
        <LightboxImage src={screen.src} alt={screen.label} caption={screen.label}>
          <div className="overflow-hidden border" style={{ width, height, borderColor: c.border }}>
            <Image
              src={screen.src}
              alt={screen.label}
              width={width}
              height={height}
              loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }}
            />
          </div>
        </LightboxImage>
        <p className="font-mono uppercase" style={{ fontSize: '8px', letterSpacing: '0.12em', color: c.textFaint, width }}>
          {screen.label}
        </p>
      </div>
    ))}
  </div>
)

// ─── Full-width figure ────────────────────────────────────────────────────────
// A single large, click-to-expand image with a caption underneath.
export const Figure = ({ src, alt, caption, width, height, c }: {
  src: string
  alt: string
  caption?: string
  width: number
  height: number
  c: Tokens
}) => (
  <figure>
    <LightboxImage src={src} alt={alt} caption={caption}>
      <div className="overflow-hidden border" style={{ borderColor: c.border }}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          sizes="(min-width: 1280px) 1152px, 100vw"
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
      </div>
    </LightboxImage>
    {caption && (
      <figcaption className="font-mono mt-3" style={{ fontSize: '10px', letterSpacing: '0.04em', color: c.textFaint }}>
        {caption}
      </figcaption>
    )}
  </figure>
)

// ─── At a glance ──────────────────────────────────────────────────────────────
// Problem / my part / result, right under the hero, for readers who only have
// a minute.
export const Glance = ({ items, c, accent }: {
  items: { label: string; text: string }[]
  c: Tokens
  accent: string
}) => (
  <section
    aria-label="Project at a glance"
    className="grid md:grid-cols-3 gap-8 md:gap-10 px-6 md:px-16 py-12 border-b transition-colors duration-300"
    style={{ borderColor: c.border }}
  >
    {items.map(i => (
      <div key={i.label} className="border-t-2 pt-4" style={{ borderColor: accent }}>
        <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] mb-3" style={{ color: accent, fontFamily: 'inherit', fontWeight: 800 }}>{i.label}</h2>
        <p className="font-mono text-sm leading-relaxed" style={{ color: c.text }}>{i.text}</p>
      </div>
    ))}
  </section>
)

// ─── Design decision ──────────────────────────────────────────────────────────
// One decision, the reason for it, and the screen that shows it.
export const Decision = ({ title, children, media, c, flip = false }: {
  title: string
  children: React.ReactNode
  media: React.ReactNode
  c: Tokens
  flip?: boolean
}) => (
  <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
    <div className={flip ? 'md:order-2' : ''}>
      <h3 className="text-xl md:text-2xl font-black uppercase leading-tight tracking-tight mb-5" style={{ color: c.text, fontFamily: 'inherit', fontWeight: 800 }}>{title}</h3>
      <div className="space-y-4 font-mono text-sm leading-relaxed max-w-xl" style={{ color: c.textMuted }}>{children}</div>
    </div>
    <div className={flip ? 'md:order-1' : ''}>{media}</div>
  </div>
)

// ─── Phone screenshot ─────────────────────────────────────────────────────────
export const PhoneShot = ({ src, alt, caption, width, height, c }: {
  src: string
  alt: string
  caption: string
  width: number
  height: number
  c: Tokens
}) => (
  <figure className="w-full max-w-[260px] mx-auto">
    <LightboxImage src={src} alt={alt} caption={caption}>
      <div className="overflow-hidden border rounded-2xl" style={{ borderColor: c.border }}>
        <Image src={src} alt={alt} width={width} height={height} sizes="260px" loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} />
      </div>
    </LightboxImage>
    <figcaption className="font-mono text-[11px] leading-relaxed mt-3" style={{ color: c.textMuted }}>{caption}</figcaption>
  </figure>
)
