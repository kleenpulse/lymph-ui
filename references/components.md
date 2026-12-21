# Component recipes

The markup for every class family in `assets/lymph.css`. The CSS is in that file; this page gives the structure, the variants and the rules for each. Everything here is plain HTML: in React, write `className` for `class`. `assets/specimen.html` shows every recipe on one page.

## States

Every interactive part has these:

| State | Treatment |
|---|---|
| Hover | Colour only: text `ink-2` to `ink`, edge `rim` to `rim-strong`, fill `raised` to `raised-hover`. The teal primary steps to `primary-hover` |
| Lift | Only a whole-tile click target (`.tile-link`, `.mini`): `translateY(-1px)` and `--shadow-lift`, for a mouse only |
| Pressed | Buttons `translateY(1px)`. Square icon buttons `scale(0.96)` |
| Focus | A 2px teal ring (`--ring`): 2px out on most things, 1px on fields, 3px on `.btn`, whose resting ring turns teal. Comes from the base rules: add nothing |
| Selected | Lit, not teal: `--raised` plus a `--rim-strong` edge. Teal adds at most a dot. Set `aria-current`, `aria-selected` or `aria-pressed`; the CSS reads those as well as `.on` |
| Disabled | 45% opacity on buttons, 55% on fields, `cursor: not-allowed` |

## The elevation ladder

| Level | Class | Fill | Edge | Shadow | What sits here |
|---|---|---|---|---|---|
| 0 Ground | none (`body`) | `--ground` | none | none | The page, the gaps |
| 1 Tile | `.tile`, `.card`, `.side` | `--tile` + top fade `--glow` | lit top-left, shaded bottom-right | `--shadow-tile` | Rail, cards, KPI tiles |
| 1- Window | `.window` | `--window` | `--rim` | `--shadow-window` | A recessed panel inside a tile |
| 1- Well | `.well`, fields, `.code-box` | `--well` | `--rim` (tracks) or `--rim-strong` (fields) | `--shadow-well` | Inputs, code, tracks, table heads |
| 2 Raised | `.raised`, `.chip`, `.btn-quiet`, `.tag`, `.mini` | `--raised` | `--rim` | `--shadow-raised` | Controls |
| 2 Selected | `.raised.on`, nav `[aria-current]`, the seg pill | `--raised` | `--rim-strong` | `--shadow-raised` | The chosen thing |
| 3 Float | `.modal`, `.toast`, the account sheet | `--tile` | `--rim-strong` | `--shadow-float` | Things over the page |

In light, `--raised` equals `--tile` (white on white). That is intended: a control is told apart by its hairline, its 1px shadow and its text.

Corners are square at every depth, so nesting needs no radius arithmetic. A window sits `--inset` (10px) inside its tile.

## Base text

```html
<div class="eyebrow">Production</div>   <!-- 11px uppercase micro-label with a leading square dot -->
<h1>Dashboard</h1>
<p class="lead">One line on what this page is for.</p>
<p class="muted small">Secondary, smaller text.</p>
<code class="mono">4f2a1c</code>            <!-- inline data on a well, ligatures off -->
<span class="mono-plain">eu-west-2</span>   <!-- data with no well -->
<pre class="code-box">bun run deploy</pre>
```

Links in running text are ink with a faint underline that turns teal on hover. Teal text is kept for the signal's uses.

## Shell

The rail is a tall tile floating in the ground, 8px from every edge. The content sits beside it on the bare ground, and its cards are tiles too: the whole screen is one bento. Under 1024px the rail becomes a top bar and its foot becomes a popover sheet ([responsive.md](responsive.md)).

```html
<div class="shell">
  <aside class="side">
    <a class="brand" href="/">
      <span class="brand-name">Northwind</span>
      <span class="brand-sub">Operations console</span>
    </a>
    <button class="account-button" type="button" popovertarget="account" aria-label="Your account">
      <span class="avatar avatar-me" aria-hidden="true">JR</span>
    </button>
    <nav aria-label="Main">
      <a href="/" aria-current="page">Dashboard</a>
      <a href="/projects">Projects <span class="count">3</span></a>
      <a href="/alerts">Alerts <span class="count count-bad">2</span></a>
    </nav>
    <div class="side-foot" id="account" popover="auto">
      <!-- who is signed in, the theme picker, quiet buttons -->
      <button class="btn btn-ghost" type="button">Sign out</button>
    </div>
  </aside>
  <main class="main">
    <div class="content"> … </div>   <!-- add content-wide for a full-width canvas page -->
  </main>
</div>
```

