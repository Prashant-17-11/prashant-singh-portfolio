# DESIGN.md: Prashant Singh portfolio

The design system for the site and the reasoning behind it. Copy lives in `content.md`; choices and their history live in `decisions.md`. When code and this file disagree, fix one of them in the same change.

**Version 1.1, locked 6 Nov 2026** after the static style sample (Phase 1.2). Any later change is recorded in `decisions.md`.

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
| Datum line | One static reference line down the left margin that becomes the time axis (below 1180 px, the branch line) in the journey |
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
| `ink-faint` | `#7A838B` | Meaningful lines: inactive journey line, chart axes. Not text. (The datum line uses it at 50%, as decoration.) | 3.5 |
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
- **Specimen interiors use the site's tokens** (decision 54). A specimen takes its layout and words from the product, never its brand colours: ink, paper and the three state colours do every job. This keeps the plates one set, and AA in both themes comes with the tokens. The one exception is the How I work figure, which inks Swa's own screens (motion 7).
  - The dashboard's chart colours follow the dataviz skill and are validated when built.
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
| `heading-3` | 24/32 | 24/32 | 600 | Project names, journey roles |
| `title` | 18/28 | 18/28 | 500 | Sub-heads, decision names, the job title in the hero |
| `body-lg` | 18/28 | 20/28 | 400 | Hero subline, the 30-second version |
| `body` | 16/26 | 18/28 | 400 | Running text |
| `annotation` | 14/20 | 14/20 | 400 | Callout notes, captions, title block |
| `label` | 14/20 | 14/20 | 500 | Buttons, nav, controls |
| `micro` | 12/16 | 12/16 | 500 | Specimen frame label, chart axes, dimension values |

### Rules

- Weights only 400, 500 and 600.
- Sentence case everywhere. No all caps, no italics, no single highlighted word in a headline.
- Running text measures about 65 characters. Headings use `text-wrap: balance`, body text `text-wrap: pretty`.
- Tabular figures only on numbers that line up or change in place: table columns, counters, amounts. Never on times, email addresses or ratios, where they widen the punctuation ("09 : 00"). In a column of amounts the digits are tabular and the commas are not (the `Amount` component).
- The hero headline's line breaks are set by hand from 1024 px up ("I build the software / people use / to run a business."). Below that, balanced wrapping decides.
- Text resizes to 200% without loss of content or horizontal scrolling (WCAG 1.4.4, 1.4.10). To fit a phone, `display` is capped at 15% of the screen width, so it grows less than the rest there; browser zoom is not affected.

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
  - **plate** the full content width, edge to edge with the hero and every other section, so the right edges line up under the nav (specimens break out wider than the text)
  - **page** 1200 px (nav and footer)
- On screens 1180 px and wider, a **margin column** (about 240 px) to the right of the text holds callouts.
- A **datum line** in `ink-faint` runs down the left page margin from the hero to the footer. It is static everywhere except the journey, where it becomes the time axis of the career map, or the scroll-drawn branch line below 1180 px.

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
│┊ ┌──────────────────── plate, full width ─────────────┐          │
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

