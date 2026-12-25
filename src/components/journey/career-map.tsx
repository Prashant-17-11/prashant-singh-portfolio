"use client";

import { ArrowLeft, ArrowRight, CaretDown } from "@phosphor-icons/react";
import { useState } from "react";
import { JourneyLine } from "@/components/journey/journey-line";
import { TextLink } from "@/components/text-link";
import {
  MAP_COPY as COPY,
  NEXT,
  NOW,
  PRESENT,
  ROLES,
  ROLE_SHAPE,
  type Role,
  type Row,
} from "@/content/journey";
import { PROJECTS } from "@/content/work";
import { useDraftOnView } from "@/lib/use-draft-on-view";
import { useHydrated } from "@/lib/use-hydrated";

/*
  How I got here, by role, on one map drawn to scale: every month is the same
  width, so a bar is as long as the time it stands for. The datum line in the
  page margin turns into the time axis. Choosing a bar shows its story under
  the map. Below 1180 px the line stays vertical and each role opens in place.
*/

const VIEW = { w: 1104, h: 280 };
const x = (month: number) => 14 + (month + 1) * 14;
const AXIS = 28;
const BAR = 36;
const TOP: Record<Row, number> = {
  degree: 58,
  college: 100,
  work: 164,
  own: 228,
};
const YEARS = [2021, 2022, 2023, 2024, 2025, 2026];
const LAST = ROLES.length - 1;

/* The drawing's order, in ms: the pencil draws the axis, and each bar follows
   as it passes */
const START = 500;
const DRAW = 2600;
const reach = (month: number) =>
  START + ((x(month) - x(-1)) / (x(NOW) - x(-1))) * DRAW;
const timing = (at: number, length = 0) =>
  ({ "--at": `${at}ms`, "--for": `${length}ms` }) as React.CSSProperties;

const pct = (value: number, of: number) => `${(value / of) * 100}%`;
/* A bar's box: a small gap keeps neighbours apart */
const box = (from: number, to: number, row: Row): React.CSSProperties => ({
  ...timing(reach(from), reach(to) - reach(from)),
  left: pct(x(from), VIEW.w),
  width: `calc(${pct(x(to) - x(from), VIEW.w)} - 3px)`,
  top: pct(TOP[row], VIEW.h),
  height: pct(BAR, VIEW.h),
});

