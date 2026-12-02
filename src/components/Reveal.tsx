"use client"

import { useEffect, useRef, type ReactNode } from "react"

export function Reveal({
  children,
  className = "",
  delayMs = 0,
}: {
  children: ReactNode
  className?: string
  delayMs?: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.removeAttribute("data-reveal")
      return
    }

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92) {
      el.removeAttribute("data-reveal")
      return
    }

    el.setAttribute("data-reveal", "pending")
    if (delayMs > 0) {
      el.style.transitionDelay = `${delayMs}ms`
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          el.removeAttribute("data-reveal")
          io.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    )

    io.observe(el)
    return () => io.disconnect()
  }, [delayMs])

  return (
    <div ref={ref} className={`reveal-item ${className}`}>
      {children}
    </div>
  )
}
