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
    if (ripplesRef.current.length > 6) {
      ripplesRef.current.shift()
    }
  }

  return (
    <section
      aria-label="Introduction"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      className="relative -mt-16 overflow-hidden border-b min-h-[min(92svh,840px)] flex flex-col justify-between pt-24 pb-10 sm:pt-28 sm:pb-12"
      style={{ borderColor: "var(--border)" }}
    >
      {/* Interactive 60fps Bayer-dithered Nordic Light & Aurora Canvas */}
      <NordicLightCanvas pointerRef={pointerRef} ripplesRef={ripplesRef} />

      {/* Central contrast-safe veil so typography stays > 14:1 across every sky phase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 64% at 50% 48%, var(--bg) 42%, transparent 100%)",
        }}
      />

      {/* Top Architectural Colophon */}
      <div className="relative z-10 site-frame flex items-center justify-between text-xs font-tabular">
        <span
          className="px-2.5 py-1 rounded-full border backdrop-blur-md"
          style={{
            backgroundColor: "var(--nav-bg)",
            borderColor: "var(--border)",
            color: "var(--ink-secondary)",
          }}
        >
          Tampere, Finland · 61.5° N
        </span>
        <span
          className="hidden sm:inline-block px-2.5 py-1 rounded-full border backdrop-blur-md"
          style={{
            backgroundColor: "var(--nav-bg)",
            borderColor: "var(--border)",
            color: "var(--ink-secondary)",
          }}
        >
          M.Sc. HTI · B.Tech CS
        </span>
      </div>

      {/* Monumental Staggered Poster Display Statement */}
      <div className="relative z-10 site-frame py-10 sm:py-14">
        <h1 className="font-display font-normal tracking-[-0.038em] leading-[0.92] text-[clamp(3.1rem,8vw,7.4rem)]">
          <span className="block">Design that thinks,</span>
          <span className="block italic md:text-right mt-1 sm:mt-2">
            software that ships.
          </span>
        </h1>
      </div>

      {/* Bottom Hero Rail: Intro + Interactive Solar Arc Instrument */}
      <div className="relative z-10 site-frame grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7 space-y-5">
          <p
            className="text-base sm:text-lg leading-[1.6] max-w-xl"
            style={{ color: "var(--ink-secondary)" }}
          >
            I&apos;m{" "}
            <strong className="font-medium" style={{ color: "var(--ink)" }}>
              Garv Malik
            </strong>
            , a UX &amp; product designer in Tampere with a Computer Science
            degree. I turn interviews, lab studies, and token systems into live
            interfaces.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-transform hover:scale-[1.02] active:scale-[0.98]"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--bg)",
              }}
            >
              <span>Explore 8 projects</span>
              <span aria-hidden="true">↓</span>
            </a>
            <span
              className="hidden sm:inline text-xs font-tabular"
              style={{ color: "var(--ink-muted)" }}
            >
              Move to bend the light · Click to cast a ripple
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 lg:flex lg:justify-end">
          <TampereHorizon />
        </div>
      </div>
    </section>
  )
}
