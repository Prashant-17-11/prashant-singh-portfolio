# DESIGN.md: Prashant Singh portfolio

The design system for the site and the reasoning behind it. Copy lives in `content.md`; choices and their history live in `decisions.md`. When code and this file disagree, fix one of them in the same change.

**Version 1, approved 6 Nov 2026.** The static style sample (Phase 1.2) may still adjust exact values; any change is recorded in `decisions.md`.

---

## 1. Concept: the drafting table

**Subject.** A frontend engineer whose real work is business software: policy workflows, finance dashboards, a field sales app, a calm finance app. Most of it sits behind logins, so the site shows it through specimens, small working rebuilds.

**Audience and job.** Recruiters and hiring managers decide in about 90 seconds whether this person thinks about users or only about screens. Engineers then check the depth.

**The idea.** The whole site is one sheet on an architect's drafting table. Work is first drafted in faint pencil, then inked into something real, then annotated with dimensions and notes. That is Prashant's actual job: **sketch, build, explain.**

| Drafting table | On the site |
|---|---|
| Grid paper | Page background, aligned to the spacing scale |
| Construction lines (pencil, temporary) | A specimen's outline before its UI appears; erased once it's inked |
| Inking (permanent) | The real, working UI replacing its outline |
| Dimension lines and callouts | Annotations that point at real parts and explain the decision, sometimes with a real measurement ("140 ms press") |
| Title block | Each case study's identity: sheet number, title, year |
| Datum line | One static reference line down the left margin that becomes the branch line in the journey |
| Blueprint print | Dark mode: white and pale blue lines on Prussian blue |

**Restraint is the rule.** The drafting language is the one bold element. Type, layout and copy stay quiet so the drawing reads as craft, not costume. If the grid or the pencil ever competes with the words, the grid and the pencil lose.

### What we deliberately did not do

| Default | Why not | Instead |
|---|---|---|
| Cream background with terracotta accent | The most common AI generated look | Cool stone drafting paper, ultramarine pencil |
| Fade and rise on every section | Generic, and delays reading | Only the moments in section 6 move |
| Content that erases and repaints on scroll | Hides text on scroll back, breaks find in page, mismatches what screen readers announce | Only scaffolding is erased. Content, once shown, stays. |
| Monospace for small labels | A common tell; there's no code to justify it | One typeface with tabular figures |
| All caps eyebrows above headings | Template chrome | Headings stand alone |
| Identical rounded project cards | The SaaS card kit | Specimen plates shaped by their content |
| Geist | The default on most Next.js sites | Schibsted Grotesk |
| Classic white on blue blueprint everywhere | A common developer portfolio trope at full strength | Drafting paper by default; blueprint only as the dark theme |

---

## 2. Colour

Components only use semantic tokens, never raw hex. Every text pair was measured with the WCAG 2.2 contrast formula. "Decorative" tokens carry no information and are exempt from contrast rules by design; nothing meaningful may use them.

### Light: drafting paper

| Token | Hex | Use | Contrast on paper |
|---|---|---|---|
| `paper` | `#F2F3EF` | Page background. Cool stone, never pure white. | |
| `raised` | `#FAFAF8` | Specimen plates, sheets, popovers | |
| `ink` | `#1C232B` | Body and heading text | 14.2 |
| `ink-muted` | `#55606B` | Captions, annotation notes, secondary text | 5.8 |
| `ink-faint` | `#7A838B` | Meaningful lines: datum line, inactive journey line, chart axes. Not text. | 3.5 |
| `pencil` | `#3341B8` | Annotations, dimension lines, links, focus ring, active journey line | 7.3 |
| `pencil-soft` | `#E3E7F8` | Selection, highlighted annotation target | decorative |
| `ok` | `#2E7556` | Synced, allowed, positive change | 5.0 |
| `wait` | `#8C5C10` | Waiting, pending, near a limit | 5.2 |
| `stop` | `#B44B30` | Failed, blocked, loss. Coral red, never pure red. | 4.7 |
| `rule` | `#D9DDD8` | Plate borders and structural dividers | decorative |
| `grid-minor` | `#E3E7EC` | Grid lines every 8 px | decorative |
| `grid-major` | `#D3DAE4` | Grid lines every 40 px | decorative |
| `construction` | `#8A96A8` | Construction lines before inking | decorative, erased after |

