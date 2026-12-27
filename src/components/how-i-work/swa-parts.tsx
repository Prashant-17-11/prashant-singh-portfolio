/* What the Swa figure's screens are built from: Swa's palette, and the small
   pieces each screen repeats. Every piece draws in one of two tones, a pencil
   sketch or inked in Swa's colours. */

export type Tone = "sketch" | "ink";

/* Swa's palette (its DESIGN.md) */
export const SWA = {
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

/* A screen is drawn at this size, then scaled into the phone */
export const DESIGN = { w: 320, h: 640 };

/* Below 896 px the notes are speech bubbles, one at a time, so the story
   slows down while they show. Story unit on the left, its place in the phone's
   scroll (also 0–100) on the right; straight lines in between. */
const PACE = [
  [0, 0],
  [18, 11.3],
  [46, 36.6],
  [56, 41.7],
  [79, 81],
  [90, 88],
  [100, 100],
];
function paced(unit: number) {
  const i = Math.max(
    1,
    PACE.findIndex(([from]) => from >= unit),
  );
  const [[a, x], [b, y]] = [PACE[i - 1], PACE[i]];
  return Number((x + ((unit - a) / (b - a)) * (y - x)).toFixed(2));
}

const vars = (prefix: string, w: number[]) =>
  Object.fromEntries(
    w.map((v, i) => [`--${prefix}${"abcdefgh"[i]}`, v]),
  ) as React.CSSProperties;

/* An element's scroll window(s), story units 0–100 */
export const at = (...w: number[]) => ({
  ...vars("", w),
  ...vars("p", w.map(paced)),
});
/* Its window(s) on phones, when they differ from the paced ones */
export const onPhone = (...w: number[]) => vars("p", w);

/* Theme colours go through style: var() isn't valid in SVG attributes */
const pencil = "var(--color-pencil)";
export const color = (t: Tone, c: string) => (t === "ink" ? c : pencil);
export const shape = (t: Tone, c: string) =>
  t === "ink"
    ? { fill: c }
    : { style: { fill: "none", stroke: pencil }, strokeWidth: 1.5 };

export function Text({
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

export function StatusBar({ t }: { t: Tone }) {
  return (
    <Text t={t} x={20} y={26} size={12} weight={500}>
      7:12
    </Text>
  );
}

/* Back arrow and three progress bars, the current one wider */
export function TopBar({ t, step }: { t: Tone; step: number }) {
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

export function Button({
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

export function Lines({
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
export function Tile({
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

/* Keys in a grid: [label, dark key] */
export function Keys({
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
