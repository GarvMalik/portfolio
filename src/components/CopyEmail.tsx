"use client"

import { useEffect, useRef, useState } from "react"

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
      timerRef.current = setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy email address ${EMAIL}`}
        className="font-display text-2xl sm:text-4xl tracking-[-0.02em] text-left cursor-pointer hover:text-[var(--accent)] transition-colors"
        style={{ color: "var(--ink)" }}
      >
        {EMAIL}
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
