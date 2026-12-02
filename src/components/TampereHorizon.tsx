"use client"

import { useCallback, useMemo, useRef, useState, useSyncExternalStore } from "react"
import { setTheme, useTheme, type Theme } from "@/lib/theme"
import {
  buildTampereSolarSchedule,
  describeTampereHour,
  getHelsinkiDateKey,
} from "@/lib/solar"

const SSR_FALLBACK_DATE = "2026-12-02"

function subscribeNoop(): () => void {
  return () => {}
}

function getClientDateKey(): string {
  return getHelsinkiDateKey()
}

function getServerDateKey(): string {
  return SSR_FALLBACK_DATE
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

  // If the header theme toggle changed the theme externally, drop the stale
  // custom hour so the slider never contradicts the active page theme.
  const activeHour =
    customSelection && customSelection.syncedTheme === theme
      ? customSelection.hour
      : theme === "dark"
        ? schedule.nightHour
        : schedule.dayHour

  const { time, phase } = describeTampereHour(schedule, activeHour)
  const pct = (activeHour / 24) * 100

  const applyHour = useCallback(
    (nextHour: number) => {
      const clamped = Math.max(0, Math.min(23.98, nextHour))
      const { isDay } = describeTampereHour(schedule, clamped)
      const nextTheme: Theme = isDay ? "light" : "dark"
      setCustomSelection({ hour: clamped, syncedTheme: nextTheme })
      setTheme(nextTheme)
    },
    [schedule]
  )

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const rect = trackRef.current?.getBoundingClientRect()
      if (!rect || rect.width <= 0) return
      const ratio = (clientX - rect.left) / rect.width
      applyHour(ratio * 24)
    },
    [applyHour]
  )

  return (
    <div className="select-none space-y-1.5 max-w-md">
      <div
        className="flex items-center justify-between text-xs"
        style={{ color: "var(--ink-muted)" }}
      >
        <span>Tampere 61.5° N · Drag the sky</span>
        <span className="font-tabular" style={{ color: "var(--ink-secondary)" }}>
          {time} · {phase}
        </span>
      </div>

      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label="Tampere 24-hour daylight horizon. Drag or use arrow keys to shift between daylight and night mode."
        aria-valuemin={0}
        aria-valuemax={24}
        aria-valuenow={Math.round(activeHour * 10) / 10}
        aria-valuetext={`${time}, ${phase}`}
        onPointerDown={(e) => {
          draggingRef.current = true
          e.currentTarget.setPointerCapture(e.pointerId)
          updateFromClientX(e.clientX)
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
        className="relative h-8 rounded-md cursor-ew-resize flex items-center"
      >
        <div
          className="w-full h-2.5 rounded-full overflow-hidden flex border"
          style={{ borderColor: "var(--border-strong)" }}
        >
          {schedule.bands.map((b, i) => (
            <div
              key={`${b.id}-${i}`}
              style={{ flexGrow: b.flex, backgroundColor: b.color }}
            />
          ))}
        </div>

        {/* Draggable Sun / Moon Indicator */}
        <div
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 shadow-sm transition-[background-color] duration-200"
          style={{
            left: `${pct}%`,
            backgroundColor: theme === "dark" ? "#F3F4F6" : "#F59E0B",
            borderColor: "#111215",
          }}
          aria-hidden="true"
        />
      </div>
    </div>
  )
}
