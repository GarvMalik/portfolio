"use client"

import { useRef, type MouseEvent, type PointerEvent } from "react"
import { NordicLightCanvas, type CanvasRipple } from "./NordicLightCanvas"
import { TampereHorizon } from "./TampereHorizon"

export function HeroSection() {
  const pointerRef = useRef({ x: 0, y: 0, active: false })
  const ripplesRef = useRef<CanvasRipple[]>([])

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return
    const rect = e.currentTarget.getBoundingClientRect()
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    }
  }

  const handlePointerLeave = () => {
    pointerRef.current.active = false
  }

  const handleClick = (e: MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null
    if (target?.closest("a, button, [role='slider']")) return
    const rect = e.currentTarget.getBoundingClientRect()
    ripplesRef.current.push({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      bornAt: performance.now(),
    })
    if (ripplesRef.current.length > 5) {
      ripplesRef.current.shift()
    }
  }

  return (
    <section
      aria-label="Introduction"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      className="relative -mt-16 overflow-hidden lg:min-h-[min(86svh,760px)] flex flex-col justify-between pt-24 pb-10 sm:pt-32 sm:pb-14"
    >
      {/* Interactive 60fps Tiny-Box Nordic Light & Aurora Canvas (pauses when offscreen/hidden) */}
      <NordicLightCanvas
        variant="hero"
        pointerRef={pointerRef}
        ripplesRef={ripplesRef}
      />

      {/* Contrast-safe central veil so typography stays > 14:1 across every sky phase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 64% at 50% 48%, var(--bg) 40%, transparent 100%)",
        }}
      />

      {/* Organic bottom fade into --bg so the hero dissolves seamlessly into Work */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
        style={{
          background: "linear-gradient(to bottom, transparent, var(--bg))",
        }}
      />

      {/* Monumental Staggered Editorial Statement */}
      <div className="relative z-10 site-frame pt-4 pb-10 sm:pt-8 sm:pb-16">
        <h1 className="font-display font-normal tracking-[-0.036em] leading-[0.94] text-[clamp(2.55rem,10.2vw,3.35rem)] sm:text-[clamp(3.6rem,7.2vw,6.8rem)]">
          <span className="mask-reveal-wrap">
            <span className="mask-reveal-line">Design that thinks,</span>
          </span>
          <span className="mask-reveal-wrap">
            <span className="mask-reveal-line mask-reveal-line--delay italic md:text-right mt-1 sm:mt-2">
              software that ships.
            </span>
          </span>
        </h1>
      </div>

      {/* Bottom Hero Rail: Direct Bio + Signature Tampere Solar Arc Instrument */}
      <div className="relative z-10 site-frame grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7 space-y-6">
          <p
            className="text-base sm:text-lg leading-[1.62] max-w-xl"
            style={{ color: "var(--ink-secondary)" }}
          >
            I&apos;m{" "}
            <strong className="font-medium" style={{ color: "var(--ink)" }}>
              Garv Malik
            </strong>
            , an M.Sc. Human-Technology Interaction student in Tampere with a
            Computer Science degree. I turn interviews, lab studies, and
            token-bound systems into live software.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-transform hover:scale-[1.02] active:scale-[0.98]"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--bg)",
              }}
            >
              <span>Explore 8 projects</span>
              <span aria-hidden="true">↓</span>
            </a>
            <a
              href="/garv-malik-cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link font-medium"
              style={{ color: "var(--ink)" }}
            >
              Read CV ↗
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 lg:flex lg:justify-end">
          <TampereHorizon />
        </div>
      </div>
    </section>
  )
}
