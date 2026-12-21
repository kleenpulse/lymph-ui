---
name: lymph-ui
description: Build or restyle web UI in Lymph, a lit-graphite bento design system - square tiles floating on a deep near-black ground, lit from the top left so each 1px rim catches the light, engraved windows, raised controls, wells for fields, and one teal signal colour. Dark is native; a daylight light theme mirrors it with white tiles and soft shadows. Plain CSS with light-dark() tokens, no framework (sits beside Tailwind v4 if present), plus an optional React SegTabs with a spring-sliding pill and a System/Light/Dark theme picker. Ships a paste-ready stylesheet, self-hosted Figtree, Public Sans and Cascadia Code, a theme script that runs before first paint under a strict CSP, a computed contrast table, a specimen page, and a bun test that fails on any corner radius, any colour outside the token block, or a second accent hue. Use when the user says "/lymph-ui", "Lymph design system", "use Lymph", "lit graphite", "dark bento dashboard", "graphite bento UI", "square corners, one teal accent", "make it look like a dark ops console", "engraved panels", "bento grid admin panel", "dark dashboard with a light theme too", "sliding pill tabs without framer motion", or asks for an admin panel, ops console, monitoring dashboard or internal tool that should look dark, precise and calm.
license: MIT
metadata:
  author: Vxrcel
  version: "1.1.0"
  repository: https://github.com/kleenpulse/lymph-ui
---

# Lymph UI: Lit Graphite, Square, One Signal

This skill makes an agent build interfaces in Lymph: square tiles floating on a deep graphite ground, lit from the top left, with one teal signal and nothing else in colour. It copies a tested stylesheet, a font block, a theme module, an optional React tabs component and a rule test from `assets/`, wires them to the project, builds with the recipes in `references/`, and proves the result in a real browser in both themes.

## When to Use

- The user invokes `/lymph-ui`, or names Lymph, lit graphite, or a dark bento look with square corners
- A new admin panel, ops console, monitoring dashboard, deploy tool or internal tool that should read as dark, precise and calm
- Restyling a whole app that has no design system of its own yet
- A UI that needs a dark native theme and a real light theme, following the device, with a picker
- Reviewing a Lymph UI for drift: a rounded corner, a raw colour, a second accent, a teal selected state

**Do not use for:**

- **An app with an established design system.** Two systems in one app is worse than either.
- **Part of an app.** A half-migrated app has rounded cards next to square tiles. Restyle every screen, or none.
- **Image-led or brand-led marketing pages.** Lymph has no imagery and no decorative colour. Landing pages, portfolios, shops and anything that sells with photos need something else.
- **An app already on the `vxrcel-ui-design` house layer.** That skill has its own skins; use one of them instead of laying a second system over it.

