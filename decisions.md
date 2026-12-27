# Decisions

Every choice that shapes the site and would be costly to reverse, with the reason it was made. Newest phase at the bottom. To change a decision, add a new entry that supersedes the old one; never edit history.

Format: **Decision**, **Why**, and where useful **Rejected** (what we didn't do and why).

---

## Phase 0: Direction and content (6 Nov 2026)

### 1. Audience: recruiters and hiring managers first

- **Decision:** The primary reader has about 90 seconds and may not be an engineer. Case studies add depth for the engineer the link gets forwarded to.
- **Why:** The goal is a stronger product frontend role, growing toward tech lead. Every section is judged by whether a recruiter would understand it.

### 2. Show private work through specimens, never screenshots

- **Decision:** AegisCovenant's admin portal, dealership portal and Phoenix Force are named, but shown only through small interactive rebuilds with invented data, clearly labelled "Specimen. Rebuilt with invented data. Not the production UI."
- **Why:** The products are proprietary and behind logins. Specimens show how the work behaves, which a screenshot can't.
- **Rule:** "Show the thinking" lists only decisions actually made. Anything a specimen does beyond the real product goes under "How I'd take it further", so every claim holds up in an interview.

### 3. Nothing about employer security posture is ever published

- **Decision:** Nothing that describes the security of an employer's systems appears on the site, in any form.
- **Why:** A public portfolio must never make an employer's live systems easier to attack. Build and pipeline times, bundle sizes and row counts are fine (confirmed by Prashant).

### 4. Commit counts are not a headline metric

- **Decision:** No commit or contribution counts anywhere.
- **Why:** They measure activity, not judgement.

### 5. Curated journey, not a list of repos

- **Changed by decision 55:** the journey is told by role, on a map, not in chapters.
- **Decision:** The journey is about nine chapters, each backed by one piece of evidence. Early learning repos aren't listed.
- **Why:** The story is the shift from full stack, to frontend, to product. A repo list buries it.

### 6. Personal finance tracker becomes Swa's backstory

- **Decision:** The old tracker isn't a project of its own. Its public URL comes down, and it appears as "the version that only worked for me" in the Swa case study.
- **Why:** It was hard-coded to Prashant's own data and is better told as the lesson that led to Swa.

### 7. Five case studies

- **Decision:** A Phoenix Force, B one permission system for three products, C admin portal dashboards, D Swa, E making two portals fast to ship. A to D are the home page's work items, each with a specimen; E is a smaller link below them.
- **Why:** Each shows a different strength: shipping in the field, systems thinking, data-heavy UI, product design, and engineering discipline.
- **Status:** Copy is a strong draft marked `[REVISIT AT BUILD]`. Each is discussed again before it's built.

### 8. The site must model every state it claims

- **Decision:** The site's own states (404, invalid URLs, loading, crash, no JavaScript, copy fallback, bad input, reduced motion, themes) are designed and tested like product features. Listed in `content.md` section 8 and designed in `DESIGN.md` section 8.
- **Why:** The pitch is "every state is thought through". A default 404 or a layout jump would undercut it.

---

## Phase 1: Design (6 Nov 2026)

### 9. Concept: the drafting table

- **Decision:** The site is one sheet on an architect's drafting table: grid paper, construction lines, inked UI, dimension lines and callouts, title blocks.
- **Why:** It mirrors the work itself (sketch, build, explain) and gives the specimens and annotations a single coherent world.
- **Rejected:** A plain editorial page with margin notes only (first draft). Accepted as a base, then extended at Prashant's suggestion.

### 10. Erase scaffolding, never content

- **Decision:** Construction lines fade once a plate is inked. Text and UI, once shown, stay.
- **Why:** Content that erases and repaints on scroll hides text on scroll back, breaks find in page, and makes what's on screen differ from what screen readers announce.
- **Rejected:** Erasing each section as the next one paints in.

### 11. Dark mode is the blueprint

- **Decision:** Light theme is drafting paper (`#F2F3EF`, ultramarine pencil). Dark theme is a Prussian blue blueprint (`#142A4A`, pale blue pencil). The system setting decides on first visit.
- **Why:** Gives dark mode its own meaning instead of an inverted copy, while keeping the blueprint look out of the default view where it would read as a trope.
- **Rejected:** A slate dark theme (first draft); blueprint as the only theme.

### 12. Hero: the drafted "Email me" button

- **Decision:** The hero's visual is the page's own primary button, drafted, dimensioned, inked and annotated with its real states.
- **Why:** It belongs to Prashant, not an employer, and it proves "every state is thought through" on the element that matters most.
- **Rejected:** An "Issue policy" button. Too tied to the employer's product.

### 13. The pencil appears in three places only

- **Decision:** While the hero is drafted, while a specimen plate inks in, and as the head of the journey line.
- **Why:** Used everywhere, it becomes a gimmick.

### 14. No section entrance animations; sections blend through the paper

- **Decision:** No fade or slide as sections enter. Continuity comes from the unbroken grid and a static datum line down the left margin. Motion is limited to the hero draft, plate inking, callouts, the tagline reveal and the journey line.
- **Why:** Entrance animations on every section are generic and delay reading. Text never waits on an animation.

### 15. The branch line lives in the journey only

- **Decision:** The scroll-drawn branch line appears only in the journey section. Elsewhere the datum line is static. No status pill and no stop pins.
- **Why:** Prashant's call: keep the scroll-linked motion to the one place it tells a story.

### 16. Typeface: Schibsted Grotesk

- **Decision:** One typeface for everything, weights 400 to 600. Monospace only inside code.
- **Why:** Editorial and trustworthy with good tabular figures, and not the default Next.js look.
- **Rejected:** Geist (the default on most Next.js sites, and on the elayadesign skill's list); Hanken Grotesk (kept as the fallback choice).
- **Open:** Verify the ₹ glyph in Phase 1.2.

### 17. Motion follows Emil Kowalski's rules for interaction, slower timings only for drafting

- **Decision:** Interaction timings of 140 to 360 ms on custom ease-out curves; 600 to 900 ms only for drafting, inking and the tagline. Exits are faster than entrances. No `ease-in`, no `transition: all`.
- **Why:** The two skills disagreed (elayadesign uses 500 ms for everything). Interaction should feel immediate; storytelling can take its time.

### 18. Accessibility target: WCAG 2.2 AA, verified

- **Decision:** Meet WCAG 2.2 AA, with the criteria mapped in `DESIGN.md` section 9. Verified by axe in Playwright (both themes, with reduced motion), a token contrast script in CI, and manual keyboard, VoiceOver, zoom and 390 px checks at each review.
- **Why:** On a frontend engineer's portfolio, accessibility is part of the work on show.

---

## Phase 2: Repository (6 Nov 2026)

### 19. Work is committed in reviewed stages

- **Decision:** Every step is proposed, approved, built, reviewed, then committed. Nothing is committed without Prashant's approval of that specific commit.
- **Why:** Keeps each change small and reviewable, and avoids another half-finished portfolio.

---

## Phase 1.2: Style sample (6 Nov 2026)

### 20. The design is locked as DESIGN.md version 1.1

- **Decision:** The drafting table look, both themes, type, tokens and motion were tested in a working static sample and approved.
- **Why:** Seeing it in a browser, at 1440 and 390 px, in both themes and with reduced motion, found ten problems that a document couldn't. They are fixed in the sample and written into DESIGN.md.

### 21. Drawing moves at a constant pencil speed, in continuous runs

- **Decision:** Every stroke is drawn at 0.4 px per ms, and strokes that belong together are drawn as one run, easing only at its start and end.
- **Why:** At first the drawing was too quick to notice, and separately eased short strokes looked like jitter.
- **Rejected:** Fixed durations per stroke (short lines flickered, long ones dragged).

### 22. The hero draws on every full page load, never on in-app navigation

- **Decision:** It plays on a first visit, new tab, reopening or reload. Client-side navigation does not replay it. Tracked by an in-memory flag only, never browser storage. It starts only when the tab is visible, the font has loaded (waiting at most 1 s) and the hero is on screen.
- **Why:** Prashant's call: anyone loading the site should see it, but returning from a case study shouldn't mean sitting through it again.
- **Supersedes:** "Once per session" in the first version of DESIGN.md. Session storage hid the drawing on every reload.

### 23. Hero dimensions are the button's height and radius

- **Decision:** The hero shows **44** (height, the tap target) and **R8** (corner radius), with proper extension lines.
- **Why:** The first version measured the left padding ("16"), which nobody could read as padding.

### 24. The theme switch rolls down like a print

- **Decision:** A 700 ms top-to-bottom reveal of the new theme using View Transitions. Instant with reduced motion or without browser support.
- **Why:** Prashant asked for a theme transition; a print rolling out fits the blueprint.
- **Supersedes:** The instant theme switch in the first version of DESIGN.md.

### 25. Tabular figures only on numbers that line up

- **Decision:** Tables, counters and amounts only. Never times, email addresses or ratios.
- **Why:** In Schibsted Grotesk, tabular punctuation spaced "09:00" out to "09 : 00".
- **Added later:** amounts keep their commas proportional, since "₹14,820" showed as "₹14 , 820".

### 26. On mobile, the main action comes right after the headline

- **Decision:** Hero order on mobile is headline, Email me button, then subline (decision 48 adds the job title and availability before the button). Hand-set headline breaks apply from 1024 px up only.
- **Why:** At 390 px the button had fallen below the first screen, and hand-set breaks produced five ragged lines.

### 27. Callouts are numbered top to bottom

- **Decision:** Pins follow reading order.
- **Why:** Numbering by importance made leader lines cross.

### 28. Specimens sit in drafted device frames

- **Decision:** A phone frame for Phoenix Force and Swa, a browser frame for the permissions and dashboard specimens.
- **Why:** Phoenix Force and Swa are mobile apps. Showing them as phones, beside web apps in browsers, shows range across both.

### 29. Neutral palettes while drafting, real themes at the end

- **Decision:** Specimens start with a neutral product palette and move closer to each product's real theme in their final version.
- **Why:** Keeps early reviews about behaviour, not colour, while the final versions still feel like the real products.

### 30. Specimens show a loading skeleton on every change

- **Decision:** Each role switch, drill-down, permission change or sync shows its skeleton first, not only the first load.
- **Why:** It's how the real products behave, and loading states are part of what the site claims to care about.

### 31. The Swa beta line appears in two places

- **Decision:** Under the Swa specimen and in the Swa case study, until launch.
- **Why:** Prashant's call: visitors may only see one of the two.

---

## Phase 2: Build (6 Nov 2026)

### 32. Theme tokens use `light-dark()`, and the system setting works without JavaScript

- **Decision:** Each colour token is defined once with CSS `light-dark()`. `color-scheme` follows the system by default; a saved choice sets `data-theme` from an inline script before first paint.
- **Why:** One definition per colour instead of three copies, and the right theme shows even with JavaScript off. Supported in every major browser since 2024.
- **Rejected:** Setting the theme only from JavaScript (light-only without it), and duplicating dark values in a media query and a `[data-theme]` rule.

### 33. Text styles are `type-*` utilities; Tailwind's default palette and `ease-in` are removed

- **Decision:** Named text styles carry a `type-` prefix. Only DESIGN.md's colours and curves exist in code.
- **Why:** The prefix avoids clashing with Tailwind's `text-*` utilities. Removing the defaults turns "only use the tokens" from a review rule into something the code enforces.

### 34. The mobile menu is a native `<dialog>`

- **Decision:** The menu opens with `showModal()` on a `<dialog>` element.
- **Why:** The browser provides the focus trap, Escape to close, an inert page behind and returning focus to the trigger. Hand-written versions of these are a common source of accessibility bugs.
- **Rejected:** A custom panel with a JavaScript focus trap.

### 35. The placeholder home page has every section the nav links to

- **Decision:** Until Phase 3, the home page has the real section headings with "Being drafted.", and a real Contact section.
- **Why:** No nav link may be dead, and the early live version should already let a recruiter get in touch.

### 36. Browser specimens can be resized by dragging, to show responsive behaviour

- **Decision:** Web specimens (permissions, admin dashboards) get a drag handle on the browser frame's right edge. Dragging narrows or widens the frame between a minimum and maximum width, and the mock inside switches between desktop, tablet and mobile layouts as it crosses each width. A short hint ("Drag the edge to resize") shows until the visitor first uses it.
- **Why:** Responsive behaviour is part of the work. Letting the visitor squeeze a real layout shows it, where a screenshot can only claim it.
- **How:**
  - The mock responds to its frame's width, not the window's (CSS container queries), the way production components should.
  - Not dragging only (WCAG 2.5.7): the handle is also a keyboard slider (arrow keys, Home, End, with its width announced), and Desktop, Tablet and Mobile buttons sit beside it.
  - Respects reduced motion: the frame width snaps instead of easing.
  - Where the plate itself is too narrow to show a meaningful range (on phones), only the three buttons are shown.
- **Scope:** Browser specimens only. Phoenix Force and Swa are mobile apps with no web version, so resizing them would misrepresent them.
- **To confirm at build:** the exact minimum and maximum widths and where the layout switches (proposed: mobile below 600 px, tablet 600 to 900 px, desktop above).


### 37. Skeletons are hatched

- **Decision:** Loading and placeholder skeletons use fine diagonal hatching in `construction` (the `skeleton` utility), not plain grey blocks.
- **Why:** Tried on the Selected work placeholders. Hatching is how a technical drawing marks what is still to be built, so it fits the drafting table and reads as "being drawn" rather than "broken".
- **Rule:** Decorative only: never behind text, still under reduced motion.

### 38. How I work gets one scroll-driven figure, not an animation per principle

- **Decision:** A single figure beside the principles shows Swa's Connect Google onboarding step being sketched with its states, decided, inked and revised, driven by scroll position in both directions. Details in DESIGN.md, motion 7.
- **Why:** The section claims a way of working; the figure shows it happening to one real component, in the site's own drafting language. One figure keeps the motion budget; three separate animations would decorate the text rather than prove it.
- **How:** CSS scroll-driven animations only. Without support, or with reduced motion, the inked step with its states and notes is shown still. Pinned in the right column from 896 px (first 1180); above the principles below that. Decision 59 pins it there too.
- **Subject:** Swa, not company work: it's Prashant's own product, so its real mocks, copy and decision records can be shown. A first try with a Phoenix Force card was dropped at review.
- **Rejected:** A time-based loop while the section is visible (it plays whether or not anyone is reading it); a states toggle with buttons (shows only the first principle).
- **Knock-on:** Journey stays in the reading column.

### 39. The journey line grows out of the datum line; still line as the fallback

- **Changed by decision 55:** the vertical line is used below 1180 px only.
- **Decision:** The journey's main lane is drawn exactly on the datum line, and branches step right into the space beside the text, instead of a separate 64 px gutter. Each branch is labelled once, where it starts. Browsers without scroll-driven animation get the finished line, still, as reduced motion does.
- **Why:** The line the visitor has followed down the page is the one that starts drawing, which is what "the datum becomes the branch line" meant. A still fallback matches the How I work figure, keeps one behaviour rule across the site, and saves a JavaScript scroll handler. Labels once keep the narrow lanes clean.
- **Supersedes:** The IntersectionObserver fallback and the 64 px gutter in the original DESIGN.md.

### 40. The journey tells a story, and the skills stack up beside it

- **Changed by decision 55:** the journey is told by role, on a map, not in chapters.
- **Changed by decision 50:** the falling-block stack is removed. The chapters and their text stay.
- **Decision:** Ten chapters (2021 is split into puzzles, then web development), each saying what changed, what it taught and what it led to, in Prashant's own account. Each ends with a one-line lesson and the skills picked up. From 1180 px, those skills fall as four-square falling-block pieces into a pinned "stack" beside the chapters, one piece at a time.
- **Why:** The first version read as a list of achievements. The thread now is moving steadily towards the person using the software. The stack makes "my tech stack" literal and builds as the story does.
- **How:** An original falling-block figure in the drafting style (no game's look or name). Each block's resting place is computed once, dropping where it lands lowest; scroll only animates the fall, on the journey's timeline, one block at a time (each chapter's scroll shared between its skills). Hidden from assistive tech: every skill is in the chapter text.
- **Facts kept straight:** the 2025 rewrite was attempted as Associate SDE and dropped; the Vite migration landed in 2026. LinkedIn's migration line isn't used.

### 41. Contact gets a drafted arc of three link stamps

- **Decision:** Email, LinkedIn and résumé as three stamps on a drafted semi-arc beside the contact text, drafted in once, in about 1.8 s, when most of the arc is on screen (construction, then each circle traced and inked, then its line icon drawn). Time-based, not scroll-linked: the section is short and last on the page, so a scroll-linked drawing started too early and finished before it was fully visible. They float gently, grow a little on hover or focus, and open their links.
- **Why:** Fills the empty space with the actions a recruiter came for, in the page's construction-drawing language, and gives touch users three large targets.
- **Rejected:** Gmail's logo (it's Google's mark, and the address works in any mail app).

## Phase 3: Specimens (12 Nov 2026)

### 42. Specimens render their last moment on the server

- **Decision:** Each specimen is a pure function of its script clock, and the server renders the last moment. That HTML is what shows without JavaScript and while it loads; with JavaScript, a plate off screen at load inks in, then plays from the start. Without JavaScript the controls are hidden and a line says "This demo needs JavaScript. Here's how it ends."
- **Why:** Prashant's call: static HTML of the final state instead of a still image. It's real text (readable, searchable, announced), it can't fall out of step with the demo, and it removes the need for a loading skeleton before JavaScript arrives.
- **Supersedes:** The still image for no JavaScript and the pulsing skeleton for loading in DESIGN.md section 8. Skeletons stay for state changes inside a specimen (decision 30).
- **Also:** Specimens are mocked UI and may improve on the real product, but carry no overstated content: figures they show come from the example in the demo and are labelled illustrative. All four specimens are built before the case study pages.

### 43. Specimen A shows the server beside the phone

- **Decision:** "A day on the road" pairs the rep's phone with a "Received by the server" panel, and splits the route into twelve 15 minute chunks that colour both the map trail and a strip on the phone. The first version draws the same strip joined into one block held on the phone.
- **Why:** The two failures it shows (a duplicate visit, a lost route) only appear on the server's side. The joined strip shows the first version's single end-of-day upload without extra explanation.
- **Honesty:** The sync strip on the phone is listed under "How I'd take it further", on the reading that reps don't see sync status in the real app (to be confirmed by Prashant).

### 44. Specimen B, and the resize widths

- **Decision:** "One screen, three people" shows the dealership portal's policies and payouts screen in a resizable window, with a "2023 / Today" switch, a "View as" switch for Owner, Accountant and Executive, and an "Admin portal: edit access" panel beside the controls. The script is a list of events, so any moment is a pure function of the clock; once the visitor uses a control, their actions replace the script.
- **Resize widths:** 360 px minimum, the plate's width as the maximum. Mobile below 560 px, tablet 560 to 859, desktop from 860. Presets: Mobile 375, Tablet 720, Desktop 1024 or the full plate. Where the plate is narrower than the chosen width, the window is drawn at that width and scaled down, with no drag handle; a plate as narrow as a phone starts on the mobile layout.
- **Why:** At full plate width the window filled a 900 px screen and pushed the admin panel, where step 5 happens, below the fold. A shorter window with the controls directly under it keeps the cause and the effect on screen together.
- **Invented data:** people (Anita, Ravi, Kiran), dealer (Dhruvika Motors), insurers (Dhaal and Nishchint; decision 52) and amounts are made up. The payout is ₹42,800, so the accountant's "under ₹50,000" permission turns the button on.

### 45. GitHub joins the contact arc

- **Decision:** A fourth stamp, GitHub, linking the profile (not individual projects), drawn as code brackets. The stamps sit at 165°, 115°, 65° and 15°; the top two draft first. The contact paragraph links it too.
- **Why:** Prashant's call, settling the open question of where the GitHub link goes.

### 46. The hero never depends on JavaScript to be seen

- **Decision:** The headline and intro rise in with CSS alone, as soon as the page paints. The email button still waits for its drawing, but shows finished if the drawing code has not taken over within 3 seconds.
- **Why:** A test with blocked scripts showed an empty hero, and on a slow phone the headline waited for the whole JavaScript bundle. That broke the rule that text never waits on an animation.
- **Changes decision 22:** The text no longer waits for the tab to be visible or the font to load. The drawing still does.

### 47. Specimen B describes what the visitor did, and starts fresh for them

- **Decision:** Once the visitor takes over, the narration follows their last action and the current permissions. Switching people from the finished demo starts with the permission not given. The owner's Dealer settings page has real (invented) content.
- **Why:** After giving the permission, the button turned on while the narration still said approving was off. The script also ends with the permission given, so the "Try" line asked for something already done.
- **Rejected:** Starting fresh on every first action. "Approve payout" on the finished demo would then approve without the permission.

### 48. The hero says the job title and availability before anything else

- **Decision:** "Product-minded Frontend Engineer" and the availability line sit directly under the headline, before the button and the subline. The subline no longer repeats the role.
- **Why:** The headline says what Prashant builds, but not the job title. The title was only in the browser tab, and the availability was the smallest text, after the subline. A recruiter needs both in the first screen.

### 49. The share card is a still image, drawn with the site's own styles

- **Decision:** `opengraph-image.png` is captured from a browser with the real font and colour tokens, in the blueprint (dark) theme. The site address is defined once (`SITE_URL`) for the canonical link, the card, `robots.txt` and the sitemap.
- **Why:** A shared link showed no preview, and a recruiter often sees the link before the site. A still image matches the site exactly and has no code that can fail. The dark theme is Prashant's choice.
- **Rejected:** Generating the image in code. It needs a second copy of the font and cannot draw the faded grid the same way. Its text would follow the content, so look at this again when case studies need a card each.

### 50. The falling blocks are gone; each chapter's lesson and skills use the space

- **Changed by decision 55:** the journey is told by role, on a map, not in chapters.
- **Decision:** The pinned stack of falling blocks beside the journey is removed. From 1180 px, "Learned" and "Picked up" move into that column, level with each story. The stories keep the reading width.
- **Why:** The blocks repeated skills that each chapter already lists, and competed with the branch line for attention. A figure from a game also sat outside the drafting idea. Notes in the margin are how a drawing explains itself, and the section is shorter.
- **Rejected:** Letting the stories run the full width. Lines of about 130 characters are hard to read.
- **Open:** How to improve the timeline itself comes later.

### 51. Specimen C shows one month to two readers

- **Decision:** The admin dashboard specimen shows one invented month twice: an overview for leadership, then deals for business development, which can be regrouped by insurer, area, maker or category. The one deal in loss is compared with the median and average of similar deals in the same month. How it is drawn is decision 53.
- **Why:** This is how the real dashboards work, in Prashant's account: the reader decides the shape of the data, the frontend regroups it, and every view adds up to the same number. Every group makes money, and the insurer that earns the most holds the deal in loss, so a total alone never shows it.
- **How:** Everything is worked out from one list of 40 deals in `dashboards/model.ts`. `npm test` checks that every grouping adds up to the month, that no group is in loss and that exactly one deal is. The tests use Node's own runner, so there is no new dependency.
- **Rejected:** Comparing with the previous period and drilling down by month (the first outline). The real product compares with similar deals, so earlier months go under "How I'd take it further".
- **Wording:** "Net revenue", explained as what's left after all deductions. No formula.

### 52. Invented names sound Indian, and changing numbers stay off the site

- **Decision:** Specimens use invented Indian names (insurers Dhaal, Nishchint and Chhatri; makers Ghumakkad, Safarnama and Banjaara; the dealer Dhruvika Motors) and real Indian cities. Row counts say "lakhs of rows", never a number.
- **Why:** Prashant's call. The visitors are mostly Indian, and "Insurer A" reads as a placeholder. A row count grows every month, so a number on the site soon goes out of date.
- **How:** Each name was searched on the web first. Names close to a real company were dropped, because one deal in specimen C makes a loss. The figures are random, so a city says nothing about the real business there.

### 53. Specimen C follows the money, from days to deals

- **Decision:** Each reader has one screen, and the menu shows only that one. Leadership sees August as 31 daily bars, with the average day, the best day and "1 of 40 deals in loss". Business development sees the same month as 40 tiles, one for each deal: a column for each group, then dots against similar deals. The visitor drags the deal in loss to the median, the month's total follows, and the tile goes back to its group, above the line.
- **Why:** The first version was a correct dashboard with a table and bars, but a still one. When the same shapes move, the visitor sees that every view is one set of numbers, and can follow one deal through all of them.
- **How:** When the reader changes, the days close into one block and the deals open from it. A shape's area is its net revenue in both, and `npm test` checks that, and that days and deals add up to the same month. The panel under the window shows 31 daily totals ready to draw, 40 deal totals, and that these can be regrouped 4 ways, one for each "Group by" button, with 0 new requests. One switch, "Tiles, Table, Compare the loss", stays in the header; the comparison was first behind a status text ("1 in loss"), and Prashant could not find it. The table is the way to follow a deal by keyboard.
- **Rejected:** One solid block as Leadership's view: it said nothing that the total above it did not. Both screens in one menu: a role must not see what it cannot open. A running total line: it always rises, so it hides weak days.
- **Trade-off:** Shapes animate their width and height, which DESIGN.md rules out elsewhere. Scaling them would distort the gaps and corners. They are absolute, so no other layout changes.
- **Beyond the real product:** The drag. The notes say so under "How I'd take it further". Leadership never sees this change, because it is only tried out.

### 54. Specimen D shows the phone and its sheet side by side, in the site's colours

- **Decision:** The Swa specimen is a phone beside the Google Sheet that holds its data. An entry travels from one to the other, and the visitor can change or break the sheet and see what the phone does. It uses the site's tokens, not Swa's colours, and this is now the rule for every specimen.
- **Why:** "Your own sheet is the database" is what makes Swa different, and it is only clear when both sides are visible. The first prototype used Swa's real teal, amber and coral. Prashant found that it looked separate from the other plates, on a site that claims to care about consistency.
- **How:** `swa/model.ts` follows the app's real rules: columns by name, rows by ID, a row it can't read is left out and named, and the numbers come from the last copy of the sheet plus the entries not sent yet. The script and the visitor use the same actions, so the demo can't show what the rules don't do. The inking draws each `[data-device]`, so the phone and the sheet get their own outline.
- **Rejected:** The first outline (a balance counting down, then a reminder): any finance app could show it. A separate offline scene: Phoenix has it.
- **Wording:** "No Swa server in between", not "No server": Google holds the sheet.
- **Shortened for the demo:** Undo lasts 7 seconds (10 in the app), and the phone checks the sheet about 2 seconds after each change.
- **Beyond the real product:** The budget bar on Home. The notes say so under "How I'd take it further".

### 55. The journey is a map of roles, drawn to scale

- **Decision:** "How I got here" shows seven roles on one time axis, instead of ten chapters down the page. From 1180 px each role is a bar, as long as its months, and the chosen one shows its full story under the map. Below that, each role opens in place beside the vertical line.
- **Why:** Ten chapters took about 2,200 px on a laptop and 3,800 px on a phone, and hid how long each thing lasted. Most visitors look for experience by role. The map answers that at a glance, on about one laptop screen, and the story stays complete for the person who wants it.
- **How:** Roles are data in `content/journey.ts`, with months counted from January 2021. The datum line itself turns into the axis, so the line down the page still leads here. Every story is in the page's HTML.
- **Rejected:** A map of eight points split by product (the first prototype): it lost most of the story, and Selected work already goes by product. Listing each small project: together they are one dashed bar and part of the BTech story.
- **Supersedes:** The chapters of decisions 5, 40 and 50, and decision 39 from 1180 px.

### 56. ₹ has its own font file

- **Decision:** A 1 KB font file that holds only ₹, with all weights, is cut from Schibsted Grotesk and comes first in the font stack. `next/font` preloads it.
- **Why:** Google's font puts ₹ in a 21 KB "extended" file, which the browser finds only after the CSS. On a slow phone it arrived late, and the browser painted the hero headline again about 0.6 s later. With that file blocked, the second paint did not occur in any of three loads.
- **How:** `pyftsubset` (fonttools) with `--unicodes=U+20B9 --layout-features='*' --name-IDs='*'`. The font's licence (SIL OFL) permits this.
- **Trade-off:** Any other character outside Latin still loads the 21 KB file, so check the network tab after adding one.

### 57. The Phoenix specimen follows what the app really does

- **Decision:** The route is nine 20 minute chunks. When the phone stops the app, only the minutes until tracking restarts are missing, not the whole chunk. Before a visit is sent again, the app checks what the server already has.
- **Why:** A check against the app's code found three claims that did not hold: 15 minute chunks, a whole chunk lost, and a server that ignores repeats by ID. The server saves every log it gets; the app prevents the repeat.
- **Supersedes:** The twelve 15 minute chunks of decision 43, and its honesty note: the app now shows reps their sync status, so it moved from "How I'd take it further" to the decisions made.

### 58. The Phoenix specimen says why there's a gap

- **Decision:** The "Received by the server" panel names the minutes missing from the route and, in "Now", the cause. This is under "How I'd take it further", because the admin portal doesn't show it.
- **Why:** A gap can look like the rep's fault. The cause turns it into a phone problem.
- **Rejected:** Asking the rep to explain a gap when the shift closes (more work for them), and warning about known areas with no signal (the app already copes).

### 59. On phones, the How I work figure holds until its story ends

- **Decision:** Below 896 px the figure is pinned under the nav for about three screens of scroll. The notes are speech bubbles by their pins, one at a time.
- **Why:** The figure and its notes were taller than a phone's screen, and the story played while they moved past. The notes and the part they explain were rarely on screen together.
- **How:** The same markup and the same CSS timeline. Each window also has a phone value (`PACE` in `swa-parts.tsx`), so the story slows down while the bubbles show. Each bubble is above or below its pin, whichever hides less of the screen.
- **Trade-off:** The section is about three screens longer on phones.
- **Rejected:** Smaller notes under the pinned phone: the phone's own text became too small to read.
