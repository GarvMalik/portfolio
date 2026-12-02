"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { TransitionLink } from "./TransitionLink"
import { PROJECTS, SOCIAL_LINKS } from "@/data/projects"
import { toggleTheme, useTheme } from "@/lib/theme"

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

function HorizonMark() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.28" />
      <path d="M3.5 11.5h13" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
      <path
        d="M6.2 11.5a3.8 3.8 0 0 1 7.6 0"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="10" cy="7.7" r="1.3" fill="currentColor" />
    </svg>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const theme = useTheme()
  const [openForPath, setOpenForPath] = useState<string | null>(null)
  const menuOpen = openForPath === pathname
  const drawerRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const currentProject = PROJECTS.find((p) => pathname === p.href)
  const isHome = pathname === "/"

  useEffect(() => {
    if (!menuOpen || !drawerRef.current) return
    const container = drawerRef.current
    const triggerEl = menuButtonRef.current
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const bgLandmarks = [
      document.getElementById("main-content"),
      document.querySelector("footer"),
      document.querySelector("header"),
    ].filter((el): el is HTMLElement => Boolean(el))

    bgLandmarks.forEach((el) => {
      el.setAttribute("inert", "")
    })

    const getFocusables = () =>
      Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => el.offsetParent !== null
      )

    getFocusables()[0]?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenForPath(null)
        return
      }
      if (e.key !== "Tab") return
      const els = getFocusables()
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
      bgLandmarks.forEach((el) => {
        el.removeAttribute("inert")
      })
      triggerEl?.focus()
    }
  }, [menuOpen])

  const closeMenu = () => setOpenForPath(null)

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded focus:text-sm focus:font-medium"
        style={{ backgroundColor: "var(--ink)", color: "var(--bg)" }}
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 pt-3 pb-2 pointer-events-none">
        {currentProject && (
          <div className="reading-progress fixed top-0 left-0 right-0 z-[55]" aria-hidden="true" />
        )}

        <div className="site-frame flex items-center justify-between gap-3">
          {/* Left Floating Brand & Primary Nav Capsule */}
          <div
            className="pointer-events-auto inline-flex items-center gap-5 sm:gap-7 h-11 px-4 rounded-full border backdrop-blur-xl shadow-sm transition-colors"
            style={{
              backgroundColor: "var(--nav-bg)",
              borderColor: "var(--border-strong)",
            }}
          >
            <div className="flex items-center gap-2 min-w-0 text-[14.5px]">
              <TransitionLink
                href="/"
                className="inline-flex items-center gap-2 font-medium tracking-[-0.015em] hover:opacity-75 transition-opacity truncate"
                style={{ color: "var(--ink)" }}
              >
                <HorizonMark />
                <span>Garv Malik</span>
              </TransitionLink>

              {currentProject && (
                <span className="hidden sm:inline truncate text-sm" style={{ color: "var(--ink-muted)" }}>
                  / {currentProject.title}
                </span>
              )}
            </div>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-6 text-[14px] pl-3 border-l"
              style={{ borderColor: "var(--border)" }}
            >
              <TransitionLink
                href={isHome ? "#work" : "/#work"}
                className="hover:text-[var(--ink)] transition-colors py-1"
                style={{ color: "var(--ink-secondary)" }}
              >
                Work
              </TransitionLink>
              <TransitionLink
                href={isHome ? "#about" : "/#about"}
                className="hover:text-[var(--ink)] transition-colors py-1"
                style={{ color: "var(--ink-secondary)" }}
              >
                About
              </TransitionLink>
              <a
                href="/garv-malik-cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--ink)] transition-colors py-1"
                style={{ color: "var(--ink-secondary)" }}
              >
                CV ↗
              </a>
            </nav>
          </div>

          {/* Right Action & Theme Control Cluster */}
          <div className="pointer-events-auto flex items-center gap-2">
            <TransitionLink
              href={isHome ? "#contact" : "/#contact"}
              className="hidden sm:inline-flex items-center gap-1.5 h-11 px-4 rounded-full text-[13.5px] font-medium transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-sm"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--bg)",
              }}
            >
              <span>Get in touch</span>
              <span aria-hidden="true">↗</span>
            </TransitionLink>

            <button
              type="button"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                const x = e.clientX || rect.left + rect.width / 2
                const y = e.clientY || rect.top + rect.height / 2
                toggleTheme({ x, y })
              }}
              aria-label={`Switch to ${theme === "light" ? "night" : "daylight"} mode`}
              className="w-11 h-11 rounded-full border backdrop-blur-xl flex items-center justify-center transition-all cursor-pointer hover:border-[var(--ink)] active:scale-95 shadow-sm"
              style={{
                backgroundColor: "var(--nav-bg)",
                borderColor: "var(--border-strong)",
                color: "var(--ink)",
              }}
            >
              {theme === "dark" ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4.5" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              ) : (
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
                </svg>
              )}
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpenForPath(pathname)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open menu"
              className="md:hidden w-11 h-11 rounded-full border backdrop-blur-xl flex items-center justify-center cursor-pointer shadow-sm"
              style={{
                backgroundColor: "var(--nav-bg)",
                borderColor: "var(--border-strong)",
                color: "var(--ink)",
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 8h16M4 16h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        ref={drawerRef}
        role={menuOpen ? "dialog" : undefined}
        aria-modal={menuOpen ? true : undefined}
        aria-label={menuOpen ? "Site navigation" : undefined}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className="md:hidden fixed inset-0 z-[60] pb-8 px-6 flex flex-col justify-between overflow-y-auto transition-opacity duration-200"
        style={{
          backgroundColor: "var(--bg)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
        }}
      >
        <div className="space-y-6">
          <div className="h-16 flex items-center justify-between">
            <span
              className="inline-flex items-center gap-2 text-[15px] font-medium tracking-[-0.015em]"
              style={{ color: "var(--ink)" }}
            >
              <HorizonMark />
              <span>Garv Malik</span>
            </span>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="w-10 h-10 flex items-center justify-center cursor-pointer"
              style={{ color: "var(--ink)" }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-col">
            {[
              { label: "Work", href: isHome ? "#work" : "/#work" },
              { label: "About", href: isHome ? "#about" : "/#about" },
              { label: "Contact", href: isHome ? "#contact" : "/#contact" },
            ].map((item) => (
              <TransitionLink
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="py-3.5 border-b font-display text-3xl tracking-tight"
                style={{ borderColor: "var(--border)", color: "var(--ink)" }}
              >
                {item.label}
              </TransitionLink>
            ))}
            <a
              href="/garv-malik-cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="py-3.5 border-b font-display text-3xl tracking-tight"
              style={{ borderColor: "var(--border)", color: "var(--ink)" }}
            >
              CV (PDF) ↗
            </a>
          </nav>

          <div className="space-y-2">
            {PROJECTS.map((p) => (
              <TransitionLink
                key={p.slug}
                href={p.href}
                onClick={closeMenu}
                className="py-1.5 flex items-baseline justify-between text-[15px]"
                style={{
                  color: pathname === p.href ? "var(--accent)" : "var(--ink-secondary)",
                }}
              >
                <span>{p.title}</span>
                <span className="font-tabular text-xs" style={{ color: "var(--ink-muted)" }}>
                  {p.year}
                </span>
              </TransitionLink>
            ))}
          </div>
        </div>

        <div
          className="pt-6 border-t flex items-center justify-between text-sm"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="flex gap-5">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--ink-secondary)" }}
              >
                {s.label}
              </a>
            ))}
          </div>
          <span style={{ color: "var(--ink-muted)" }}>Tampere</span>
        </div>
      </div>
    </>
  )
}
