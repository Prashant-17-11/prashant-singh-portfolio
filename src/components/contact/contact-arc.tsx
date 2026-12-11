"use client";

import { useEffect, useRef } from "react";
import { CONTACT } from "@/content/site";
import { prefersReducedMotion } from "@/lib/draw";

/* Four ways to get in touch, set out on a drafted arc beside the contact
   text (decision 41). As the arc scrolls into view it is drafted like the
   rest of the page: construction lines first, then each stamp's circle traced
   in pencil and inked, then its icon drawn stroke by stroke. It plays once,
   in time (not tied to scroll: the section is too short and too near the end
   of the page), when most of the arc is on screen. Timings are story units
   0–100 (.ca-* in globals.css). Finished as rendered: no JavaScript, reduced
   motion, or already on screen when the page loads. The stamps are real links: they float gently,
   grow a little on hover or focus, and open email, LinkedIn, GitHub or the
   résumé.
   The drawing is hidden from assistive tech; the links aren't. */

const VIEW = { w: 360, h: 230 };
const CENTRE = { x: 180, y: 210 };
const RADIUS = 150;
const STAMP = 64; /* px; icons are drawn on this 64-unit square */

/* Icons as strokes, so they can be drawn in. Centred on 32, 32. */
const ICONS = {
  email: [
    "M22 23h20a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H22a2 2 0 0 1-2-2V25a2 2 0 0 1 2-2z",
    "M20.5 24.5 32 33l11.5-8.5",
  ],
  linkedin: [
    "M24 21h16a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H24a3 3 0 0 1-3-3V24a3 3 0 0 1 3-3z",
    "M27 27.4v.1",
    "M27 31v7.5",
    "M31.5 38.5v-7.5m0 3.5c0-2.2 1.5-3.6 3.5-3.6s3.5 1.4 3.5 3.6v4",
  ],
  /* GitHub as code brackets: the profile is where the code lives */
  github: [
    "M27 25.5 20.5 32l6.5 6.5",
    "M37 25.5 43.5 32 37 38.5",
    "M34.5 22.5 29.5 41.5",
  ],
  resume: [
    "M24 20h11l6 6v18a1 1 0 0 1-1 1H24a1 1 0 0 1-1-1V21a1 1 0 0 1 1-1z",
    "M35 20v6h6",
    "M27 32h10M27 36h10M27 40h6",
  ],
};

/* Along the arch, left to right */
const STAMPS = [
  {
    label: "Email",
    name: "Email me",
    href: `mailto:${CONTACT.email}`,
    icon: ICONS.email,
    angle: 165,
  },
  {
    label: "LinkedIn",
    name: "LinkedIn (opens in a new tab)",
    href: CONTACT.linkedin,
    icon: ICONS.linkedin,
    angle: 115,
    external: true,
  },
  {
    label: "GitHub",
    name: "GitHub (opens in a new tab)",
    href: CONTACT.github,
    icon: ICONS.github,
    angle: 65,
    external: true,
  },
  {
    label: "Résumé",
    name: "Résumé (opens in a new tab)",
    href: CONTACT.resume,
    icon: ICONS.resume,
    angle: 15,
    external: true,
  },
].map((stamp) => {
  const radians = (stamp.angle * Math.PI) / 180;
  /* Drafted top down, as they come into view: the top two (left first),
     then the outer two (left first) */
  const turn = [115, 65, 165, 15].indexOf(stamp.angle);
  const start = 22 + turn * 18;
  return {
    ...stamp,
    x: CENTRE.x + RADIUS * Math.cos(radians),
    y: CENTRE.y - RADIUS * Math.sin(radians),
    /* Trace the circle, ink it, then draw the icon */
    trace: [start, start + 10],
    ink: [start + 9, start + 13],
    draw: [start + 12, start + 26],
  };
});

/* An element's scroll window(s), story units 0–100 */
const at = (...w: number[]) =>
  Object.fromEntries(
    w.map((v, i) => [`--${"abcd"[i]}`, v]),
  ) as React.CSSProperties;

const pct = (value: number, of: number) => `${(value / of) * 100}%`;

/* Hide the drawing until most of it is on screen, then play it once */
function useDraftOnView() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) return;

    el.dataset.draft = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.draft = "play";
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

export function ContactArc() {
  const ref = useDraftOnView();
  const { x, y } = CENTRE;
  return (
    <nav
      ref={ref}
      aria-label="Contact links"
      className="contact-arc relative w-full max-w-90"
    >
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
        className="h-auto w-full overflow-visible"
        fill="none"
      >
        {/* Construction: the arc, a little past each stamp, then the radii */}
        <path
          d={`M${x - RADIUS - 6} ${y}A${RADIUS + 6} ${RADIUS + 6} 0 0 1 ${x + RADIUS + 6} ${y}`}
          className="ca-in stroke-construction"
          strokeDasharray="4 5"
          style={at(0, 14)}
        />
        {STAMPS.map((stamp, i) => (
          <path
            key={stamp.label}
            d={`M${x} ${y}L${stamp.x} ${stamp.y}`}
            className="ca-in stroke-construction"
            strokeDasharray="2 4"
            style={at(8 + i * 3, 16 + i * 3)}
          />
        ))}
        <path
          d={`M${x - 7} ${y}h14M${x} ${y - 7}v14`}
          className="ca-in stroke-pencil"
          style={at(4, 10)}
        />
        <text
          x={x + 6}
          y={y - 56}
          className="ca-in fill-pencil type-micro"
          style={at(12, 18)}
        >
          R{RADIUS}
        </text>
      </svg>

      {STAMPS.map(
        (
          { label, name, href, icon, external, x: sx, y: sy, trace, ink, draw },
          i,
        ) => (
          <a
            key={label}
            href={href}
            aria-label={name}
            {...(external ? { target: "_blank", rel: "noopener" } : {})}
            className="contact-stamp group absolute flex -translate-1/2 flex-col items-center gap-2 rounded-full"
            style={
              {
                left: pct(sx, VIEW.w),
                top: pct(sy, VIEW.h),
                "--i": i,
              } as React.CSSProperties
            }
          >
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${STAMP} ${STAMP}`}
              width={STAMP}
              height={STAMP}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="overflow-visible transition-[scale] duration-(--duration-fast) ease-out group-hover:scale-110 group-focus-visible:scale-110 group-active:scale-97"
            >
              {/* Traced in pencil first, then inked over */}
              <circle
                cx={32}
                cy={32}
                r={31}
                pathLength={1}
                className="ca-draw stroke-construction"
                style={at(...trace)}
              />
              <circle
                cx={32}
                cy={32}
                r={31}
                strokeWidth={2}
                className="ca-in fill-raised stroke-ink transition-[fill] duration-(--duration-fast) ease-out group-hover:fill-pencil-soft"
                style={at(...ink)}
              />
              {icon.map((d, j) => (
                <path
                  key={d}
                  d={d}
                  pathLength={1}
                  strokeWidth={1.75}
                  className="ca-draw stroke-ink"
                  style={at(
                    draw[0] + (j * (draw[1] - draw[0])) / icon.length,
                    draw[0] + ((j + 1) * (draw[1] - draw[0])) / icon.length,
                  )}
                />
              ))}
            </svg>
            <span
              className="ca-in rounded-sm bg-paper px-1 type-micro text-ink-muted group-hover:text-ink"
              style={at(...ink)}
            >
              {label}
            </span>
          </a>
        ),
      )}
    </nav>
  );
}