390 (design base), 640, 768, 896 (How I work goes side by side), 1024, 1180 (margin callouts appear), 1440. No horizontal scroll at any width or at 200% zoom.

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
│ Mobile app, 2026              │
│ Planned and built it from the │
│ first user journeys, …        │
└───────────────────────────────┘
```

The sheet letter matches the case study (A to E). Items are on separate lines, not joined with separators.

### Dimension lines

A thin `pencil` line with extension lines from the measured edges, architectural tick marks at the ends, and a value in `micro`. A measurement must be readable at a glance: if it isn't obvious what is being measured, it doesn't belong. On the hero button: **44** (its height, the tap target) and **R8** (its corner radius, on a leader from the corner). Used only where the measurement is the point. Never as decoration.

### Callouts

A numbered pin (a 20 px circle in `pencil`, number in `micro`) on the exact part being explained, joined by a leader line to a note in the margin column. Pins are numbered top to bottom in reading order, so leader lines never cross. Below 1180 px the leader lines are dropped, and notes are listed under the plate with the same numbers.

### Datum and branch line

1 px `ink-faint` at 50% opacity, static, along the left margin. It's decorative and hidden from assistive tech. In the journey section it is drawn over in `pencil`, 2 px. From 1180 px it turns right and becomes the time axis of the career map. Below that it becomes the branch line, which splits and merges as you scroll, with branch names in `micro` along it.

### Pencil cursor

A small pencil mark, 16 px, that rides the leading edge of a drawing. It appears in exactly three places:
- while the hero button is drafted
- while a specimen plate inks in
- as the head of the career map's axis, or of the journey line below 1180 px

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
| `linear` | | Career map and journey line, progress |
| `instant` | 0 ms | Keyboard-triggered actions |
| `press` | 140 ms | Button press, `scale(0.97)` |
| `fast` | 160 ms | Hover colour, tooltips, small state changes |
| `base` | 240 ms | Popovers, chips, specimen state changes, role switch |
| `slow` | 360 ms | Sheets, dashboard drill-down |
| `narrative` | 600 to 1000 ms | Inking wipes, fades of scaffolding, word reveal |
| `pencil-speed` | 0.4 px per ms | Every drawn stroke. Duration comes from length, so long lines take longer, like real drawing. |
| `theme-roll` | 700 ms, `ease-in-out` | The theme switch |

Never `ease-in` for an entrance, never `transition: all`. Exits run at about 75% of the entrance duration.

**Drawing rules.** Drawing must be visible, not a flicker.
- Strokes that belong together (construction lines, then an outline) are drawn as **one continuous run** at `pencil-speed`, easing only at the start and end of the whole run. Separately eased short strokes read as jitter.
- The pencil follows the exact point being drawn.
- Construction lines are 1.25 px while drawn, then fade.

**When drawings play.**
- On **every full page load**: first visit, new tab, reopening, reload.
- **Never again during client-side navigation** (a case study and back). An in-memory flag records that a drawing has played; nothing is stored in the browser.
- Only when someone can see it: the tab is visible, the font has loaded (waiting at most 1 s), and the drawing is on screen. A hero that is off-screen at load, for example after scroll restoration, shows finished.
- Window resizes re-lay drawings only when the width changes. Height-only changes, like a mobile address bar, are ignored.

### The moments

**1. Hero draft (every full load, about 4 s, measured at 4.1 s).**
1. The headline rises in line by line (600 ms each, 120 ms apart). It's readable within about 0.6 s. This is CSS alone, so the text never waits for a script.
2. The pencil draws the construction lines around the button, then traces its rounded outline, in one steady run.
3. The fill washes in (400 ms), then the pencil writes the label with a left-to-right wipe (600 ms).
4. The scaffolding is erased (600 ms fade).
5. The **44** and **R8** dimensions draw, then callouts ①②③ appear one after another (120 ms apart), naming what the button does: copy and "Copied", the "Press Ctrl+C to copy" fallback, and its size.

Callout ② sits in the text flow right after the email address (not positioned over the drawing), so it can never cover the "Open mail app" link beside it.

Before the sequence starts, the button is hidden by a `data-hero` attribute set in the document head (an attribute, because React manages `<html>`'s class and could reset it), so it never flashes in finished form first. If scripts are slow or fail and the drawing hasn't taken over within 3 s, the finished button shows instead (decision 46). The button works at any moment; clicking it finishes the drawing instantly.

**2. Draft, then ink (every specimen plate, about 2.5 s, once per page load).**
1. When a plate first comes 30% into view, the pencil draws the frame of the product UI (1.2 s, a set duration rather than pencil speed, so a tall phone doesn't take 4 s). Its inner blocks outline themselves just behind it (700 ms each, 160 ms apart).
2. The real UI is inked in by a left-to-right wipe, the pencil riding its bottom edge (1 s).
3. The construction lines fade (600 ms).

The plate's caption and label are real text from the start; only the drawing animates. If the visitor scrolls fast, the sequence jumps to inked. Autoplay starts only after inking.

**3. Callouts (when "Show the thinking" opens).** Leader lines draw from pin to note (700 ms, 150 ms apart). Hovering or focusing a note tints its target with `pencil-soft` at `fast`.

**4. Tagline reveal.** Words move from 30% to full `ink` one at a time as they cross a line at 60% of the viewport height. Every word is present in the page and readable by screen readers from the start.

**5. Career map (journey section only; decisions 39 and 55).** From 1180 px, the datum line turns right and becomes the time axis. The pencil draws it once per page load, in about 3 s, starting when 60% of the map is on screen. Each bar grows as the pencil passes its months. The dashed leader from the chosen bar to its story comes last. The story card never waits for the drawing. When the visitor chooses a role, a new leader draws and the story fades in. Finished and still with reduced motion, without JavaScript, or if the map is on screen when the page loads.

Below 1180 px the line stays vertical. The main lane sits exactly on the datum line, and branches step right into the space beside the text. A segment draws as it passes 60% of the viewport height, with the pencil at the head of the main lane, and nodes fill as the line reaches them. The path is built from the roles' measured positions and rebuilt on resize. Pure CSS scroll-driven animation; without it, or with reduced motion, the finished line is shown still.

**6. Theme switch.** The new theme rolls down the page from top to bottom like a print coming out of the printer (`theme-roll`, using the View Transitions API). Component transitions are turned off during the swap, so nothing animates its colour on its own. Browsers without View Transitions, and reduced motion, switch instantly.

**7. How I work figure (decision 38).** One phone, beside the three principles, tells Swa's onboarding story as you scroll: down builds, up takes it back. Swa's own copy and colours (its flow A mock); its screens stay light in both themes, since Swa is light-only. A label above the phone names each screen by its mock id (A4 Connect Google, A5, A4b, A4c, A2).

1. *Sketch:* the phone outline and construction guides draw, then the Connect Google step appears in pencil.
2. *States:* its other states wipe in one at a time on the same phone, in pencil: setting up, connection failed, reconnect (greeting "Prashant").
3. *Ink:* the step wipes from pencil to Swa's colours, top to bottom like the theme switch.
4. *Decide:* the 48 px button dimension, then three pins in a gutter right of the phone with leader lines, each with its note below: only two questions before Google, both with a skip (Google itself is required); no server; access only to the file it creates.
5. *Revise:* the Income step wipes in; the custom keypad is circled by hand (a smooth, slightly tilted marker oval that overshoots its start and runs alongside it as a tail, instead of closing), which becomes the phone's own number keyboard, labelled "Revision B" and noted "Revision B, after testing on a phone" (Swa decision 38). Swa hasn't launched, so it never says "after launch".

Screens replace each other with wipes, never crossfades, so two screens' text never shows at once. From 896 px the figure is pinned in the right column and each principle is at least 60% of the screen tall, giving the story room while it's pinned. Below that the figure sits under the heading, is sketched as it arrives, then holds under the nav for about three screens until the story ends (decision 59). There, each note is a speech bubble by its pin, one at a time, for about 45% of a screen of scroll, and the last bubble replaces the "Revision B" tag. On a screen under 512 px tall, such as a phone on its side, it isn't pinned: it plays as it crosses the screen, with the notes in their list. Pure CSS scroll-driven animation (`hiw-*` classes in globals.css, windows in story units 0 to 100). Without support, or with reduced motion: the inked Connect step with its dimension, pins and notes. The notes are real text; the drawing is described once for screen readers. No pencil cursor. Journey, directly below, keeps its stories in the reading column.

**Between sections** nothing animates. Sections blend because the paper, the grid and the datum line run continuously through them.

### Specimen autoplay

- Starts after inking, when 60% of the plate is visible.
- Pauses on any click, tap, slider drag or key press inside the plate, when the plate leaves the screen, and when the tab is hidden. Scrolling with a finger never stops it: a phone visitor can't move through a plate without touching it.
- Pause/Play and Reset are always visible (WCAG 2.2.2).
- Reset does the same in every specimen: a skeleton in the shape of its screen for 600 ms, then it stops on the first screen that is ready to use, never inside a loading step (`ready` in `use-specimen.ts`). Play still tells the story from its start, loading step included.
- Steps are about 2.5 s apart so each change can be read.
- Every change of state that asks the server shows its loading skeleton first, the way the real product does: each role switch, permission change or sync. A change the frontend makes alone shows none: regrouping the dashboard's deals is instant, and that is the point (decision 53).
- State changes use CSS transitions, not keyframes, so they stop cleanly when the visitor takes over.
- Changed chips and counters fade in over 360 ms; counters count over `slow` with tabular figures.

### Interaction rules

- Hover effects only on devices that hover (`@media (hover: hover) and (pointer: fine)`).
- Every button presses at `scale(0.97)`. Disabled buttons never scale.
- Only `transform`, `opacity`, `clip-path` and `stroke-dashoffset` are animated. One exception: the dashboard's 31 days and 40 deal tiles also change size and corner radius as they move (decision 53). They are absolute, so nothing else moves with them.
- Component transitions are off during a theme swap (the roll is the only motion).

### Reduced motion

Fewer and gentler, not nothing:
- **Kept:** colour and opacity changes.
- **Removed:** movement, scaling, drawing, wipes and the pencil.
- **Hero:** shows the finished, annotated button.
- **Plates:** appear inked.
- **Specimens:** no autoplay; they show their final state with a Play button.
- **Journey:** the map and the line are drawn complete.
- **Tagline:** full colour.
- **Theme switch:** instant.

---

## 7. Components

### 7.1 Hero

- **Desktop:** headline, job title, availability and subline on the left, the drafted **Email me** button and its callouts on the right.
- **Mobile:** headline, job title, availability, then the button, then the subline, so the main action is in the first screen at 390 px.
- The job title is `title` in `ink`; the availability is `body` in `ink-muted`, directly under it. Plain text, never a status pill.
- "View résumé" sits beside the button as a text link.
- The button is the real call to action. Its states are real and designed in section 8.

### 7.2 Nav

- **Shape:** compact and floating, 12 px from the top, on translucent `paper` with background blur, a 1 px `rule` border and radius 12.
- **Contents:** name on the left; Work, How I work, Journey and Contact on the right; and a theme toggle.
- **Current section:** marked with a 2 px `pencil` underline (IntersectionObserver, `base`).
- **Mobile menu:** a full-height panel, built on the native modal `<dialog>` so the browser handles the focus trap, Escape and returning focus to the menu button. Links arrive in sequence (24 px rise, 50 ms apart, capped at 300 ms), and the menu icon's two lines turn into an X. The page behind can't scroll while it's open.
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

- **Device frames** show which kind of product it is, so the work section reads as both mobile and web at a glance:
  - **Phone** (Phoenix Force, Swa): a drafted phone outline at 390 × 844 proportions, radius 40, with the app's screens inside. On screens narrower than about 480 px it fills the plate, so mobile visitors use it almost like the real app.
  - **Browser** (permissions, dashboard): a drafted window with a simple top bar and a made-up address (never a real domain).
  - Frames are drawn in the drafting style, not photo-real mockups.
- The Swa plate carries the beta line under its controls until launch: "Want to try Swa before it launches? Email me." The same line appears in the Swa case study.
- **Layout:** the device sits beside the text on wide screens (a phone in a 280 px column) and above it on phones.
- **Browser plates:** the window spans the plate; under it, the controls sit beside the panel they work with (e.g. "Admin portal: edit access"), then the plate text beside "Show the thinking". The window is 384 px tall and scrolls inside, so resizing never moves the page. The dashboard's is the same on desktop, so its controls stay on screen with it; its tablet and mobile layouts are 512 px, because their header takes more rows and the tiles need room to move.
- **Resizable browser specimens** (decision 36, widths in decision 44): a drag handle on the browser frame's right edge narrows or widens it between a minimum and maximum width, and the mock inside switches between desktop, tablet and mobile layouts (container queries on the frame, not the window). The handle is also a keyboard slider, Desktop, Tablet and Mobile buttons sit beside it, and a hint ("Drag the edge to resize") shows until first use. On phones, only the buttons. Phone specimens don't resize.
- **The Swa plate** spans the plate like a browser one, because it shows two devices: the phone, and the Google Sheet beside it with the controls under the sheet. All of it fits one laptop screen. On tablets the controls sit beside a shorter phone and the sheet goes under both; on phones the phone is 416 px tall and the sheet shows its three newest rows, so a change in the sheet and the phone's answer stay on one screen. Narrow sheets keep only the columns the story needs.
- Each plate is an `article`; the device and its caption are a `figure` with a `figcaption`.
- The frame label is always visible.
- Controls are real buttons, at least 44 px, with visible focus.
- "Show the thinking" is a native `<details>`: it says whether it's open to screen readers and works without JavaScript. While open, numbered pins show on the parts the first notes are about, and hovering a note rings its part in `pencil-soft`. Leader lines from pin to note are not built yet.
- **On phones** (below 768 px), Play or Pause and Reset are two round 44 px icon buttons that float at the lower right of the screen while any of the device is on it. They sit partly in the plate's padding, so they cover little of the mock. Browser windows fill the plate, so there the buttons come to rest under the window, beside the narration. The narration line is directly under the device. The specimen's own switch stays below, with its text.
- Controls sit beside the device on wide screens and under it on phones: the specimen's own switch (e.g. "First version / Now"), Play or Pause, and Reset; then a narration line saying what just happened (the polite live region) and, where it helps, a panel of what the server received.
- A polite live region announces what changed ("2 visits waiting to sync"). Autoplay never moves focus.

### 7.4 Case study pages

- Title block, then **the 30-second version** in `body-lg` inside a box with a full 1 px `rule` border and radius 12.
- Context, figures, decisions, outcome, what's next.
- Figures are numbered ("Fig. 1"), each with a short caption.
- Flow figures (`flow.tsx`) are boxes joined by arrows. They run down the page, with each note beside its step from 640 px. A flow without notes can run across from 768 px. The subject is in `pencil`. A dashed `stop` arrow marks the one place where things go wrong, and the words always say it too.
- Trade-offs are written inside each decision; there are no coloured warning boxes.
- Tables use `body`, tabular figures and rules between rows. "Before" is in `ink-muted`, "After" in `ink`.
- From 1180 px, a sticky list of the page's parts sits in the left margin and marks the current one. Figures keep to the text width, so the page has one right edge. Only a wide demo that must look like a real screen (a browser window) can also use the right margin.
- The menu marks Work as current on every case study page.
- Each part has a numbered heading in `heading-3`. A page ends with a link back to Selected work.

### 7.5 Links and buttons

- **Primary:** `ink` fill with `paper` text, radius 8, 44 px tall (8 by 16 px padding, minimum height 44), `label` style. One per view.
- **Secondary:** a 1 px `ink` outline, otherwise the same as primary.
- **Text links:** `pencil`, 1 px underline offset by 3 px, thickening to 2 px on hover.
- **External links:** a Phosphor arrow-up-right icon plus visually hidden "(opens in a new tab)".
- **Focus:** a 2 px `pencil` outline, offset by 2 px, following the element's radius. Never removed. In dark mode it's checked against both `paper` and `raised`.

### 7.6 Journey

A map of roles, drawn to scale (decision 55). From 1180 px:

- **Axis:** one month is always the same width, from December 2020 to the end of 2026. "next" is dotted.
- **Bars:** one button per role, in three rows (Learning, Work, My own). `raised` with a `pencil` outline; the chosen one is filled with `pencil`. A bar shorter than six months has its name on its left. The dashed "Small projects" bar is not a button: the BTech story covers it.
- **AegisCovenant:** one dimension line over its three titles.
- **Story card:** under the map, on `raised`. Title, place and dates, story and "Learned" on the left; "What I did" (with links to the figures) and "Picked up" on the right. All cards share one grid cell, so the height never changes. SDE 1 is shown first.
- **Earlier and Later:** beside the section heading, so they stay in one place. At an end the button is dim (`aria-disabled`) and keeps focus. A polite live region says the chosen role.

Below 1180 px, each role is a heading that opens its story in place, beside the vertical line. SDE 1 is open first, and any number can be open. Without JavaScript, every story shows.

### 7.6a Contact arc (decision 41)

Beside the contact text (below it on smaller screens), four stamps sit on a drafted semi-arc: a dashed construction arc in `construction`, its centre mark and "R150" in `pencil`, and a dotted radius to each stamp. The stamps are 64 px circles in `ink` on `raised`, each with a line-drawn icon (envelope, LinkedIn mark, document) drawn as strokes, and a `micro` label: Email (mailto), LinkedIn, GitHub and Résumé (new tabs, said in their accessible names). GitHub is drawn as code brackets, the profile being where the code lives. As the arc scrolls into view it is drafted like the rest of the page, lightly: construction lines fade in, then, top two stamps first, each circle is traced in `construction`, inked, and its icon drawn stroke by stroke. It plays once per page load, in time rather than tied to scroll (the section is short and at the end of the page, so scroll-linking ran out of room), starting when 60% of the arc is on screen and taking about 1.9 s. Finished and still with reduced motion, without JavaScript, or if the arc is already on screen when the page loads. The stamps float 5 px out of step (still with reduced motion), and grow to 110% with a `pencil-soft` fill on hover or focus, at `fast`. A plain envelope, not Gmail's mark: the address opens in any mail app.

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
| Specimen loading | The server renders each specimen at the last moment of its script, so before JavaScript arrives the plate already shows real content, no skeleton (decision 42). Inside a specimen, every change of state shows a hatched skeleton of its screen first. |
| Specimen crashed | Contained to that plate (`catchError` from `next/error`): "This demo stopped working." in `title`, plus a Reload demo button. The caption, the plate text and "Show the thinking" stay. |
| No JavaScript | Every word is present. Each plate shows its final state as real HTML, not an image, with "This demo needs JavaScript. Here's how it ends." Controls that need JavaScript are hidden (`data-js` on `<html>`): the theme toggle, the Email me button with its drawing and notes (the address, "Open mail app" and résumé link stay), and the menu button, so phones show the section links in the nav instead. Buttons inside a mock are disabled but keep their look. "Show the thinking" is a native `<details>`, so it still opens. |
| Fonts loading | A size-matched fallback, so no layout shift. |
| Email button: hover | Fill lightens 8%, at `fast` |
| Email button: pressed | `scale(0.97)` at `press` |
| Email button: clicked | Copies the address, and the label becomes "Copied" with a check for 2 s, announced politely. Opening the mail app is offered as a separate "Open mail app" text link. |
| Email button: copy blocked | The address text is selected, and the label reads "Press Ctrl+C to copy" (⌘C on Mac), or "Address selected" on touch devices, which have no shortcut but offer Copy on the selection. |
| Bad specimen input | Inline under the field, in `stop` with an icon, linked with `aria-describedby`: "Enter an amount above ₹0." Never a browser alert. |
| Disabled controls | 50% opacity, `not-allowed` cursor, still focusable, with the reason shown inline or in a tooltip that also opens on focus. |
| Empty results | Says what's empty and gives one way back ("No payouts for this RTO in August. Back to August"). |
| Section anchors | Scroll margin of the nav height plus 24 px. |
| Wide screens | Widths hold and the margins grow. |
| Share preview | One Open Graph image per page: the title in `display` on blueprint paper (the dark theme) with one dimension line and the name. The home page's is `src/app/opengraph-image.png`, 1200 × 630; the dimension is the real height of the headline. It is a still image: make it again when the headline or job title changes. |

---

### Hatched skeletons (decision 37)

Skeletons fill with fine diagonal hatching in `construction` instead of plain blocks. In technical drawing, hatching marks what is yet to be built, so a skeleton reads as "being drawn". It's decorative, so it never sits behind text and never lowers contrast, and it stays still with reduced motion.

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

## 10. Build mapping

Implemented in `src/app/globals.css` (step 2.2).

- **Colours:** each token is defined once in Tailwind's `@theme` with CSS `light-dark()`, holding its drafting paper and blueprint values. `color-scheme` on `<html>` picks one: `light dark` by default (follows the system, even without JavaScript), or forced by `data-theme="light"` / `"dark"`. Utilities: `bg-paper`, `text-ink`, `border-rule`, `outline-pencil` and so on.
- **Only these colours exist.** Tailwind's default palette is switched off (`--color-*: initial`), so a stray `bg-blue-500` produces nothing.
- **`dark:` variant:** matches the theme in effect, the saved choice or else the system, so per-theme styles (like the toggle's sun and moon) are right before JavaScript runs.
- **Theme choice:** an inline script in `<head>` applies a saved `light` or `dark` from `localStorage` before first paint; any other value is ignored. `<html>` carries `suppressHydrationWarning` for this one attribute.
- **Text styles** are utilities with a `type-` prefix, so they never collide with Tailwind's `text-*`: `type-display`, `type-heading-1` to `type-heading-3`, `type-title`, `type-body-lg`, `type-body`, `type-annotation`, `type-label`, `type-micro`. Sizes switch at `lg` (1024 px). Colour is never part of a text style.
- **Spacing** uses Tailwind's 4 px steps, limited to the scale in section 4: `0.5, 1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 24` (2 to 96 px). Other steps are a review failure.
- **Widths:** `max-w-text` (680), `max-w-page` (1200); plates take the full content width, `w-margin` (240).
- **Breakpoints:** Tailwind defaults up to `lg`, plus `split` = 896 px (How I work side by side), then `xl` = 1180 px (margin callouts) and `2xl` = 1440 px.
- **Easing:** `ease-out`, `ease-in-out` and `ease-sheet` hold the curves from section 6. `ease-in` is removed.
- **Durations** are CSS variables used as `duration-(--duration-fast)`: `press`, `fast`, `base`, `slow`, `narrative`, `theme-roll`. `--pencil-speed` holds the drawing speed.
- **Shadow:** `shadow-float`, for floating things only.
- **Font:** Schibsted Grotesk through `next/font/google`, self-hosted with a size-matched fallback. Latin is preloaded. ₹ has its own 1 KB file, `src/app/fonts/schibsted-grotesk-rupee.woff2`, cut from the same font and first in the font stack, so the extended subset is never loaded (decision 56).
- No component sets a raw colour, size or duration. If a value is missing, it's added here first and logged in `decisions.md`.
- The drafting elements (grid, title block, dimension line, callout, datum line, pencil) are small shared components, built once and reused.
