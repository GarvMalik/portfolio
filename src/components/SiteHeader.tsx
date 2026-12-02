"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { AnimatePresence, m } from "motion/react"
import { TransitionLink } from "./TransitionLink"
import { PROJECTS, SOCIAL_LINKS } from "@/data/projects"
import { toggleTheme, useTheme } from "@/lib/theme"
import { EASE_OUT } from "@/lib/motion"

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function SiteHeader() {
  const pathname = usePathname()
  const theme = useTheme()
  const [openForPath, setOpenForPath] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const menuOpen = openForPath === pathname
  const drawerRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const currentProject = PROJECTS.find((p) => pathname === p.href)
  const isHome = pathname === "/"
  const showFrostedBar = !isHome || scrolled

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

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

      <header
        data-frosted={showFrostedBar ? "true" : "false"}
        className="sticky top-0 z-50 h-16 transition-[background-color,border-color,backdrop-filter] duration-300 border-b"
        style={{
          backgroundColor: showFrostedBar ? "var(--nav-bg)" : "transparent",
          borderColor: showFrostedBar ? "var(--border)" : "transparent",
          backdropFilter: showFrostedBar ? "blur(16px)" : "none",
          WebkitBackdropFilter: showFrostedBar ? "blur(16px)" : "none",
        }}
      >
        <div className="site-frame h-full flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-2.5 min-w-0">
            <TransitionLink
              href="/"
              className="font-display text-[20px] sm:text-[21px] font-normal tracking-[-0.025em] hover:opacity-75 transition-opacity truncate"
              style={{ color: "var(--ink)" }}
            >
              Garv Malik
            </TransitionLink>

            {currentProject && (
              <span
                className="hidden sm:inline truncate text-sm"
                style={{ color: "var(--ink-muted)" }}
              >
                / {currentProject.title}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-7">
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7 text-[14.5px]"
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
              <TransitionLink
                href={isHome ? "#contact" : "/#contact"}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[13.5px] font-medium transition-transform hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  backgroundColor: "var(--ink)",
                  color: "var(--bg)",
                }}
              >
                <span>Get in touch</span>
              </TransitionLink>
            </nav>

            <button
              type="button"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                const x = e.clientX || rect.left + rect.width / 2
                const y = e.clientY || rect.top + rect.height / 2
                toggleTheme({ x, y })
              }}
              aria-label={`Switch to ${theme === "light" ? "night" : "daylight"} mode`}
              className="w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer hover:border-[var(--ink)] active:scale-95"
              style={{
                borderColor: "var(--border-strong)",
                color: "var(--ink)",
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === "dark" ? (
                  <m.svg
                    key="sun"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    initial={{ rotate: -45, scale: 0.7, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: 45, scale: 0.7, opacity: 0 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                  >
                    <circle cx="12" cy="12" r="4.5" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                  </m.svg>
                ) : (
                  <m.svg
                    key="moon"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    initial={{ rotate: 45, scale: 0.7, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: -45, scale: 0.7, opacity: 0 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                  >
                    <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
                  </m.svg>
                )}
              </AnimatePresence>
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpenForPath(pathname)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open menu"
              className="md:hidden w-10 h-10 flex items-center justify-center cursor-pointer"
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
                <path d="M4 8h16M4 16h16" />
              </svg>
            </button>
          </div>
        </div>

        {currentProject && (
          <div className="reading-progress" aria-hidden="true" />
        )}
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
              className="font-display text-[20px] font-normal tracking-[-0.025em]"
              style={{ color: "var(--ink)" }}
            >
              Garv Malik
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
