"use client";

import { PencilSimple } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

/* The branch line, below 1180 px (DESIGN.md motion 5; decisions 39 and 55). The
   main lane sits on the datum line; the branch lane on the list's left edge.
   Geometry comes from each role's measured title, rebuilt whenever the list
   resizes. Drawing is
   scroll-driven in CSS (.jl-* in globals.css): a part draws as it passes 60%
   of the viewport height, so each part only needs its own y range. Without
   scroll-driven animation, or with reduced motion, the line is finished. */

const BEND = 28; /* height of a split or merge curve */
const LEAD = 20; /* a curve ends this far above the role it leads to */

type Geometry = {
  x0: number;
  x1: number;
  ys: number[];
  end: number;
  height: number;
};

/* A smooth S-bend from one lane to the other, ending at y */
function bend(from: number, to: number, y: number) {
  const top = y - BEND;
  return `C${from} ${top + BEND / 2} ${to} ${top + BEND / 2} ${to} ${y}`;
}

/* Scroll window for a part of the line, in px down the list */
const span = (y0: number, y1: number) =>
  ({ "--y0": `${y0}px`, "--y1": `${y1}px` }) as React.CSSProperties;

export function JourneyLine({
  lanes: stops,
  shape: { split, merge, products },
  className = "",
}: {
  /* The lanes with a node at each role, the last one being what's next */
  lanes: ("main" | "branch")[][];
  shape: { split: number; merge: number; products: number };
  className?: string;
}) {
  const svg = useRef<SVGSVGElement>(null);
  const [g, setG] = useState<Geometry | null>(null);

  useEffect(() => {
    const track = svg.current?.parentElement;
    const list = track?.querySelector("ol");
    if (!svg.current || !track || !list) return;

    const measure = () => {
      /* Leaving the page hides it, which can fire the observer once more after
         the drawing is gone */
      if (!svg.current) return;
      const origin = svg.current.getBoundingClientRect();
      const titles = [...list.querySelectorAll<HTMLElement>("[data-node]")];
      const ys = titles.map((title) => {
        const r = title.getBoundingClientRect();
        const firstLine = parseFloat(getComputedStyle(title).lineHeight) || 32;
        return Math.round(r.top - origin.top + firstLine / 2);
      });
      setG({
        x0: 0.5,
        x1: Math.round(list.getBoundingClientRect().left - origin.left) + 0.5,
        ys,
        end: ys[ys.length - 1] + BEND,
        height: track.getBoundingClientRect().height,
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const parts = (() => {
    if (!g) return null;
    const { x0, x1, ys } = g;
    const last = ys.length - 1;
    const splitAt = ys[split] - LEAD;
    const mergeAt = ys[merge] - LEAD;
    const productsAt = ys[products] - LEAD;
    return {
      early: { d: `M${x0} 0V${ys[merge]}`, from: 0, to: ys[merge] },
      frontend: {
        d: `M${x0} ${ys[merge]}V${ys[products]}`,
        from: ys[merge],
        to: ys[products],
      },
      backend: {
        d: `M${x0} ${splitAt - BEND}${bend(x0, x1, splitAt)}V${mergeAt - BEND}${bend(x1, x0, mergeAt)}`,
        from: splitAt - BEND,
        to: mergeAt,
      },
      products: {
        d: `M${x0} ${productsAt - BEND}${bend(x0, x1, productsAt)}V${ys[products]}`,
        from: productsAt - BEND,
        to: ys[products],
      },
      nextFrom: ys[products],
      next: `M${x0} ${ys[products]}V${g.end}M${x1} ${ys[products]}V${g.end}`,
      pencilEnd: ys[products],
      labels: [
        {
          text: "backend",
          x: x1 + 16,
          y: (ys[split] + ys[split + 1]) / 2,
          at: splitAt,
        },
        {
          text: "frontend",
          x: (x0 + x1) / 2,
          y: (ys[merge + 1] + ys[merge + 2]) / 2,
          at: ys[merge + 1],
        },
        {
          text: "products",
          x: x1 + 16,
          y: (ys[products] + ys[last]) / 2,
          at: ys[products],
        },
      ],
    };
  })();

  return (
    <>
      <svg
        ref={svg}
        aria-hidden="true"
        width={g ? g.x1 + 24 : 0}
        height={g?.height ?? 0}
        className={`pointer-events-none absolute top-0 left-[calc(var(--datum-x)-var(--page-gutter))] overflow-visible ${className}`}
      >
        {g && parts && (
          <>
            <g fill="none" className="stroke-pencil" strokeLinecap="round">
              <path
                d={parts.early.d}
                pathLength={1}
                strokeWidth={2}
                className="jl-draw"
                style={span(parts.early.from, parts.early.to)}
              />
              <path
                d={parts.backend.d}
                pathLength={1}
                strokeWidth={2}
                className="jl-draw"
                style={span(parts.backend.from, parts.backend.to)}
              />
              {/* Frontend thickens once the lines merge */}
              <path
                d={parts.frontend.d}
                pathLength={1}
                strokeWidth={3}
                className="jl-draw"
                style={span(parts.frontend.from, parts.frontend.to)}
              />
              <path
                d={parts.products.d}
                pathLength={1}
                strokeWidth={2}
                className="jl-draw"
                style={span(parts.products.from, parts.products.to)}
              />
              {/* What's next: dotted, not drawn yet */}
              <path
                d={parts.next}
                strokeWidth={2}
                strokeDasharray="0 6"
                className="jl-in"
                style={span(parts.nextFrom, parts.nextFrom + 40)}
              />
            </g>

            {parts.labels.map(({ text, x, y, at }) => (
              <text
                key={text}
                x={x}
                y={y}
                transform={`rotate(-90 ${x} ${y})`}
                textAnchor="middle"
                dominantBaseline="central"
                className="jl-in fill-ink-muted type-micro"
                style={span(at, at + 40)}
              >
                {text}
              </text>
            ))}

            {stops.map((lanes, i) =>
              lanes.map((lane) => {
                const next = i === stops.length - 1;
                return (
                  <circle
                    key={`${i}-${lane}`}
                    cx={lane === "main" ? g.x0 : g.x1}
                    cy={g.ys[i]}
                    r={5}
                    strokeWidth={2}
                    strokeDasharray={next ? "2 2.2" : undefined}
                    className={`stroke-pencil ${next ? "fill-paper" : "jl-node"}`}
                    style={span(g.ys[i], g.ys[i] + 12)}
                  />
                );
              }),
            )}
          </>
        )}
      </svg>

      {g && (
        <span
          aria-hidden="true"
          className={`jl-pencil pointer-events-none absolute -top-4 left-[calc(var(--datum-x)-var(--page-gutter))] text-pencil ${className}`}
          style={
            { "--end": `${parts?.pencilEnd ?? 0}px` } as React.CSSProperties
          }
        >
          <PencilSimple size={16} weight="fill" />
        </span>
      )}
    </>
  );
}
