import type { Version } from "@/content/specimens/phoenix";

/*
  "A day on the road" as a pure function of the script clock: snapshot(version,
  t) says where the rep is and what every part of the app shows. The shift
  runs 10:00 to 13:00 along one route, split by distance into nine 20 minute
  chunks. Nothing here is measured from the real app: the figures it produces
  come from this one example shift.
*/

type Point = readonly [number, number];

/* Streets on a grid, 68 px across and 70 px down, in a 252 × 254 map */
export const MAP = { w: 252, h: 254 };
const ROUTE: Point[] = [
  [24, 232], // A, home
  [24, 162],
  [92, 162],
  [92, 92], // Client 1
  [160, 92],
  [160, 22], // signal returns
  [228, 22],
  [228, 162],
  [160, 162], // Client 2
  [160, 232],
  [92, 232], // B
];

const lengths = ROUTE.slice(1).map(([x, y], i) =>
  Math.hypot(x - ROUTE[i][0], y - ROUTE[i][1]),
);
const TOTAL = lengths.reduce((a, b) => a + b, 0);
const atVertex = (i: number) =>
  lengths.slice(0, i).reduce((a, b) => a + b, 0) / TOTAL;

export const CHUNKS = 9;
const START_MIN = 10 * 60;
const SHIFT_MIN = 180;

/* Where things happen along the route, 0 to 1 */
export const P = {
  client1: atVertex(3),
  signalBack: atVertex(5),
  stopped: (atVertex(6) * TOTAL + 32) / TOTAL,
  /* The rep keeps driving while the app is off */
  restarted: (atVertex(6) * TOTAL + 56) / TOTAL,
  client2: atVertex(8),
};

/* When things happen, in seconds of script */
export const T = {
  leave: 1.2,
  client1: 3.2,
  visit1: 3.4,
  visit1Received: 3.9,
  signalLost: 4.4,
  leave1: 5.0,
  signalBack: 7.0,
  chunksSent: 7.4,
  retry: 7.9,
  leave2: 8.8,
  stopped: 9.8,
  restarted: 11.0,
  leave3: 11.6,
  client2: 13.4,
  visit2: 13.6,
  visit2Received: 14.1,
  leave4: 15.0,
  closed: 16.4,
  routeAtClose: 16.9,
  summary: 17.4,
  end: 20,
};

/* Every moment the state changes, for reduced motion and narration */
export const MOMENTS = [
  0,
  T.client1,
  T.visit1,
  T.visit1Received,
  T.signalLost,
  T.signalBack,
  T.chunksSent,
  T.retry,
  T.stopped,
  T.restarted,
  T.client2,
  T.visit2,
  T.visit2Received,
  T.closed,
  T.routeAtClose,
  T.summary,
  T.end,
];

/* The rep's position over time: holds at each stop, travels between them */
const MOVES: [number, number][] = [
  [0, 0],
  [T.leave, 0],
  [T.client1, P.client1],
  [T.leave1, P.client1],
  [T.signalBack, P.signalBack],
  [T.leave2, P.signalBack],
  [T.stopped, P.stopped],
  [T.restarted, P.restarted],
  [T.leave3, P.restarted],
  [T.client2, P.client2],
  [T.leave4, P.client2],
  [T.closed, 1],
];
const smooth = (x: number) => x * x * (3 - 2 * x);

function progress(t: number) {
  for (let i = 1; i < MOVES.length; i++) {
    const [t1, p1] = MOVES[i];
    if (t <= t1) {
      const [t0, p0] = MOVES[i - 1];
      return p0 + (p1 - p0) * smooth((t - t0) / (t1 - t0 || 1));
    }
  }
  return 1;
}

export function pointAt(p: number): Point {
  let d = Math.max(0, Math.min(1, p)) * TOTAL;
  for (let i = 0; i < lengths.length; i++) {
    if (d <= lengths[i] || i === lengths.length - 1) {
      const k = lengths[i] ? Math.min(1, d / lengths[i]) : 0;
      const [x0, y0] = ROUTE[i];
      const [x1, y1] = ROUTE[i + 1];
      return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k];
    }
    d -= lengths[i];
  }
  return ROUTE[ROUTE.length - 1];
}

/* The route between two points along it, as an SVG path */
export function pathBetween(from: number, to: number) {
  if (to <= from) return "";
  const a = from * TOTAL;
  const b = to * TOTAL;
  const points: Point[] = [pointAt(from)];
  let run = 0;
  lengths.forEach((length, i) => {
    run += length;
    if (run > a && run < b) points.push(ROUTE[i + 1]);
  });
  points.push(pointAt(to));
  return points.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join("");
}

export const clockAt = (p: number) => {
  const minutes = Math.round(START_MIN + p * SHIFT_MIN);
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
};

export type ChunkState =
  | "none" // not reached yet
  | "recording" // the rep is in it now
  | "waiting" // finished, on the phone, waiting for signal
  | "sent"
  | "lost"
  | "phone"; // first version: kept on the phone until the shift closes

export type VisitState = "hidden" | "sending" | "noReply" | "sent";

export type Snapshot = ReturnType<typeof snapshot>;

