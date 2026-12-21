# lymph-ui

A lit-graphite bento design system, as an agent skill. Square tiles on a deep ground, lit from the top left, with one teal signal and nothing else in colour. Dark is native; the light theme is a full peer.

## Install

```bash
npx skills add kleenpulse/lymph-ui
```

Works with Claude Code, Codex, Cursor, Copilot, and anything else that reads `SKILL.md`.

## Why this one

"Make it a dark dashboard" usually ends as grey cards with rounded corners, a glow on everything and three accent colours. Lymph is a whole system built around a lighting model instead: one light from the top left, so each flat tile's 1px rim catches it; engraved windows that look cut into the surface; raised controls; recessed fields. Colour is held back for the one teal signal and for states that always carry a word. The light theme is not an inversion but the same room with the lights on: white tiles, soft shadows, recessed windows.

It ships as plain CSS, so it works in any framework, and a test keeps it honest: it fails on any corner radius, any colour outside the token block, or a second accent hue.

It rests on eight decisions:

1. Dark is native, light is a peer, and the device decides unless the person does.
2. Square, everywhere. The only `border-radius` is the reset to 0.
3. Lit flat: solid fills, lit rims, soft shadows, no blur on anything static.
4. One signal hue: teal, for active, primary, focus, live, yours.
5. State colours only on states, always beside a word.
6. Selected is lit, not coloured.
7. One signature: an engraved viewfinder around a view of a machine or a canvas.
8. Three faces (Figtree for headings and big text, Public Sans for text and labels, Cascadia Code for data), three weights, tabular numerals.

## What it does

- Installs one paste-ready stylesheet: `light-dark()` tokens for both themes, the square reset, base type, the surfaces (tile, window, well, raised, double ring, dot grid, orbit, ruler, skeleton) and every component, keyed to plain class names
- Builds the shell: a floating rail on wide screens, a top bar with a sideways-scrolling nav and an account sheet (the browser's own `popover`) under 1024px
- Wires three self-hosted variable fonts, fingerprinted by your bundler
- Applies the theme before the first paint, under a content security policy with no inline scripts, and cross-fades on change with a View Transition
- Adds motion tabs: a lit pill that slides to the chosen tab on a sampled CSS spring, with no animation library (React component and a plain-script version)
- Covers phones (bottom-sheet modals, toasts on top, safe areas), touch (44px targets), reduced motion, higher contrast, forced colours and reduced transparency
- Includes a computed contrast table for every pair in both themes
- Adds a `bun test` rule check, and a specimen page that shows every piece in both themes

## What it refuses to do

- Round a corner, in CSS, Tailwind or SVG
- Add a second accent colour, or use teal for decoration
- Colour a selected state, or let a colour be the only sign of a state
- Put a colour value in a component
- Blur a static surface
- Half-migrate an app, or lay itself over another design system
- Load fonts or scripts from another site

## Usage

- "/lymph-ui"
- "Build this ops console in Lymph"
- "Restyle the admin panel as a dark graphite bento with square corners and one teal accent"
- "Give this dashboard a dark theme and a real light theme, following the device"
- "Add tabs with a sliding pill, without framer-motion"
- "Check this page for rounded corners and stray colours"

## Layout

```
SKILL.md                        decisions, rules, method, worked example, self-check
assets/lymph.css                tokens, reset, surfaces, components, responsive, motion, a11y
assets/fonts.css                the @font-face block for the three faces
assets/theme.ts                 read, apply, save and switch the theme
assets/SegTabs.tsx              motion tabs and the theme picker, for React
assets/lymph-rules.test.ts      the rule check, for bun test
assets/specimen.html            every piece on one page (with specimen.js)
references/tokens.md            every token, both values, the contrast table
references/components.md        markup and rules for every class family
references/setup.md             fonts, theme wiring, CSP, Tailwind, tests in jsdom, the rule test
references/responsive.md        ranges, the shell across widths, touch, safe areas
references/motion.md            the spring and how it was sampled, the tab pill, the Chrome trap
```

## Credit

Made by [Vxrcel](https://github.com/kleenpulse).

The files this skill copies into your project carry their source with them, and nothing else:

- Each one starts with a one-line comment: the skill's name, version, licence and address.
- `lymph.css` holds one custom property, `--lymph-ui`, with the version and the address. A production build strips comments and keeps this, so the source of a site's tokens can still be read. It styles nothing.

Nothing is added that a visitor can see: no badge, no link, no "made with" line. Nothing is sent anywhere. The MIT licence asks that the notice stays with copies of the files. The marker is yours to remove.

## License

MIT
