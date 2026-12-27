"use client";

import { useLayoutEffect, useRef } from "react";
import type { State } from "@/components/specimens/swa/model";
import { SWA_COPY as COPY } from "@/content/specimens/swa";
import { prefersReducedMotion } from "@/lib/draw";

/* What moves between the phone and the sheet: an entry on its way out, or
   the changed cell on its way back. The pencil line shows there is nothing
   between them. Decoration only: the phone says the same in words. */
export function SwaTravel({ state }: { state: State }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const chip = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  const change = state.waiting.at(-1);
  const out = state.phase === "sending";
  const touchedRow = state.rows.find((row) => row.id === state.touched);
  const text = out
    ? change?.kind === "add"
      ? `₹${change.entry.amount.toLocaleString("en-IN")}`
      : ""
    : (touchedRow?.amount ??
      state.columns.find((column) => column.key === state.touched)?.name ??
      "");
  const trip =
    state.phase === "idle" || !text
      ? ""
      : `${state.phase} ${state.touched} ${text} ${state.logged} ${state.columns.findIndex((c) => c.key === "amount")}`;

  useLayoutEffect(() => {
    const box = wrapper.current;
    const stage = box?.parentElement;
    if (!trip || !box || !stage || prefersReducedMotion()) return;
    const find = (selector: string) =>
      stage.querySelector<HTMLElement>(selector);
    const sync = find("[data-sync]");
    const phone = out ? (find("[data-newest]") ?? sync) : sync;
    const sheet = out
      ? (find("[data-next-row]") ?? find("tbody tr:last-child"))
      : find("[data-touched]");
    if (!phone || !sheet || !path.current || !chip.current || !label.current)
      return;

    const origin = stage.getBoundingClientRect();
    const p = phone.getBoundingClientRect();
    const s = sheet.getBoundingClientRect();
    /* Side by side, or the sheet under the phone */
    const beside = s.left > p.right;
    /* On a short phone the newest entry can be cut off: stay on its screen */
    const screen = find("[data-phone]")!.getBoundingClientRect();
    const phoneEnd = {
      x: (beside ? p.right - 8 : p.left + p.width * 0.7) - origin.left,
      y: Math.min(p.top + p.height / 2, screen.bottom - 28) - origin.top,
    };
    const sheetEnd = {
      x:
        (beside
          ? s.left + (out ? 20 : 8)
          : s.left + Math.min(s.width * 0.5, 160)) - origin.left,
      y: s.top + s.height / 2 - origin.top,
    };
    const [a, b] = out ? [phoneEnd, sheetEnd] : [sheetEnd, phoneEnd];
    const bend = beside
      ? { x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - 88 }
      : { x: Math.max(a.x, b.x) + 48, y: (a.y + b.y) / 2 };
    const at = (u: number) => ({
      x: (1 - u) ** 2 * a.x + 2 * u * (1 - u) * bend.x + u * u * b.x,
      y: (1 - u) ** 2 * a.y + 2 * u * (1 - u) * bend.y + u * u * b.y,
    });

    path.current.setAttribute(
      "d",
      `M${a.x} ${a.y}Q${bend.x} ${bend.y} ${b.x} ${b.y}`,
    );
    const steps = Array.from({ length: 13 }, (_, i) => at(i / 12));
    const middle = at(0.5);
    /* Clear of the chip: above the line, or to its left when stacked */
    label.current.style.left = `${middle.x - (beside ? 0 : 88)}px`;
    label.current.style.top = `${middle.y - (beside ? 36 : 0)}px`;
    /* On phones, on one line in the space above the sheet, clear of its title
       and of the narration */
    const phoneWide = window.matchMedia("(width < 48rem)").matches;
    label.current.style.whiteSpace = phoneWide ? "nowrap" : "";
    if (phoneWide) {
      const card = sheet.closest("[data-device]")!.getBoundingClientRect();
      label.current.style.left = `${card.left - origin.left + label.current.offsetWidth / 2}px`;
      label.current.style.top = `${card.top - origin.top - label.current.offsetHeight / 2 - 6}px`;
    }

    const animations = [
      path.current.animate(
        [
          { strokeDashoffset: 1, opacity: 1 },
          { strokeDashoffset: 0, opacity: 1, offset: 0.4 },
          { strokeDashoffset: 0, opacity: 1, offset: 0.85 },
          { strokeDashoffset: 0, opacity: 0 },
        ],
        { duration: 2000, easing: "ease-out" },
      ),
      chip.current.animate(
        steps.map(({ x, y }, i) => ({
          transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
          opacity: i === 0 || i === steps.length - 1 ? 0 : 1,
        })),
        {
          delay: 400,
          duration: 1300,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
        },
      ),
      ...(out
        ? [
            label.current.animate(
              [
                { opacity: 0 },
                { opacity: 1, offset: 0.2 },
                { opacity: 1, offset: 0.85 },
                { opacity: 0 },
              ],
              { duration: 2100 },
            ),
          ]
        : []),
    ];
    return () => animations.forEach((animation) => animation.cancel());
  }, [trip, out]);

  return (
    <div
      ref={wrapper}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10"
    >
      <svg className="absolute inset-0 size-full overflow-visible">
        <path
          ref={path}
          pathLength={1}
          strokeDasharray={1}
          className="fill-none stroke-pencil opacity-0"
          strokeWidth={1.5}
          strokeLinecap="round"
        />
      </svg>
      <span
        ref={label}
        className="absolute -translate-1/2 rounded-lg bg-pencil-soft px-2.5 py-1 text-center type-micro whitespace-pre text-pencil opacity-0"
      >
        {COPY.direct}
      </span>
      <span
        ref={chip}
        className="absolute top-0 left-0 rounded-md bg-pencil px-2 py-0.5 type-micro whitespace-nowrap text-paper opacity-0"
      >
        {text}
      </span>
    </div>
  );
}
