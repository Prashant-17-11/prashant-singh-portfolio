"use client";

import { Check, EnvelopeSimple, PencilSimple } from "@phosphor-icons/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { TextLink } from "@/components/text-link";
import {
  boxIn,
  durationMs,
  fade,
  prefersReducedMotion,
  traceChain,
  wait,
  whenReadyToDraw,
  wipe,
  type Job,
} from "@/lib/draw";

type Geometry = { x: number; y: number; w: number; h: number };

/* Plays once per full page load: a client-side visit back to the home page
   finds this already true and shows the finished drawing (DESIGN.md, motion). */
let playedThisLoad = false;

/* The drawing is in px, and so is the room kept for it (pt, pl on the wrapper) */
const EXTEND = 16; /* construction lines run past the corners */
const DIM_GAP = 24; /* the height dimension sits this far left of the button */

function roundRect({ x, y, w, h }: Geometry, r = 8) {
  const [l, t, rt, b] = [x + 0.75, y + 0.75, x + w - 0.75, y + h - 0.75];
  return `M${l + r} ${t}H${rt - r}A${r} ${r} 0 0 1 ${rt} ${t + r}V${b - r}A${r} ${r} 0 0 1 ${rt - r} ${b}H${l + r}A${r} ${r} 0 0 1 ${l} ${b - r}V${t + r}A${r} ${r} 0 0 1 ${l + r} ${t}Z`;
}

/* Clockwise around the button, each line running past its corners */
function constructionLines({ x, y, w, h }: Geometry) {
  return [
    `M${x - EXTEND} ${y}H${x + w + EXTEND}`,
    `M${x + w} ${y - EXTEND}V${y + h + EXTEND}`,
    `M${x + w + EXTEND} ${y + h}H${x - EXTEND}`,
    `M${x} ${y + h + EXTEND}V${y - EXTEND}`,
  ];
}

function heightDimension({ x, y, h }: Geometry) {
  const d = x - DIM_GAP;
  return `M${x - 4} ${y}H${d - 6}M${x - 4} ${y + h}H${d - 6}M${d} ${y}V${y + h}M${d - 3} ${y + 3}L${d + 3} ${y - 3}M${d - 3} ${y + h + 3}L${d + 3} ${y + h - 3}`;
}

function radiusLeader({ x, y }: Geometry) {
  return `M${x + 2.5} ${y + 2.5}L${x - 12} ${y - 12}H${x - 28}`;
}

/* Copying was blocked, so the address is selected instead. Touch devices have
   no copy shortcut: their own Copy menu works on the selection. */
function selectedMessage() {
  if (window.matchMedia("(pointer: coarse)").matches) return "Address selected";
  return /Mac/.test(navigator.userAgent)
    ? "Press ⌘C to copy"
    : "Press Ctrl+C to copy";
}

