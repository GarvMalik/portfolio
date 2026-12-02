"use client"

import { useSyncExternalStore } from "react"

export type Theme = "light" | "dark"

export const THEME_STORAGE_KEY = "gm-theme"
export const THEME_CHANGE_EVENT = "gm-theme-change"

export function getClientTheme(): Theme {
  if (typeof document === "undefined") return "light"
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light"
}

export function getServerTheme(): Theme {
  return "light"
}

export function setTheme(next: Theme): void {
  if (typeof document === "undefined") return
  if (document.documentElement.dataset.theme !== next) {
    document.documentElement.dataset.theme = next
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next)
  } catch {
    // Ignore storage errors in private browsing or restricted iframes
  }
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT))
}

export function setThemeWithTransition(
  next: Theme,
  origin?: { x: number; y: number }
): void {
  if (typeof document === "undefined") return
  if (getClientTheme() === next) {
    setTheme(next)
    return
  }

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { ready: Promise<void> }
  }

  if (prefersReduced || typeof doc.startViewTransition !== "function") {
    setTheme(next)
    return
  }

  const x = origin?.x ?? window.innerWidth / 2
  const y = origin?.y ?? 32
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  )

  const transition = doc.startViewTransition(() => {
    setTheme(next)
  })

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 420,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      )
    })
    .catch(() => {
      // Graceful fallback if transition is skipped
    })
}

export function toggleTheme(origin?: { x: number; y: number }): Theme {
  const next: Theme = getClientTheme() === "light" ? "dark" : "light"
  setThemeWithTransition(next, origin)
  return next
}

export function subscribeTheme(onStoreChange: () => void): () => void {
  const handleStorage = (e: StorageEvent) => {
    if (e.key !== THEME_STORAGE_KEY) return
    if (e.newValue === "light" || e.newValue === "dark") {
      document.documentElement.dataset.theme = e.newValue
      onStoreChange()
    }
  }

  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange)
  window.addEventListener("storage", handleStorage)
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange)
    window.removeEventListener("storage", handleStorage)
  }
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribeTheme, getClientTheme, getServerTheme)
}
