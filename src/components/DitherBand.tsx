"use client"

import { useRef, type PointerEvent } from "react"
import { NordicLightCanvas } from "./NordicLightCanvas"

/**
 * Interactive rhythmic tiny-box dither band used to punctuate transitions
 * between major sections, keeping the visual language flowing all around the page.
 */
export function DitherBand({ className = "" }: { className?: string }) {
  const pointerRef = useRef({ x: 0, y: 0, active: false })

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return
    const rect = e.currentTarget.getBoundingClientRect()
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    }
  }

  return (
    <div
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current.active = false
      }}
      className={`relative w-full h-14 sm:h-16 overflow-hidden ${className}`}
    >
      <NordicLightCanvas variant="band" pointerRef={pointerRef} />
    </div>
  )
}