### Dark: blueprint

| Token | Hex | Contrast on paper |
|---|---|---|
| `paper` | `#142A4A` (Prussian blue) | |
| `raised` | `#1A3358` | |
| `ink` | `#EEF3FA` | 12.9 |
| `ink-muted` | `#AFC2DC` | 7.9 |
| `ink-faint` | `#7D95B8` | 4.7 |
| `pencil` | `#9FD3FF` | 9.1 |
| `pencil-soft` | `#24456F` | decorative |
| `ok` | `#6FD3A5` | 7.9 |
| `wait` | `#F2B85B` | 8.1 |
| `stop` | `#FF9A80` | 7.0 |
| `rule` | `#2E4C78` | decorative |
| `grid-minor` | `#1B3459` | decorative |
| `grid-major` | `#24416B` | decorative |
| `construction` | `#6F89B0` | decorative, erased after |

### Rules

- `ok`, `wait` and `stop` only mark real state. Never decoration.
- **Colour is never the only signal.** Every state also carries a word or an icon ("Waiting", "Blocked").
- `pencil` means "a note from me" or "you can use this". Nothing else is blue.
- No gradient fills or gradient text. The grid is drawn with repeating lines, not colour washes.
- The grid fades out (masked to about 30% strength) behind the reading column so body text always sits on near-plain paper.
- **Specimen interiors use their product's own palette,** separate from site tokens:
  - Swa uses its real tokens (forest teal `#2D5A4E`, warm white `#F7F5F2`, amber, coral).
  - The dashboard's chart colours follow the dataviz skill and are validated when built.
  - Phoenix Force and the permissions specimen get a neutral product palette, decided at build.
  - Every specimen palette must also meet AA, in both themes.
- A contrast check script tests every text and meaningful line pair in both themes, and runs in CI.

---

## 3. Typography

### Typeface

**Schibsted Grotesk** (variable, open licence, self-hosted through `next/font` with a size-matched fallback). It was drawn for a newspaper group, so it reads as editorial and trustworthy rather than tech default, and its tabular figures keep numbers in specimens aligned.

- **To verify in Phase 1.2:** the rupee sign (₹) and Indian digit grouping. If ₹ is missing, a matched fallback covers that one glyph.
- **Code only:** the system monospace stack, inside code snippets and nowhere else.

### Text styles

Every size lands on a Tailwind step. Each style is defined once as a named utility and used everywhere, never as loose size and weight classes.

| Style | Mobile | Desktop | Weight | Use |
|---|---|---|---|---|
| `display` | 48/48 | 72/72 | 600 | Hero headline only |
| `heading-1` | 36/40 | 48/48 | 600 | Case study titles, tagline reveal |
| `heading-2` | 30/36 | 36/40 | 600 | Section headings |
| `heading-3` | 24/32 | 24/32 | 600 | Project names, journey chapters |
| `title` | 18/28 | 18/28 | 500 | Sub-heads, decision names |
| `body-lg` | 18/28 | 20/28 | 400 | Hero subline, the 30-second version |
| `body` | 16/26 | 18/28 | 400 | Running text |
| `annotation` | 14/20 | 14/20 | 400 | Callout notes, captions, title block |
| `label` | 14/20 | 14/20 | 500 | Buttons, nav, controls |
| `micro` | 12/16 | 12/16 | 500 | Specimen frame label, chart axes, dimension values |

### Rules

- Weights only 400, 500 and 600.
- Sentence case everywhere. No all caps, no italics, no single highlighted word in a headline.
- Running text measures about 65 characters. Headings use `text-wrap: balance`, body text `text-wrap: pretty`.
- Specimens and tables use tabular figures.
- The hero headline's line breaks are set by hand at meaningful points.
- Text resizes to 200% without loss of content or horizontal scrolling (WCAG 1.4.4, 1.4.10).

---

## 4. Space, layout and shape

### Spacing scale

Only these values: 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96 px. The grid's minor lines fall every 8 px and major lines every 40 px, so layout snaps visibly to the paper.

