import { JOURNEY } from "@/content/home";

/* The skills stack (decision 40): every skill from the journey is a
   four-square falling-block piece that drops into a well as its chapter
   passes, one at a time, so the stack builds up the way the skills did. An
   original figure in the site's drafting style. Desktop only, beside the
   chapters; each chapter also lists its skills in text, so this is
   decoration and hidden from assistive tech. Still by default; the fall is
   scroll-driven in CSS (.js-brick). */

const COLUMNS = 11;
const CELL = 32; /* px */

/* The seven pieces in each orientation, top row first */
const PIECES: Record<string, string[][]> = {
  I: [["####"]],
  O: [["##", "##"]],
  T: [
    ["###", ".#."],
    [".#.", "###"],
  ],
  L: [
    ["###", "#.."],
    ["..#", "###"],
  ],
  J: [
    ["###", "..#"],
    ["#..", "###"],
  ],
  S: [[".##", "##."]],
  Z: [["##.", ".##"]],
};

type Shape = {
  kind: string;
  rows: string[];
  width: number;
  height: number;
  /* The longest run of squares in one row: where the label goes */
  label: { row: number; from: number; length: number };
};

const SHAPES: Shape[] = Object.entries(PIECES).flatMap(([kind, turns]) =>
  turns.map((rows) => {
    let label = { row: 0, from: 0, length: 0 };
    rows.forEach((row, y) =>
      [...row.matchAll(/#+/g)].forEach((run) => {
        if (run[0].length > label.length)
          label = { row: y, from: run.index, length: run[0].length };
      }),
    );
    return { kind, rows, width: rows[0].length, height: rows.length, label };
  }),
);

/* Each shape gets its own strength of pencil tint, so pieces read apart */
const TINT: Record<string, number> = {
  I: 22,
  O: 10,
  T: 30,
  L: 14,
  J: 26,
  S: 8,
  Z: 18,
};

/* One outline round the whole piece: only the edges with no square beside */
function outline(rows: string[]) {
  const filled = (x: number, y: number) => rows[y]?.[x] === "#";
  let d = "";
  rows.forEach((line, y) =>
    [...line].forEach((cell, x) => {
      if (cell !== "#") return;
      const [l, t] = [x * CELL, y * CELL];
      if (!filled(x, y - 1)) d += `M${l} ${t}h${CELL}`;
      if (!filled(x + 1, y)) d += `M${l + CELL} ${t}v${CELL}`;
      if (!filled(x, y + 1)) d += `M${l} ${t + CELL}h${CELL}`;
      if (!filled(x - 1, y)) d += `M${l} ${t}v${CELL}`;
    }),
  );
  return d;
}

type Piece = {
  label: string;
  chapter: number;
  order: number;
  shape: Shape;
  column: number;
  row: number; /* the piece's bottom row, counted up from the floor */
};

/* Squares a label needs: 12 px text is about 6.4 px a letter */
const squaresFor = (label: string) =>
  Math.ceil((label.length * 6.4 + 10) / CELL);

/* Drop each skill in order. Every shape wide enough for its label is tried
   in every column; the piece rests on the highest square under it, and the
   placement leaving the fewest gaps and the lowest top wins (a repeat of the
   last shape counts against it, for variety). */
function stack() {
  const heights = Array<number>(COLUMNS).fill(0);
  const pieces: Piece[] = [];
  let last = "";

  JOURNEY.forEach(({ skills }, chapter) =>
    skills.forEach((label, order) => {
      const needed = squaresFor(label);
      let best: {
        score: number;
        shape: Shape;
        column: number;
        row: number;
      } | null = null;

      for (const shape of SHAPES) {
        if (shape.label.length < needed) continue;
        /* Per column of the piece: lowest square (from the bottom) and top */
        const bottoms = [...Array(shape.width)].map((_, x) => {
          for (let y = shape.height - 1; y >= 0; y--)
            if (shape.rows[y][x] === "#") return shape.height - 1 - y;
          return 0;
        });
        for (let column = 0; column + shape.width <= COLUMNS; column++) {
          const row = Math.max(
            ...bottoms.map((b, x) => heights[column + x] - b),
          );
          const gaps = bottoms.reduce(
            (sum, b, x) => sum + row + b - heights[column + x],
            0,
          );
          const score =
            gaps * 3 + row + shape.height + (shape.kind === last ? 2 : 0);
          if (!best || score < best.score) best = { score, shape, column, row };
        }
      }

      const { shape, column, row } = best!;
      shape.rows.forEach((line, y) =>
        [...line].forEach((cell, x) => {
          if (cell === "#")
            heights[column + x] = Math.max(
              heights[column + x],
              row + shape.height - y,
            );
        }),
      );
      last = shape.kind;
      pieces.push({ label, chapter, order, shape, column, row });
    }),
  );

  return { pieces, rows: Math.max(...heights) };
}

const { pieces, rows } = stack();
const HEIGHT = rows * CELL;
const WIDTH = COLUMNS * CELL;

/* One piece at a time: each chapter's stretch of scroll (from its title to
   the next chapter's, measured by the journey line as --y0, --y1, …) is
   shared out between its skills, and each piece lands just before the next
   one starts to fall. */
function turn(chapter: number, order: number) {
  const count = JOURNEY[chapter].skills.length;
  const at = (share: number) =>
    `calc(var(--y${chapter}) + (var(--y${chapter + 1}) - var(--y${chapter})) * ${share.toFixed(3)})`;
  return {
    "--from": at(order / count),
    "--to": at((order + 0.85) / count),
  };
}

export function SkillsStack() {
  return (
    <figure
      aria-hidden="true"
      className="sticky"
      /* Pinned near the middle of the screen, never under the nav */
      style={{ top: `max(6rem, calc(50svh - ${(HEIGHT + 48) / 2}px))` }}
    >
      {/* The well: open at the top, like a page on the drafting table */}
      <div
        className="relative box-content overflow-hidden border-x-2 border-b-2 border-ink"
        style={{ width: WIDTH, height: HEIGHT }}
      >
        {pieces.map(({ label, chapter, order, shape, column, row }) => (
          <div
            key={label}
            className="js-brick absolute"
            style={
              {
                left: column * CELL,
                bottom: row * CELL,
                width: shape.width * CELL,
                height: shape.height * CELL,
                /* From just above the well, so a waiting piece shows no edge */
                "--fall": `${HEIGHT - row * CELL + 4}px`,
                ...turn(chapter, order),
              } as React.CSSProperties
            }
          >
            {shape.rows.flatMap((line, y) =>
              [...line].map((cell, x) =>
                cell === "#" ? (
                  <span
                    key={`${x}-${y}`}
                    className="absolute"
                    style={{
                      left: x * CELL,
                      top: y * CELL,
                      width: CELL,
                      height: CELL,
                      background: `color-mix(in oklab, var(--color-pencil) ${TINT[shape.kind]}%, var(--color-raised))`,
                    }}
                  />
                ) : null,
              ),
            )}
            <svg
              className="absolute inset-0 overflow-visible"
              width={shape.width * CELL}
              height={shape.height * CELL}
            >
              <path
                d={outline(shape.rows)}
                fill="none"
                className="stroke-pencil"
                strokeWidth={1.5}
                strokeLinecap="square"
              />
            </svg>
            <span
              className="absolute flex items-center justify-center type-micro whitespace-nowrap text-ink"
              style={{
                left: shape.label.from * CELL,
                top: shape.label.row * CELL,
                width: shape.label.length * CELL,
                height: CELL,
              }}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 type-annotation text-ink-muted">
        Fig. 6. The stack, one piece at a time.
      </figcaption>
    </figure>
  );
}
