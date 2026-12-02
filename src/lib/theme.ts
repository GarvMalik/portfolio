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

export function toggleTheme(): Theme {
  const next: Theme = getClientTheme() === "light" ? "dark" : "light"
  setTheme(next)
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
