# Setup

How to wire Lymph into a project: the files, the stylesheet, the fonts, the theme before first paint, the motion tabs, the tests and the rule test. Plain HTML, Vite and Next.js (App Router) are covered. Commands use Bun.

There is no `src/` directory in the examples. If the project already has one, put the files where its own styles and components live.

```
styles/lymph.css            from assets/lymph.css, unchanged
styles/fonts.css            from assets/fonts.css, unchanged
styles/fonts/*.woff2        the six font files, next to the CSS that names them
lib/theme.ts                from assets/theme.ts
components/SegTabs.tsx      from assets/SegTabs.tsx (React only)
lymph-rules.test.ts         from assets/, at the root
```

## The stylesheet

`lymph.css` imports `./fonts.css` on its first line, so the two files sit side by side.

**Plain CSS, Vite, Next.js without Tailwind.** Import it once from the global stylesheet or the entry:

```css
@import "./lymph.css";
```

```ts
// Vite: main.tsx
import './styles/lymph.css'
```

```tsx
// Next.js: app/layout.tsx
import '@/styles/lymph.css'
```

**Beside Tailwind CSS v4.** The CSS is plain and does not need Tailwind, but it can sit beside it. Import it into the `components` layer:

```css
@import "tailwindcss";
@import "./lymph.css" layer(components);
```

Why that layer: Tailwind's preflight lives in `base` and its utilities in `utilities`. In `components`, Lymph's element rules (fields, headings, the square reset) beat preflight, and a utility class still beats Lymph when you need a one-off. Imported without a layer, Lymph would beat every utility, whatever its specificity.

Two things to watch with Tailwind:

- **No `rounded-*`.** The rule test fails on `rounded`, `rounded-lg` and the rest (only `rounded-none` passes).
- **No palette classes.** `bg-white`, `text-gray-500`, `bg-blue-600` bring colours from outside the token block. If you want utilities for the tokens, map them once:

```css
@theme inline {
  --color-ground: var(--ground);
  --color-tile: var(--tile);
  --color-well: var(--well);
  --color-raised: var(--raised);
  --color-ink: var(--ink);
  --color-ink-2: var(--ink-2);
  --color-ink-3: var(--ink-3);
  --color-signal: var(--signal);
  --color-signal-ink: var(--signal-ink);
  --color-ok: var(--ok);
  --color-warn: var(--warn);
  --color-bad: var(--bad);
}
```

Then `bg-tile text-ink-2` is fine, and the theme still flips with `light-dark()`.

## Fonts

Three faces, served by the app and never fetched from another site at run time: **Figtree** for headings and big text (`h1` to `h3`, and anything set at 18px or more: wordmark, KPI numerals, big values), **Public Sans** for everything else (body, labels, micro-labels, buttons, nav, tabs, chips, field labels, item names), **Cascadia Code** for data (ids, hashes, paths, ports, commands). Only weights 400, 500 and 600 are used.

**Public Sans stands in for Untitled Sans.** Lymph's text face was drawn for Untitled Sans (Klim Type Foundry), a paid typeface. Public Sans (OFL) is the free face closest to it in measurement: set at 100px, the same sentence is 3714 wide against Untitled Sans's 3710, with an x-height of 52 against 51 and a cap height of 73 against 72. If you hold an Untitled Sans web licence, self-host its files the same way and put it first: `--font-body: "Untitled Sans", "Public Sans", "Segoe UI", system-ui, sans-serif;`. Never ship Untitled Sans files in a public repo.

Get the variable files from Fontsource, copy them next to the CSS, and remove the packages again:

```sh
bun add -d @fontsource-variable/figtree @fontsource-variable/public-sans @fontsource-variable/cascadia-code
mkdir -p styles/fonts
cp node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2                 styles/fonts/
cp node_modules/@fontsource-variable/figtree/files/figtree-latin-ext-wght-normal.woff2             styles/fonts/
cp node_modules/@fontsource-variable/public-sans/files/public-sans-latin-wght-normal.woff2         styles/fonts/
cp node_modules/@fontsource-variable/public-sans/files/public-sans-latin-ext-wght-normal.woff2     styles/fonts/
cp node_modules/@fontsource-variable/cascadia-code/files/cascadia-code-latin-wght-normal.woff2     styles/fonts/
cp node_modules/@fontsource-variable/cascadia-code/files/cascadia-code-latin-ext-wght-normal.woff2 styles/fonts/
bun remove @fontsource-variable/figtree @fontsource-variable/public-sans @fontsource-variable/cascadia-code
```

- **Ship Latin Extended too.** People's names carry accents, and a fallback glyph in the middle of a name looks like a bug.
- **Keep the files in the source tree, next to the CSS**, not in `public/`. The bundler (Vite, Next.js, `bun build`) then fingerprints them, so they can be cached forever and a new version gets a new name.
- If a package name has moved, find the face on fontsource.org. File names follow `<family>-<subset>-wght-normal.woff2`.
- Check in the browser that the faces render: DevTools, Computed, "Rendered fonts".

Type rules that the CSS already applies, and that new rules must keep:

