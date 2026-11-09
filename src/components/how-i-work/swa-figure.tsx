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
   step with its dimension, pins and notes. Classes live in globals.css. */

type Tone = "sketch" | "ink";

/* Swa's palette (its DESIGN.md) */
const SWA = {
  paper: "#F7F5F2",
  ink: "#2C2C2A",
  muted: "#5F5E5A",
  faint: "#888780",
  teal: "#2D5A4E",
  teal50: "#E1F5EE",
  teal100: "#9FE1CB",
  sage: "#1D9E75",
  amberBg: "#FAEEDA",
  amberBorder: "#BA7517",
  amberTitle: "#633806",
  amberText: "#854F0B",
  line: "#D3D1C7",
  white: "#FFFFFF",
  keyboard: "#E8EAED",
  keyDark: "#D3D6DB",
};

/* Figure grid; the phone's screen is a 320 x 640 design scaled into it */
const VIEW = { w: 360, h: 520 };
const PHONE = { x: 48, y: 4, w: 260, h: 508 };
const SCREEN = { x: 54, y: 10, w: 248, h: 496 };
const DESIGN = { w: 320, h: 640 };
const SCALE = SCREEN.w / DESIGN.w;
const GUTTER = 336; /* pins and the revision mark sit here, right of the phone */
const DIM_X = 30; /* the button's height dimension, left of the phone */

const fx = (x: number) => SCREEN.x + x * SCALE;
const fy = (y: number) => SCREEN.y + y * SCALE;

/* An element's scroll window(s), story units 0–100 */
function at(...w: number[]) {
  return Object.fromEntries(
    w.map((v, i) => [`--${"abcdefgh"[i]}`, v]),
  ) as React.CSSProperties;
}

/* Theme colours go through style: var() isn't valid in SVG attributes */
const pencil = "var(--color-pencil)";
const color = (t: Tone, c: string) => (t === "ink" ? c : pencil);
const shape = (t: Tone, c: string) =>
  t === "ink"
    ? { fill: c }
    : { style: { fill: "none", stroke: pencil }, strokeWidth: 1.5 };

/* Pins, top to bottom, each pointing at what its note explains */
const PINS = [
  { y: fy(58), to: fx(196), window: [58, 61, 76, 79] },
  { y: fy(172), to: fx(296), window: [62, 65, 76, 79] },
  { y: fy(544), to: fx(304), window: [66, 69, 76, 79] },
];

const NOTES = [
  "A skip on every step, and at most three steps before Google.",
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

/* A hand-drawn ring, like a marker circling something: a smooth, slightly
   tilted oval drawn clockwise from the upper left, carried on past its start
   so the last stretch runs alongside the first as a tail */
function handRing(cx: number, cy: number, rx: number, ry: number) {
  const tilt = (-4 * Math.PI) / 180;
  const start = -2.5;
  const sweep = Math.PI * 2 * 1.1;
  const steps = 140;
  const points = Array.from({ length: steps + 1 }, (_, i) => {
    const u = i / steps;
    const angle = start + u * sweep;
    /* Starts just inside the line; the overshoot runs just outside it */
    const tail = Math.max(0, (u - 0.8) / 0.2);
    const r = 0.96 + 0.02 * u + 0.05 * tail;
    const x = rx * r * Math.cos(angle);
    const y = ry * r * Math.sin(angle);
    return `${(cx + x * Math.cos(tilt) - y * Math.sin(tilt)).toFixed(1)} ${(
      cy +
      x * Math.sin(tilt) +
      y * Math.cos(tilt)
    ).toFixed(1)}`;
  });
  return `M${points.join("L")}`;
}

/* Round the keypad, in figure units */
const RING = { cx: fx(160), cy: fy(516), rx: 156, ry: 102 };
/* "Revision B" sits at the ring's upper right, at the figure's edge */
const REV_TAG_Y = RING.cy - RING.ry - 14;

function Text({
  t,
  c = SWA.ink,
  size = 14,
  weight = 400,
  ...props
}: {
  t: Tone;
  c?: string;
  size?: number;
  weight?: number;
} & React.SVGProps<SVGTextElement>) {
  return (
    <text
      style={{ fill: color(t, c) }}
      fontSize={size}
      fontWeight={weight}
      {...props}
    />
  );
}

function StatusBar({ t }: { t: Tone }) {
  return (
    <Text t={t} x={20} y={26} size={12} weight={500}>
      7:12
    </Text>
  );
}

/* Back arrow and three progress bars, the current one wider */
function TopBar({ t, step }: { t: Tone; step: number }) {
  let x = 134;
  return (
    <>
      <path
        d="M36 60H22m6-6-6 6 6 6"
        fill="none"
        style={{ stroke: color(t, SWA.ink) }}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[0, 1, 2].map((i) => {
        const w = i === step ? 24 : 10;
        const bar = (
          <rect
            key={i}
            x={x}
            y={57}
            width={w}
            height={3}
            rx={1.5}
            {...shape(t, i === step ? SWA.teal : SWA.teal100)}
            strokeWidth={t === "ink" ? undefined : 1}
          />
        );
        x += w + 4;
        return bar;
      })}
    </>
  );
}

