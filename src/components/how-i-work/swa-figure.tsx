import {
  at,
  Button,
  DESIGN,
  onPhone,
  StatusBar,
  SWA,
  TopBar,
} from "@/components/how-i-work/swa-parts";
import {
  Connect,
  ConnectionFailed,
  DrivePitch,
  Income,
  Reconnect,
  SettingUp,
} from "@/components/how-i-work/swa-screens";
import { handRing } from "@/lib/hand-ring";

/* How I work figure (DESIGN.md, motion 7; decision 38). Scroll tells one story
   on one phone, beside the three principles:
     0–18    the phone and Swa's Connect Google step are sketched in pencil
     18–46   its other states, one at a time (setting up, couldn't connect,
             reconnect)
     48–56   the step is inked in Swa's colours
     56–76   the decisions behind it are dimensioned and pinned
     78–100  the Income step, revised after testing on a phone (revision B)
   Copy and colours come from Swa's mockups (flow A) and decisions log. Swa is
   light-only for now, so its inked screens stay light in both themes.
   Still (no scroll-driven animation, or reduced motion): the inked Connect
   step with its dimension, pins and notes. Classes live in globals.css.
   The screens are in swa-screens.tsx; this file is the phone, the timing and
   the notes. */

/* Figure grid; the phone's screen is a 320 x 640 design scaled into it */
const VIEW = { w: 360, h: 520 };
const PHONE = { x: 48, y: 4, w: 260, h: 508 };
const SCREEN = { x: 54, y: 10, w: 248, h: 496 };
const SCALE = SCREEN.w / DESIGN.w;
const GUTTER = 336; /* pins and the revision mark sit here, right of the phone */
const DIM_X = 30; /* the button's height dimension, left of the phone */

const fx = (x: number) => SCREEN.x + x * SCALE;
const fy = (y: number) => SCREEN.y + y * SCALE;

/* Pins, top to bottom, each pointing at what its note explains. On phones the
   note is a bubble above or below its pin, whichever hides less of the screen;
   each has its turn (`bubble`), and its pin arrives with it. */
const PINS = [
  {
    y: fy(58),
    to: fx(196),
    window: [58, 61, 76, 79],
    bubble: [42, 43.5, 53, 54.5],
    side: "below",
  },
  {
    y: fy(172),
    to: fx(296),
    window: [62, 65, 76, 79],
    bubble: [54.5, 56, 65.5, 67],
    side: "above",
  },
  {
    y: fy(544),
    to: fx(304),
    window: [66, 69, 76, 79],
    bubble: [67, 68.5, 77.5, 79],
    side: "above",
  },
] as const;
const pinWindow = ({ window, bubble: [from, to] }: (typeof PINS)[number]) => ({
  ...at(...window),
  ...onPhone(from, to, 77.5, 79),
});
const percent = (y: number) => `${(y / VIEW.h) * 100}%`;

const NOTES = [
  "Only two questions before Google, and you can skip both.",
  "No server. Your data lives on your phone and in your own Sheet.",
  "Asks only for the file it creates, not every sheet you own.",
];

/* What the screen is, named as in Swa's mockups */
const LABELS: {
  id: string;
  name: string;
  window: number[];
  still?: boolean;
}[] = [
  {
    id: "A4",
    name: "Connect Google",
    window: [4, 6, 17, 18, 46, 47, 77, 78],
    still: true,
  },
  { id: "A5", name: "Setting up your space", window: [18, 20, 27, 28] },
  { id: "A4b", name: "Connection failed", window: [28, 29, 36, 37] },
  { id: "A4c", name: "Reconnect", window: [37, 38, 45, 46] },
  { id: "A2", name: "Income, revised", window: [78, 80] },
];

/* Classes by number of window edges: in; in then out; in, out, in, out */
const WINDOW_CLASS: Record<number, string> = {
  2: "hiw-in",
  4: "hiw-inout",
  8: "hiw-twice",
};

/* Round the keypad, in figure units */
const RING = { cx: fx(160), cy: fy(516), rx: 156, ry: 102 };
/* "Revision B" sits at the ring's upper right, at the figure's edge */
const REV_TAG_Y = RING.cy - RING.ry - 14;

