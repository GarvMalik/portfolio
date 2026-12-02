"use client"

import { useCallback, useRef, useState, useSyncExternalStore } from "react"

const THEME_CHANGE_EVENT = "gm-theme-change"

const SKY_BANDS = [
  { flex: 32, color: "#111625" },
  { flex: 8, color: "#212B4A" },
  { flex: 7, color: "#3B5284" },
  { flex: 9, color: "#DFA03A" },
  { flex: 28, color: "#F2E7CE" },
  { flex: 9, color: "#DFA03A" },
  { flex: 7, color: "#3B5284" },
  { flex: 8, color: "#212B4A" },
  { flex: 32, color: "#111625" },
]

function subscribeTheme(cb: () => void) {
  window.addEventListener(THEME_CHANGE_EVENT, cb)
  window.addEventListener("storage", cb)
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, cb)
    window.removeEventListener("storage", cb)
  }
}

function getClientTheme(): "light" | "dark" {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light"
}

function getServerTheme(): "light" | "dark" {
  return "light"
}

function describeHour(hourFloat: number): {
  time: string
  phase: string
  isDay: boolean
} {
  const clamped = Math.max(0, Math.min(23.98, hourFloat))
  const h = Math.floor(clamped)
  const m = Math.floor((clamped - h) * 60)
  const time = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`

  if (clamped >= 9.6 && clamped <= 14.9) {
    return { time, phase: "Daylight", isDay: true }
  }
  if ((clamped >= 8.4 && clamped < 9.6) || (clamped > 14.9 && clamped <= 16.1)) {
    return { time, phase: "Golden hour", isDay: true }
  }
  if ((clamped >= 7.2 && clamped < 8.4) || (clamped > 16.1 && clamped <= 17.4)) {
    return { time, phase: "Blue twilight", isDay: false }
  }
  return { time, phase: "Polar night sky", isDay: false }
}

export function TampereHorizon() {
  const theme = useSyncExternalStore(subscribeTheme, getClientTheme, getServerTheme)
  const [customHour, setCustomHour] = useState<number | null>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const draggingRef = useRef(false)

  const activeHour = customHour ?? (theme === "dark" ? 21.5 : 12.5)
  const { time, phase } = describeHour(activeHour)
  const pct = (activeHour / 24) * 100

  const applyHour = useCallback((nextHour: number) => {
    const clamped = Math.max(0, Math.min(23.98, nextHour))
    setCustomHour(clamped)
    const { isDay } = describeHour(clamped)
    const nextTheme = isDay ? "light" : "dark"
    if (document.documentElement.dataset.theme !== nextTheme) {
      document.documentElement.dataset.theme = nextTheme
      try {
        localStorage.setItem("gm-theme", nextTheme)
      } catch {}
      window.dispatchEvent(new Event(THEME_CHANGE_EVENT))
    }
  }, [])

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
    <div className="select-none space-y-2 max-w-md">
      <div className="flex items-center justify-between text-xs" style={{ color: "var(--ink-muted)" }}>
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
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowUp") {
            e.preventDefault()
            applyHour((activeHour + 1) % 24)
          } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
            e.preventDefault()
            applyHour((activeHour + 23) % 24)
          }
        }}
        className="relative h-5 rounded-md cursor-ew-resize flex items-center"
      >
        <div
          className="w-full h-2.5 rounded-full overflow-hidden flex border"
          style={{ borderColor: "var(--border-strong)" }}
        >
          {SKY_BANDS.map((b, i) => (
            <div key={i} style={{ flexGrow: b.flex, backgroundColor: b.color }} />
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