- Between sections: 96 desktop, 64 mobile. Sections are areas on one sheet, never boxes.
- Inside a specimen plate: 24 desktop, 16 mobile.
- Paragraph spacing: 16 (`body`), 24 (`body-lg`).

### Grid and alignment

- Everything is **left aligned**. Centring is only for single line empty and error messages inside specimens.
- Widths on one left edge:
  - **text** 680 px (the reading column)
  - **plate** 1040 px (specimens break out wider than the text)
  - **page** 1200 px (nav and footer)
- On screens 1180 px and wider, a **margin column** (about 240 px) to the right of the text holds callouts.
- A **datum line** in `ink-faint` runs down the left page margin from the hero to the footer. It is static everywhere except the journey, where it becomes the scroll-drawn branch line.

```
DESKTOP (≥1180)
┌┊─────────────────────────────────────────────────────────────────┐
│┊ Prashant Singh                       Work  How I work  Journey  │ floating nav
│┊                                                                 │
│┊ I build the software people       ┌ ─ ─ ─ ─ ─ ─ ┐               │ hero: headline +
│┊ use to run a business.            │  Email me    │ ← 12 →  ①    │ drafted button
│┊                                   └ ─ ─ ─ ─ ─ ─ ┘   ② ③         │ with dimensions
│┊ Subline, max 680 wide …                                         │
│┊                                                                 │
│┊ Selected work                                                   │
│┊ ┌──────────────────── plate 1040 ────────────────────┐          │
│┊ │ Fig. 1  Phoenix Force             Specimen. Rebuilt…│         │
│┊ │ ┌────────── specimen (inked) ──────────┐            │  ① note │ callouts in
│┊ │ │  map, route, chunks …           ●①   │            │  ② note │ margin column
│┊ │ └──────────────────────────────────────┘            │         │
│┊ └─────────────────────────────────────────────────────┘          │
│┊  ↑ datum line                                                   │
└┊─────────────────────────────────────────────────────────────────┘

MOBILE (390)
┌┊────────────────────┐
│┊ Prashant Singh  ≡  │
│┊ I build the        │
│┊ software people    │
│┊ use to run a       │
│┊ business.          │
│┊ [  Email me  ] ●①  │ pins on the element
│┊ ① note             │ notes listed below
│┊ ② note             │
└┊────────────────────┘
```

### Breakpoints

390 (design base), 640, 768, 1024, 1180 (margin callouts appear), 1440. No horizontal scroll at any width or at 200% zoom.

### Radius follows hierarchy

| Element | Radius |
|---|---|
| Specimen plate | 16 |
| Product UI inside a plate | 8 (outer 16 minus the 8 px gap) |
| Buttons, inputs | 8 |
| Title block, 30-second box | 12 |
| Status chips | fully round |
| Callout pins | circle |
| Sections and text | none |

### Depth

- Plates sit flat on the paper: 1 px `rule` border, no shadow.
- Only floating things get a shadow: nav, popovers, the Swa sheet, toasts inside specimens. One shadow token per theme.
- Images get a 1 px inset outline at 10% ink.

### Icons

Phosphor, regular weight, `currentColor`, 20 px in controls and 16 px inline. Decorative icons are hidden from screen readers; meaningful ones have a label.

---

## 5. Drafting elements

### Title block

On each case study sheet, top right on desktop and under the title on mobile, in `annotation` style with a 1 px `rule` border and radius 12:

```
┌───────────────────────────────┐
│ Sheet A                       │
│ Phoenix Force                 │
│ Field sales app, 2026         │
│ Role: led end to end          │
└───────────────────────────────┘
```

The sheet letter matches the case study (A to E). Items are on separate lines, not joined with separators.

### Dimension lines

A thin `pencil` line with end ticks and a value in `micro` (for example "12", "140 ms"). They are used only where the measurement is the point: the hero button, and in specimens where a timing or a size is a decision. Never as decoration.

### Callouts

A numbered pin (a 20 px circle in `pencil`, number in `micro`) on the exact part being explained, joined by a leader line to a note in the margin column. Below 1180 px the leader lines are dropped, and notes are listed under the plate with the same numbers.

### Datum and branch line