export function EmailDraft({
  email,
  resume,
  notes,
}: {
  email: string;
  resume: string;
  notes: readonly string[];
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const ink = useRef<HTMLSpanElement>(null);
  const address = useRef<HTMLSpanElement>(null);
  const pencil = useRef<HTMLSpanElement>(null);
  const construction = useRef<(SVGPathElement | null)[]>([]);
  const outline = useRef<SVGPathElement>(null);
  const dimensions = useRef<(SVGPathElement | null)[]>([]);
  const dimensionLabels = useRef<(SVGTextElement | null)[]>([]);
  const job = useRef<Job>({ cancelled: false });

  const [geometry, setGeometry] = useState<Geometry | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  /* Finish at once: end any drawing and clear every inline drawing style */
  const settle = useCallback(() => {
    job.current.cancelled = true;
    playedThisLoad = true;
    if (pencil.current) pencil.current.style.opacity = "0";
    ink.current?.style.removeProperty("clip-path");
    button.current?.removeAttribute("data-ink");
    [
      ...construction.current,
      outline.current,
      ...dimensions.current,
      ...dimensionLabels.current,
    ].forEach((el) => {
      if (!el) return;
      el.getAnimations().forEach((animation) => animation.cancel());
      el.removeAttribute("style");
    });
    delete document.documentElement.dataset.hero;
  }, []);

  /* Measure the button (and re-measure when it changes size). A resize while
     drawing finishes the drawing rather than redrawing it. */
  useEffect(() => {
    const container = wrap.current;
    const target = button.current;
    if (!container || !target) return;
    let first = true;
    const observer = new ResizeObserver(() => {
      setGeometry(boxIn(target, container));
      if (!first && document.documentElement.dataset.hero) settle();
      first = false;
    });
    observer.observe(container);
    observer.observe(target);
    return () => observer.disconnect();
  }, [settle]);

  const measured = geometry !== null;

  /* The drawing (DESIGN.md, motion 1) */
  useEffect(() => {
    if (!measured) return;
    const root = document.documentElement;
    const current = job.current;
    if (
      root.dataset.hero !== "draft" ||
      playedThisLoad ||
      prefersReducedMotion()
    ) {
      settle();
      return;
    }
    /* Takes over from the head script's 3 s fallback (layout.tsx) */
    root.dataset.hero = "ready";

    void (async () => {
      await whenReadyToDraw();
      const container = wrap.current;
      const pen = pencil.current;
      const shape = outline.current;
      const label = ink.current;
      if (current.cancelled || !container || !pen || !shape || !label) return;

      const onScreen = container.getBoundingClientRect();
      if (onScreen.bottom < 0 || onScreen.top > window.innerHeight)
        return settle();

      root.dataset.hero = "go";
      const lines = construction.current.filter(
        (el): el is SVGPathElement => !!el,
      );
      await wait(300, current);
      await traceChain([...lines, shape], current, pen);
      if (current.cancelled) return;

      button.current?.setAttribute("data-ink", "filled");
      await wait(350, current);
      await wipe(label, boxIn(label, container), 600, current, pen);
      if (current.cancelled) return;

      pen.style.opacity = "0";
      fade([...lines, shape], 0, durationMs("--duration-narrative"));
      await wait(250, current);
      for (let i = 0; i < dimensions.current.length; i++) {
        const dimension = dimensions.current[i];
        const text = dimensionLabels.current[i];
        if (dimension) await traceChain([dimension], current);
        if (text) fade([text], 1, 300);
      }
      await wait(300, current);
      if (!current.cancelled) settle();
    })();

    return () => {
      current.cancelled = true;
      playedThisLoad = true;
      delete root.dataset.hero;
    };
  }, [measured, settle]);

  /* Copy states (DESIGN.md section 8) */
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(
      () => setStatus(null),
      status === "Copied" ? 2000 : 4000,
    );
    return () => clearTimeout(timer);
  }, [status]);

  async function copyAddress() {
    settle();
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      if (address.current) {
        const range = document.createRange();
        range.selectNodeContents(address.current);
        window.getSelection()?.removeAllRanges();
        window.getSelection()?.addRange(range);
      }
      setStatus(selectedMessage());
    }
  }

  const g = geometry;
  const at = email.indexOf("@") + 1;

  return (
    <div
      ref={wrap}
      className="relative justify-self-start pt-[32px] pl-[48px] no-js:p-0"
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full overflow-visible"
      >
        {g && (
          <>
            {constructionLines(g).map((d, i) => (
              <path
                key={i}
                ref={(el) => {
                  construction.current[i] = el;
                }}
                d={d}
                className="draft-construction"
              />
            ))}
            <path ref={outline} d={roundRect(g)} className="draft-outline" />
            <path
              ref={(el) => {
                dimensions.current[0] = el;
              }}
              d={heightDimension(g)}
              className="draft-dimension"
            />
            <path
              ref={(el) => {
                dimensions.current[1] = el;
              }}
              d={radiusLeader(g)}
              className="draft-dimension"
            />
            <text
              ref={(el) => {
                dimensionLabels.current[0] = el;
              }}
              x={g.x - DIM_GAP - 10}
              y={g.y + g.h / 2 + 4}
              textAnchor="end"
              className="draft-dimension-label"
            >
              44
            </text>
            <text
              ref={(el) => {
                dimensionLabels.current[1] = el;
              }}
              x={g.x - 32}
              y={g.y - 8}
              textAnchor="end"
              className="draft-dimension-label"
            >
              R8
            </text>
          </>
        )}
      </svg>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          ref={button}
          type="button"
          onClick={copyAddress}
          className="needs-js button-primary hero-button"
        >
          <span
            ref={ink}
            className="hero-button-ink inline-flex items-center gap-2"
          >
            {status === "Copied" ? (
              <Check aria-hidden="true" size={16} weight="bold" />
            ) : (
              <EnvelopeSimple aria-hidden="true" size={16} />
            )}
            {status ?? "Email me"}
          </span>
        </button>
        <TextLink href={resume} external>
          View résumé
        </TextLink>
      </div>

      {/* The link is 24 px tall for touch, without moving the line */}
      <p className="mt-3 flex flex-wrap items-baseline gap-x-3 type-annotation text-ink-muted [&>a]:-my-0.5 [&>a]:py-0.5">
        {/* On phones the address may break, after the @ if that's enough; it
            still copies as one word */}
        <span className="min-w-0 max-sm:wrap-anywhere sm:whitespace-nowrap">
          <span ref={address}>
            {email.slice(0, at)}
            <wbr className="sm:hidden" />
            {email.slice(at)}
          </span>
          <span
            aria-hidden="true"
            className="needs-js hero-callout ml-2 pin align-middle"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            2
          </span>
        </span>
        <TextLink href={`mailto:${email}`}>Open mail app</TextLink>
      </p>

      {/* Pins on the drawing: 1 on the button, 3 on the height dimension.
          Pin 2 sits in the text flow after the address, so it never covers the link. */}
      {g &&
        (
          [
            [1, g.x + g.w, g.y],
            [3, g.x - DIM_GAP, g.y + g.h + 16],
          ] as const
        ).map(([n, left, top]) => (
          <span
            key={n}
            aria-hidden="true"
            className="hero-pin absolute pin"
            style={{ left, top, "--i": n - 1 } as React.CSSProperties}
          >
            {n}
          </span>
        ))}

      <ol
        aria-label="Notes on the email button"
        className="needs-js mt-8 grid max-w-80 gap-3 type-annotation text-ink-muted"
      >
        {notes.map((note, i) => (
          <li
            key={note}
            className="hero-callout grid grid-cols-[1.25rem_1fr] items-start gap-2"
            style={{ "--i": i } as React.CSSProperties}
          >
            <span aria-hidden="true" className="pin">
              {i + 1}
            </span>
            <span>{note}</span>
          </li>
        ))}
      </ol>

      <span ref={pencil} aria-hidden="true" className="draft-pencil">
        <PencilSimple size={16} weight="fill" />
      </span>
      <span role="status" className="sr-only">
        {status ?? ""}
      </span>
    </div>
  );
}
