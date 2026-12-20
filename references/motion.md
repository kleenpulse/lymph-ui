# Motion

Lymph moves little. Colour changes are quick, entrances rise 8px, and the one thing that travels is the tab pill, on a spring.

## Tokens

| Token | Value | Used for |
|---|---|---|
| `--dur-1` | 120ms | Colour, edge, underline |
| `--dur-2` | 180ms | Tile lift, toasts, the account sheet, the switch |
| `--dur-3` | 260ms | Modals, the theme cross-fade |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Every entrance and hover |
| `--ease-in-out` | `cubic-bezier(0.45, 0.05, 0.2, 1)` | Reserved for slow morphs |
| `--dur-spring`, `--spring` | 430ms, a sampled spring | The tab pill |

## Rules

- **Hover in chrome is colour only**: text `ink-2` to `ink`, edge `rim` to `rim-strong`, fill `raised` to `raised-hover`.
- **Lift is for whole-tile click targets only** (`.tile-link`, `.mini`): `translateY(-1px)` plus `--shadow-lift`, for a mouse only.
- **Press:** buttons `translateY(1px)`; square icon buttons and the account button `scale(0.96)`.
- **Entrances rise.** Toasts, modals and the account sheet fade in while rising 8px (`lymph-rise`); the modal scrim fades (`lymph-fade`).
- **Tabs slide.** The lit pill of every tab row travels to the chosen tab on the spring, sideways only.
- **Only live things loop.** A dashed line that shows something running now may flow (`stroke-dashoffset`). Skeletons do not shimmer. Nothing else loops.
- **The theme cross-fades** through a View Transition (`switchTheme` in `theme.ts`), 260ms, never through colour transitions on elements.

## The spring

`--spring` is a damped spring with mass 1, stiffness 350 and damping 30, the same values a Motion (`motion/react`) pill tab commonly uses, and the same as `TAB_SPRING` in the `borderless-ui` skill. It is written as a CSS `linear()` easing, so no animation library is needed:

```css
--dur-spring: 430ms;
--spring: linear(0, 0.047, 0.156, 0.293, 0.434, 0.565, 0.679, 0.773, 0.847, 0.904, 0.946, 0.974, 0.994, 1.005, 1.012, 1.014, 1.015, 1.014, 1.012, 1.01, 1.008, 1.006, 1.004, 1.003, 1);
```

**How it was sampled.** The spring's damping ratio is ζ = 30 / (2·√350) ≈ 0.80, so it is underdamped and overshoots once, by about 1.5%. Its position from 0 to 1 is the closed form of a damped oscillator. Sampled at 25 evenly spaced points over 430ms (the time it takes to settle within a few thousandths), with the last point pinned to exactly 1, it gives the list above. This script reproduces it with `bun spring.ts`:

```ts
const k = 350, c = 30, m = 1
const w0 = Math.sqrt(k / m), z = c / (2 * Math.sqrt(k * m)), wd = w0 * Math.sqrt(1 - z * z)
const x = (t: number) => 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + (z * w0 / wd) * Math.sin(wd * t))
const points = Array.from({ length: 25 }, (_, i) => (i === 24 ? 1 : +x((i * 0.43) / 24).toFixed(3)))
console.log(`linear(${points.join(', ')})`)
```

To change the feel, change `k` and `c`, find the time the curve takes to settle, sample again, and update `--dur-spring` with it. Keep the overshoot small: the pill is a selection, not a toy.

## The tab pill

The lit tab is one pill that slides to the tab you choose. Script measures the chosen button and writes its place into two custom properties on the track; CSS draws the pill as `.seg[data-pill]::before` and slides it.

```js
const on = track.querySelector('[aria-selected="true"], [aria-pressed="true"]')
track.style.setProperty('--pill-x', `${on?.offsetLeft ?? 0}px`)
track.style.setProperty('--pill-w', `${on?.offsetWidth ?? 0}px`)
track.dataset.pill = ''
```

```css
.seg[data-pill]::before {
  content: ""; position: absolute; z-index: -1; top: 4px; bottom: 4px; left: 0;
  width: var(--pill-w, 0); translate: var(--pill-x, 0) 0;
  transition: translate var(--dur-spring) var(--spring), width var(--dur-spring) var(--spring);
  /* plus the raised fill and the rim-strong edge */
}
```

How it behaves:

- **The pill is the selected-tab look**, moved to one shared surface: `--raised`, a `--rim-strong` edge, the raised shadow. Selection stays lit, not teal. The chosen label turns `--ink` at once (`--dur-1`) while the pill travels under it.
- **It slides sideways only.** It lives inside the track (`position: relative`), so it moves with the row when the page scrolls or a sheet opens. Nothing is measured against the viewport, so the jumps of a shared-layout (`layoutId`) pill cannot happen. `offsetLeft` and the pill's `left: 0` both count from the track's padding edge, and both scroll with a row that scrolls sideways.
- **It follows width changes.** A `ResizeObserver` on the track places it again when a label changes width: a language switch, a count going from 9 to 10, the fonts arriving.
- **Without script** (before the first layout, or with scripts off) there is no `data-pill`, no pill, and the chosen button lights itself.

### The first placement does not slide

The pill (`::before`) only exists once `data-pill` is set, and the first run sets it in the same frame as its place, before paint (`useLayoutEffect` in React; synchronously at load in plain script). A pseudo-element that has just been created has no earlier style to transition from, so it appears in place. Every later change of tab slides.

### The Chrome trap: keep the transition on at all times

Do not switch the transition on in the same frame as the move: for example with `data-pill="slide"` set after the first run, or a class that adds `transition` at the moment of the click. Chrome (checked in Chrome 159) then **skips the `translate` transition while `width` still animates**: the pill jumps sideways and only its width springs.

The fix is the one in `lymph.css`: the `transition` declaration sits on `.seg[data-pill]::before` itself and is never toggled. The first placement still does not animate, for the reason above.

Measured in the browser with the transition always on: a move from 85px to 210px read 134, 194, 211, 212 and 210px at 75ms steps, which is the spring's overshoot and settle. Check your own build the same way:

```js
const track = document.querySelector('.seg[data-pill]')
const read = () => getComputedStyle(track, '::before').translate
track.querySelectorAll('button')[2].click()
for (let i = 0; i < 6; i++) { await new Promise(r => setTimeout(r, 75)); console.log(read()) }
// A slide prints several values in between. A trap prints the end value at once.
```

### Keyboard

The buttons keep the browser's own Tab and Enter. Arrow keys are not added. If you add them (the ARIA tabs pattern), move focus and selection together and let the same effect place the pill.

## Reduced motion

Three layers, all in `lymph.css` and `theme.ts`:

1. **Entrances run only under `prefers-reduced-motion: no-preference`.** Toasts, modals and the sheet simply appear otherwise.
2. **The backstop.** Under `prefers-reduced-motion: reduce`, every animation and transition, including the pill's, is clamped to 1ms and one iteration, and smooth scrolling is turned off. The pill then moves at once. Anything a later rule forgets is caught here.
3. **The theme switch** checks `matchMedia('(prefers-reduced-motion: reduce)')` and skips the View Transition.

Under reduced motion a live dashed line stops flowing but stays dashed and teal, and its legend still names it, so nothing is lost.
