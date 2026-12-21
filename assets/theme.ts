/*! lymph-ui 1.1.0 | (c) 2026 Vxrcel | MIT | https://github.com/kleenpulse/lymph-ui */
// The app follows the device's light or dark setting unless the person chose one. The choice is kept in
// this browser. `data-theme` on <html> is `light`, `dark` or absent; absent means "follow the device", and
// CSS resolves it through `color-scheme: light dark` and `light-dark()` (lymph.css).
//
// Apply the saved theme before the first paint: call `applyTheme(readTheme())` at the top of the entry
// module, before the app renders (references/setup.md). It is a module, not an inline script, so it runs
// under a content security policy with no 'unsafe-inline'.

export type Theme = 'system' | 'light' | 'dark'
export const themes: Theme[] = ['system', 'light', 'dark']

/** The localStorage key. Change it per app if two Lymph apps share an origin. */
export const THEME_KEY = 'lymph-theme'

export function readTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    return saved === 'light' || saved === 'dark' ? saved : 'system'
  } catch {
    return 'system'
  }
}

export function applyTheme(theme: Theme): void {
  const root = document.documentElement
  if (theme === 'system') delete root.dataset.theme
  else root.dataset.theme = theme
}

export function saveTheme(theme: Theme): void {
  try {
    if (theme === 'system') localStorage.removeItem(THEME_KEY)
    else localStorage.setItem(THEME_KEY, theme)
  } catch {
    // Storage is off. The theme still applies for this visit.
  }
  applyTheme(theme)
}

/** Saves and applies a theme, cross-fading the page when the browser can and motion is allowed. */
export function switchTheme(theme: Theme): void {
  const doc = document as Document & { startViewTransition?: (update: () => void) => unknown }
  const still = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!still && typeof doc.startViewTransition === 'function') doc.startViewTransition(() => saveTheme(theme))
  else saveTheme(theme)
}
