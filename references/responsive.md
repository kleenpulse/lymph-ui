# Responsive layout

The stylesheet is desktop-first: base rules are for 1280px and up, and each `max-width` block adjusts a smaller range. Query bounds use `.98` (`max-width: 1023.98px`) so no width falls between two ranges. The blocks run widest first in `lymph.css`.

## Ranges

| Range | Widths | Typical device | Shell | Bento tiles | `.two` |
|---|---|---|---|---|---|
| Ultra | 1600 and up | large desktop | rail 280px, content up to 1320px beside it (`.content-wide` uses the full width) | 4 across | 2 columns |
| Wide | 1280 to 1599 | desktop | rail 264px | 4 across | 2 columns |
| Desktop | 1024 to 1279 | laptop | rail 232px | 2 across | 1 column |
| Tablet | 768 to 1023 | tablet, small window | sticky top bar, nav scrolls sideways, account sheet under the bar | 2 across | 1 column |
| Phone | 480 to 767 | large phone | top bar scrolls away, account sheet from the bottom | 2 across | 1 column |
| Small phone | under 480 | 360 to 479px | as phone, tighter padding | 2 across | 1 column |

The bento gap stays 8px at every width. Tiles keep 8px of ground around them down to 360px, so the screen always reads as tiles on a ground.

## Shell: rail to top bar

**1024px and up.** The rail is a sticky tile, the full height of the viewport minus the gap, and scrolls on its own if it is taller. The account block (`.side-foot`) carries the `popover` attribute, but a `min-width: 1024px` rule lays it out in place at the bottom of the rail: author rules beat the browser's own popover `display: none` and `position: fixed`.

**Under 1024px.** The rail becomes a top bar in two rows:

1. The brand on the left, a square account button (`.account-button`, `popovertarget="account"`) on the right.
2. The nav, as one row that scrolls sideways: no scrollbar, gentle scroll snap, and a mask that fades its edges so a cut-off item reads as "more this way".

Navigation stays visible at every width; only the account is folded away. The account button opens `.side-foot` as a real popover, which brings light dismiss, Escape to close and focus handling for free. It is anchored under the bar at the right, 360px wide, with a blurred scrim behind it (`::backdrop`).

**Under 768px.** The top bar is no longer sticky (it scrolls away), the brand's subtitle hides, and the account sheet rises from the bottom, full width, padded for the home indicator.

A sheet left open while the window widens stays a sheet until it is dismissed. That is acceptable.

## The responsive blocks

| Query | What changes |
|---|---|
| `min-width: 1024px` | The account popover laid out in place in the rail |
| `min-width: 1600px` | Rail 280px |
| `1024px to 1279.98px` | Rail 232px (bounded, so it can never override the narrow shell) |
| `max-width: 1279.98px` | Tiles of span 3 and 4 become span 6, span 8 becomes 12; `.two` and `.two-wide-left` become one column |
| `max-width: 1023.98px` | The top bar, the sideways nav, the account sheet under the bar, less padding under the content |
| `max-width: 767.98px` | `--pad` 16px; the bar scrolls away; the sheet from the bottom; the page head stacks; field rows and fieldsets go to one column; the ruler legend becomes a list; `.search` takes the full width; `.seg` fades at its right edge when it overflows; a table bleeds to its card's edges; modals become bottom sheets; toasts move to the top, one at a time |
| `max-width: 479.98px` | `--pad` 14px; `.facts` one column |

## Container queries

A card is a size container (`container-type: inline-size`). Under 440px of its own width, whatever the viewport:

- `.facts` go to one column.
- `.card-head` wraps.
- A tag or pill at the right of a `.list` row drops under the row's text.

KPI tiles are containers too: the numeral sizes to the tile (`clamp(28px, 9cqi + 8px, 42px)`), so a tile in a narrow column never overflows.

## Sideways scrollers

Three things scroll sideways instead of wrapping: the nav (under 1024px), a `.seg` wider than its box (on phones), and a `.table-scroll` (at any width, once the table is under 560px). The nav and the segmented control hide the scrollbar and fade at the edge with a `mask-image` gradient. In those gradients `#000` means "opaque", and it is the one hex value allowed outside the token block.

Small toggles (`.seg-small`, the theme picker) always fit, so they never get the fade. Nor does a segmented row whose last tab is chosen, since it is scrolled to its end.

When the route changes, bring the active nav item into view: `scrollIntoView({ block: 'nearest', inline: 'center' })`.

## Phones: sheets and toasts

- **Modals are bottom sheets**: full width, no bottom edge, padded for the home indicator, at most `100dvh - 84px` tall so the top band stays free for a toast. Their buttons stack full width, primary on top (`column-reverse`).
- **Toasts move to the top**, under the safe area, so they never cover a bottom sheet's buttons. Only the newest shows (the last child of `.toasts`): append new toasts at the end.

## Touch

Under `pointer: coarse`:

| Element | Minimum |
|---|---|
| `.btn`, `.btn-quiet`, `.btn-danger`, `.btn-ghost` | 44px tall |
| `.btn-small` | 36px |
| `.btn-icon` | 44 x 44px |
| Nav items | 44px |
| `.seg` buttons / `.seg-small` buttons | 40px / 36px |
| `.chip` | 40px |
| Inputs and selects | 44px, with 16px text (stops iOS zooming into a field) |
| Checkboxes and radios | 20px |
| `.check` rows | 44px |

Hover effects that move things (the tile lift, the table row fill) are limited to `(hover: hover) and (pointer: fine)`.

## Safe areas and viewport units

- `viewport-fit=cover` in the viewport meta tag, and the shell, bottom sheets, toasts and the account sheet pad with `env(safe-area-inset-*)`.
- Heights use `dvh`, each with a `vh` line before it as a fallback, so mobile browser bars never hide the bottom of a sheet or the rail.

## Widths to check

360 x 780, 390 x 844, 768 x 1024, 1024 x 768, 1280 x 800, 1440 x 900 and 1920 x 1080, each in dark and in light. Check 390 also with touch emulation. At the least: 390, 768, 1024 and 1440 in both themes.

At each: no sideways scroll on the page (`document.documentElement.scrollWidth <= innerWidth`), the nav reachable, every corner square, the account sheet opening from the right place, and a modal readable.