export function snapshot(version: Version, t: number) {
  const p = progress(t);
  const first = version === "first";
  const signal = t >= T.signalLost && t < T.signalBack ? "down" : "up";
  const stopped = t >= T.stopped && t < T.restarted;

  /* The part of the route nobody will see. First version: everything up to the
     restart, because it was only in the app. Now: points are saved as they are
     recorded, so only the stretch driven while the app was off. */
  const lost =
    t >= T.stopped
      ? { from: first ? 0 : P.stopped, to: Math.min(p, P.restarted) }
      : null;

  const chunks: ChunkState[] = Array.from({ length: CHUNKS }, (_, i) => {
    const start = i / CHUNKS;
    const end = (i + 1) / CHUNKS;
    if (p <= start) return "none";
    if (first) {
      if (t >= T.stopped && end <= P.stopped) return "lost";
      if (t >= T.routeAtClose) return "sent";
      return "phone";
    }
    if (p < end) return "recording";
    const finishedOffline = end > P.client1 && end < P.signalBack;
    return finishedOffline && t < T.chunksSent ? "waiting" : "sent";
  });

  const visit1: VisitState =
    t < T.visit1
      ? "hidden"
      : t < T.signalLost
        ? "sending"
        : t < T.retry
          ? "noReply"
          : "sent";
  const visit2: VisitState =
    t < T.visit2 ? "hidden" : t < T.visit2Received ? "sending" : "sent";

  /* The travelled route in drawable pieces: each chunk, split at the lost part */
  const trail = chunks.flatMap((state, i) => {
    if (state === "none") return [];
    const from = i / CHUNKS;
    const to = Math.min(p, (i + 1) / CHUNKS);
    if (!lost) return [{ from, to, state }];
    const a = Math.min(to, Math.max(from, lost.from));
    const b = Math.max(a, Math.min(to, lost.to));
    return [
      { from, to: a, state },
      { from: a, to: b, state: "lost" as const },
      { from: b, to, state },
    ].filter((piece) => piece.to > piece.from);
  });

  const lostMinutes = lost ? Math.round((lost.to - lost.from) * SHIFT_MIN) : 0;
  /* The server learns of the gap when the chunk it falls in arrives */
  const gapKnown = chunks[Math.floor(P.stopped * CHUNKS)] === "sent";

  const sent = chunks.filter((c) => c === "sent").length;
  const routeShare = Math.round(
    trail.reduce(
      (sum, x) => sum + (x.state === "sent" ? x.to - x.from : 0),
      0,
    ) * 100,
  );

  return {
    version,
    p,
    clock: clockAt(p),
    status: (t >= T.closed
      ? "closed"
      : stopped
        ? "stopped"
        : signal === "down"
          ? "noSignal"
          : "online") as "closed" | "stopped" | "noSignal" | "online",
    toast: stopped
      ? ("stopped" as const)
      : t >= T.restarted && t < T.restarted + 1.4
        ? ("restarted" as const)
        : null,
    stoppedAt: t >= T.stopped ? pointAt(P.stopped) : null,
    chunks,
    trail,
    lost,
    counts: {
      sent,
      waiting: chunks.filter((c) => c === "waiting").length,
      lostMinutes,
    },
    visits: { client1: visit1, client2: visit2 },
    server: {
      client1: t >= T.visit1Received,
      /* The first version sends the visit again and it's saved twice; now the
         app checks what the server has before it sends */
      duplicate: first && t >= T.retry,
      checked: !first && t >= T.retry,
      client2: t >= T.visit2Received,
      routeShare,
      gapMinutes: gapKnown ? lostMinutes : 0,
    },
    times: { client1: clockAt(P.client1), client2: clockAt(P.client2) },
    summary:
      t >= T.summary
        ? {
            visits: first ? 3 : 2,
            duplicates: first ? 1 : 0,
            tasks: 3,
            route: routeShare,
          }
        : null,
  };
}

/* The narration line for this moment */
export function narrationKey(t: number) {
  if (t >= T.closed) return "closed";
  if (t >= T.visit2) return "client2";
  if (t >= T.restarted) return "restarted";
  if (t >= T.stopped) return "stopped";
  if (t >= T.retry) return "retry";
  if (t >= T.signalBack) return "signalBack";
  if (t >= T.signalLost) return "deadZone";
  if (t >= T.visit1) return "client1";
  return "start";
}

/* The area with no signal: around the route from Client 1 to where it returns */
export const DEAD_ZONE = (() => {
  const xs: number[] = [];
  const ys: number[] = [];
  for (let k = 0; k <= 20; k++) {
    const [x, y] = pointAt(P.client1 + ((P.signalBack - P.client1) * k) / 20);
    xs.push(x);
    ys.push(y);
  }
  const pad = 12;
  const x = Math.min(...xs) - pad;
  const y = Math.min(...ys) - pad;
  return {
    x,
    y,
    w: Math.max(...xs) - x + pad,
    h: Math.max(...ys) - y + pad,
  };
})();

export const PLACES = {
  home: ROUTE[0],
  client1: ROUTE[3],
  client2: ROUTE[8],
  end: ROUTE[ROUTE.length - 1],
};

/* Gaps in the map where the city blocks go: between the streets */
export const BLOCKS = (() => {
  const lines = [24, 92, 160, 228];
  const rows = [22, 92, 162, 232];
  const blocks: { x: number; y: number; w: number; h: number }[] = [];
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++)
      blocks.push({
        x: lines[i] + 8,
        y: rows[j] + 8,
        w: lines[i + 1] - lines[i] - 16,
        h: rows[j + 1] - rows[j] - 16,
      });
  return blocks;
})();
