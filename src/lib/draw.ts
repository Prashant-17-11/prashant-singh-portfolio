/*
  Drawing helpers for the drafting moments (DESIGN.md, motion). The pencil moves
  at --pencil-speed; strokes that belong together are drawn as one continuous
  run, eased only at its start and end. Every helper stops at once when its job
  is cancelled, so a click or a resize can finish a drawing immediately.
*/

export type Job = { cancelled: boolean };
export type Box = { x: number; y: number; w: number; h: number };

function cssNumber(name: string, fallback: number) {
  const value = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue(name),
  );
  return Number.isFinite(value) ? value : fallback;
}

/* Duration tokens hold milliseconds ("600ms"), the pencil speed px per ms. */
export const durationMs = (token: string) => cssNumber(token, 0);
const pencilSpeed = () => cssNumber("--pencil-speed", 0.4);

/* The ease-in-out token's shape, for strokes animated frame by frame. */
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function boxIn(el: Element, container: Element): Box {
  const r = el.getBoundingClientRect();
  const c = container.getBoundingClientRect();
  return { x: r.left - c.left, y: r.top - c.top, w: r.width, h: r.height };
}

/* The pencil glyph's tip sits at its bottom left (2, 14) in a 16px box. */
export function placePencil(
  pencil: HTMLElement | SVGElement,
  x: number,
  y: number,
) {
  pencil.style.transform = `translate(${x - 2}px, ${y - 14}px)`;
}

function run(ms: number, step: (eased: number) => void, job: Job) {
  return new Promise<void>((done) => {
    if (job.cancelled) return done();
    const start = performance.now();
    const frame = (now: number) => {
      if (job.cancelled) return done();
      const t = Math.min(1, (now - start) / ms);
      step(easeInOut(t));
      if (t < 1) requestAnimationFrame(frame);
      else done();
    };
    requestAnimationFrame(frame);
  });
}

export function wait(ms: number, job: Job) {
  return new Promise<void>((done) => {
    if (job.cancelled) return done();
    setTimeout(done, ms);
  });
}

/* Draws several strokes as one run at the pencil's speed, the pencil on the
   tip. A duration replaces the speed where DESIGN.md sets one (plate frames
   draw in 1.2 s whatever their size). */
export function traceChain(
  paths: SVGGeometryElement[],
  job: Job,
  pencil?: HTMLElement | SVGElement,
  ms?: number,
) {
  const lengths = paths.map((path) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
    path.style.opacity = "1";
    return length;
  });
  const total = lengths.reduce((a, b) => a + b, 0);
  if (pencil) pencil.style.opacity = "1";

  return run(
    ms ?? total / pencilSpeed(),
    (eased) => {
      let remaining = total * eased;
      paths.forEach((path, i) => {
        const drawn = Math.max(0, Math.min(lengths[i], remaining));
        path.style.strokeDashoffset = `${lengths[i] - drawn}`;
        if (pencil && remaining >= 0 && remaining <= lengths[i]) {
          const point = path.getPointAtLength(drawn);
          placePencil(pencil, point.x, point.y);
        }
        remaining -= lengths[i];
      });
    },
    job,
  );
}

/* Reveals an element left to right, the pencil riding its bottom edge. */
export function wipe(
  el: HTMLElement,
  box: Box,
  ms: number,
  job: Job,
  pencil?: HTMLElement | SVGElement,
) {
  if (pencil) pencil.style.opacity = "1";
  return run(
    ms,
    (eased) => {
      el.style.clipPath = `inset(0 ${100 - eased * 100}% 0 0)`;
      if (pencil) placePencil(pencil, box.x + box.w * eased, box.y + box.h);
    },
    job,
  );
}

export function fade(els: Element[], to: 0 | 1, ms: number) {
  els.forEach((el) =>
    el.animate([{ opacity: to ? 0 : 1 }, { opacity: to }], {
      duration: ms,
      easing: "cubic-bezier(0.23, 1, 0.32, 1)",
      fill: "forwards",
    }),
  );
}

/* Resolves once someone can see the page: the tab is visible and the font has
   loaded (waiting at most a second for it). */
export function whenReadyToDraw() {
  const visible =
    document.visibilityState === "visible"
      ? Promise.resolve()
      : new Promise<void>((done) => {
          const onChange = () => {
            if (document.visibilityState !== "visible") return;
            document.removeEventListener("visibilitychange", onChange);
            done();
          };
          document.addEventListener("visibilitychange", onChange);
        });
  const font = Promise.race([
    document.fonts.ready,
    new Promise((done) => setTimeout(done, 1000)),
  ]);
  return Promise.all([visible, font]);
}
