"use client"

import { useRef, type PointerEvent, type ReactNode } from "react"
import { NordicLightCanvas, type CanvasRipple } from "./NordicLightCanvas"

export function FooterMatrixShell({ children }: { children: ReactNode }) {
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

  return (
    <footer
      id="contact"
      aria-label="Contact"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current.active = false
      }}
      onClick={(e) => {
        const target = e.target as HTMLElement | null
        if (target?.closest("a, button")) return
        const rect = e.currentTarget.getBoundingClientRect()
        ripplesRef.current.push({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          bornAt: performance.now(),
        })
        if (ripplesRef.current.length > 4) ripplesRef.current.shift()
      }}
      className="relative overflow-hidden border-t mt-20 md:mt-28"
      style={{ borderColor: "var(--border)" }}
    >
      <NordicLightCanvas
        variant="footer"
        pointerRef={pointerRef}
        ripplesRef={ripplesRef}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, var(--bg) 44%, transparent 94%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </footer>
  )
}
