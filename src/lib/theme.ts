// Light / dark theme. The choice is saved per device under its own key (so the desktop phone
// mockup, which wraps the app in an iframe, can follow it too). Until the student picks one,
// the app follows the system setting.
import { useSyncExternalStore } from "react"

export type Theme = "light" | "dark"
const KEY = "yustudy:theme"
const media = () => window.matchMedia?.("(prefers-color-scheme: dark)")

function storedTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem(KEY)
    return value === "light" || value === "dark" ? value : null
  } catch {
    return null
  }
}

export function currentTheme(): Theme {
  return storedTheme() ?? (media()?.matches ? "dark" : "light")
}

const listeners = new Set<() => void>()
const notify = () => listeners.forEach((listener) => listener())

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#121110" : "#F4F3EE")
}

export function setTheme(theme: Theme) {
  try {
    window.localStorage.setItem(KEY, theme)
  } catch {
    /* storage unavailable — the theme still applies for this visit */
  }
  apply(theme)
  notify()
}

/** Applies the saved or system theme and keeps it in sync with other tabs/frames and the OS. */
export function initTheme() {
  apply(currentTheme())
  window.addEventListener("storage", (event) => {
    if (event.key !== KEY) return
    apply(currentTheme())
    notify()
  })
  media()?.addEventListener("change", () => {
    if (storedTheme()) return
    apply(currentTheme())
    notify()
  })
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, currentTheme, () => "light")
}
