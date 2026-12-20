# Tokens

Every token in `assets/lymph.css`, with both values. They live in one `:root` block between `/* TOKENS START */` and `/* TOKENS END */`. Each colour holds both themes through CSS `light-dark(LIGHT, DARK)`. The browser picks a side from `color-scheme`: by default that follows the device, and `data-theme` on `<html>` pins it.

`light-dark()` needs Chrome 123, Edge 123, Firefox 120 or Safari 17.5 or later. No fallback is written. The tokens resolve correctly inside `color-mix()` and inside SVG presentation attributes (`fill="var(--ok)"`).

In this file, dark comes first in prose because dark is the native mode. The CSS writes light first because `light-dark()` requires it.

## Surfaces

From low to high. Tile against ground is 1.18:1 in light and 1.08:1 in dark. In dark, the lit rims draw the edge that the fill no longer draws.

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--ground` | `#ececf1` | `#0b0b12` | The page and the gaps between tiles |
| `--tile` | `#ffffff` | `#15151e` | The rail, cards, KPI tiles, modals, toasts, sheets |
| `--window` | `#f7f7fa` | `#15151e` | A recessed panel. In dark it is the tile's own fill, set apart by the engraving |
| `--well` | `#f2f2f6` | `#0f0f17` | Fields, code, table heads, tracks |
| `--raised` | `#ffffff` | `#1d1d27` | Chips, quiet buttons, tags, the active nav item and tab |
| `--raised-hover` | `#f4f4f8` | `#262631` | Hover on a raised control |
| `--skeleton` | `#e4e4ea` | `#22222c` | Loading bars |

Every grey keeps a faint cool violet cast: blue sits a little above red and green. Keep that cast in any new grey.

## Edges and light

The light comes from the top left. In dark the lit edge glows; in light the shaded edge darkens.

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--rim` | `rgb(22 22 34 / 0.08)` | `rgb(255 255 255 / 0.07)` | Hairlines and separators |
| `--rim-strong` | `rgb(22 22 34 / 0.16)` | `rgb(255 255 255 / 0.13)` | Hover, selected, dashed outlines, field edges |
| `--edge-lit` | `rgb(22 22 34 / 0.05)` | `rgb(255 255 255 / 0.08)` | Top and left edge of a tile |
| `--edge-shade` | `rgb(22 22 34 / 0.10)` | `rgb(255 255 255 / 0.045)` | Bottom and right edge of a tile |
| `--hi` | `rgb(255 255 255 / 0.9)` | `rgb(255 255 255 / 0.05)` | 1px inset highlight along a top edge |
| `--glow` | `rgb(255 255 255 / 0)` | `rgb(255 255 255 / 0.025)` | The inner top fade of a tile (none in light: white on white shows nothing) |
| `--sheen` | `rgb(255 255 255 / 0.22)` | the same | Top highlight on a teal button |
| `--engrave` | `rgb(255 255 255 / 0.8)` | `rgb(0 0 0 / 0.2)` | The 1px line outside a window |
| `--recess` | `rgb(22 22 34 / 0.05)` | `rgb(0 0 0 / 0.12)` | Inset shade at the top of a window or field |
| `--drop-1` | `rgb(22 22 34 / 0.06)` | `rgb(0 0 0 / 0.3)` | Contact shadow |
| `--drop-2` | `rgb(22 22 34 / 0.10)` | `rgb(0 0 0 / 0.45)` | Long soft shadow under a tile |
| `--drop-float` | `rgb(22 22 34 / 0.22)` | `rgb(0 0 0 / 0.7)` | Shadow under a float |
| `--scrim` | `rgb(22 22 34 / 0.32)` | `rgb(4 4 8 / 0.7)` | Behind a modal or sheet |
| `--grid-dot` | `rgb(22 22 34 / 0.12)` | `rgb(255 255 255 / 0.08)` | The dot-grid canvas |

## Ink

| Token | Light | Dark | On tile (light / dark) | At its lowest (light / dark) | Used for |
|---|---|---|---|---|---|
| `--ink` | `#16161f` | `#f2f2f7` | 17.97 / 16.25 | 15.26 / 13.40 | Primary text |
| `--ink-2` | `#565766` | `#a0a1ac` | 7.12 / 7.07 | 6.04 / 5.83 | Secondary text, labels |
| `--ink-3` | `#7a7b88` | `#878894` | 4.19 / 5.16 | 3.56 / 4.26 | Meta and placeholders only |
| `--ink-4` | `#b4b5c0` | `#4c4c58` | n/a | n/a | Never text: idle dots, disabled marks, the empty-state core |

## The signal

