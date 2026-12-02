"use client"

import { useRef, useState } from "react"

const EMAIL = "thegarvmalik@gmail.com"

export function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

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
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy email address ${EMAIL} to clipboard`}
        className="group inline-flex items-center gap-3 px-5 py-3 rounded-full border text-[15px] font-medium transition-all duration-200 cursor-pointer hover:border-[var(--border-strong)]"
        style={{
          backgroundColor: copied ? "var(--ink)" : "var(--surface)",
          color: copied ? "var(--bg)" : "var(--ink)",
          borderColor: copied ? "var(--ink)" : "var(--border-strong)",
        }}
      >
        <span>{EMAIL}</span>
        <span
          className="font-mono-meta text-[11px] px-2.5 py-0.5 rounded-full transition-colors duration-200"
          style={{
            backgroundColor: copied ? "rgba(255,255,255,0.16)" : "var(--accent-soft)",
            color: copied ? "inherit" : "var(--accent)",
          }}
        >
          {copied ? "Copied ✓" : "Copy"}
        </span>
      </button>

      <a
        href={`mailto:${EMAIL}`}
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full text-sm transition-colors duration-200 hover:text-[var(--accent)]"
        style={{ color: "var(--ink-secondary)" }}
      >
        <span>Open mail app</span>
        <span className="arrow-shift" aria-hidden="true">↗</span>
      </a>

      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Email address copied to clipboard." : ""}
      </span>
    </div>
  )
}
