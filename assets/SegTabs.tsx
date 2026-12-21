/*! lymph-ui 1.2.0 | (c) 2026 Vxrcel | MIT | https://github.com/kleenpulse/lymph-ui */
// Motion tabs for React: a row of tabs (or pressed toggles) whose lit pill slides to the chosen one on a
// spring. No animation library: the component measures the chosen button and writes its place into two
// custom properties on the track; `.seg[data-pill]::before` in lymph.css draws the pill and slides it.
// ThemePicker is a small SegTabs of kind "toggle" for System / Light / Dark.

import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { readTheme, switchTheme, themes, type Theme } from './theme'

export type SegItem<V extends string> = { value: V; label: ReactNode; testId?: string }

/** A row of tabs (or, with kind "toggle", pressed buttons) whose lit pill slides to the chosen one. */
export function SegTabs<V extends string>({ value, onChange, items, kind = 'tabs', small, ...aria }: {
  value: V
  onChange: (value: V) => void
  items: SegItem<V>[]
  kind?: 'tabs' | 'toggle'
  small?: boolean
  'aria-label'?: string
  'aria-labelledby'?: string
}) {
  const track = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = track.current
    if (!el) return
    const place = () => {
      const on = el.querySelector<HTMLElement>('[aria-selected="true"], [aria-pressed="true"]')
      el.style.setProperty('--pill-x', `${on?.offsetLeft ?? 0}px`)
      el.style.setProperty('--pill-w', `${on?.offsetWidth ?? 0}px`)
    }
    place()
    // Creates the pill. On the first run it appears in place: a pseudo-element that was just made has
    // nothing to slide from. Its transition stays on in the CSS at all times, because switching it on in
    // the same frame as the move makes Chrome skip the sideways slide (references/motion.md).
    el.dataset.pill = ''
    // Labels change width with the language, a count going from 9 to 10, and the fonts arriving.
    const watch = typeof ResizeObserver === 'function' ? new ResizeObserver(place) : null
    watch?.observe(el)
    return () => watch?.disconnect()
  }, [value])
  return (
    <div ref={track} className={small ? 'seg seg-small' : 'seg'} role={kind === 'tabs' ? 'tablist' : 'group'} {...aria}>
      {items.map(item => (
        <button key={item.value} type="button" data-testid={item.testId}
          role={kind === 'tabs' ? 'tab' : undefined}
          aria-selected={kind === 'tabs' ? item.value === value : undefined}
          aria-pressed={kind === 'toggle' ? item.value === value : undefined}
          onClick={() => onChange(item.value)}>
          {item.label}
        </button>
      ))}
    </div>
  )
}

export type ThemeLabels = { label: string; system: string; light: string; dark: string }

const ENGLISH: ThemeLabels = { label: 'Theme', system: 'System', light: 'Light', dark: 'Dark' }

/** Chooses light, dark, or the device's setting. The choice is kept in this browser. */
export function ThemePicker({ labels = ENGLISH }: { labels?: Partial<ThemeLabels> }) {
  const words = { ...ENGLISH, ...labels }
  const [theme, setTheme] = useState<Theme>(readTheme)
  const label = useId()
  return (
    <div className="picker">
      <span id={label}>{words.label}</span>
      <SegTabs kind="toggle" small aria-labelledby={label} value={theme}
        onChange={option => { setTheme(option); switchTheme(option) }}
        items={themes.map(option => ({ value: option, label: words[option], testId: `theme-${option}` }))} />
    </div>
  )
}
