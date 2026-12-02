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

interface PhasePalette {
  primary: [number, number, number]
  secondary: [number, number, number]
  accent: [number, number, number]
  maxAlpha: number
  auroraMode: boolean
}

const PALETTES: Record<SkyPhaseId, PhasePalette> = {
  daylight: {
    primary: [24, 134, 255],
    secondary: [56, 189, 248],
    accent: [245, 176, 65],
    maxAlpha: 0.72,
    auroraMode: false,
  },
  golden: {
    primary: [234, 126, 28],
    secondary: [245, 179, 66],
    accent: [56, 152, 248],
    maxAlpha: 0.72,
    auroraMode: false,
  },
  "blue-twilight": {
    primary: [59, 130, 246],
    secondary: [99, 102, 241],
    accent: [56, 189, 248],
    maxAlpha: 0.68,
    auroraMode: true,
  },
  "deep-twilight": {
    primary: [34, 211, 153],
    secondary: [59, 130, 246],
    accent: [129, 140, 248],
    maxAlpha: 0.72,
    auroraMode: true,
  },
  night: {
    primary: [16, 185, 129],
    secondary: [56, 189, 248],
    accent: [167, 139, 250],
    maxAlpha: 0.78,
    auroraMode: true,
  },
}

// 4x4 Bayer ordered dithering threshold matrix (0..1)
const BAYER_4X4 = [
  [0 / 16, 8 / 16, 2 / 16, 10 / 16],
  [12 / 16, 4 / 16, 14 / 16, 6 / 16],
  [3 / 16, 11 / 16, 1 / 16, 9 / 16],
  [15 / 16, 7 / 16, 13 / 16, 5 / 16],
]

export function NordicLightCanvas({
  pointerRef,
  ripplesRef,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number; active: boolean }>
  ripplesRef: React.MutableRefObject<CanvasRipple[]>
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

  const paletteRef = useRef<PhasePalette>(PALETTES[paletteKey])
  useEffect(() => {
    paletteRef.current = PALETTES[paletteKey]
  }, [paletteKey])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    let width = 0
    let height = 0
    let rafId = 0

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

    const CELL = 16
    const drawFrame = (nowMs: number) => {
      const t = reducedMotion ? 1.8 : nowMs * 0.00055
      const pal = paletteRef.current
      ctx.clearRect(0, 0, width, height)

      const cols = Math.ceil(width / CELL)
      const rows = Math.ceil(height / CELL)
      const ptr = pointerRef.current

      // Prune finished click ripples (> 1800ms)
      const ripples = ripplesRef.current
      while (ripples.length > 0 && nowMs - ripples[0].bornAt > 1800) {
        ripples.shift()
      }

      for (let r = 0; r < rows; r++) {
        const cy = r * CELL + CELL * 0.5
        const ny = cy / height // 0..1

        for (let c = 0; c < cols; c++) {
          const cx = c * CELL + CELL * 0.5
          const nx = cx / width // 0..1

          // Sculptural border-framed veil: bold luminous dithered bands around
          // top, sides, and bottom edges while keeping a crisp, calm center for typography
          const dxCenter = (nx - 0.5) * 1.12
          const dyCenter = (ny - 0.48) * 1.48
          const radialFromCenter = Math.hypot(dxCenter, dyCenter)
          const edgeMask = Math.max(0, Math.min(1, (radialFromCenter - 0.44) * 1.75))

          // Organic multi-harmonic wave field
          const waveA = Math.sin(nx * 5.2 + t * 1.15 + Math.cos(ny * 3.4 - t * 0.7))
          const waveB = Math.cos(ny * 4.8 - t * 0.9 + Math.sin(nx * 3.1 + t * 0.6))
          const curtain = pal.auroraMode
            ? Math.sin(nx * 7.5 + t * 1.3 + Math.sin(ny * 2.1) * 1.8) *
              Math.exp(-Math.pow((ny - 0.24 - Math.sin(nx * 3.2 + t) * 0.08) * 2.8, 2))
            : 0

          let energy =
            edgeMask * (0.52 + 0.34 * waveA + 0.24 * waveB) +
            Math.max(0, curtain) * 0.78

          // Magnetic cursor influence
          let cursorBoost = 0
          if (ptr.active) {
            const dist = Math.hypot(cx - ptr.x, cy - ptr.y)
            if (dist < 210) {
              const falloff = 1 - dist / 210
              cursorBoost = falloff * falloff * 0.65
              energy += cursorBoost
            }
          }

          // Expanding click-ripple rings
          let rippleBoost = 0
          for (let k = 0; k < ripples.length; k++) {
            const rip = ripples[k]
            const age = (nowMs - rip.bornAt) / 1000 // seconds
            const radius = age * 360
            const dist = Math.hypot(cx - rip.x, cy - rip.y)
            const band = Math.abs(dist - radius)
            if (band < 46) {
              const fade = Math.max(0, 1 - age / 1.8)
              rippleBoost += (1 - band / 46) * fade * 0.85
            }
          }
          energy += rippleBoost

          if (energy <= 0.14) continue

          // Bayer ordered dithering threshold for sharp graphic halftone craft
          const threshold = BAYER_4X4[r & 3][c & 3]
          const dithered = energy - threshold * 0.56
          if (dithered <= 0.06) continue

          // Choose primary / secondary / accent tone cleanly from wave phase
          const mix = (waveA + 1) * 0.5
          const useAccent = rippleBoost > 0.2 || cursorBoost > 0.32
          const col = useAccent
            ? pal.accent
            : mix > 0.52
              ? pal.primary
              : pal.secondary

          const alpha = Math.min(pal.maxAlpha, dithered * 0.78)
          ctx.fillStyle = `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${alpha.toFixed(3)})`

          // Layered halftone block sizing: bold solid blocks on edges, crisp micro-dots tapering inward
          if (dithered > 0.52) {
            ctx.fillRect(c * CELL, r * CELL, CELL, CELL)
          } else if (dithered > 0.28) {
            // 2x2 graphic checkerboard micro-dither
            const half = CELL / 2
            ctx.fillRect(c * CELL, r * CELL, half, half)
            ctx.fillRect(c * CELL + half, r * CELL + half, half, half)
          } else {
            const dot = Math.max(3, Math.round(CELL * 0.32))
            const pad = Math.floor((CELL - dot) / 2)
            ctx.fillRect(c * CELL + pad, r * CELL + pad, dot, dot)
          }
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame)
      }
    }

    drawFrame(performance.now())

    return () => {
      ro.disconnect()
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [pointerRef, ripplesRef, paletteKey])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full block"
    />
  )
}