- Tabular numerals on every number that can change or line up (`font-variant-numeric: tabular-nums`).
- Mono has ligatures off (`font-variant-ligatures: none`). Cascadia Code joins `->`, `==` and `!=` by default, which corrupts hashes and paths.
- Headings `text-wrap: balance`, paragraphs `text-wrap: pretty`, anything holding an id or a path `overflow-wrap: anywhere`.
- Nothing under 11px. The uppercase tracked micro-label is the floor.

| Role | Face | Size | Weight | Tracking | Line height |
|---|---|---|---|---|---|
| Page title `h1` | display | `clamp(24px, 1.1vw + 16px, 32px)` | 600 | -0.02em | 1.12 |
| KPI numeral `.tile-value` | display | `clamp(28px, 9cqi + 8px, 42px)` | 600 | -0.02em | 1.05 |
| Wordmark `.brand-name` | display | 26px (22px under 1024px) | 600 | -0.02em | 1 |
| Panel title `.modal h2` | display | 20px | 600 | -0.01em | 1.2 |
| Section title `h2` | display | 17px | 600 | -0.005em | 1.25 |
| Sub-heading `h3` | display | 14px | 600 | 0 | 1.3 |
| Control label | body | 13.5px (nav 14px) | 600 | 0 | 1 |
| Micro-label `.eyebrow`, `.tile-label`, `th` | body | 11px | 600 | +0.12em, uppercase | 1.2 |
| Lead `.lead` | body | 15.5px | 400 | 0 | 1.55 |
| Body | body | 14.5px | 400 | 0 | 1.55 |
| Small `.small` | body | 13px | 400 | 0 | 1.5 |
| Meta | body | 12 to 12.5px | 400 | 0 | 1.45 |
| Data `.mono` | mono | 12.5px | 400 | 0 | 1.5 |

## Theme

`data-theme` on `<html>` is `light`, `dark` or absent. Absent means "follow the device", and CSS resolves it through `color-scheme: light dark`; `:root[data-theme=…]` pins `color-scheme` to one side. The choice is kept in `localStorage` under `THEME_KEY` (`lymph-theme`; change it if two Lymph apps share an origin).

`assets/theme.ts` has four functions: `readTheme()`, `applyTheme(theme)`, `saveTheme(theme)` and `switchTheme(theme)`. `switchTheme` saves, applies, and cross-fades the page with a View Transition when the browser has one and motion is allowed. No colour transitions are put on elements for this: a hundred elements animating their background at once is slow and flickers.

**Apply before the first paint.** The theme must be on `<html>` before anything is drawn, or a dark-theme visitor sees a white flash.

*Vite or any single-page app:* at the top of the entry module, before the app renders. The page is empty until then, so nothing flashes.

```tsx
// main.tsx
import { applyTheme, readTheme } from './lib/theme'
import './styles/lymph.css'
applyTheme(readTheme())
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
```

*Server-rendered pages (Next.js and others):* the HTML arrives already drawn, so the theme must be set by a small blocking script in `<head>`, before the body. Under a content security policy with no `'unsafe-inline'`, it must be a file, not an inline script:

```js
// public/theme-init.js: four lines, no imports, so it runs before the body is parsed
try {
  var t = localStorage.getItem('lymph-theme')
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t
} catch (e) {}
```

```tsx
// app/layout.tsx
<html lang="en" suppressHydrationWarning>   {/* the attribute is set before React hydrates */}
  <head><script src="/theme-init.js" /></head>
  <body>{children}</body>
</html>
```

Keep its key in step with `THEME_KEY`.