One hue, teal. It marks six things: **active** (the selected nav dot, a selected shape in a drawing), **primary** (the one main button, the count of what waits for you), **focus** (every ring), **live** (something running now), **yours** (your avatar, a "yours" tag) and **the wash** (the one tinted area behind a waiting count or under a chart line). Everything else is greyscale.

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--signal` | `#0f9486` | `#4fd1c5` | Dots, lines, rings. 3.75 / 9.72 on tile |
| `--signal-ink` | `#0b7266` | `#4fd1c5` | Teal text. 5.81 / 9.72 on tile |
| `--signal-soft` | `#e2f3f0` | `rgb(79 209 197 / 0.12)` | A teal tint. `signal-ink` on it: 5.07 / 7.73 |
| `--primary` | `#0b7266` | `#4fd1c5` | Solid teal that carries a label |
| `--primary-hover` | `#095f55` | `#7adcd3` | Hover on the primary |
| `--on-primary` | `#ffffff` | `#06201d` | Label on the primary. 5.81 / 9.14, on hover 7.55 / 10.56 |
| `--ring` | `var(--signal)` | | Every focus ring |
| `--wash` | `color-mix(in srgb, var(--signal) 14%, transparent)` | | Corner wash, orbit centre |

Light uses two darker teals because bright teal on white fails as text (2.0:1). The two keep the hue and pass.

## States

A state colour is a tint behind a word. It is never the only sign, and never decoration.

| Token | Light | Dark | Notes |
|---|---|---|---|
| `--ok` | `#1d7447` | `#5fd39a` | 5.77 / 9.73 on tile |
| `--ok-soft` | `#e6f4ec` | `rgb(95 211 154 / 0.12)` | `ok` on it: 5.08 / 7.76 |
| `--warn` | `#8a5300` | `#f2b35b` | 6.33 / 9.82 on tile |
| `--warn-soft` | `#fbf1e1` | `rgb(242 179 91 / 0.12)` | 5.66 / 7.81 |
| `--bad` | `#c0322b` | `#ff7b72` | 5.63 / 7.19 on tile |
| `--bad-soft` | `#fcebea` | `rgb(255 123 114 / 0.12)` | 4.88 / 6.04 |
| `--on-bad` | `#ffffff` | `#2a0a08` | Label on `--bad`: 5.63 / 7.27 |
| `--ok-line`, `--warn-line`, `--bad-line` | `color-mix(in srgb, var(--state) 45%, transparent)` | | The edge of a pill, tag or callout |
| `--wash-bad` | `color-mix(in srgb, var(--bad) 14%, transparent)` | | The corner wash of a failed tile |

In dark the states are pastel brights on a 12% tint. In light they are deep inks on pale solid tints. Each keeps at least 4.88:1 against its own tint.

## Drawings

| Token | Light | Dark | Notes |
|---|---|---|---|
| `--line-muted` | `#8a8b97` | `#878894` | A grey line in a chart or diagram. 3.16 / 5.16 on window |

## Shadows

One geometry for both themes. Only the colours inside them change.

| Token | Value |
|---|---|
| `--shadow-tile` | `inset 0 1px 0 var(--hi), 0 1px 2px var(--drop-1), 0 18px 36px -28px var(--drop-2)` |
| `--shadow-lift` | `inset 0 1px 0 var(--hi), 0 2px 4px var(--drop-1), 0 24px 44px -26px var(--drop-2)` |
| `--shadow-raised` | `inset 0 1px 0 var(--hi), 0 1px 2px var(--drop-1)` |
| `--shadow-window` | `0 0 0 1px var(--engrave), inset 0 1px 2px var(--recess)` |
| `--shadow-well` | `inset 0 1px 2px var(--recess)` |
| `--shadow-float` | `inset 0 1px 0 var(--hi), 0 2px 8px var(--drop-1), 0 28px 64px -24px var(--drop-float)` |

## Type, space, motion, layers