- The active nav item takes `aria-current="page"` (or `.on`). It is lit, with a teal square dot at its left.
- `.count` is teal: things that wait for you. `.count-bad` is a count of failures.
- A button in the foot that opens a modal closes the sheet first, because a popover sits in the top layer, above any modal: `document.getElementById('account')?.hidePopover?.()`.
- When the route changes, bring the active item into view, since the narrow nav scrolls sideways: `document.querySelector('.side nav a[aria-current="page"]')?.scrollIntoView?.({ block: 'nearest', inline: 'center' })`.

**Banner.** A band at the top of the content column, never full bleed. Bad by default, `.banner-warn` for a warning. It always holds a sentence.

```html
<div class="banner banner-warn" role="status">Planned maintenance tonight, 22:00 to 23:00 UTC.</div>
```

## Page head

```html
<header class="page-head">
  <div>
    <div class="crumbs"><a href="/">Northwind</a><span class="crumb-sep">/</span>Dashboard</div>
    <div class="eyebrow">Production</div>
    <h1>Dashboard</h1>
    <p class="lead">Deploys, alerts and the pipeline for every project.</p>
  </div>
  <div class="page-head-right">
    <button class="btn btn-quiet" type="button">Export</button>
    <button class="btn" type="button">New deploy</button>
  </div>
</header>
```

The head sits on the bare ground. The tiles below carry the structure. It stacks on phones.

## Cards and layout

```html
<section class="card">
  <div class="card-head"><h2>Activity</h2><a class="small" href="/activity">All activity</a></div>
  …
</section>

<div class="two"> <section class="card">…</section> <section class="card">…</section> </div>
<div class="two two-wide-left"> … </div>     <!-- 1.55 : 1 -->
<div class="stack"> … </div>                 <!-- cards in a column, last one without margin -->
<div class="row"> … </div>                   <!-- a wrapping row of controls, 8px apart -->
<div class="actions"> … </div>               <!-- a column of buttons, left aligned -->
```

Cards are 8px apart, like tiles. Do not widen the gap to "give it air": the air is inside the tiles (`--pad`, 22px). The cards in a `.two` row share one height, so their bottoms line up; in a `.stack` column the last card grows to meet the row's bottom. A sticky card placed straight in a `.two` row needs `align-self: start`, or it fills the row and has no room to stick. `.two` becomes one column under 1280px. A card is a size container: under 440px of its own width, `.facts` go to one column and `.card-head` wraps.

## Bento tiles

A 12-column grid. A tile spans 3 by default (four across); `.span-4`, `.span-6`, `.span-8` and `.span-12` widen it. Numeral first, the dotted micro-label under it, a note at the bottom.

```html
<div class="tiles">
  <a class="tile tile-link" href="/deploys">
    <span class="tile-label">Deploys today</span>
    <span class="tile-value">18</span>           <!-- order: -1 puts it first -->
    <span class="tile-note">6 more than yesterday</span>
  </a>
  <div class="tile"><span class="tile-label">Success rate</span><span class="tile-value">99.2<span>%</span></span></div>
  <a class="tile tile-link tile-bad" href="/alerts"> … </a>       <!-- something failed -->
  <a class="tile tile-link tile-signal" href="/reviews"> … </a>   <!-- something waits for you -->
</div>
```

- The numeral sizes to the tile's own width (`clamp(28px, 9cqi + 8px, 42px)`), so a narrow tile never overflows.
- `.tile-signal` and `.tile-bad` add a wash in the top-right corner and colour the label's dot. The label must say what the colour means.
- Under 1280px, span 3 and 4 become 6 (two across) and span 8 becomes 12. Two across holds down to 360px.

## Status: dots, pills, tags

All marks are 8px squares. A state colour always sits beside a word.

```html
<span class="pill pill-ok"><span class="dot dot-ok" aria-hidden="true"></span>Healthy</span>
<span class="pill pill-warn">…Degraded</span>  <span class="pill pill-bad">…Down</span>  <span class="pill pill-off">…Paused</span>

<span class="dot dot-live" aria-hidden="true"></span>   <!-- live: teal with a soft ring -->

<span class="tag">Member</span>
<span class="tag tag-signal">Yours</span>   <span class="tag tag-inverse">Admin</span>
<span class="tag tag-ok">Passed</span>      <span class="tag tag-warn">Flaky</span>   <span class="tag tag-bad">Failed</span>
```