**`index.html` (or the root layout's metadata):**

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="color-scheme" content="light dark" />
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0b0b12" />
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#ececf1" />
```

`viewport-fit=cover` lets the shell, sheets and toasts pad with `env(safe-area-inset-*)`. A data-URI favicon cannot read CSS variables, so its colours are written as hex (the dark tile `#15151e` for its square, `#4fd1c5` for a teal mark), with no `rx` on its square.

**The picker.** `ThemePicker` (in `assets/SegTabs.tsx`) is a small `SegTabs` of kind `toggle` with System, Light and Dark. Put it in the rail's foot, and on a sign-in page beside any language picker. Labels default to English; pass your own:

```tsx
<ThemePicker labels={{ label: 'Thème', system: 'Système', light: 'Clair', dark: 'Sombre' }} />
```

## Motion tabs (SegTabs)

```tsx
import { SegTabs } from '@/components/SegTabs'

<SegTabs value={tab} onChange={setTab} aria-label="Deploys" items={[
  { value: 'open', label: <>Open <span>{open.length}</span></> },
  { value: 'done', label: <>Finished <span>{done.length}</span></> },
]} />
```

- `kind="tabs"` (default) renders `role="tablist"`, `role="tab"` and `aria-selected`. `kind="toggle"` renders `role="group"` and `aria-pressed`. `small` adds `.seg-small`.
- A `<span>` in a label is the count square.
- The component only measures and writes `--pill-x` and `--pill-w` with `style.setProperty`, which a content security policy does not block. The slide is all CSS. See [motion.md](motion.md) for why the transition is always on, and why the first placement does not slide.
- Without React, the same twenty lines in plain script are in `assets/specimen.js`.

## Content security policy

The system needs no inline style and no inline script, so it runs under `default-src 'self'` with no `'unsafe-inline'`:

- No `style=""` attributes. Values that change at run time (the ruler's `--at`, the pill's `--pill-x`) are custom properties set through `element.style.setProperty`, which CSP allows. React's `style` prop sets them the same way on the client, but a server-rendered `style` attribute is blocked: set those in an effect instead.
- The theme is applied from a module (single-page app) or a script file (server-rendered), never inline.
- The fonts are files on the same origin.
- The account sheet is the browser's own `popover`; no library adds a `<style>` element.

## Tests in jsdom (Vitest or bun test with happy-dom/jsdom)

jsdom never loads `lymph.css`, which changes three things:

1. **The rail's foot disappears.** jsdom's own default rule `[popover]:not(:popover-open):not(dialog[open]) { display: none }` (specificity 0,3,1) hides the `.side-foot` popover, so any test that reads the signed-in name or the sign-out button fails. In the test setup, inject one stand-in rule that plays the part of the wide-screen rule:

   ```ts
   // test setup file
   const style = document.createElement('style')
   style.textContent = '.side-foot[popover] { display: block !important; }'
   document.head.append(style)
   afterEach(() => { delete document.documentElement.dataset.theme })   // a theme chosen in one test must not leak
   ```

2. **`hidePopover` and `scrollIntoView` are missing.** Call them optionally in the app (`el?.hidePopover?.()`, `el?.scrollIntoView?.(…)`), so tests stay green. To cover the branch, stub them and check the calls:

   ```ts
   HTMLElement.prototype.hidePopover = vi.fn()        // bun:test: mock(() => {})
   Element.prototype.scrollIntoView = vi.fn()
   ```

3. **Layout reads 0.** jsdom reports `0px` for `--pill-x` and `--pill-w`. To check real numbers, stub `offsetLeft` and `offsetWidth` on `HTMLElement.prototype` with `Object.defineProperty`.

Tests worth having:

- `theme.ts`: `readTheme` with nothing saved, `light`, `dark`, an unknown value, and a `localStorage` that throws. `applyTheme('system')` removes the attribute; `applyTheme('dark')` sets it. `saveTheme('system')` removes the key; a throwing `setItem` still applies the theme. `switchTheme` with `document.startViewTransition` stubbed (called with a callback that applies the theme), without it, and with `window.matchMedia` stubbed to report reduced motion. jsdom has neither `matchMedia` nor `startViewTransition`, so the "absent" branches are covered by default.
- `SegTabs`: the track has `data-pill` after the first render; after a click on another tab, that tab is selected and `--pill-x` and `--pill-w` are set again; with no item matching `value` both are `0px`; with `ResizeObserver` stubbed as a class, `observe` is called with the track and `disconnect` on unmount; without it nothing throws; `toggle` renders `role="group"` and `aria-pressed`, `tabs` renders `role="tab"` and `aria-selected`.
- `ThemePicker`: three buttons, the saved one pressed; clicking Dark sets `data-theme="dark"` and `aria-pressed`.

## The rule test

Copy `assets/lymph-rules.test.ts` into the project and run it with `bun test`. In a project on Vitest or Jest, change only the import from `'bun:test'`. It needs no dependencies.

| Constant | Environment variable | Default | What it is |
|---|---|---|---|
| `ROOT` | `LYMPH_ROOT` | the working directory | The project root |
| `SCAN` | `LYMPH_SCAN` | `.` (everything; `node_modules`, `.git`, `.next`, `dist`, `build`, `out`, `coverage` skipped) | Folders to scan, comma-separated |
| `TOKENS` | `LYMPH_TOKENS` | the one scanned stylesheet that contains `TOKENS START` | The stylesheet with the token block |
| `HUE_FAMILY` | | 15 | Degrees of hue a colour may sit from `--signal` |
| `GREY_CHROMA` | | 0.08 | Below this, a colour counts as a grey |

It checks six things:

1. It found stylesheets and exactly one token block, holding `--signal`.
2. **Square.** Every `border-radius` (and longhand) in every stylesheet is `0`. In `.tsx`/`.jsx`, no `borderRadius` other than 0, and no Tailwind `rounded` class other than `rounded-none`.
3. **No rounded SVG.** No `rx` or `ry` other than 0 in `.tsx`, `.jsx`, `.svg` or `.html`.
4. **Tokens only.** No hex, `rgb()`, `hsl()`, `oklch()` or other colour function in a stylesheet outside the token block, except `#000` in a `mask-image`.
5. **No colour in a component.** No hex or colour function in `.tsx`/`.jsx` (test files skipped). `'#/route'` strings and `#id` selectors are not colours.
6. **One signal hue.** Every colour literal in the token block is a grey, a shade of `--signal` (within `HUE_FAMILY` degrees), or a state token (`--ok*`, `--warn*`, `--bad*`, `--on-bad`). A second accent fails.

Comments are skipped, so a comment may mention a radius or a colour. A finding names the file (and, in stylesheets, the line).
