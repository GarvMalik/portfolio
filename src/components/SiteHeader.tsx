"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { usePathname } from "next/navigation"
import { TransitionLink } from "./TransitionLink"
import { PROJECTS, SOCIAL_LINKS } from "@/data/projects"

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

const THEME_CHANGE_EVENT = "gm-theme-change"

function subscribeTheme(onStoreChange: () => void) {
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange)
  window.addEventListener("storage", onStoreChange)
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange)
    window.removeEventListener("storage", onStoreChange)
  }
}

function getClientThemeSnapshot(): "light" | "dark" {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light"
}

function getServerThemeSnapshot(): "light" | "dark" {
  return "light"
}

export function SiteHeader() {
  const pathname = usePathname()
  const theme = useSyncExternalStore(
    subscribeTheme,
    getClientThemeSnapshot,
    getServerThemeSnapshot
  )
  const [openForPath, setOpenForPath] = useState<string | null>(null)
  const menuOpen = openForPath === pathname
  const drawerRef = useRef<HTMLDivElement>(null)

  const currentProject = PROJECTS.find((p) => pathname === p.href)
  const isHome = pathname === "/"

  // Focus trap & Escape handler for mobile menu
  useEffect(() => {
    if (!menuOpen || !drawerRef.current) return
    const container = drawerRef.current
    const prevFocus = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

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
      prevFocus?.focus()
    }
  }, [menuOpen])

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light"
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem("gm-theme", next)
    } catch {
      /* ignore private mode errors */
    }
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT))
  }

  const toggleMenu = () => {
    setOpenForPath((prev) => (prev === pathname ? null : pathname))
  }

  const closeMenu = () => {
    setOpenForPath(null)
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[200] focus:px-4 focus:py-2.5 focus:rounded-md focus:text-sm focus:font-medium"
        style={{ backgroundColor: "var(--ink)", color: "var(--bg)" }}
      >
        Skip to content
      </a>

      <header
        className="sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-200"
        style={{
          backgroundColor: "var(--nav-bg)",
          borderColor: "var(--border)",
        }}
      >
        <div className="editorial-container h-16 flex items-center justify-between gap-4">
          {/* Left: Identity + contextual breadcrumb */}
          <div className="flex items-center gap-2.5 min-w-0">
            <TransitionLink
              href="/"
              className="font-medium text-[15px] tracking-[-0.015em] hover:opacity-75 transition-opacity truncate"
              style={{ color: "var(--ink)" }}
            >
              Garv Malik
            </TransitionLink>

            {currentProject ? (
              <div className="hidden sm:flex items-center gap-2 min-w-0 text-sm">
                <span style={{ color: "var(--ink-muted)" }} aria-hidden="true">
                  /
                </span>
                <span
                  className="truncate font-mono-meta text-xs"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {currentProject.shortTitle}
                </span>
              </div>
            ) : (
              <span
                className="hidden sm:inline-flex items-center gap-1.5 font-mono-meta text-[11px] ml-1"
                style={{ color: "var(--ink-muted)" }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full inline-block"
                  style={{ backgroundColor: "var(--accent)" }}
                  aria-hidden="true"
                />
                Tampere, Finland
              </span>
            )}
          </div>

          {/* Right: Desktop navigation + Theme toggle */}
          <div className="flex items-center gap-1 sm:gap-6">
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7 text-[14px]"
            >
              <TransitionLink
                href={isHome ? "#work" : "/#work"}
                className="editorial-link py-1"
                style={{ color: "var(--ink-secondary)" }}
              >
                Work
              </TransitionLink>
              <TransitionLink
                href={isHome ? "#about" : "/#about"}
                className="editorial-link py-1"
                style={{ color: "var(--ink-secondary)" }}
              >
                About
              </TransitionLink>
              <TransitionLink
                href={isHome ? "#contact" : "/#contact"}
                className="editorial-link py-1"
                style={{ color: "var(--ink-secondary)" }}
              >
                Contact
              </TransitionLink>
              <a
                href="/garv-malik-cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link py-1 font-mono-meta text-[12px]"
                style={{ color: "var(--ink-secondary)" }}
                aria-label="Open CV as PDF in a new tab"
              >
                CV <span className="arrow-shift" aria-hidden="true">↗</span>
              </a>
            </nav>

            <div
              className="hidden md:block w-px h-4"
              style={{ backgroundColor: "var(--border)" }}
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              className="w-10 h-10 rounded-full flex items-center justify-center border transition-colors duration-200 cursor-pointer hover:border-[var(--border-strong)]"
              style={{
                borderColor: "var(--border)",
                color: "var(--ink-secondary)",
                backgroundColor: "var(--surface)",
              }}
            >
              {theme === "dark" ? (
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4.5" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              ) : (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
                </svg>
              )}
            </button>

            {/* Mobile Menu Button — 44px touch target */}
            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden w-11 h-11 rounded-full border flex items-center justify-center cursor-pointer"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
                color: "var(--ink)",
              }}
            >
              {menuOpen ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M4 8h16M4 16h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Sheet */}
      <div
        id="mobile-nav-drawer"
        ref={drawerRef}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className="md:hidden fixed inset-0 z-40 pt-20 pb-8 px-6 flex flex-col justify-between overflow-y-auto transition-opacity duration-200"
        style={{
          backgroundColor: "var(--bg)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
        }}
      >
        <div className="space-y-8">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col border-t"
            style={{ borderColor: "var(--border)" }}
          >
            {[
              { label: "Selected Work", href: isHome ? "#work" : "/#work" },
              { label: "About & Experience", href: isHome ? "#about" : "/#about" },
              { label: "Get in Touch", href: isHome ? "#contact" : "/#contact" },
            ].map((item) => (
              <TransitionLink
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="py-4 border-b text-2xl font-medium tracking-tight flex items-center justify-between"
                style={{ borderColor: "var(--border)", color: "var(--ink)" }}
              >
                <span>{item.label}</span>
                <span className="text-base" style={{ color: "var(--ink-muted)" }} aria-hidden="true">
                  →
                </span>
              </TransitionLink>
            ))}
            <a
              href="/garv-malik-cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="py-4 border-b text-2xl font-medium tracking-tight flex items-center justify-between"
              style={{ borderColor: "var(--border)", color: "var(--ink)" }}
            >
              <span>Read CV (PDF)</span>
              <span className="text-base" style={{ color: "var(--accent)" }} aria-hidden="true">
                ↗
              </span>
            </a>
          </nav>

          <div>
            <p
              className="font-mono-meta text-[11px] uppercase tracking-[0.1em] mb-3"
              style={{ color: "var(--ink-muted)" }}
            >
              Case Studies
            </p>
            <div className="grid grid-cols-1 gap-1">
              {PROJECTS.map((p) => (
                <TransitionLink
                  key={p.slug}
                  href={p.href}
                  onClick={closeMenu}
                  className="py-2 flex items-baseline justify-between text-base"
                  style={{
                    color: pathname === p.href ? "var(--accent)" : "var(--ink-secondary)",
                  }}
                >
                  <span>{p.title}</span>
                  <span className="font-mono-meta text-xs" style={{ color: "var(--ink-muted)" }}>
                    {p.year}
                  </span>
                </TransitionLink>
              ))}
            </div>
          </div>
        </div>

        <div
          className="pt-6 border-t flex flex-wrap items-center justify-between gap-4"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="flex gap-5">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-meta text-xs py-1"
                style={{ color: "var(--ink-secondary)" }}
              >
                {s.label} ↗
              </a>
            ))}
          </div>
          <span className="font-mono-meta text-xs" style={{ color: "var(--ink-muted)" }}>
            Tampere, FI
          </span>
        </div>
      </div>
    </>
  )
}