A pill is a state of a thing. A tag is a label: a role, a kind, "yours". `.tag-inverse` (ink fill) is for the one label that must stand out from the rest.

## People

```html
<div class="person">
  <span class="avatar" aria-hidden="true">MC</span>
  <div><div class="person-name">Maya Chen</div><div class="person-meta">Release manager</div></div>
</div>
<span class="avatar avatar-me" aria-hidden="true">JR</span>   <!-- yours: teal, ringed -->
<div class="people"> …persons… </div>                         <!-- a grid of people, 220px minimum -->
```

Avatars are squares with initials. No photos.

## Lists, tables, facts

**List.** Rows split by a hairline. A tag or pill at the right of a row sits on the row's top line; in a narrow card it drops under the text.

```html
<ul class="list">
  <li><a class="list-main" href="/team/maya">Maya Chen</a><div class="small muted">Release manager</div><span class="tag tag-inverse">Admin</span></li>
</ul>
```

**Table.** The head is one well bar with uppercase micro-labels. Rows split by a hairline; a faint fill on hover, for a mouse only. No zebra stripes. A `<span>` inside a `<th>` is a unit line under the label.

```html
<div class="table-scroll">                 <!-- scrolls sideways before it squeezes: min-width 560px -->
  <table class="table">
    <thead><tr><th>Deploy</th><th>Status</th><th class="num">Duration <span>minutes</span></th></tr></thead>
    <tbody><tr><td><span class="mono">4f2a1c</span></td><td><span class="pill pill-ok">…Live</span></td><td class="num">4.2</td></tr></tbody>
  </table>
</div>
```

Numbers are tabular everywhere in the table. On phones, a table inside a card bleeds to the card's edges.

**Facts.** A definition list in two columns (one in a narrow card, or with `.facts-one`).

```html
<dl class="facts">
  <div class="fact"><dt>Repository</dt><dd><span class="mono">northwind/payments-api</span></dd></div>
  <div class="fact"><dt>Last deploy</dt><dd>Today, 09:41</dd></div>
</dl>
```

**Mini cards.** Raised click targets in a grid; the chosen one is lit (`aria-pressed="true"` or `.on`). They lift on hover with a mouse.

```html
<div class="minis">
  <button class="mini" type="button" aria-pressed="true">
    <span class="mini-name"><span class="dot dot-ok" aria-hidden="true"></span>Production</span>
    <span class="mini-meta">3 replicas, healthy</span>
  </button>
</div>
```

**Timeline.** A square dot per entry on a hairline. `.timeline-live` is teal, `.timeline-bad` is bad. The time goes in a `<time>`.

```html
<ol class="timeline">
  <li class="timeline-live">Deploy <span class="mono">4f2a1c</span> is rolling out<time>09:41</time></li>
  <li>Maya Chen approved the release notes<time>09:30</time></li>
</ol>
```

## Ruler

A measured quantity on a scale: fine ticks above, a recessed track, a teal-washed fill whose bright right edge is "now", and ▼ marks with a hairline through the track. Place the fill and each mark with `--at` (a percentage), set through `element.style.setProperty('--at', '62%')`, so no `style` attribute is needed (see the CSP note in [setup.md](setup.md)).

```html
<div class="ruler">
  <div class="ruler-track">
    <div class="ruler-fill"></div>                         <!-- --at: 62% -->
    <span class="ruler-mark ruler-mark-warn" title="Warning at 400 GB"></span>   <!-- --at: 80% -->
  </div>
  <div class="ruler-legend"><span>0 GB</span><span>400 GB, warning</span><span class="end">500 GB</span></div>
</div>
```

On phones the legend becomes a plain list.

## Callouts and the empty state

```html
<div class="callout"><strong>Heads up</strong>Usage is reported every five minutes.</div>
<div class="callout callout-warn"><strong>Certificate expires in 9 days</strong>Renew it before 30 December.</div>
<div class="callout callout-bad"><strong>Backup failed</strong>The last two runs timed out.</div>
<div class="empty">No scheduled jobs yet.</div>
```

The plain callout is neutral: it informs, and information is not the signal. Every callout has a title. The empty state is the orbit at text size: a square frame around a dim core.

## Buttons

