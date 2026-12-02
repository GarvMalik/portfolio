"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { createPortal } from "react-dom"

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function LightboxTrigger({
  src,
  alt,
  caption,
  tallScroll = false,
  className = "",
  children,
}: {
  src: string
  alt: string
  caption?: string
  tallScroll?: boolean
  className?: string
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open || !dialogRef.current) return
    const dialog = dialogRef.current
    const prevFocus = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const focusables = () =>
      Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE))
    focusables()[0]?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        return
      }
      if (e.key !== "Tab") return
      const els = focusables()
      if (!els.length) return
      const first = els[0]
      const last = els[els.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = prevOverflow
      prevFocus?.focus()
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Inspect larger image: ${alt}`}
        className={`group relative block w-full text-left cursor-zoom-in ${className}`}
      >
        {children}
        <span
          className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-full font-mono-meta text-[11px] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{
            backgroundColor: "rgba(18, 18, 16, 0.78)",
            color: "#F6F4EF",
          }}
          aria-hidden="true"
        >
          Inspect ⤢
        </span>
      </button>

      {open &&
        createPortal(
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[300] flex flex-col items-center justify-center p-4 sm:p-8"
            style={{ backgroundColor: "rgba(12, 12, 11, 0.92)" }}
          >
            <div className="w-full max-w-5xl flex items-center justify-between gap-4 mb-3 px-1">
              <p className="font-mono-meta text-xs text-[#E8E4DC] truncate">
                {caption || alt}
                {tallScroll ? " · Scroll to inspect full screen" : ""}
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close image viewer"
                className="px-3.5 py-1.5 rounded-full border border-white/25 text-xs font-mono-meta text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                Close (Esc)
              </button>
            </div>

            {tallScroll ? (
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md max-h-[82vh] overflow-y-auto rounded-xl border border-white/15 bg-[#111110] lightbox-enter"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={alt} className="w-full h-auto block" />
              </div>
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={src}
                alt={alt}
                onClick={(e) => e.stopPropagation()}
                className="max-w-[94vw] max-h-[82vh] object-contain rounded-lg lightbox-enter"
              />
            )}
          </div>,
          document.body
        )}
    </>
  )
}
