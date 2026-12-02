"use client"

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react"
import { setTheme, setThemeWithTransition, useTheme, type Theme } from "@/lib/theme"
import {
  buildTampereSolarSchedule,
  describeTampereHour,
  getElevationAtHour,
  getHelsinkiDateKey,
  getHelsinkiNowHour,
  type SkyPhaseId,
} from "@/lib/solar"
import { setSkyState } from "@/lib/skyStore"

const SSR_FALLBACK_DATE = "2026-12-02"
const SVG_W = 320
const SVG_H = 68
const HORIZON_Y = 38 // Fixed 0° horizon line for honest seasonal comparison

const PHASE_GLOW: Record<SkyPhaseId, string> = {
  daylight: "rgba(96, 165, 250, 0.10)",
  golden: "rgba(223, 160, 58, 0.14)",
  "blue-twilight": "rgba(59, 82, 132, 0.18)",
  "deep-twilight": "rgba(33, 43, 74, 0.22)",
  night: "rgba(56, 189, 248, 0.08)",
}

function subscribeNoop(): () => void {
  return () => {}
}

function getClientDateKey(): string {
  return getHelsinkiDateKey()
}

function getServerDateKey(): string {
  return SSR_FALLBACK_DATE
}

function elevationToY(deg: number): number {
  const clamped = Math.max(-55, Math.min(55, deg))
  // Map +55° -> 8px, 0° -> 38px (HORIZON_Y), -55° -> 62px
  if (clamped >= 0) {
    return HORIZON_Y - (clamped / 55) * (HORIZON_Y - 8)
  }
  return HORIZON_Y + (-clamped / 55) * (SVG_H - 6 - HORIZON_Y)
}

function hourToX(hour: number): number {
  return (Math.max(0, Math.min(24, hour)) / 24) * SVG_W
}

