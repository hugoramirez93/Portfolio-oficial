import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'aurora-theme'

function readStoredTheme() {
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch {
    // Storage can be blocked (private mode, embedded webviews, strict
    // privacy settings). The site must still paint with a sane theme.
    return null
  }
}

function readInitialTheme() {
  if (typeof window === 'undefined') return 'dark'
  const stored = readStoredTheme()
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

/** Single source of truth for the dark / light theme. */
export default function useTheme() {
  const [theme, setTheme] = useState(readInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // Persisting is best-effort; the in-memory theme still works.
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  return { theme, toggleTheme }
}