1 px `ink-faint`, static, along the left margin. In the journey section it becomes the branch line: 2 px, drawn in `pencil` as you scroll, splitting and merging as `content.md` describes. Branch names are written beside it in `annotation` style.

### Pencil cursor

A small pencil mark, 16 px, that rides the leading edge of a drawing. It appears in exactly three places:
- while the hero button is drafted
- while a specimen plate inks in
- as the head of the journey line

It is decorative and hidden from screen readers.

---

## 6. Motion

**Rule:** motion either answers something the visitor did, or shows something being made. Text never waits on an animation to be readable.

### Tokens

| Token | Value | Use |
|---|---|---|
| `ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | Default for anything entering or responding |
| `ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | Things moving across the screen, the inking wipe |
| `ease-sheet` | `cubic-bezier(0.32, 0.72, 0, 1)` | Swa bottom sheet |
| `linear` | | Journey line (tied to scroll), progress |
| `instant` | 0 ms | Theme switch, keyboard-triggered actions |
| `press` | 140 ms | Button press, `scale(0.97)` |
| `fast` | 160 ms | Hover colour, tooltips, small state changes |
| `base` | 240 ms | Popovers, chips, specimen state changes, role switch |
| `slow` | 360 ms | Sheets, dashboard drill-down |
| `narrative` | 600 to 900 ms | Drafting and inking, word reveal |

Never `ease-in` for an entrance, never `transition: all`. Exits run at about 75% of the entrance duration.

### The moments

**1. Hero draft (once per session, total under 1.2 s).**
1. The headline appears line by line: opacity plus a 12 px rise, 80 ms apart. It's readable within 300 ms.
2. In parallel, construction lines draw the "Email me" button's box, the pencil riding the stroke.
3. Dimension lines mark its padding and radius.
4. The button inks in, becoming real and clickable. The construction lines fade.
5. Callouts ①②③ appear, naming its states: hover, pressed, "Copied", and the "Press Ctrl+C to copy" fallback.

The button can be clicked at any moment. Clicking skips the sequence straight to the end.

**2. Draft, then ink (every specimen plate, once per session).**
1. When a plate first comes 30% into view, its outline and the outlines of its main blocks draw as construction lines (about 400 ms).
2. The real UI is then revealed by a left-to-right wipe with the pencil on its edge (about 400 ms).
3. The construction lines fade.

The plate's caption and label are real text from the start; only the drawing animates. If the visitor scrolls fast, the sequence jumps to inked. Autoplay starts only after inking.

**3. Callouts (when "Show the thinking" opens).** Leader lines draw from pin to note (`narrative`, 60 ms stagger, capped at 400 ms). Hovering or focusing a note tints its target with `pencil-soft` at `fast`.

**4. Tagline reveal.** Words move from 30% to full `ink` one at a time as they cross a line at 60% of the viewport height. Every word is present in the page and readable by screen readers from the start.

**5. Journey line (journey section only).** The drawn length follows scroll progress, with the pencil at its head. Chapter nodes fill with `pencil` as the line reaches them. It uses CSS scroll-driven animation where supported, and an IntersectionObserver plus animation-frame fallback elsewhere. The path is built from the chapters' measured positions and rebuilt on resize. On mobile it's a rail on the left edge.

**Between sections** nothing animates. Sections blend because the paper, the grid and the datum line run continuously through them.

### Specimen autoplay

- Starts after inking, when 60% of the plate is visible.
- Pauses on any touch or key press inside the plate, when the plate leaves the screen, and when the tab is hidden.
- Pause/Play and Reset are always visible (WCAG 2.2.2).
- Steps are 1.5 to 2.5 s apart so each change can be read.
- State changes use CSS transitions, not keyframes, so they stop cleanly when the visitor takes over.
- Counters count over `slow` with tabular figures.

### Interaction rules

- Hover effects only on devices that hover (`@media (hover: hover) and (pointer: fine)`).
- Every button presses at `scale(0.97)`. Disabled buttons never scale.
- Only `transform`, `opacity`, `clip-path` and `stroke-dashoffset` are animated.
- Theme switching turns transitions off during the swap.

### Reduced motion

