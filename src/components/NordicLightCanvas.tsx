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

interface OpticalPalette {
  orbs: { r: number; g: number; b: number; alpha: number }[]
  ringColor: string
  hairlineColor: string
  auroraVeil: boolean
  stars: boolean
}

const PALETTES: Record<SkyPhaseId, OpticalPalette> = {
  daylight: {
    orbs: [
      { r: 147, g: 197, b: 253, alpha: 0.24 }, // Nordic pale sky
      { r: 251, g: 191, b: 36, alpha: 0.14 },  // High-latitude sunlight
      { r: 96, g: 165, b: 250, alpha: 0.16 },  // Zenith blue
    ],
    ringColor: "rgba(29, 78, 216, 0.24)",
    hairlineColor: "rgba(17, 18, 21, 0.045)",
    auroraVeil: false,
    stars: false,
  },
  golden: {
    orbs: [
      { r: 245, g: 158, b: 11, alpha: 0.24 },  // Warm low-angle amber
      { r: 251, g: 146, b: 60, alpha: 0.16 },  // Horizon apricot
      { r: 147, g: 197, b: 253, alpha: 0.14 }, // Cool sky counter-tone
    ],
    ringColor: "rgba(217, 119, 6, 0.28)",
    hairlineColor: "rgba(17, 18, 21, 0.045)",
    auroraVeil: false,
    stars: false,
  },
  "blue-twilight": {
    orbs: [
      { r: 59, g: 130, b: 246, alpha: 0.22 },
      { r: 99, g: 102, b: 241, alpha: 0.18 },
      { r: 56, g: 189, b: 248, alpha: 0.14 },
    ],
    ringColor: "rgba(96, 165, 250, 0.28)",
    hairlineColor: "rgba(243, 244, 246, 0.055)",
    auroraVeil: true,
    stars: true,
  },
  "deep-twilight": {
    orbs: [
      { r: 45, g: 212, b: 191, alpha: 0.18 },
      { r: 59, g: 130, b: 246, alpha: 0.20 },
      { r: 129, g: 140, b: 248, alpha: 0.14 },
    ],
    ringColor: "rgba(96, 165, 250, 0.28)",
    hairlineColor: "rgba(243, 244, 246, 0.055)",
    auroraVeil: true,
    stars: true,
  },
  night: {
    orbs: [
      { r: 16, g: 185, b: 129, alpha: 0.20 },  // Calm Nordic aurora emerald
      { r: 56, g: 189, b: 248, alpha: 0.16 },  // Polar cyan veil
      { r: 99, g: 102, b: 241, alpha: 0.15 },  // Deep twilight indigo
    ],
    ringColor: "rgba(96, 165, 250, 0.30)",
    hairlineColor: "rgba(243, 244, 246, 0.055)",
    auroraVeil: true,
    stars: true,
  },
}