Tailwind is not a reason to refuse. The CSS is plain and sits beside Tailwind v4 in the `components` layer (`@import "./lymph.css" layer(components);` after `@import "tailwindcss";`), so preflight loses to it and utilities still win. What Tailwind must give up is `rounded-*` and palette classes (`bg-white`, `text-gray-500`): the rule test fails on both. See [references/setup.md](references/setup.md#the-stylesheet).

## Core Principle

**Light the surfaces, not the content.** Every surface is a flat square fill, told apart from its neighbours by a 1px rim lit from the top left, a soft shadow and 8px of ground. Selection is lit (a brighter rim), not coloured. Colour is reserved: one teal signal for what is active, primary, focused, live or yours, and three state colours that only ever sit behind a word. What is left is calm, and the few coloured things are read at once.

## The System in Eight Decisions

1. **Dark is native, light is a peer.** Deep graphite with a faint cool cast in dark; white tiles on a cool grey ground in light. Both are full themes, chosen by the device or by the person.
2. **Square, everywhere.** No corner radius on anything: tiles, fields, buttons, chips, tags, avatars, dots, sheets, SVG boxes. The only `border-radius` in the CSS is the reset to 0. Curves survive only inside drawings (orbit rings, line caps) and in native radio buttons.
3. **Lit flat.** Solid fills. A tile's top and left rims are about twice as bright as its right and bottom rims in dark; in light the shaded edge darkens instead, and a soft drop shadow does the rest. No blur on anything static.
4. **One signal hue: teal.** It marks six things: active, primary, focus, live, yours, and the one wash behind a waiting count. Everything else is greyscale.
5. **States sit behind words.** Ok, warn and bad appear only on states, and always beside a word that names the state.
6. **Selected is lit, not teal.** The active nav item, tab and chip take the raised fill and a strong rim. Teal adds at most a dot.
7. **One signature: the viewfinder.** Where the app shows a view of a machine or a canvas, that view sits inside an engraved window with three square marks in its corner. Nowhere else.
8. **Three faces, three weights.** Figtree for headings and big text only (`h1` to `h3`, and anything at 18px or more: wordmark, KPI numerals). Public Sans for everything else: body, labels, micro-labels, buttons, nav, tabs, chips. Cascadia Code for data (ligatures off). Weights 400, 500 and 600. Tabular numerals. Nothing under 11px; the 11px micro-labels are uppercase and tracked.

### Surfaces

| Token | Dark | Light | Used for |
|---|---|---|---|
| `--ground` | `#0b0b12` | `#ececf1` | The page, the gaps between tiles |
| `--tile` | `#15151e` | `#ffffff` | Rail, cards, KPI tiles, modals, toasts |
| `--window` | `#15151e` | `#f7f7fa` | A recessed panel, engraved into its tile |
| `--well` | `#0f0f17` | `#f2f2f6` | Fields, code, table heads, tracks |
| `--raised` | `#1d1d27` | `#ffffff` | Chips, quiet buttons, tags, the selected nav item and tab |
| `--raised-hover` | `#262631` | `#f4f4f8` | Hover on a raised control |
| `--skeleton` | `#22222c` | `#e4e4ea` | Loading bars |

### Edges and light

| Token | Dark | Light | Used for |
|---|---|---|---|
| `--rim` | white 7% | ink 8% | Hairlines, separators |
| `--rim-strong` | white 13% | ink 16% | Hover, selected, field edges |
| `--edge-lit` | white 8% | ink 5% | Top and left edge of a tile |
| `--edge-shade` | white 4.5% | ink 10% | Bottom and right edge of a tile |
| `--glow` | white 2.5% | none | The inner top fade of a tile |
| `--engrave` | black 20% | white 80% | The line outside a window |

"Ink" here is `rgb(22 22 34)`. Every value, shadow and alpha is in [references/tokens.md](references/tokens.md).

### Ink, signal and states

| Token | Dark | Light | Lowest ratio (dark / light) |
|---|---|---|---|
| `--ink` | `#f2f2f7` | `#16161f` | 13.40 / 15.26 |
| `--ink-2` | `#a0a1ac` | `#565766` | 5.83 / 6.04 |
| `--ink-3` | `#878894` | `#7a7b88` | 4.26 / 3.56: meta and placeholders only |
| `--ink-4` | `#4c4c58` | `#b4b5c0` | never text |
| `--signal` | `#4fd1c5` | `#0f9486` | 8.02 / 3.18: dots, lines, rings |
| `--signal-ink` | `#4fd1c5` | `#0b7266` | 8.02 / 4.94: teal text |
| `--primary` / `--on-primary` | `#4fd1c5` / `#06201d` | `#0b7266` / `#ffffff` | 9.14 / 5.81 |
| `--ok` | `#5fd39a` | `#1d7447` | 8.03 / 4.90 |
| `--warn` | `#f2b35b` | `#8a5300` | 8.10 / 5.38 |
| `--bad` | `#ff7b72` | `#c0322b` | 5.93 / 4.78 |

Each state also has a `-soft` tint and a `-line` edge. The full computed contrast table is in [references/tokens.md](references/tokens.md#contrast-computed).

## Rules

1. **Tokens only.** Every colour lives between `/* TOKENS START */` and `/* TOKENS END */` in `lymph.css`. No hex, `rgb()` or named colour anywhere else, in CSS or components. Exceptions: `#000` in a `mask-image` gradient, `transparent`, system colours under `forced-colors`, the `theme-color` meta tags and a data-URI favicon.
2. **Square.** No `border-radius` but the reset's 0. No `rx` on an SVG `<rect>`. No Tailwind `rounded-*`.
3. **One signal.** Teal only for active, primary, focus, live, yours and the wash. A second accent hue fails the rule test.
4. **A state colour sits beside a word.** Pills carry the state's name, callouts a title, the banner a sentence, a coloured dot a label. Colour is never the only sign.
5. **Selected is lit.** `--raised` plus a `--rim-strong` edge. No teal fill, no tinted row.
6. **One primary per view.** Plain `.btn` is the teal primary with its double ring. Everything else is `.btn-quiet`, `.btn-danger`, `.btn-ghost` or `.linklike`.
7. **8px between tiles, at every width.** The air is inside the tiles (22px of padding), not between them.
8. **Every field has a visible label.** A field's edge is about 1.4:1 against its surface, so the label and the focus ring must carry it.
9. **No blur on static surfaces.** Blur only on the modal scrim, the sheet's backdrop and a legend floating over a canvas, each with a solid fallback.
10. **The viewfinder appears once or twice per app**, around a view of a machine or a canvas. Never on cards, modals or anything decorative.
11. **`--ink-3` is meta only.** Labels and anything someone must read use `--ink-2` or `--ink`.
12. **Numbers are tabular, mono has no ligatures, nothing is under 11px.**
13. **The pill's transition is always on.** Never switch it on in the same frame as a move ([references/motion.md](references/motion.md#the-chrome-trap-keep-the-transition-on-at-all-times)).
14. **Motion respects the person.** Entrances only under `prefers-reduced-motion: no-preference`; the backstop clamps everything else; the theme switch skips its cross-fade.
15. **No inline styles or scripts.** Values set at run time are custom properties through `style.setProperty`; the theme is applied from a module or a script file. It runs under `default-src 'self'`.
16. **Both themes, four widths, every time.** 390, 768, 1024 and 1440, in dark and light.
17. **No new runtime dependency.** The fonts are files, the theme is forty lines, the sheet is the browser's `popover`, the motion tabs are a measured pill and a CSS spring.
18. **Bun first, no `src/` unless the project has one.** `bun add`, `bun test`, `bun remove`.

## What to Keep (Untouchables)

- **The token values** in `assets/lymph.css`. They were measured for contrast as a set. Don't lighten the light `--signal` or darken the light `--ground` (the tightest pairs), and don't add a hue.
- **The square reset** (`border-radius: 0` on `*`, `::before`, `::after`). It squares the browser's own fields and buttons too.
- **The geometry:** `--gap` 8px, `--pad` 22px (16 and 14 on phones), `--inset` 10px, the control heights, the shadow formulas.
- **The spring** (`--spring`, `--dur-spring`) and the always-on pill transition.
- **The responsive breakpoints** (1600, 1280, 1024, 768, 480) and the rail-to-top-bar behaviour.
- **The credit.** Each copied file starts with one line naming the skill, its version, licence and address, and the token block holds one marker, `--lymph-ui`, that styles nothing. The MIT licence asks that the notice stays with copies. Never add a badge, link or any text a visitor can see. If the user asks to remove the marker, remove it.
- **The user's content.** Restyling changes classes and markup structure, never copy, data, handlers, routes or accessible names.

## Method

1. **Recon the project.** Find: the framework and entry point, the global stylesheet, whether Tailwind is installed (and which version), any existing tokens or component library, how the theme is switched today, the test runner, and whether a content security policy forbids inline scripts or styles. Count the work: `grep -rnE "border-radius|rounded|#[0-9a-fA-F]{3,8}\b|rgba?\(" --include=*.css --include=*.tsx --include=*.jsx . | grep -v node_modules | wc -l`.
2. **Copy the assets.** `assets/lymph.css` and `assets/fonts.css` into the project's `styles/` folder, unchanged. Import `lymph.css` once (plain, or `layer(components)` beside Tailwind). Remove the old colour tokens and base rules it replaces, and tell the user which.
3. **Fonts.** Copy the six variable `.woff2` files from Fontsource into `styles/fonts/`, next to `fonts.css`, then remove the packages ([references/setup.md](references/setup.md#fonts)).
4. **Wire the theme.** Copy `assets/theme.ts` into `lib/`. Apply the saved theme before the first paint: at the top of the entry module in a single-page app, or with a blocking script file in `<head>` for server-rendered pages. Add the `color-scheme`, `theme-color` and `viewport-fit=cover` meta tags. Copy `assets/SegTabs.tsx` for the motion tabs and the theme picker if the app uses React; otherwise use the plain script in `assets/specimen.js`.
5. **Build with the recipes** in [references/components.md](references/components.md): the shell first (rail, nav, account sheet), then page head, cards and tiles, then the primitives (buttons, fields, status, tabs, chips), then the screens. Reach for a recipe before inventing a pattern. Replace each rounded card with a tile, each coloured selected state with a lit one, each coloured status text with a pill and its word, each extra accent with grey or the signal.
6. **Run the rule test.** Copy `assets/lymph-rules.test.ts` to the project root, set its constants if the defaults don't fit, and run `bun test lymph-rules`. Fix every finding. It stays in the suite.
7. **Check in a real browser** at 390, 768, 1024 and 1440 pixels wide, in dark and in light:
   - Every corner is square, including fields, selects and buttons.
   - In dark, a tile samples `#15151e` with a lighter rim on its top edge, on a `#0b0b12` ground.
   - No sideways scroll on the page. Under 1024px the nav scrolls sideways and the account sheet opens under the bar (from the bottom on phones).
   - Switching tabs slides the pill on a spring; the first render does not slide.
   - Tab through each screen: every focusable thing shows the teal ring.
   - A modal is centred on wide screens and a bottom sheet on phones; a toast shows at the top on phones.
   - The console has no errors (missing font files aside, if they are not copied yet).
8. **Deliver.** Name the files added and changed, the old tokens removed, the rule test output, the widths and themes checked, and anything invented that is not in this skill, so the user can decide if it joins the system.

`assets/specimen.html` shows every recipe on one page, for reference and screenshots. Open it with `?theme=dark` or `?theme=light`, `?modal=open`, `?sheet=open` (under 1024px) and `?toasts=off`.

## Worked Example

A dashboard card with a rounded border, a shadow, a blue button, green status text and a tab row that colours its active tab.

**Before:**

```html
<div class="rounded-xl border border-gray-200 bg-white p-4 shadow-md">
  <div class="flex justify-between">
    <h3 class="font-semibold">Deploys</h3>
    <div class="flex gap-1">
      <button class="rounded-full bg-blue-600 px-3 text-white">Today</button>
      <button class="rounded-full px-3 text-gray-500">This week</button>
    </div>
  </div>
  <p class="mt-2 text-3xl font-bold">18</p>
  <p class="text-sm text-green-600">All healthy</p>
  <button class="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-white">New deploy</button>
</div>
```

**After:**

```html
<section class="card">
  <div class="card-head">
    <h2>Deploys</h2>
    <div class="seg seg-small" role="tablist" aria-label="Range">
      <button type="button" role="tab" aria-selected="true">Today</button>
      <button type="button" role="tab" aria-selected="false">This week</button>
    </div>
  </div>
  <div class="tile-value">18</div>
  <span class="pill pill-ok"><span class="dot dot-ok" aria-hidden="true"></span>All healthy</span>
  <div class="row"><button class="btn" type="button">New deploy</button></div>
</section>
```

The rounded border and the shadow became the tile recipe: a square fill with lit rims and the tile shadow. The blue active tab became a lit pill that slides (`SegTabs`, or the plain script) on a well track, so selection reads by light, not by colour. The green text became an ok pill with its dot and its words. The blue button became the one teal primary, with its double ring. No colour, radius or shadow is written in the markup.

## Self-Check Before You Deliver

Run these from the project root. Each is pass or fail.

1. `bun test lymph-rules` passes: square everywhere, no colour outside the token block, none in a component, one signal hue.
2. `grep -rn "border-radius" --include=*.css . | grep -v node_modules` prints exactly one line: the reset, `border-radius: 0`.
3. `grep -rnE "#[0-9a-fA-F]{3,8}\b|rgba?\(" --include=*.tsx --include=*.jsx . | grep -v node_modules | grep -v "\.test\."` prints nothing.
4. `grep -c "prefers-reduced-motion: reduce" styles/lymph.css` is at least 1, and so are the counts for `tabular-nums` and `font-variant-ligatures: none`.
5. `ls styles/fonts/*.woff2 | wc -l` is 6, and none of them sit in `public/`.
6. `grep -n "\-\-lymph-ui" styles/lymph.css` finds the marker, and each copied file's first line is the credit comment.
7. The token block in the project matches `assets/lymph.css` in this skill, or every difference is named in the report with a measured contrast.
8. `grep -rn "class=\"btn\"\|className=\"btn\"" --include=*.tsx --include=*.html .` shows at most one plain `.btn` per view.
9. `grep -rn "viewfinder" --include=*.tsx --include=*.html .` matches only views of a machine or a canvas, at most two kinds.
10. Every field has a `<label>` or an accessible name, and every `.btn-icon` has an `aria-label`.
11. The browser checks of step 7 ran at 390, 768, 1024 and 1440 in both themes, and the report says which passed.