| Token | Value |
|---|---|
| `--font-display` | `"Figtree", "Segoe UI", system-ui, sans-serif` |
| `--font-body` | `"Mozilla Text", "Segoe UI", system-ui, sans-serif` |
| `--font-mono` | `"Cascadia Code", ui-monospace, "SF Mono", Consolas, monospace` |
| `--gap` | `8px`: between tiles, at every width |
| `--pad` | `22px` inside a tile; 16px under 768px, 14px under 480px |
| `--inset` | `10px`: a window inside its tile |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--ease-in-out` | `cubic-bezier(0.45, 0.05, 0.2, 1)` |
| `--dur-1` / `--dur-2` / `--dur-3` | `120ms` / `180ms` / `260ms` |
| `--dur-spring`, `--spring` | `430ms`, a sampled spring (see [motion.md](motion.md)) |
| `--z-canvas-ui` / `--z-bar` / `--z-sheet` / `--z-modal` / `--z-toast` / `--z-modal-top` | 5 / 10 / 15 / 20 / 30 / 40 |

## Higher contrast

Under `prefers-contrast: more` the edges get stronger and meta text takes the secondary ink:

| Token | Light | Dark |
|---|---|---|
| `--rim` | `rgb(22 22 34 / 0.2)` | `rgb(255 255 255 / 0.18)` |
| `--rim-strong` | `rgb(22 22 34 / 0.34)` | `rgb(255 255 255 / 0.3)` |
| `--edge-lit`, `--edge-shade` | `var(--rim-strong)` | |
| `--ink-3` | `var(--ink-2)` | |

## Contrast, computed

Computed by a script from the token block (WCAG 2 relative luminance). A translucent token is first laid over `--tile`. Each row gives the lowest ratio over the surfaces listed, and which surface gave it. These are measured values: do not estimate new ones. Measure again after changing any token.

| Pair | Measured against | Dark | Light | Target | Pass |
|---|---|---|---|---|---|
| Ink (`--ink`) | lowest of `ground`, `tile`, `window`, `well`, `raised`, `raised-hover` | 13.40 (raised-hover) | 15.26 (ground) | 7 | yes |
| Secondary text (`--ink-2`) | lowest of the same six | 5.83 (raised-hover) | 6.04 (ground) | 4.5 | yes |
| Meta text (`--ink-3`) | lowest of the same six | 4.26 (raised-hover) | 3.56 (ground) | 3 (meta only) | yes |
| Teal text (`--signal-ink`) | lowest of the same six | 8.02 (raised-hover) | 4.94 (ground) | 4.5 | yes |
| Teal marks, focus ring (`--signal`) | lowest of the same six | 8.02 (raised-hover) | 3.18 (ground) | 3 | yes |
| Ok text (`--ok`) | lowest of the same six | 8.03 (raised-hover) | 4.90 (ground) | 4.5 | yes |
| Warn text (`--warn`) | lowest of the same six | 8.10 (raised-hover) | 5.38 (ground) | 4.5 | yes |
| Bad text (`--bad`) | lowest of the same six | 5.93 (raised-hover) | 4.78 (ground) | 4.5 | yes |
| Muted drawing line (`--line-muted`) | lowest of `tile`, `window`, `well` | 5.16 (tile) | 3.02 (well) | 3 | yes |
| Teal text on its tint (`--signal-ink`) | `signal-soft` | 7.73 | 5.07 | 4.5 | yes |
| Ok on its tint (`--ok`) | `ok-soft` | 7.76 | 5.08 | 4.5 | yes |
| Warn on its tint (`--warn`) | `warn-soft` | 7.81 | 5.66 | 4.5 | yes |
| Bad on its tint (`--bad`) | `bad-soft` | 6.04 | 4.88 | 4.5 | yes |
| Label on primary (`--on-primary`) | lowest of `primary`, `primary-hover` | 9.14 (primary) | 5.81 (primary) | 4.5 | yes |
| Label on bad, a count (`--on-bad`) | `bad` | 7.27 | 5.63 | 4.5 | yes |
| Inverse tag, tile on ink (`--tile`) | `ink` | 16.25 | 17.97 | 7 | yes |
| Tile against ground (not text) | `ground` | 1.08 | 1.18 | none: rims, shadows and space separate them | n/a |

The tightest pairs are in light: `--signal` on `--ground` (3.18) and `--ink-3` on `--ground` (3.56). Do not lighten the light `--signal` or darken the light `--ground` without measuring again. In dark the lowest text pair is `--ink-3` on `--raised-hover` (4.26).

Faint on purpose: tile against ground (1.18 light, 1.08 dark), raised against tile (1.00 to 1.15), and a field's edge against its surface (about 1.4). Rims, shadows, space, labels and text separate these. Never let a fill be the only sign of something a person must notice.

## The exceptions

No hex, `rgb()` or named colour appears outside the token block, in the CSS or in any component. Three exceptions, all checked by `assets/lymph-rules.test.ts`:

1. `#000` inside a `mask-image` gradient, where it means "opaque", not a colour.
2. `Canvas`, `CanvasText` and `Highlight` inside `@media (forced-colors: active)`.
3. `transparent`.

Two more live outside the CSS: the `theme-color` meta tags (`#0b0b12` dark, `#ececf1` light) and a data-URI favicon, which cannot read CSS variables.