export function TampereHorizon() {
  const theme = useTheme()
  const dateKey = useSyncExternalStore(
    subscribeNoop,
    getClientDateKey,
    getServerDateKey
  )
  const schedule = useMemo(() => buildTampereSolarSchedule(dateKey), [dateKey])

  const [customSelection, setCustomSelection] = useState<{
    hour: number
    syncedTheme: Theme
  } | null>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const draggingRef = useRef(false)

  const activeHour =
    customSelection && customSelection.syncedTheme === theme
      ? customSelection.hour
      : theme === "dark"
        ? schedule.nightHour
        : schedule.dayHour

  const { time, phase, phaseId } = describeTampereHour(schedule, activeHour)
  const elevation = getElevationAtHour(schedule, activeHour)
  const elevFormatted = `${elevation >= 0 ? "+" : "−"}${Math.abs(elevation).toFixed(1)}°`
  const tzLabel = schedule.utcOffsetHours === 3 ? "EEST" : "EET"

  const orbX = hourToX(activeHour)
  const orbY = elevationToY(elevation)

  const curvePath = useMemo(() => {
    return schedule.elevationSamples
      .map(
        (s, i) =>
          `${i === 0 ? "M" : "L"}${hourToX(s.hour).toFixed(1)},${elevationToY(s.elevation).toFixed(1)}`
      )
      .join(" ")
  }, [schedule])

  useEffect(() => {
    document.documentElement.style.setProperty("--sky-glow", PHASE_GLOW[phaseId])
    setSkyState({ phaseId, elevation, hour: activeHour })
  }, [phaseId, elevation, activeHour])

  const applyHour = useCallback(
    (nextHour: number, origin?: { x: number; y: number }) => {
      const clamped = Math.max(0, Math.min(23.98, nextHour))
      const { isDay } = describeTampereHour(schedule, clamped)
      const nextTheme: Theme = isDay ? "light" : "dark"
      setCustomSelection({ hour: clamped, syncedTheme: nextTheme })
      if (origin && !draggingRef.current) {
        setThemeWithTransition(nextTheme, origin)
      } else {
        setTheme(nextTheme)
      }
    },
    [schedule]
  )

  const updateFromClientX = useCallback(
    (clientX: number, clientY?: number) => {
      const rect = trackRef.current?.getBoundingClientRect()
      if (!rect || rect.width <= 0) return
      const ratio = (clientX - rect.left) / rect.width
      applyHour(ratio * 24, clientY !== undefined ? { x: clientX, y: clientY } : undefined)
    },
    [applyHour]
  )

  const snapToLive = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const liveHour = getHelsinkiNowHour()
    applyHour(liveHour, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
  }

  return (
    <div
      className="select-none rounded-2xl border p-3.5 sm:p-4 max-w-[368px] w-full space-y-2.5 transition-colors backdrop-blur-xl shadow-sm"
      style={{
        backgroundColor: "var(--nav-bg)",
        borderColor: "var(--border-strong)",
      }}
    >
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-medium" style={{ color: "var(--ink)" }}>
          Tampere · 61.5° N
        </span>
        <button
          type="button"
          onClick={snapToLive}
          className="inline-flex items-center gap-1.5 text-[11px] font-tabular px-2 py-0.5 rounded-full border transition-colors cursor-pointer hover:border-[var(--ink)]"
          style={{
            borderColor: "var(--border-strong)",
            color: "var(--ink-secondary)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
            aria-hidden="true"
          />
          <span>Live</span>
        </button>
      </div>

      {/* Interactive Solar Elevation Arc */}
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label="Tampere 24-hour solar altitude horizon. Drag or use arrow keys to shift between daylight and night mode."
        aria-valuemin={0}
        aria-valuemax={24}
        aria-valuenow={Math.round(activeHour * 10) / 10}
        aria-valuetext={`${time} ${tzLabel}, ${phase}, solar altitude ${elevFormatted}`}
        onPointerDown={(e) => {
          draggingRef.current = true
          e.currentTarget.setPointerCapture(e.pointerId)
          updateFromClientX(e.clientX, e.clientY)
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return
          updateFromClientX(e.clientX)
        }}
        onPointerUp={() => {
          draggingRef.current = false
        }}
        onPointerCancel={() => {
          draggingRef.current = false
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowUp") {
            e.preventDefault()
            applyHour((activeHour + 0.5) % 24)
          } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
            e.preventDefault()
            applyHour((activeHour + 23.5) % 24)
          } else if (e.key === "PageUp") {
            e.preventDefault()
            applyHour(Math.min(23.98, activeHour + 3))
          } else if (e.key === "PageDown") {
            e.preventDefault()
            applyHour(Math.max(0, activeHour - 3))
          } else if (e.key === "Home") {
            e.preventDefault()
            applyHour(0)
          } else if (e.key === "End") {
            e.preventDefault()
            applyHour(23.98)
          }
        }}
        className="relative h-[68px] w-full rounded-xl cursor-ew-resize overflow-hidden border"
        style={{
          backgroundColor: "var(--bg-alt)",
          borderColor: "var(--border)",
        }}
      >
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="w-full h-full block"
          aria-hidden="true"
        >
          {/* Dashed 0° horizon line */}
          <line
            x1="0"
            y1={HORIZON_Y}
            x2={SVG_W}
            y2={HORIZON_Y}
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeDasharray="3 3"
            strokeWidth="1"
          />

          {/* Vertical scrub cursor line */}
          <line
            x1={orbX}
            y1="6"
            x2={orbX}
            y2={SVG_H - 6}
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="1"
          />

          {/* Real Tampere NOAA solar elevation curve */}
          <path
            d={curvePath}
            fill="none"
            stroke={elevation >= 0 ? "#D97706" : "#60A5FA"}
            strokeOpacity="0.8"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Sun / Moon orb tracking the elevation curve */}
          <circle
            cx={orbX}
            cy={orbY}
            r="9"
            fill={elevation >= 0 ? "#F59E0B" : "#93C5FD"}
            fillOpacity="0.22"
          />
          <circle
            cx={orbX}
            cy={orbY}
            r="4.5"
            fill={elevation >= 0 ? "#F59E0B" : "#F3F4F6"}
            stroke="#111215"
            strokeWidth="1.5"
          />
        </svg>

        {/* Bottom 24h solar band strip */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 flex">
          {schedule.bands.map((b, i) => (
            <div
              key={`${b.id}-${i}`}
              style={{ flexGrow: b.flex, backgroundColor: b.color }}
            />
          ))}
        </div>
      </div>

      {/* Tabular Telemetry Readout */}
      <div className="flex items-center justify-between gap-2 text-xs font-tabular">
        <span style={{ color: "var(--ink)" }}>
          {time} {tzLabel} · {phase}
        </span>
        <span style={{ color: "var(--ink-muted)" }}>Alt {elevFormatted}</span>
      </div>
    </div>
  )
}