Fewer and gentler, not nothing:
- **Kept:** colour and opacity changes.
- **Removed:** movement, scaling, drawing, wipes and the pencil.
- **Hero:** shows the finished, annotated button.
- **Plates:** appear inked.
- **Specimens:** no autoplay; they show their final state with a Play button.
- **Journey:** the line is drawn complete.
- **Tagline:** full colour.

---

## 7. Components

### 7.1 Hero

- The headline and subline from `content.md`, with the drafted **Email me** button beside them on desktop and below them on mobile.
- "View résumé" sits beside the button as a text link.
- The button is the real call to action. Its states are real and designed in section 8.

### 7.2 Nav

- **Shape:** compact and floating, 12 px from the top, on translucent `paper` with background blur, a 1 px `rule` border and radius 12.
- **Contents:** name on the left; Work, How I work, Journey and Contact on the right; and a theme toggle.
- **Current section:** marked with a 2 px `pencil` underline (IntersectionObserver, `base`).
- **Mobile menu:** a full-height panel. Links arrive in sequence (24 px rise, 50 ms apart, capped at 300 ms), and the menu icon morphs into close. Focus is trapped while it's open, Escape closes it, and focus returns to the toggle.
- **Focus never hidden:** headings and focused elements always stop below the nav (scroll margin, WCAG 2.4.11).

### 7.3 Specimen plate

```
┌─ plate (raised, rule border, radius 16) ─────────────────────────┐
│ Fig. 2  One screen, three people        Specimen. Rebuilt with   │ micro
│                                         invented data.           │
│ ┌─ product UI (radius 8) ───────────────────────────────────┐    │
│ │   the working demo                            ●1    ●2     │    │ callout pins
│ └────────────────────────────────────────────────────────────┘    │
│ Try: Switch people, then give the accountant one permission.     │ annotation
│ [Pause]  [Reset]                            [Show the thinking]  │ label, 44 px
└──────────────────────────────────────────────────────────────────┘
  Caption sentence for the figure.
```

- Each plate is a `figure` with a `figcaption`.
- The frame label is always visible.
- Controls are real buttons, at least 44 px, with visible focus.
- "Show the thinking" is a toggle (`aria-expanded`, `aria-controls`).
- A polite live region announces what changed ("2 visits waiting to sync"). Autoplay never moves focus.

### 7.4 Case study pages

- Title block, then **the 30-second version** in `body-lg` inside a box with a full 1 px `rule` border and radius 12.
- Context, figures, decisions, outcome, what's next.
- Figures are numbered ("Fig. 1"), each with a one-line caption.
- Trade-offs are written inside each decision; there are no coloured warning boxes.
- Tables use `body`, tabular figures and rules between rows. "Before" is in `ink-muted`, "After" in `ink`.
- On wide screens, a sticky list of the page's parts sits in the margin and marks the current one.

### 7.5 Links and buttons

- **Primary:** `ink` fill with `paper` text, radius 8, 12 by 16 px padding, `label` style. One per view.
- **Secondary:** a 1 px `ink` outline, otherwise the same as primary.
- **Text links:** `pencil`, 1 px underline offset by 3 px, thickening to 2 px on hover.
- **External links:** a Phosphor arrow-up-right icon plus visually hidden "(opens in a new tab)".
- **Focus:** a 2 px `pencil` outline, offset by 2 px, following the element's radius. Never removed. In dark mode it's checked against both `paper` and `raised`.

### 7.6 Journey

Chapters sit in the text column, and the branch line runs in a 64 px gutter to their left. Each chapter has its date and title in `heading-3`, then copy in `body`.

### 7.7 Theme toggle

- **First visit:** follows the system setting.
- **After a click:** the choice is stored and applied before first paint by a tiny inline script, so the wrong theme never flashes.
- **Icon:** sun and moon morph at `base`.
- **Label:** the button is labelled with the theme it switches to ("Switch to blueprint (dark) theme").

---

## 8. States

The site models what it claims. Every state in `content.md` section 8 has a design here, and nothing ships with a framework default.

