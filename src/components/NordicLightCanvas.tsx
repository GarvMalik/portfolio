"use client"

import { useEffect, useRef } from "react"
import { useTheme } from "@/lib/theme"
import { useSkyState } from "@/lib/skyStore"
import type { SkyPhaseId } from "@/lib/solar"

export interface CanvasRipple {
  x: number
  y: number
  bornAt: number
}

export type MatrixVariant = "hero" | "band" | "darkroom" | "footer" | "case-header"

interface PhaseColors {
  primary: [number, number, number]
  secondary: [number, number, number]
  accent: [number, number, number]
  maxAlpha: number
  aurora: boolean
}

const PALETTES: Record<SkyPhaseId, PhaseColors> = {
  daylight: {
    primary: [37, 99, 235],   // Nordic cobalt
    secondary: [56, 189, 248], // Crisp sky cyan
    accent: [217, 119, 6],     // Solar amber
    maxAlpha: 0.62,
    aurora: false,
  },
  golden: {
    primary: [217, 119, 6],
    secondary: [245, 158, 11],
    accent: [59, 130, 246],
    maxAlpha: 0.64,
    aurora: false,
  },
  "blue-twilight": {
    primary: [59, 130, 246],
    secondary: [99, 102, 241],
    accent: [56, 189, 248],
    maxAlpha: 0.62,
    aurora: true,
  },
  "deep-twilight": {
    primary: [20, 184, 166],
    secondary: [59, 130, 246],
    accent: [129, 140, 248],
    maxAlpha: 0.66,
    aurora: true,
  },
  night: {
    primary: [16, 185, 129],  // Nordic aurora emerald
    secondary: [56, 189, 248], // Polar cyan
    accent: [139, 92, 246],    // Zenith violet
    maxAlpha: 0.72,
    aurora: true,
  },
}

const DARKROOM_PALETTE: PhaseColors = {
  primary: [52, 211, 153],
  secondary: [96, 165, 250],
  accent: [110, 231, 183],
  maxAlpha: 0.42,
  aurora: true,
}

// 4x4 Bayer ordered dithering matrix
const BAYER_4X4 = [
  [0 / 16, 8 / 16, 2 / 16, 10 / 16],
  [12 / 16, 4 / 16, 14 / 16, 6 / 16],
  [3 / 16, 11 / 16, 1 / 16, 9 / 16],
  [15 / 16, 7 / 16, 13 / 16, 5 / 16],
]

const ALPHA_BUCKETS = 10

function buildColorBuckets(rgb: [number, number, number], maxAlpha: number): string[] {
  const out: string[] = []
  for (let i = 0; i < ALPHA_BUCKETS; i++) {
    const a = (((i + 1) / ALPHA_BUCKETS) * maxAlpha).toFixed(3)
    out.push(`rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a})`)
  }
  return out
}