function Button({
  t,
  y,
  label,
  c = SWA.teal,
}: {
  t: Tone;
  y: number;
  label: string;
  c?: string;
}) {
  return (
    <>
      <rect x={20} y={y} width={280} height={48} rx={12} {...shape(t, c)} />
      <Text
        t={t}
        c={SWA.white}
        x={160}
        y={y + 29}
        size={15}
        weight={500}
        textAnchor="middle"
      >
        {label}
      </Text>
    </>
  );
}

function Lines({
  t,
  lines,
  y,
  gap = 19,
  ...props
}: {
  t: Tone;
  lines: string[];
  y: number;
  gap?: number;
} & Omit<React.ComponentProps<typeof Text>, "t" | "y">) {
  return lines.map((line, i) => (
    <Text key={line} t={t} y={y + i * gap} {...props}>
      {line}
    </Text>
  ));
}

/* The 48px icon tile. `icon` is drawn in the tile's own units, or, with
   `tabler`, as a 24-unit Tabler icon (the set Swa's mockups use) centred at
   26px. */
function Tile({
  t,
  icon,
  tabler = false,
}: {
  t: Tone;
  icon: string;
  tabler?: boolean;
}) {
  return (
    <>
      <rect
        x={20}
        y={88}
        width={48}
        height={48}
        rx={12}
        {...shape(t, SWA.teal50)}
      />
      <path
        d={icon}
        transform={tabler ? "translate(31 99) scale(1.0833)" : undefined}
        fill="none"
        style={{ stroke: color(t, SWA.teal) }}
        strokeWidth={tabler ? 1.75 : 2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  );
}

const SHIELD = "M44 100l10 4v8c0 7-5 11-10 13-5-2-10-6-10-13v-8z";
/* Tabler plug-connected (MIT), as on Swa's Reconnect mock */
const PLUG =
  "M7 12l5 5l-1.5 1.5a3.536 3.536 0 1 1 -5 -5l1.5 -1.5zM17 12l-5 -5l1.5 -1.5a3.536 3.536 0 1 1 5 5l-1.5 1.5zM3 21l2.5 -2.5M18.5 5.5l2.5 -2.5M10 11l-2 2M13 14l-2 2";

/* The pitch shared by Connect and Connection failed */
function DrivePitch({ t }: { t: Tone }) {
  return (
    <>
      <Tile t={t} icon={SHIELD} />
      <Text t={t} x={20} y={178} size={19} weight={500}>
        Your data lives in your Drive
      </Text>
      {[
        "One spreadsheet in your Drive",
        "Open it in Sheets anytime",
        "Delete it anytime",
      ].map((line, i) => {
        const y = 222 + i * 32;
        return (
          <g key={line}>
            <circle cx={30} cy={y - 5} r={10} {...shape(t, SWA.teal50)} />
            <path
              d={`M25.5 ${y - 5}l3 3 6-6.5`}
              fill="none"
              style={{ stroke: color(t, SWA.sage) }}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Text t={t} x={50} y={y}>
              {line}
            </Text>
          </g>
        );
      })}
    </>
  );
}

/* A4 */
function Connect({ t }: { t: Tone }) {
  return (
    <>
      <StatusBar t={t} />
      <TopBar t={t} step={2} />
      <DrivePitch t={t} />
      <Button t={t} y={520} label="Connect Google Account" />
      <Lines
        t={t}
        c={SWA.faint}
        size={11}
        x={160}
        y={592}
        gap={15}
        textAnchor="middle"
        lines={[
          "Swa collects anonymous usage analytics, like",
          "which screens get opened. Never amounts,",
          "names or anything in your sheet.",
        ]}
      />
    </>
  );
}

/* A5 */
function SettingUp({ t }: { t: Tone }) {
  return (
    <>
      <StatusBar t={t} />
      <circle
        cx={160}
        cy={270}
        r={22}
        fill="none"
        style={{ stroke: color(t, SWA.teal50) }}
        strokeWidth={3}
      />
      <path
        d="M160 248a22 22 0 0 1 22 22"
        fill="none"
        style={{ stroke: color(t, SWA.teal) }}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <Text t={t} x={160} y={330} size={17} weight={500} textAnchor="middle">
        Setting up your space
      </Text>
      <Lines
        t={t}
        c={SWA.muted}
        size={13}
        x={160}
        y={356}
        textAnchor="middle"
        lines={[
          "Creating your spreadsheet in Google Drive.",
          "This only happens once.",
        ]}
      />
    </>
  );
}

/* A4b */
function ConnectionFailed({ t }: { t: Tone }) {
  return (
    <>
      <StatusBar t={t} />
      <TopBar t={t} step={2} />
      <DrivePitch t={t} />
      <rect
        x={20}
        y={420}
        width={280}
        height={84}
        rx={10}
        {...shape(t, SWA.amberBg)}
      />
      <rect
        x={20}
        y={420}
        width={3}
        height={84}
        style={{ fill: color(t, SWA.amberBorder) }}
      />
      <Text
        t={t}
        c={SWA.amberTitle}
        x={34}
        y={446}
        size={13}
        weight={500}
        fontStyle="italic"
      >
        We couldn’t reach Google.
      </Text>
      <Lines
        t={t}
        c={SWA.amberText}
        size={12}
        x={34}
        y={468}
        gap={18}
        lines={[
          "Check your connection and try again. Nothing",
          "was created yet, so it’s safe to retry.",
        ]}
      />
      <Button t={t} y={520} label="Try again" />
    </>
  );
}

/* A4c */
function Reconnect({ t }: { t: Tone }) {
  return (
    <>
      <StatusBar t={t} />
      <Tile t={t} icon={PLUG} tabler />
      <Lines
        t={t}
        size={19}
        weight={500}
        x={20}
        y={178}
        gap={26}
        lines={["Reconnect your Google", "account"]}
      />
      <Lines
        t={t}
        c={SWA.muted}
        size={13}
        x={20}
        y={238}
        lines={[
          "Welcome back, Prashant. Swa lost access to",
          "your sheet, so nothing has synced since",
          "12 October. Your data is still safe in",
          "your Drive.",
        ]}
      />
      <rect
        x={20.5}
        y={326.5}
        width={279}
        height={52}
        rx={10}
        {...(t === "ink"
          ? { fill: SWA.white, stroke: SWA.line }
          : shape(t, SWA.white))}
      />
      <Text t={t} x={36} y={348} size={13} weight={500}>
        Swa, Prashant Singh
      </Text>
      <Text t={t} c={SWA.faint} x={36} y={366} size={11}>
        Last synced 12 Oct
      </Text>
      <Button t={t} y={520} label="Reconnect Google Account" />
      <Text
        t={t}
        c={SWA.teal}
        x={160}
        y={600}
        size={14}
        weight={500}
        textAnchor="middle"
      >
        Use a different account
      </Text>
    </>
  );
}

/* Keys in a grid: [label, dark key] */
function Keys({
  keys,
  cols,
  x0,
  y0,
  w,
  h,
  gap,
  light,
  dark,
}: {
  keys: [string, boolean][];
  cols: number;
  x0: number;
  y0: number;
  w: number;
  h: number;
  gap: number;
  light: string;
  dark: string;
}) {
  return keys.map(([label, isDark], i) => {
    const x = x0 + (i % cols) * (w + gap);
    const y = y0 + Math.floor(i / cols) * (h + gap);
    return (
      <g key={i}>
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          rx={8}
          fill={isDark ? dark : light}
        />
        <text
          x={x + w / 2}
          y={y + h / 2 + 6}
          textAnchor="middle"
          fontSize={18}
          fill={SWA.ink}
        >
          {label}
        </text>
      </g>
    );
  });
}

const DIGITS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

/* A2, inked: the custom keypad from the mockup, then the phone's own keyboard */
function Income() {
  const t = "ink";
  return (
    <>
      <rect width={DESIGN.w} height={DESIGN.h} fill={SWA.paper} />
      <StatusBar t={t} />
      <TopBar t={t} step={0} />
      <Lines
        t={t}
        size={19}
        weight={500}
        x={20}
        y={112}
        gap={26}
        lines={["What do you earn each", "month?"]}
      />
      <Lines
        t={t}
        c={SWA.muted}
        size={13}
        x={20}
        y={170}
        lines={[
          "This anchors all your budget percentages.",
          "You can change it anytime.",
        ]}
      />
      <rect
        x={20.75}
        y={208.75}
        width={278.5}
        height={54.5}
        rx={12}
        fill={SWA.white}
        stroke={SWA.teal}
        strokeWidth={1.5}
      />
      <Text t={t} c={SWA.muted} x={36} y={244} size={18}>
        ₹
      </Text>
      <Text t={t} x={54} y={245} size={24} weight={500}>
        1,20,000
      </Text>
      <Button t={t} y={284} label="Continue" />
      <Text
        t={t}
        c={SWA.teal}
        x={160}
        y={358}
        size={14}
        weight={500}
        textAnchor="middle"
      >
        Skip for now
      </Text>

      <g className="hiw-out" style={at(90, 93)}>
        <Keys
          keys={[...DIGITS, ".", "0", "⌫"].map((k) => [k, false])}
          cols={3}
          x0={20}
          y0={400}
          w={88}
          h={50}
          gap={8}
          light={SWA.white}
          dark={SWA.white}
        />
      </g>
      <g className="hiw-in" style={at(90, 93)}>
        <rect x={0} y={392} width={DESIGN.w} height={248} fill={SWA.keyboard} />
        <Keys
          keys={[
            ["1", false],
            ["2", false],
            ["3", false],
            ["−", true],
            ["4", false],
            ["5", false],
            ["6", false],
            ["", true],
            ["7", false],
            ["8", false],
            ["9", false],
            ["⌫", true],
            [",", true],
            ["0", false],
            [".", true],
            ["↵", true],
          ]}
          cols={4}
          x0={6}
          y0={400}
          w={72.5}
          h={50}
          gap={6}
          light={SWA.white}
          dark={SWA.keyDark}
        />
      </g>
    </>
  );
}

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
                <g key={i} className={`hiw-only ${kind}`} style={at(...window)}>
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
          {PINS.map(({ y, to, window }) => (
            <path
              key={y}
              d={`M${GUTTER - 12} ${y}H${to + 4}`}
              className="hiw-inout stroke-pencil"
              style={at(...window)}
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

        {PINS.map(({ y, window }, i) => (
          <span
            key={y}
            aria-hidden="true"
            className="hiw-inout absolute pin -translate-1/2"
            style={{
              left: `${(GUTTER / VIEW.w) * 100}%`,
              top: `${(y / VIEW.h) * 100}%`,
              ...at(...window),
            }}
          >
            {i + 1}
          </span>
        ))}
        <span
          aria-hidden="true"
          className="hiw-only hiw-in absolute right-0 -translate-y-1/2 rounded-full bg-pencil px-2 py-0.5 type-micro whitespace-nowrap text-paper"
          style={{ top: `${(REV_TAG_Y / VIEW.h) * 100}%`, ...at(90, 93) }}
        >
          Revision B
        </span>
      </div>

      <div className="relative mt-6">
        <ol
          aria-label="Decisions behind this screen"
          className="grid gap-3 type-annotation text-ink-muted"
        >
          {NOTES.map((note, i) => (
            <li
              key={note}
              className="hiw-inout grid grid-cols-[1.25rem_1fr] items-start gap-2"
              style={at(...PINS[i].window)}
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
          className="hiw-only hiw-in absolute inset-x-0 top-0 grid grid-cols-[1.25rem_1fr] items-start gap-2 type-annotation text-ink-muted"
          style={at(92, 96)}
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