/* Construction lines for the sketch: guides through the phone's key rows */
const GUIDES = [
  `M${PHONE.x - 16} ${fy(58)}H${PHONE.x + PHONE.w + 16}`,
  `M${PHONE.x - 16} ${fy(172)}H${PHONE.x + PHONE.w + 16}`,
  `M${PHONE.x - 16} ${fy(520)}H${PHONE.x + PHONE.w + 16}`,
  `M${PHONE.x - 16} ${fy(568)}H${PHONE.x + PHONE.w + 16}`,
  `M${fx(20)} ${PHONE.y - 4}V${PHONE.y + PHONE.h + 4}`,
  `M${fx(300)} ${PHONE.y - 4}V${PHONE.y + PHONE.h + 4}`,
];

const PHONE_OUTLINE = (() => {
  const { x, y, w, h } = PHONE;
  const r = 30;
  const [l, t, rt, b] = [x + 1, y + 1, x + w - 1, y + h - 1];
  return `M${l + r} ${t}H${rt - r}A${r} ${r} 0 0 1 ${rt} ${t + r}V${b - r}A${r} ${r} 0 0 1 ${rt - r} ${b}H${l + r}A${r} ${r} 0 0 1 ${l} ${b - r}V${t + r}A${r} ${r} 0 0 1 ${l + r} ${t}Z`;
})();

/* Each state wipes in over the last; the earlier one is then removed, and
   the last wipes away to bring back the sketched Connect step */
const STATES = [
  { Screen: SettingUp, window: [18, 21, 30, 30.5], kind: "hiw-wipe-cut" },
  {
    Screen: ConnectionFailed,
    window: [27, 30, 39, 39.5],
    kind: "hiw-wipe-cut",
  },
  { Screen: Reconnect, window: [36, 39, 44, 47], kind: "hiw-wipe-unwipe" },
];