| State | Design |
|---|---|
| 404, unknown case study | A sheet in the site layout with a title block reading "Sheet not found". `heading-1`: "This page doesn't exist." A list of the four case studies and a link home. |
| Specimen loading | Before JavaScript arrives, the plate shows its construction lines as a static skeleton matching the real layout. They pulse in opacity from 0.6 to 1 over 1.2 s, or stay still with reduced motion. |
| Specimen crashed | Contained to that plate: "This demo stopped working." in `title`, plus a Reload demo button. The caption and "Show the thinking" still work, because they're static. |
| No JavaScript | Every word is present. Each plate shows a still image of its final state: "This demo needs JavaScript. Here's how it ends." |
| Fonts loading | A size-matched fallback, so no layout shift. |
| Email button: hover | Fill lightens 8%, at `fast` |
| Email button: pressed | `scale(0.97)` at `press` |
| Email button: clicked | Copies the address, and the label becomes "Copied" with a check for 2 s, announced politely. Opening the mail app is offered as a separate "Open mail app" text link. |
| Email button: copy blocked | The address text is selected, and the label reads "Press Ctrl+C to copy" (⌘C on Mac). |
| Bad specimen input | Inline under the field, in `stop` with an icon, linked with `aria-describedby`: "Enter an amount above ₹0." Never a browser alert. |
| Disabled controls | 50% opacity, `not-allowed` cursor, still focusable, with the reason shown inline or in a tooltip that also opens on focus. |
| Empty results | Says what's empty and gives one way back ("No payouts for this RTO in August. Back to August"). |
| Section anchors | Scroll margin of the nav height plus 24 px. |
| Wide screens | Widths hold and the margins grow. |
| Share preview | One Open Graph image per page: the title in `display` on drafting paper with one dimension line and the name. |

---

## 9. Accessibility: WCAG 2.2 AA

This is a frontend engineer's portfolio, so accessibility is part of the work on show, not a checklist at the end.

| Criterion | How the site meets it |
|---|---|
| 1.1.1 Non-text content | Specimen stills have alt text. The grid, construction lines and pencil are hidden from assistive tech. |
| 1.3.1 Info and relationships | Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, ordered headings, `figure` and `figcaption` |
| 1.4.1 Use of colour | Every state has a word or icon as well as a colour |
| 1.4.3 / 1.4.11 Contrast | Text 4.5:1 or more, meaningful lines and controls 3:1 or more, both themes, checked by script |
| 1.4.4 / 1.4.10 Resize and reflow | Usable at 200% zoom and 320 px wide with no horizontal scroll |
| 1.4.12 Text spacing | Layout survives user text-spacing overrides |
| 2.1.1 Keyboard | Everything works by keyboard, including every specimen control |
| 2.2.2 Pause, stop, hide | Autoplay has Pause; nothing moves for more than 5 s without a control |
| 2.3.3 Animation from interactions | All drawing and movement is off under reduced motion |
| 2.4.1 Bypass blocks | "Skip to content" is the first focusable element |
| 2.4.7 / 2.4.11 Focus visible, not obscured | 2 px pencil ring; the floating nav never covers a focused element |
| 2.5.7 Dragging | Swa's sheet closes with a button as well as a swipe |
| 2.5.8 Target size | Controls are 44 px |
| 3.1.1 Language | `lang="en-IN"` |
| 3.3.1 Error identification | Specimen input errors are inline, specific and announced |
| 4.1.2 / 4.1.3 Name, role, value, status | Real buttons and inputs, `aria-expanded` on toggles, live regions for status changes |

**Verification:**
- **Automated:** axe checks in Playwright for every page, in both themes and with reduced motion, run in CI.
- **Contrast:** the contrast script covers every token pair.
- **Manual,** at each review step: keyboard only, VoiceOver on macOS and iOS, 200% zoom, and a 390 px width check.

---

## 10. Build mapping (Phase 2)

- All tokens become CSS custom properties in Tailwind v4's `@theme`: colour (both themes), font, the text styles as named utilities, spacing, radius, durations and easings.
- The two themes switch on a `data-theme` attribute on `html`, defaulting to the system setting.
- No component sets a raw colour, size or duration. If a value is missing, it's added here first and logged in `decisions.md`.
- The drafting elements (grid, title block, dimension line, callout, datum line, pencil) are small shared components, built once and reused.
