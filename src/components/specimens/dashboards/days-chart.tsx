"use client";

import { useState } from "react";
import { daily, type Stage } from "@/components/specimens/dashboards/layout";
import { rupees } from "@/components/specimens/dashboards/model";
import {
  DASHBOARDS_COPY as COPY,
  DAYS,
  isWeekend,
} from "@/content/specimens/dashboards";

const BEST = DAYS.reduce(
  (best, day, i) => (day.netRevenue > DAYS[best].netRevenue ? i : best),
  0,
);
/* Days named on the axis */
const NAMED = [1, 8, 15, 22, 29];

/* Leadership's August: a bar for each day on the line (weekends in outline),
   the average day across them, and the best day named. Point at a day, or use the arrow keys, to read
   it. `closed` brings the bars together into one block (deals-stage.tsx). */
export function DaysChart({
  stage,
  x,
  y,
  days,
  closed,
  shown,
  live,
}: {
  stage: Stage;
  x: (px: number) => string;
  y: (px: number) => string;
  days: number | null;
  closed: boolean;
  shown: boolean;
  /* The chart is ready to read */
  live: boolean;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const { bars, slices, slot, average } = daily(DAYS, stage);
  const drawn = days ?? 0;
  const complete = drawn === DAYS.length;
  const marked = picked ?? BEST;
  const describe = (i: number) =>
    COPY.days.value(rupees(DAYS[i].netRevenue), DAYS[i].policies);

  const pick = (event: React.PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const at = ((event.clientX - box.left) / box.width) * DAYS.length;
    setPicked(Math.min(DAYS.length - 1, Math.max(0, Math.floor(at))));
  };
  const onKeyDown = (event: React.KeyboardEvent) => {
    const next = {
      ArrowLeft: marked - 1,
      ArrowDown: marked - 1,
      ArrowRight: marked + 1,
      ArrowUp: marked + 1,
      Home: 0,
      End: DAYS.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setPicked(Math.min(DAYS.length - 1, Math.max(0, next)));
  };

  return (
    <>
      <div aria-hidden="true" className={shown ? "" : "invisible"}>
        {bars.map((bar, i) => {
          const on = i < drawn;
          const box = closed
            ? slices[i]
            : on
              ? bar
              : { ...bar, y: stage.line, h: 0 };
          return (
            <span
              key={i}
              className={`flow-day absolute top-0 left-0 ${
                live && complete && i === picked
                  ? "bg-pencil"
                  : !closed && isWeekend(i + 1)
                    ? "bg-raised shadow-[inset_0_0_0_1.5px_var(--color-ink-muted)]"
                    : "bg-ink-muted"
              }`}
              style={{
                translate: `${x(box.x)} ${y(box.y)}`,
                /* Slices overlap by a pixel, so the block shows no seams */
                width: closed ? `calc(${x(box.w)} + 1px)` : x(box.w),
                height: y(box.h),
                borderRadius: closed ? 0 : "2px 2px 0 0",
              }}
            />
          );
        })}
      </div>

      {live && (
        <div className="type-micro">
          <span
            className="absolute inset-x-0 border-t border-ink-faint"
            style={{ top: y(stage.line) }}
          />
          {NAMED.map((day) => (
            <span
              key={day}
              aria-hidden="true"
              className="absolute -translate-x-1/2 pt-1 text-ink-muted"
              style={{ left: x(slot * (day - 0.5)), top: y(stage.line) }}
            >
              {day}
            </span>
          ))}
          <p
            className="absolute inset-x-0 flex flex-wrap items-center gap-x-4 text-ink-muted"
            style={{ top: `calc(${y(stage.line)} + 24px)` }}
          >
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="w-4 border-t-2 border-dotted border-ink"
              />
              {COPY.days.average(rupees(average.value))}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="size-2.5 shadow-[inset_0_0_0_1.5px_var(--color-ink-muted)]"
              />
              {COPY.days.weekend}
            </span>
          </p>

          {complete && (
            <>
              <span
                className="flow-in pointer-events-none absolute inset-x-0 z-1 border-t-2 border-dotted border-ink bg-raised shadow-[0_0_0_1px_var(--color-raised)]"
                style={{ top: y(average.y) }}
              />
              {/* The best day is named until another one is picked */}
              <p
                className={`pointer-events-none absolute z-3 w-44 -translate-x-1/2 text-center ${
                  picked === null
                    ? "flow-in"
                    : "rounded-md border border-pencil bg-raised px-2 py-0.5"
                }`}
                style={{
                  left: Math.min(
                    stage.width - 88,
                    Math.max(88, bars[marked].x + bars[marked].w / 2),
                  ),
                  top: Math.max(0, bars[marked].y - 40),
                }}
              >
                {picked === null && `${COPY.days.best}: `}
                {COPY.days.name(marked + 1)}
                <span className="block text-ink-muted">{describe(marked)}</span>
              </p>
              <div
                role="slider"
                tabIndex={0}
                aria-label={COPY.days.label}
                aria-valuemin={1}
                aria-valuemax={DAYS.length}
                aria-valuenow={marked + 1}
                aria-valuetext={`${COPY.days.name(marked + 1)}: ${describe(marked)}`}
                onPointerMove={pick}
                onPointerDown={pick}
                onPointerLeave={(event) =>
                  event.pointerType === "mouse" && setPicked(null)
                }
                onBlur={() => setPicked(null)}
                onKeyDown={onKeyDown}
                className="absolute inset-x-0 top-0 z-2 touch-pan-y rounded-md"
                style={{ height: y(stage.line) }}
              />
            </>
          )}
        </div>
      )}
    </>
  );
}