export function CareerMap() {
  const [current, setCurrent] = useState(PRESENT);
  const [picked, setPicked] = useState(false);
  /* Small screens: any number of roles can be open */
  const [open, setOpen] = useState<number[]>([PRESENT]);
  const map = useDraftOnView<HTMLDivElement>();
  const hydrated = useHydrated();

  const role = ROLES[current];
  const pick = (i: number) => {
    setCurrent(i);
    setPicked(true);
  };
  const toggle = (i: number) =>
    setOpen((all) =>
      all.includes(i) ? all.filter((n) => n !== i) : [...all, i],
    );

  return (
    <section id="journey" aria-labelledby="journey-heading" className="py-12">
      <div className="flex items-center justify-between gap-4">
        <h2 id="journey-heading" className="type-heading-2">
          How I got here
        </h2>
        {/* One pair for all roles, so focus stays put. At an end the button
            stays focusable, and does nothing. */}
        <div className="needs-js flex gap-2 max-xl:hidden">
          <button
            type="button"
            aria-disabled={current === 0}
            onClick={() => current > 0 && pick(current - 1)}
            className="button-secondary"
          >
            <ArrowLeft aria-hidden="true" size={20} />
            Earlier
          </button>
          <button
            type="button"
            aria-disabled={current === LAST}
            onClick={() => current < LAST && pick(current + 1)}
            className="button-secondary"
          >
            Later
            <ArrowRight aria-hidden="true" size={20} />
          </button>
        </div>
      </div>

      <div
        ref={map}
        className="career-map relative mt-8 max-xl:hidden"
        style={{ aspectRatio: `${VIEW.w} / ${VIEW.h}` }}
      >
        <Drawing />
        {/* From the chosen bar to its story; it passes behind the others */}
        <span
          key={current}
          aria-hidden="true"
          className="cm-leader absolute bottom-0 w-0 border-l border-dashed border-pencil"
          style={{
            /* The first time, it waits for its bar to be drawn */
            ...timing(picked ? 0 : reach(role.to)),
            left: pct((x(role.from) + x(role.to)) / 2, VIEW.w),
            top: pct(TOP[role.row] + BAR, VIEW.h),
          }}
        />
        <p
          className="cm-bar absolute grid place-items-center rounded-md border border-dashed border-construction bg-paper type-micro text-ink-muted"
          style={box(COPY.projects.from, COPY.projects.to, "own")}
        >
          {COPY.projects.text}
        </p>
        <ol>
          {ROLES.map((r, i) => (
            <li key={r.title + r.place}>
              <button
                type="button"
                disabled={!hydrated}
                aria-pressed={i === current}
                aria-controls={`role-${i}`}
                onClick={() => pick(i)}
                className="cm-bar absolute flex items-center justify-center rounded-md border border-pencil bg-raised type-micro whitespace-nowrap text-ink transition-colors duration-(--duration-fast) ease-out hover:bg-pencil-soft aria-pressed:bg-pencil aria-pressed:text-paper"
                style={box(r.from, r.to, r.row)}
              >
                {/* A few months are too short for a name: it goes beside */}
                <span
                  className={
                    r.to - r.from < 6 ? "absolute right-full mr-2" : undefined
                  }
                >
                  {nameOnBar(r)}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <p aria-live="polite" className="sr-only">
        {picked && `${role.title}, ${role.place}, ${role.when}`}
      </p>

      <div className="journey-track relative max-xl:mt-10">
        <JourneyLine
          lanes={[...ROLES.map(({ lanes }) => lanes), ["main", "branch"]]}
          shape={ROLE_SHAPE}
          className="xl:hidden!"
        />
        <ol
          data-picked={picked || undefined}
          className="grid grid-cols-1 gap-8 max-xl:max-w-text max-xl:pl-8 md:max-xl:pl-10 xl:rounded-2xl xl:border xl:border-rule xl:bg-raised xl:p-6 no-js:xl:gap-12"
        >
          {ROLES.map((r, i) => (
            <li
              key={r.title + r.place}
              id={`role-${i}`}
              data-current={i === current || undefined}
              data-open={open.includes(i) || undefined}
              className="story"
            >
              <RoleCard
                role={r}
                open={open.includes(i)}
                onToggle={() => toggle(i)}
              />
            </li>
          ))}
          <li className="xl:hidden">
            <h3 data-node className="type-title">
              What’s next
            </h3>
            <p className="mt-2 type-body">{NEXT}</p>
          </li>
        </ol>
      </div>
      <p className="mt-4 type-annotation text-ink-muted max-xl:hidden">
        <span className="font-medium text-ink">Next:</span>{" "}
        {NEXT.charAt(0).toLowerCase() + NEXT.slice(1)}
      </p>
    </section>
  );
}

/* AegisCovenant is named once, over its three roles; the others by place */
const nameOnBar = ({ title, place, row }: Role) =>
  row === "college" || place === "SortWind" ? place : title;

function RoleCard({
  role,
  open,
  onToggle,
}: {
  role: Role;
  open: boolean;
  onToggle: () => void;
}) {
  const { title, place, when, story, did, learned, skills } = role;
  return (
    <div className="grid h-full grid-cols-1 xl:grid-cols-[minmax(0,1fr)_24rem] xl:gap-x-16">
      <div>
        <h3 data-node>
          {/* On small screens the heading opens the role */}
          <button
            type="button"
            aria-expanded={open}
            onClick={onToggle}
            className="needs-js group flex w-full items-start justify-between gap-3 text-left type-title xl:hidden"
          >
            {title}
            <CaretDown
              aria-hidden="true"
              size={20}
              className="mt-1 shrink-0 text-ink-muted transition-transform duration-(--duration-base) ease-out group-aria-expanded:rotate-180"
            />
          </button>
          <span className="hidden type-heading-3 xl:inline no-js:inline">
            {title}
          </span>
        </h3>
        <p className="mt-1 type-annotation text-ink-muted">
          {place} · {when}
        </p>
        <div className="story-body mt-3 max-w-text">
          <p className="type-body">{story}</p>
          <p className="mt-4 type-label text-pencil">Learned: {learned}</p>
        </div>
      </div>
      <div className="story-body mt-4 xl:mt-0">
        <div className="type-annotation">
          <h4 className="font-medium">What I did</h4>
          <ul className="mt-2 grid list-disc gap-1.5 pl-4 marker:text-ink-faint">
            {did.map(({ text, proof }) => (
              <li key={text}>
                {text}
                {proof && (
                  <>
                    {" "}
                    <TextLink href={`/#${proof}-plate`}>
                      {`See Fig. ${PROJECTS.findIndex(({ id }) => id === proof) + 1}`}
                    </TextLink>
                  </>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-ink-muted">
            <span className="font-medium text-ink">Picked up:</span>{" "}
            {skills.join(", ")}
          </p>
        </div>
      </div>
    </div>
  );
}

/* The time axis and the pencil that draws it, the rows' names, and the company
   over its roles. Decoration: the buttons and stories say it all in words. */
function Drawing() {
  const { rows, company, next } = COPY;
  const [a, b] = [x(company.from), x(company.to) - 3];
  const y = TOP.work - 13;
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
      fill="none"
      className="absolute inset-0 size-full overflow-visible"
    >
      {YEARS.map((year, i) => (
        <g key={year} className="cm-in" style={timing(reach(i * 12))}>
          <path
            d={`M${x(i * 12)} ${AXIS}V${VIEW.h}`}
            className="stroke-rule"
            strokeDasharray="2 4"
          />
          <path
            d={`M${x(i * 12)} ${AXIS - 5}V${AXIS}`}
            strokeWidth={2}
            className="stroke-pencil"
          />
          <text
            x={x(i * 12)}
            y={14}
            textAnchor="middle"
            className="fill-ink-muted type-micro"
          >
            {year}
          </text>
        </g>
      ))}

      <g className="stroke-pencil" strokeWidth={2} strokeLinecap="round">
        {/* Out of the page's datum line, then along the years */}
        <path
          d={`M-27.5 -56V${AXIS - 24}C-27.5 ${AXIS - 6} -22 ${AXIS} -4 ${AXIS}H${x(-1)}`}
          pathLength={1}
          className="cm-draw"
          style={timing(0, START)}
        />
        <path
          d={`M${x(-1)} ${AXIS}H${x(NOW)}`}
          pathLength={1}
          className="cm-draw"
          style={timing(START, DRAW)}
        />
        <path
          d={`M${x(NOW) + 6} ${AXIS}H${VIEW.w}`}
          strokeDasharray="0 6"
          className="cm-in"
          style={timing(START + DRAW)}
        />
      </g>
      <text
        x={VIEW.w}
        y={14}
        textAnchor="end"
        className="cm-in fill-pencil type-micro"
        style={timing(START + DRAW)}
      >
        {next}
      </text>

      {(["degree", "work", "own"] as const).map((row) => (
        <text
          key={row}
          x={x(-1)}
          y={TOP[row] - 9}
          className="cm-in fill-pencil type-micro"
          style={timing(START)}
        >
          {rows[row]}
        </text>
      ))}

      <g className="cm-in" style={timing(reach(company.from))}>
        <path
          d={`M${a} ${y}H${b}M${a} ${y - 4}v8M${b} ${y - 4}v8`}
          className="stroke-construction"
        />
        <text
          x={(a + b) / 2}
          y={y + 4}
          textAnchor="middle"
          paintOrder="stroke"
          strokeWidth={10}
          className="fill-ink-muted stroke-paper type-micro"
        >
          {company.name}
        </text>
      </g>

      <g
        className="cm-pencil text-pencil"
        style={
          {
            ...timing(START, DRAW),
            "--dx": `${x(NOW) - x(-1)}px`,
          } as React.CSSProperties
        }
      >
        {/* The site's pencil, its tip on the axis */}
        <path
          transform={`translate(${x(-1) - 2} ${AXIS - 14})`}
          d="M2 14l.8-3.6L11 2.2a1.2 1.2 0 0 1 1.7 0l1.1 1.1a1.2 1.2 0 0 1 0 1.7L5.6 13.2z"
          className="fill-current"
        />
      </g>
    </svg>
  );
}