```html
<button class="btn" type="button">Deploy</button>                   <!-- the one primary of a view -->
<button class="btn btn-quiet" type="button">Preview</button>        <!-- everything else -->
<button class="btn btn-danger" type="button">Roll back</button>     <!-- can't be undone -->
<button class="btn btn-ghost" type="button">Sign out</button>       <!-- in the rail's foot -->
<button class="btn btn-quiet btn-small" type="button">Invite</button>
<button class="btn-icon" type="button" aria-label="Zoom in" title="Zoom in">+</button>
<button class="linklike" type="button">Show all</button>            <!-- a button that reads as a link -->
```

- **One primary per view.** Plain `.btn` is teal with a hairline ring 3px out, and nothing painted between: the double ring. Focus does not add a second ring; the ring turns teal and thickens.
- A form footer with Cancel and Save: Cancel is `.btn-quiet`, Save is `.btn`.
- `.btn-icon` always has an accessible name and a `title`.

## Fields

```html
<div class="form">
  <label class="field">Project name
    <input type="text" placeholder="payments-api" />
  </label>
  <div class="field-row">                                    <!-- wide + 120px; field-row-even for 1 : 1 -->
    <label class="field">Region <select><option>eu-west-2</option></select></label>
    <label class="field">Replicas <input type="number" value="3" /></label>
  </div>
  <label class="field">Release notes
    <textarea></textarea>
    <span class="field-help">Shown to the team in the deploy log.</span>
  </label>
  <p class="field-bad" role="alert">Name is taken.</p>
  <label class="check"><input type="checkbox" /> Notify the team</label>
  <label class="check"><input class="switch" type="checkbox" role="switch" /> Auto-deploy on merge</label>
  <fieldset><legend>Regions</legend> …checks… </fieldset>
</div>
<input class="search" type="search" placeholder="Search deploys" aria-label="Search deploys" />
<div class="pager"><span class="muted">1 to 25 of 128</span><button class="btn btn-quiet">Back</button><button class="btn btn-quiet">Next</button></div>
```

- Fields are wells, recessed in both themes. A field's edge is only about 1.4:1 against its surface, so **every field has a visible label** above it, and the 2px teal focus ring is always there.
- On focus a field steps up to the tile's fill.
- The select draws its own chevron with two gradients; `appearance: none`.
- The open list of a select is styled where the browser allows it (`@supports (appearance: base-select)`, Chromium today): a float with the tile fill, a `--rim-strong` edge and `--shadow-float`; the chosen option lit like the active nav item, with its teal square (`option::checkmark`); option group titles as micro-labels; disabled options in `--ink-3`; 44px options on touch screens. Other browsers draw their own list, and the shut field looks the same in both. Keep native `<select>`, `<optgroup>` and `<option>` markup: no custom listbox is needed, and the browser's keyboard and screen reader handling stay.
- Checkboxes and radios are native, tinted with `accent-color: var(--primary)`. They are the one place a curve may survive (a native radio).
- Inside `.form` and `.modal`, text fields and selects take the full width.

## Segmented control and motion tabs

The track is a well; the chosen tab is lit, never teal. With a script, one pill slides to the chosen tab on a spring. Without one (before the first layout, or with scripts off), the chosen button lights itself, so the control still reads right.

```html
<div class="seg" role="tablist" aria-label="Time range">
  <button type="button" role="tab" aria-selected="true">Live</button>
  <button type="button" role="tab" aria-selected="false">Last 24 hours <span>42</span></button>   <!-- a count -->
</div>

<div class="seg seg-small" role="group" aria-label="Theme">                                     <!-- toggles -->
  <button type="button" aria-pressed="true">System</button> …
</div>
```

In React, use `SegTabs` from `assets/SegTabs.tsx`. The wiring, the first placement and the Chrome trap are in [motion.md](motion.md).

- Tabs use `role="tablist"`, `role="tab"` and `aria-selected`. Toggles use `role="group"` and `aria-pressed`.
- The buttons keep the browser's own Tab and Enter. Arrow keys are not added.
- On phones a `.seg` that overflows scrolls sideways and fades at its right edge. `.seg-small` never fades.

**Picker row.** A setting in one row, label left, control right. It wraps under its label in a narrow rail.

```html
<div class="picker"><span id="theme-label">Theme</span><div class="seg seg-small" role="group" aria-labelledby="theme-label">…</div></div>
```

## Chips

Raised filter or layer chips, with an optional count in a nested square. "On" is lit, with a hairline outline 2px out and an inverse count.

```html
<div class="chips">
  <button class="chip" type="button" aria-pressed="true">Production <b>12</b></button>
  <button class="chip" type="button" aria-pressed="false">Staging <b>4</b></button>
</div>
```

## Modal