export function NordicLightCanvas({
  variant = "hero",
  pointerRef,
  ripplesRef,
}: {
  variant?: MatrixVariant
  pointerRef?: React.MutableRefObject<{ x: number; y: number; active: boolean }>
  ripplesRef?: React.MutableRefObject<CanvasRipple[]>
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const theme = useTheme()
  const sky = useSkyState()

  const paletteKey: SkyPhaseId =
    theme === "dark" && (sky.phaseId === "daylight" || sky.phaseId === "golden")
      ? "night"
      : theme === "light" &&
          sky.phaseId !== "daylight" &&
          sky.phaseId !== "golden"
        ? "daylight"
        : sky.phaseId

  const activePalette =
    variant === "darkroom" ? DARKROOM_PALETTE : PALETTES[paletteKey]

  const paletteRef = useRef(activePalette)
  useEffect(() => {
    paletteRef.current = activePalette
  }, [activePalette])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    // Pre-allocate fill style strings per palette change (zero GC churn inside hot loop)
    const pal = paletteRef.current
    const scale =
      variant === "hero"
        ? 1
        : variant === "footer"
          ? 0.72
          : variant === "case-header"
            ? 0.56
            : 0.65
    const primaryBuckets = buildColorBuckets(pal.primary, pal.maxAlpha * scale)
    const secondaryBuckets = buildColorBuckets(pal.secondary, pal.maxAlpha * scale)
    const accentBuckets = buildColorBuckets(pal.accent, pal.maxAlpha * Math.min(1, scale * 1.15))

    let width = 0
    let height = 0
    let rafId = 0
    let isInView = variant === "hero"
    let elapsedSec = 2.2
    let lastTs = performance.now()
    const smoothPtr = { x: -999, y: -999, active: false }

    const CELL = variant === "band" ? 10 : 12
    const BOX_INSET = 1 // crisp 1px architectural gap between tiny boxes
    const BOX_SIZE = CELL - BOX_INSET

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      width = Math.max(1, Math.floor(rect.width))
      height = Math.max(1, Math.floor(rect.height))
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const ro = new ResizeObserver(resize)
    if (canvas.parentElement) ro.observe(canvas.parentElement)

    const drawFrame = (nowMs: number) => {
      const dt = Math.min(0.048, Math.max(0, (nowMs - lastTs) / 1000))
      lastTs = nowMs
      if (!reducedMotion) {
        elapsedSec += dt
      }

      const t = elapsedSec * 0.55
      ctx.clearRect(0, 0, width, height)

      // Smooth pointer inertia
      const ptr = pointerRef?.current
      if (ptr?.active) {
        if (!smoothPtr.active) {
          smoothPtr.x = ptr.x
          smoothPtr.y = ptr.y
          smoothPtr.active = true
        } else {
          smoothPtr.x += (ptr.x - smoothPtr.x) * 0.14
          smoothPtr.y += (ptr.y - smoothPtr.y) * 0.14
        }
      } else {
        smoothPtr.active = false
      }

      // Prune finished click ripples (> 1600ms)
      const ripples = ripplesRef?.current
      if (ripples) {
        while (ripples.length > 0 && nowMs - ripples[0].bornAt > 1600) {
          ripples.shift()
        }
      }

      const cols = Math.ceil(width / CELL)
      const rows = Math.ceil(height / CELL)
      const invW = 1 / Math.max(1, width)
      const invH = 1 / Math.max(1, height)

      for (let r = 0; r < rows; r++) {
        const py = r * CELL
        const cy = py + CELL * 0.5
        const ny = cy * invH
        const bayerRow = BAYER_4X4[r & 3]

        for (let c = 0; c < cols; c++) {
          const px = c * CELL
          const cx = px + CELL * 0.5
          const nx = cx * invW

          // Spatial envelope tailored to each section variant so the tiny-box
          // motif rhymes across the entire portfolio while protecting typography contrast
          let envelope = 0
          if (variant === "hero") {
            const dx = (nx - 0.5) * 1.08
            const dy = (ny - 0.48) * 1.44
            const rad = Math.hypot(dx, dy)
            envelope = Math.max(0, Math.min(1, (rad - 0.42) * 1.65))
          } else if (variant === "band") {
            // Flowing horizontal ribbon peaking along center wave
            const centerWave = 0.5 + Math.sin(nx * 5.4 + t * 1.1) * 0.24
            const distY = Math.abs(ny - centerWave)
            envelope = Math.max(0, 1 - distY * 2.15)
          } else if (variant === "darkroom") {
            // Subtle perimeter light weave framing Talos phones along top & outer sides
            const sideEdge = Math.max(0, Math.min(1, (Math.abs(nx - 0.5) - 0.24) * 3.1))
            const topEdge = Math.max(0, 1 - ny * 3.6)
            envelope = Math.max(sideEdge * 0.85, topEdge * 0.72)
          } else if (variant === "footer") {
            // Sculptural bottom-right & lower horizon tapestry echoing the hero
            const rightFlow = Math.max(0, (nx - 0.34) * 1.5)
            const bottomFlow = Math.max(0, (ny - 0.35) * 1.55)
            envelope = Math.min(1, rightFlow * 0.65 + bottomFlow * 0.75)
          } else {
            // case-header: quiet top-right architectural mist
            const rightCorner = Math.max(0, (nx - 0.52) * 2.1) * Math.max(0, 1 - ny * 1.1)
            envelope = Math.min(1, rightCorner)
          }

          // Cursor magnetic boost (lets visitors wake up tiny boxes anywhere in interactive sections)
          let cursorBoost = 0
          if (smoothPtr.active) {
            const dx = cx - smoothPtr.x
            const dy = cy - smoothPtr.y
            const distSq = dx * dx + dy * dy
            if (distSq < 36100) {
              // radius 190px
              const falloff = 1 - Math.sqrt(distSq) / 190
              cursorBoost = falloff * falloff * 0.62
            }
          }

          // Click ripple boost
          let rippleBoost = 0
          if (ripples && ripples.length > 0) {
            for (let k = 0; k < ripples.length; k++) {
              const rip = ripples[k]
              const age = (nowMs - rip.bornAt) * 0.001
              const radius = age * 340
              const dist = Math.hypot(cx - rip.x, cy - rip.y)
              const band = Math.abs(dist - radius)
              if (band < 38) {
                const fade = Math.max(0, 1 - age / 1.6)
                rippleBoost += (1 - band / 38) * fade * 0.8
              }
            }
          }

          if (envelope <= 0.04 && cursorBoost <= 0.04 && rippleBoost <= 0.04) {
            continue
          }

          const waveA = Math.sin(nx * 5.8 + t * 1.15 + Math.cos(ny * 3.6 - t * 0.7))
          const waveB = Math.cos(ny * 4.4 - t * 0.85 + Math.sin(nx * 3.2 + t * 0.6))
          const curtain =
            pal.aurora && variant === "hero"
              ? Math.max(
                  0,
                  Math.sin(nx * 7.2 + t * 1.2 + Math.sin(ny * 2.2) * 1.6) *
                    Math.exp(-Math.pow((ny - 0.22 - Math.sin(nx * 3 + t) * 0.07) * 3.0, 2))
                ) * 0.65
              : 0

          const energy =
            envelope * (0.50 + 0.30 * waveA + 0.22 * waveB) +
            curtain +
            cursorBoost +
            rippleBoost

          if (energy <= 0.14) continue

          const dithered = energy - bayerRow[c & 3] * 0.54
          if (dithered <= 0.06) continue

          const bucketIdx = Math.min(
            ALPHA_BUCKETS - 1,
            Math.max(0, Math.floor(dithered * ALPHA_BUCKETS))
          )

          const useAccent = rippleBoost > 0.18 || cursorBoost > 0.34
          const buckets = useAccent
            ? accentBuckets
            : waveA > 0.08
              ? primaryBuckets
              : secondaryBuckets

          ctx.fillStyle = buckets[bucketIdx]

          // Crisp machined tiny boxes: full 11x11 tile at high energy, smaller inset micro-squares tapering inward
          if (dithered > 0.46) {
            ctx.fillRect(px, py, BOX_SIZE, BOX_SIZE)
          } else if (dithered > 0.24) {
            const s = Math.max(4, Math.round(BOX_SIZE * 0.64))
            const off = Math.floor((CELL - s) * 0.5)
            ctx.fillRect(px + off, py + off, s, s)
          } else {
            const s = Math.max(2, Math.round(BOX_SIZE * 0.34))
            const off = Math.floor((CELL - s) * 0.5)
            ctx.fillRect(px + off, py + off, s, s)
          }
        }
      }

      if (!reducedMotion && isInView && !document.hidden) {
        canvas.dataset.animating = "true"
        rafId = window.requestAnimationFrame(drawFrame)
      } else {
        canvas.dataset.animating = "false"
        rafId = 0
      }
    }

    const startLoop = () => {
      if (reducedMotion || rafId || !isInView || document.hidden) return
      lastTs = performance.now()
      canvas.dataset.animating = "true"
      rafId = window.requestAnimationFrame(drawFrame)
    }

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
      canvas.dataset.animating = "false"
    }

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false
        isInView = visible
        if (visible) startLoop()
        else stopLoop()
      },
      { threshold: 0 }
    )
    io.observe(canvas)

    const onVisibility = () => {
      if (document.hidden) stopLoop()
      else if (isInView) startLoop()
    }
    document.addEventListener("visibilitychange", onVisibility)

    drawFrame(performance.now())

    return () => {
      stopLoop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [variant, pointerRef, ripplesRef, paletteKey])

  return (
    <canvas
      ref={canvasRef}
      data-animating="false"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full block"
    />
  )
}
