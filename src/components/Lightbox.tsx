"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import { AnimatePresence, m } from "motion/react"
import { EASE_OUT } from "@/lib/motion"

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
  const triggerRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open || !dialogRef.current) return
    const dialog = dialogRef.current
    const triggerEl = triggerRef.current
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const bgLandmarks = [
      document.getElementById("main-content"),
      document.querySelector("header"),
      document.querySelector("footer"),
    ].filter((el): el is HTMLElement => Boolean(el))

    const prevInert = bgLandmarks.map((el) => el.hasAttribute("inert"))
    bgLandmarks.forEach((el) => el.setAttribute("inert", ""))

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
      bgLandmarks.forEach((el, idx) => {
        if (!prevInert[idx]) el.removeAttribute("inert")
      })
      triggerEl?.focus()
    }
  }, [open])

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Inspect larger image: ${alt}`}
        className={`group relative block w-full text-left cursor-zoom-in ${className}`}
      >
        {children}
      </button>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <m.div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-label={alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-[300] flex flex-col items-center justify-center p-4 sm:p-8"
                style={{ backgroundColor: "rgba(9, 10, 13, 0.94)" }}
              >
                <div className="w-full max-w-6xl flex items-center justify-between gap-4 mb-3 px-1">
                  <p className="text-xs text-white/80 truncate">
                    {caption || alt}
                    {tallScroll ? " · Scroll to inspect full flow" : ""}
                  </p>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close image viewer"
                    className="px-3.5 py-1.5 rounded-full border border-white/25 text-xs text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                  >
                    Close (Esc)
                  </button>
                </div>

                {tallScroll ? (
                  <m.div
                    tabIndex={0}
                    role="region"
                    aria-label={`Scrollable full view: ${alt}`}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-md max-h-[82vh] overflow-y-auto rounded-xl border border-white/15 bg-[#101110]"
                  >
                    <Image
                      src={src}
                      alt={alt}
                      width={880}
                      height={5200}
                      sizes="(max-width: 640px) 92vw, 448px"
                      quality={85}
                      className="w-full h-auto block"
                    />
                  </m.div>
                ) : (
                  <m.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative w-[92vw] max-w-6xl h-[82vh]"
                  >
                    <Image
                      src={src}
                      alt={alt}
                      fill
                      sizes="(max-width: 1280px) 92vw, 1152px"
                      quality={85}
                      className="object-contain rounded-lg"
                    />
                  </m.div>
                )}
              </m.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  )
}
