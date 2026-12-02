"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, m } from "motion/react"
import { EASE_OUT } from "@/lib/motion"

const EMAIL = "thegarvmalik@gmail.com"

export function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    return () => clearTimeout(timerRef.current)
  }, [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy email address ${EMAIL}`}
        className="group inline-flex items-center gap-3 font-display text-2xl sm:text-4xl tracking-[-0.02em] text-left cursor-pointer hover:text-[var(--accent)] transition-all active:scale-[0.985]"
        style={{ color: "var(--ink)" }}
      >
        <span>{EMAIL}</span>
        <span
          className="inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors group-hover:border-[var(--accent)]"
          style={{
            borderColor: copied ? "var(--accent)" : "var(--border-strong)",
            color: copied ? "var(--accent)" : "var(--ink-muted)",
          }}
          aria-hidden="true"
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <m.svg
                key="check"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.16, ease: EASE_OUT }}
              >
                <m.path
                  d="M20 6L9 17l-5-5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                />
              </m.svg>
            ) : (
              <m.svg
                key="copy"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.16, ease: EASE_OUT }}
              >
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </m.svg>
            )}
          </AnimatePresence>
        </span>
      </button>

      <span className="text-sm" style={{ color: copied ? "var(--accent)" : "var(--ink-muted)" }}>
        {copied ? "Copied to clipboard" : "Click address to copy"}
      </span>

      <a
        href={`mailto:${EMAIL}`}
        className="text-sm text-link"
        style={{ color: "var(--ink-secondary)" }}
      >
        Open mail app ↗
      </a>

      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Email address copied to clipboard." : ""}
      </span>
    </div>
  )
}