```html
<div class="modal-back" hidden>                    <!-- the scrim, blurred; add modal-top to stack one over another -->
  <div class="modal modal-narrow" role="dialog" aria-modal="true" aria-labelledby="t">
    <h2 id="t">Deploy to production?</h2>
    <p class="muted">Build <span class="mono">4f2a1c</span> replaces the live version.</p>
    <label class="field">Reason <input type="text" /></label>
    <div class="modal-foot">
      <button class="btn btn-quiet" type="button">Cancel</button>
      <button class="btn" type="button">Deploy</button>
    </div>
  </div>
</div>
```

A modal is a float: tile fill, `--rim-strong` edge, `--shadow-float`. It rises 8px while fading in. On phones it becomes a bottom sheet, its buttons stack full width with the primary on top, and its top 84px stays free for a toast. Move focus into it on open, back to the opener on close, and close on Escape. A native `<dialog>` works too; give it the `.modal` class and style `::backdrop` like `.modal-back`.

## Toasts

```html
<div class="toasts" aria-live="polite">
  <div class="toast">Deploy 4f2a1c is live on production.</div>          <!-- teal dot -->
  <div class="toast toast-bad">Staging rolled back: the health check failed twice.</div>
</div>
```

The text sits directly in the `div`; the dot is a pseudo-element. Bottom right on wide screens. On phones they move to the top, so they never cover a bottom sheet's buttons, and only the newest (the last child) shows.

## Signature: the viewfinder

Where the app shows a view of a machine or a canvas (a pipeline, a topology, a map, a rack), that view sits inside an engraved viewfinder with three square marks in its top-left corner, as if you were looking into it. **Nothing else gets the marks**: not cards, modals, code boxes or anything decorative. One or two per app.

```html
<div class="viewfinder dot-grid">
  <svg viewBox="0 0 640 300" role="img" aria-label="Pipeline: build, test, staging, production">
    <path class="draw-line" d="M150 90 H250" />
    <path class="draw-line draw-line-live" d="M370 90 H500" />
    <rect class="draw-box draw-box-sel" x="500" y="60" width="110" height="60" />   <!-- no rx: square -->
    <text class="draw-label" x="516" y="88">Production</text>
  </svg>
  <div class="viewfinder-tools"><button class="btn-icon" aria-label="Zoom in">+</button></div>
  <div class="viewfinder-legend"><span><span class="dot dot-live" aria-hidden="true"></span>Live</span></div>
</div>
```

- The frame sits `--inset` (10px) inside the tile. The drawing keeps going in the band outside it: you look through a window, and the world does not stop at its edge.
- The legend floats over moving content, so it may blur (solid under reduced transparency).
- Lines differ in pattern as well as colour: `.draw-line` solid grey, `.draw-line-live` teal dashed, `.draw-line-bad` dotted, `.draw-line-sel` the lit path in ink. The legend names each.
- For a machine shown taken apart (a card about one server, say), put the marks alone at the left of its head with `.viewfinder-head`.
- `.dot-grid` works on any element whose fill is set with `background-color`: the viewfinder, `.window`, `.well`.

## Surfaces as utilities

| Class | What it is |
|---|---|
| `.window` | A recessed panel, engraved into its tile, 14px 16px of padding |
| `.well` | A recessed block (terms, a quoted config), 10px 12px of padding |
| `.raised` | A raised control surface; `.raised.on` is the lit selected state |
| `.ring` | The double ring on any focusable thing |
| `.dot-grid` | The dot pattern, 20px apart |
| `.orbit` | Hairline rings around a soft teal centre, behind the content of the block. Move the centre with `--orbit-x` and `--orbit-y` (default 50% 46%; anchor to a corner with 100% 100% so text growing does not move the arcs) |
| `.skeleton`, `.skeletons` | Loading bars shaped like the real content, widths 72 / 40 / 56%, fading down the list. No shimmer: nothing loops but live things |

## Boot

The full-screen loading state: the orbit around a lit square.

```html
<div class="boot orbit" role="status">
  <span class="boot-mark" aria-hidden="true"></span>
  <p>Loading your projects…</p>
</div>
```

## Forced colours

Under `forced-colors: active` every tile, control and float gets a 1px `CanvasText` border, since fills and shadows are gone; the marks that carry meaning (`.dot`, `.count`, the nav dot, toast and callout dots) keep their colour with `forced-color-adjust: none`; focus uses `Highlight`. Add any new surface class to that list in `lymph.css`.