export function SwaFigure() {
  const cta = { top: fy(520), bottom: fy(568), left: fx(20) };

  return (
    <figure>
      {/* Which screen this is, named as in Swa's mockups */}
      <p
        aria-hidden="true"
        className="relative mb-2 h-6 type-micro text-ink-muted"
      >
        {LABELS.map(({ id, name, window, still }) => (
          <span
            key={id}
            className={`absolute inset-0 flex items-center gap-2 ${still ? "" : "hiw-only"} ${WINDOW_CLASS[window.length]}`}
            style={at(...window)}
          >
            <span className="rounded-sm bg-ink px-1.5 py-0.5 text-paper">
              {id}
            </span>
            {name}
          </span>
        ))}
      </p>

      <div className="hiw-stage relative">
        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
            className="h-auto w-full overflow-visible"
          >
            <defs>
              <clipPath id="swa-screen">
                <rect width={DESIGN.w} height={DESIGN.h} rx={40} />
              </clipPath>
            </defs>

            {/* Sketch: construction guides, drawn first */}
            <g
              className="hiw-only hiw-inout stroke-construction"
              style={at(4, 6, 48, 56)}
              fill="none"
              strokeWidth={1}
            >
              {GUIDES.map((d, i) => (
                <path
                  key={d}
                  d={d}
                  pathLength={1}
                  className="hiw-draw"
                  style={at(4 + i, 10 + i)}
                />
              ))}
            </g>

            <svg
              x={SCREEN.x}
              y={SCREEN.y}
              width={SCREEN.w}
              height={SCREEN.h}
              viewBox={`0 0 ${DESIGN.w} ${DESIGN.h}`}
            >
              <g clipPath="url(#swa-screen)">
                {/* Sketch of A4, top half then bottom */}
                <g className="hiw-only hiw-in" style={at(6, 8)}>
                  <g className="hiw-in" style={at(8, 12)}>
                    <StatusBar t="sketch" />
                    <TopBar t="sketch" step={2} />
                    <DrivePitch t="sketch" />
                  </g>
                  <g className="hiw-in" style={at(12, 16)}>
                    <Button t="sketch" y={520} label="Connect Google Account" />
                  </g>
                </g>

                {/* Its other states, one at a time, still in pencil */}
                {STATES.map(({ Screen, window, kind }, i) => (
                  <g
                    key={i}
                    className={`hiw-only ${kind}`}
                    style={at(...window)}
                  >
                    <rect
                      width={DESIGN.w}
                      height={DESIGN.h}
                      className="fill-paper"
                    />
                    <Screen t="sketch" />
                  </g>
                ))}

                {/* Inked */}
                <g className="hiw-wipe" style={at(48, 56)}>
                  <rect width={DESIGN.w} height={DESIGN.h} fill={SWA.paper} />
                  <Connect t="ink" />
                </g>

                {/* Revised */}
                <g className="hiw-only hiw-wipe" style={at(78, 83)}>
                  <Income />
                </g>
              </g>
            </svg>

            <path
              d={PHONE_OUTLINE}
              pathLength={1}
              fill="none"
              className="hiw-draw stroke-ink"
              strokeWidth={2}
              style={at(0, 8)}
            />

            {/* Decided: the button is 48 px tall */}
            <g className="hiw-inout" style={at(56, 59, 76, 79)}>
              <path
                d={`M${cta.left - 4} ${cta.top}H${DIM_X - 6}M${cta.left - 4} ${cta.bottom}H${DIM_X - 6}M${DIM_X} ${cta.top}V${cta.bottom}M${DIM_X - 3} ${cta.top + 3}L${DIM_X + 3} ${cta.top - 3}M${DIM_X - 3} ${cta.bottom + 3}L${DIM_X + 3} ${cta.bottom - 3}`}
                fill="none"
                className="stroke-pencil"
              />
              <text
                x={DIM_X - 8}
                y={(cta.top + cta.bottom) / 2 + 4}
                textAnchor="end"
                className="fill-pencil type-micro"
              >
                48
              </text>
            </g>

            {/* Leader lines from the pins in the gutter */}
            {PINS.map((pin) => (
              <path
                key={pin.y}
                d={`M${GUTTER - 12} ${pin.y}H${pin.to + 4}`}
                className="hiw-inout stroke-pencil"
                style={pinWindow(pin)}
              />
            ))}

            {/* Revision B: the keypad circled by hand */}
            <g className="hiw-only hiw-in" style={at(83.5, 84)}>
              <path
                d={handRing(RING.cx, RING.cy, RING.rx, RING.ry)}
                pathLength={1}
                fill="none"
                className="hiw-draw stroke-pencil"
                strokeWidth={2.75}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={at(84, 90)}
              />
            </g>
          </svg>

          {PINS.map((pin, i) => (
            <span
              key={pin.y}
              aria-hidden="true"
              className="hiw-inout absolute pin -translate-1/2"
              style={{
                left: `${(GUTTER / VIEW.w) * 100}%`,
                top: percent(pin.y),
                ...pinWindow(pin),
              }}
            >
              {i + 1}
            </span>
          ))}
          <span
            aria-hidden="true"
            className="hiw-tag hiw-only hiw-in absolute right-0 -translate-y-1/2 rounded-full bg-pencil px-2 py-0.5 type-micro whitespace-nowrap text-paper"
            style={{ top: percent(REV_TAG_Y), ...at(90, 93) }}
          >
            Revision B
          </span>
        </div>

        <div className="hiw-notes relative mt-6">
          <ol
            aria-label="Decisions behind this screen"
            className="grid gap-3 type-annotation text-ink-muted"
          >
            {NOTES.map((note, i) => (
              <li
                key={note}
                data-side={PINS[i].side}
                className="hiw-bubble hiw-inout grid grid-cols-[1.25rem_1fr] items-start gap-2"
                style={
                  {
                    ...at(...PINS[i].window),
                    ...onPhone(...PINS[i].bubble),
                    "--pin-y": percent(PINS[i].y),
                  } as React.CSSProperties
                }
              >
                <span aria-hidden="true" className="pin">
                  {i + 1}
                </span>
                <span>{note}</span>
              </li>
            ))}
          </ol>
          <p
            aria-hidden="true"
            data-side="tag"
            className="hiw-bubble hiw-only hiw-in absolute inset-x-0 top-0 grid grid-cols-[1.25rem_1fr] items-start gap-2 type-annotation text-ink-muted"
            style={
              {
                ...at(92, 96),
                ...onPhone(88.5, 90),
                "--pin-y": percent(REV_TAG_Y),
              } as React.CSSProperties
            }
          >
            <span aria-hidden="true" className="pin">
              B
            </span>
            <span>
              Revision B, after testing on a phone: the phone’s own number
              keyboard replaces the custom keypad. It’s the one people already
              know.
            </span>
          </p>
        </div>
      </div>

      <p className="sr-only">
        A drawing of one phone showing Swa’s onboarding. As you scroll, the
        Connect Google step is sketched in pencil, then its other states appear
        in turn: setting up the spreadsheet, a failed connection that says
        nothing was created so it’s safe to retry, and a reconnect screen for a
        returning user. The step is then inked in Swa’s colours, and the
        decisions behind it are pinned. Last, the Income step is revised after
        testing on a phone: the phone’s own number keyboard replaces a custom
        keypad.
      </p>
      <figcaption className="mt-6 type-annotation text-ink-muted">
        Fig. 5. Swa’s onboarding, from sketch to revision.
      </figcaption>
    </figure>
  );
}