// Deterministic zenith star coordinates (zero Math.random during render)
const STARS = Array.from({ length: 34 }, (_, i) => ({
  nx: ((i * 37.3 + 11.7) % 94 + 3) / 100,
  ny: ((i * 23.9 + 5.1) % 62 + 4) / 100,
  r: i % 5 === 0 ? 1.25 : 0.85,
  phase: i * 0.9,
}))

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

  const paletteRef = useRef<OpticalPalette>(PALETTES[paletteKey])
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
    let isInView = true
    let elapsedSec = 2.4
    let lastTs = performance.now()
    const smoothPtr = { x: 0.65, y: 0.32 }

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

      const t = elapsedSec
      const pal = paletteRef.current
      ctx.clearRect(0, 0, width, height)

      // Smoothly lerp pointer influence for buttery optical inertia
      const ptr = pointerRef.current
      const targetNx = ptr.active && width > 0 ? ptr.x / width : 0.72 + Math.sin(t * 0.25) * 0.08
      const targetNy = ptr.active && height > 0 ? ptr.y / height : 0.28 + Math.cos(t * 0.2) * 0.06
      const lerp = reducedMotion ? 1 : 0.06
      smoothPtr.x += (targetNx - smoothPtr.x) * lerp
      smoothPtr.y += (targetNy - smoothPtr.y) * lerp

      // 1. Multi-layer atmospheric silk light fields (3 soft optical gradients, < 0.4ms/frame)
      const orbConfigs = [
        {
          cx: width * (0.76 + Math.sin(t * 0.32) * 0.07) + (smoothPtr.x - 0.5) * width * 0.16,
          cy: height * (0.24 + Math.cos(t * 0.26) * 0.06) + (smoothPtr.y - 0.5) * height * 0.14,
          radius: Math.max(width, height) * 0.56,
          c: pal.orbs[0],
        },
        {
          cx: width * (0.22 + Math.cos(t * 0.24) * 0.06) - (smoothPtr.x - 0.5) * width * 0.10,
          cy: height * (0.74 + Math.sin(t * 0.28) * 0.05),
          radius: Math.max(width, height) * 0.48,
          c: pal.orbs[1],
        },
        {
          cx: width * smoothPtr.x,
          cy: height * smoothPtr.y,
          radius: Math.max(width, height) * 0.36,
          c: pal.orbs[2],
        },
      ]

      for (const orb of orbConfigs) {
        const grad = ctx.createRadialGradient(orb.cx, orb.cy, 0, orb.cx, orb.cy, orb.radius)
        grad.addColorStop(0, `rgba(${orb.c.r}, ${orb.c.g}, ${orb.c.b}, ${orb.c.alpha})`)
        grad.addColorStop(0.52, `rgba(${orb.c.r}, ${orb.c.g}, ${orb.c.b}, ${(orb.c.alpha * 0.35).toFixed(3)})`)
        grad.addColorStop(1, `rgba(${orb.c.r}, ${orb.c.g}, ${orb.c.b}, 0)`)
        ctx.fillStyle = grad
        ctx.fillRect(0, 0, width, height)
      }

      // 2. Smooth translucent Aurora silk ribbon veil in twilight/night phases
      if (pal.auroraVeil) {
        ctx.save()
        for (let band = 0; band < 2; band++) {
          const baseY = height * (0.20 + band * 0.12)
          const ribbonGrad = ctx.createLinearGradient(0, baseY - 55, 0, baseY + 155)
          const cA = pal.orbs[band]
          const cB = pal.orbs[(band + 1) % pal.orbs.length]
          ribbonGrad.addColorStop(0, `rgba(${cA.r}, ${cA.g}, ${cA.b}, 0)`)
          ribbonGrad.addColorStop(0.28, `rgba(${cA.r}, ${cA.g}, ${cA.b}, 0.18)`)
          ribbonGrad.addColorStop(0.62, `rgba(${cB.r}, ${cB.g}, ${cB.b}, 0.11)`)
          ribbonGrad.addColorStop(1, `rgba(${cB.r}, ${cB.g}, ${cB.b}, 0)`)

          ctx.beginPath()
          ctx.moveTo(0, baseY)
          for (let x = 0; x <= width; x += 36) {
            const nx = x / width
            const pull = Math.exp(-Math.pow((nx - smoothPtr.x) * 3, 2)) * (smoothPtr.y - 0.35) * 44
            const y =
              baseY +
              Math.sin(nx * 4.2 + t * (0.45 + band * 0.15) + band) * 32 +
              Math.cos(nx * 2.4 - t * 0.3) * 16 +
              pull
            ctx.lineTo(x, y)
          }
          ctx.lineTo(width, baseY + 155)
          ctx.lineTo(0, baseY + 155)
          ctx.closePath()
          ctx.fillStyle = ribbonGrad
          ctx.fill()
        }
        ctx.restore()
      }

      // 3. Subtle architectural latitude/horizon hairlines (Swiss precision grammar)
      ctx.save()
      ctx.strokeStyle = pal.hairlineColor
      ctx.lineWidth = 1
      const yLines = [0.28, 0.62]
      for (const frac of yLines) {
        const y = Math.round(height * frac) + 0.5
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }
      ctx.restore()

      // 4. Delicate zenith stars in night/twilight phases
      if (pal.stars) {
        ctx.save()
        for (const s of STARS) {
          const twinkle = reducedMotion ? 0.38 : 0.22 + 0.28 * (0.5 + 0.5 * Math.sin(t * 1.4 + s.phase))
          ctx.fillStyle = `rgba(243, 244, 246, ${twinkle.toFixed(3)})`
          ctx.beginPath()
          ctx.arc(s.nx * width, s.ny * height, s.r, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      }

      // 5. Delicate concentric optical refraction rings on click
      const ripples = ripplesRef.current
      while (ripples.length > 0 && nowMs - ripples[0].bornAt > 1500) {
        ripples.shift()
      }
      if (ripples.length > 0) {
        ctx.save()
        ctx.lineWidth = 1.25
        for (const rip of ripples) {
          const progress = (nowMs - rip.bornAt) / 1500
          const eased = 1 - Math.pow(1 - progress, 3)
          const radius = 14 + eased * 240
          const alpha = Math.max(0, (1 - progress) * 0.55)
          ctx.strokeStyle = pal.ringColor
          ctx.globalAlpha = alpha
          ctx.beginPath()
          ctx.arc(rip.x, rip.y, radius, 0, Math.PI * 2)
          ctx.stroke()
        }
        ctx.restore()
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
        const visible = entries[0]?.isIntersecting ?? true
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

    // Paint initial frame immediately
    drawFrame(performance.now())

    return () => {
      stopLoop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [pointerRef, ripplesRef, paletteKey])

  return (
    <canvas
      ref={canvasRef}
      data-animating="false"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full block"
    />
  )
}
