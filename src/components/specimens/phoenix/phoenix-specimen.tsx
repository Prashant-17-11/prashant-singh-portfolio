"use client";

import {
  ArrowClockwise,
  Check,
  Clock,
  WarningCircle,
} from "@phosphor-icons/react";
import { useId, useState } from "react";
import {
  FloatingControls,
  InkStage,
  Narration,
  Segmented,
  SpecimenControls,
} from "@/components/specimens/specimen-parts";
import { SpecimenPin } from "@/components/specimens/thinking";
import { useSpecimen } from "@/components/specimens/use-specimen";
import { PhoneFrame } from "@/components/work/device-frame";
import {
  PHOENIX_COPY as COPY,
  type Version,
} from "@/content/specimens/phoenix";
import {
  BLOCKS,
  CHUNKS,
  DEAD_ZONE,
  MAP,
  MOMENTS,
  PLACES,
  T,
  narrationKey,
  pathBetween,
  pointAt,
  snapshot,
  type ChunkState,
  type Snapshot,
  type VisitState,
} from "@/components/specimens/phoenix/model";

/*
  Specimen A, "A day on the road" (content.md, case study A). One shift on an
  illustrated map, first version against today's. The phone is the rep's
  view; the panel beside it is what reaches the server. Rendered by the
  server at its last moment, which is what shows without JavaScript.
*/
export function PhoenixSpecimen({
  intro,
  caption,
}: {
  intro: React.ReactNode;
  caption: React.ReactNode;
}) {
  const [version, setVersion] = useState<Version>("now");
  const specimen = useSpecimen({ end: T.end, moments: MOMENTS, radius: 40 });
  const s = snapshot(version, specimen.t);

  const line = COPY.narration[narrationKey(specimen.t)];
  const narration = typeof line === "string" ? line : line[version];

  return (
    <>
      <figure className="md:row-span-4">
        <div className="relative">
          <InkStage specimen={specimen}>
            <PhoneFrame>
              <div
                aria-busy={specimen.loading}
                className="relative h-full bg-raised"
              >
                {specimen.loading ? <ScreenSkeleton /> : <Screen s={s} />}
              </div>
            </PhoneFrame>
          </InkStage>
          <FloatingControls specimen={specimen} />
        </div>
        <div className="mt-4 md:hidden">
          <Narration on="phone">{narration}</Narration>
        </div>
        <figcaption className="mt-3 type-annotation text-ink-muted">
          {caption}
        </figcaption>
      </figure>

      {intro}

      <div className="grid content-start gap-4 md:col-start-2">
        <p className="needs-js type-annotation text-ink-muted">{COPY.try}</p>
        <SpecimenControls specimen={specimen}>
          <Segmented
            label={COPY.versionLabel}
            options={COPY.versions}
            value={version}
            onChange={(next) => {
              setVersion(next);
              specimen.restart(false);
            }}
          />
        </SpecimenControls>
        <noscript>
          <p className="type-annotation text-ink-muted">{COPY.noScript}</p>
        </noscript>
        <Narration on="wide">{narration}</Narration>
        <ServerPanel s={s} />
      </div>
    </>
  );
}

/* The rep's phone */
function Screen({ s }: { s: Snapshot }) {
  return (
    <div className="flex h-full flex-col gap-3 p-3">
      <header data-block className="flex items-center justify-between gap-2">
        <p className="type-label">
          Shift <span className="text-ink-muted">{s.clock}</span>
        </p>
        <span data-target={1} className="relative">
          <StatusChip status={s.status} />
          <SpecimenPin n={1} />
        </span>
      </header>

      <div data-block className="relative">
        <RouteMap s={s} />
        <Toast kind={s.toast} />
      </div>

      <section data-block data-target={2} className="relative">
        <SpecimenPin n={2} />
        <h4 className="type-micro text-ink-muted">{COPY.route[s.version]}</h4>
        <ChunkStrip
          chunks={s.chunks}
          lost={s.lost}
          joined={s.version === "first"}
        />
        <p className="mt-1.5 type-micro text-ink">{routeLegend(s)}</p>
      </section>

      <section data-block>
        <h4 className="type-micro text-ink-muted">{COPY.visitsTitle}</h4>
        <ul className="mt-1.5 grid gap-1.5">
          <Visit
            name={COPY.places.client1}
            tasks={2}
            state={s.visits.client1}
            pin={s.summary ? undefined : 3 /* then on the summary */}
          />
          <Visit
            name={COPY.places.client2}
            tasks={1}
            state={s.visits.client2}
          />
        </ul>
      </section>

      <Summary s={s} />
    </div>
  );
}

function StatusChip({ status }: { status: Snapshot["status"] }) {
  const tone = {
    online: "text-ok",
    noSignal: "text-wait",
    stopped: "text-stop",
    closed: "text-ink-muted",
  }[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-current px-2 py-0.5 type-micro transition-colors duration-(--duration-slow) ease-out ${tone}`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {COPY.status[status]}
    </span>
  );
}

function RouteMap({ s }: { s: Snapshot }) {
  const hatch = useId();
  const [rx, ry] = pointAt(s.p);
  const z = DEAD_ZONE;
  const label = (
    [x, y]: readonly [number, number],
    text: string,
    dx = 8,
    dy = 4,
    anchor: "start" | "end" = "start",
  ) => (
    <text
      x={x + (anchor === "end" ? -dx : dx)}
      y={y + dy}
      textAnchor={anchor}
      className="fill-ink type-micro"
      paintOrder="stroke"
      stroke="var(--color-raised)"
      strokeWidth={3}
    >
      {text}
    </text>
  );

  return (
    <svg
      role="img"
      aria-label={COPY.mapLabel}
      viewBox={`0 0 ${MAP.w} ${MAP.h}`}
      className="block h-auto w-full rounded-lg border border-rule bg-paper"
    >
      <defs>
        <pattern
          id={hatch}
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="6" className="stroke-construction" />
        </pattern>
      </defs>

      {BLOCKS.map((b) => (
        <rect
          key={`${b.x}-${b.y}`}
          {...{ x: b.x, y: b.y, width: b.w, height: b.h }}
          rx={4}
          className="fill-rule/60"
        />
      ))}

      <rect
        x={z.x}
        y={z.y}
        width={z.w}
        height={z.h}
        rx={8}
        fill={`url(#${hatch})`}
        className="stroke-construction"
        strokeDasharray="3 3"
        opacity={0.8}
      />
      <text
        x={z.x + z.w / 2}
        y={z.y + 16}
        textAnchor="middle"
        className="fill-ink-muted type-micro"
        paintOrder="stroke"
        stroke="var(--color-paper)"
        strokeWidth={3}
      >
        {COPY.deadZone}
      </text>

      {/* The whole route, faint: where the shift is going */}
      <path
        d={pathBetween(0, 1)}
        fill="none"
        className="stroke-construction"
        strokeWidth={1.25}
        strokeDasharray="2 4"
      />

      {/* What has been travelled, chunk by chunk */}
      {s.trail.map(({ from, to, state }) => (
        <path
          key={from}
          d={pathBetween(from, to)}
          fill="none"
          {...TRAIL[state]}
        />
      ))}

      {s.stoppedAt && (
        <path
          d={`M${s.stoppedAt[0] - 5} ${s.stoppedAt[1] - 5}l10 10m0-10l-10 10`}
          className="stroke-stop"
          strokeWidth={2}
          strokeLinecap="round"
        />
      )}

      {[PLACES.client1, PLACES.client2].map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x - 5}
          y={y - 5}
          width={10}
          height={10}
          rx={2}
          className="fill-raised stroke-ink"
          strokeWidth={1.5}
        />
      ))}
      {[PLACES.home, PLACES.end].map(([x, y]) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={5}
          className="fill-raised stroke-ink"
          strokeWidth={1.5}
        />
      ))}
      {label(PLACES.home, COPY.places.home, 9, -6)}
      {label(PLACES.client1, COPY.places.client1, 9, -6, "end")}
      {label(PLACES.client2, COPY.places.client2, 9, -6, "end")}
      {label(PLACES.end, COPY.places.end, 9, -6)}

      <circle
        cx={rx}
        cy={ry}
        r={6}
        strokeWidth={2.5}
        className={
          s.status === "stopped"
            ? "fill-construction stroke-raised"
            : "fill-ink stroke-raised"
        }
      />
    </svg>
  );
}

/* How each part of the travelled route is drawn */
const TRAIL: Record<
  Exclude<ChunkState, "none">,
  React.SVGProps<SVGPathElement>
> = {
  recording: {
    className: "stroke-ink",
    strokeWidth: 3,
    strokeLinecap: "round",
  },
  sent: { className: "stroke-ok", strokeWidth: 3, strokeLinecap: "round" },
  waiting: {
    className: "stroke-wait",
    strokeWidth: 3,
    strokeDasharray: "5 3",
  },
  phone: {
    className: "stroke-ink-muted",
    strokeWidth: 3,
    strokeDasharray: "5 3",
  },
  lost: {
    className: "stroke-construction",
    strokeWidth: 2,
    strokeDasharray: "0.1 5",
    strokeLinecap: "round",
  },
};

function Toast({ kind }: { kind: Snapshot["toast"] }) {
  return (
    <p
      aria-hidden={!kind}
      className={`absolute inset-x-2 bottom-2 flex items-center gap-1.5 rounded-md bg-ink px-2 py-1.5 type-micro text-paper shadow-float transition-[opacity,translate] duration-(--duration-base) ease-out ${
        kind ? "opacity-100" : "translate-y-1 opacity-0"
      }`}
    >
      {kind === "restarted" ? (
        <ArrowClockwise aria-hidden="true" size={14} />
      ) : (
        <WarningCircle aria-hidden="true" size={14} />
      )}
      {kind ? COPY.toast[kind] : COPY.toast.stopped}
    </p>
  );
}

const CELL: Record<ChunkState, string> = {
  none: "bg-transparent",
  recording: "bg-ink-muted",
  waiting: "bg-wait",
  sent: "bg-ok",
  lost: "skeleton",
  phone: "bg-ink-faint",
};

/* Nine 20 minute chunks. The first version had none: one block of route, held
   on the phone, so the cells are drawn joined. A chunk that lost only some of
   its minutes keeps its colour, with the missing part hatched. */
function ChunkStrip({
  chunks,
  lost,
  joined,
}: {
  chunks: ChunkState[];
  lost: Snapshot["lost"];
  joined: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`mt-1.5 flex h-3.5 overflow-hidden ${
        joined
          ? "rounded-sm border border-ink-faint"
          : "gap-0.5 rounded-sm [&>span]:rounded-xs [&>span]:border [&>span]:border-rule"
      }`}
    >
      {chunks.map((state, i) => {
        /* The lost part of this chunk, as a share of its cell */
        const from = lost ? Math.max(0, lost.from * CHUNKS - i) : 0;
        const to = lost ? Math.min(1, lost.to * CHUNKS - i) : 0;
        const partly = state !== "none" && state !== "lost" && to > from;
        return (
          <span
            key={i}
            className={`relative flex-1 overflow-hidden transition-colors duration-(--duration-slow) ease-out ${CELL[state]}`}
          >
            {partly && (
              <span
                className="absolute inset-y-0 bg-raised"
                style={{
                  left: `${from * 100}%`,
                  width: `${(to - from) * 100}%`,
                }}
              >
                <span className="block h-full skeleton" />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

function routeLegend(s: Snapshot) {
  const { sent, waiting, lostMinutes } = s.counts;
  if (s.version === "first") {
    if (sent) return `${s.server.routeShare}% of the shift sent at close.`;
    if (lostMinutes)
      return "Lost when the app stopped. The rest waits on the phone.";
    return "Kept on the phone for now.";
  }
  const parts = [
    sent && `${sent} sent`,
    waiting && `${waiting} waiting`,
    lostMinutes && `${lostMinutes} min missing`,
  ].filter(Boolean);
  return parts.length ? parts.join(", ") + "." : "Recording.";
}

const VISIT_TONE: Record<Exclude<VisitState, "hidden">, string> = {
  sending: "text-ink-muted",
  noReply: "text-wait",
  sent: "text-ok",
};

function Visit({
  name,
  tasks,
  state,
  pin,
}: {
  name: string;
  tasks: number;
  state: VisitState;
  pin?: number;
}) {
  if (state === "hidden") {
    return (
      <li
        aria-hidden="true"
        className="h-9 rounded-md border border-dashed border-rule"
      />
    );
  }
  const Icon = state === "sent" ? Check : state === "noReply" ? Clock : null;
  return (
    <li
      data-target={pin}
      className="relative flex h-9 items-center justify-between gap-2 rounded-md border border-rule bg-paper px-2"
    >
      {pin && <SpecimenPin n={pin} />}
      <span className="type-micro">
        {name}{" "}
        <span className="text-ink-muted">
          · {tasks} {tasks === 1 ? "task" : "tasks"}
        </span>
      </span>
      <span
        className={`inline-flex items-center gap-1 type-micro transition-colors duration-(--duration-slow) ${VISIT_TONE[state]}`}
      >
        {Icon && <Icon aria-hidden="true" size={12} weight="bold" />}
        {COPY.visit[state]}
      </span>
    </li>
  );
}

/* Slides up when the shift closes; the figures come from this shift only. It
   covers the visits, so pin 3 moves to their count. */
function Summary({ s }: { s: Snapshot }) {
  const sum = s.summary;
  return (
    <section
      aria-hidden={!sum}
      className={`absolute inset-x-0 bottom-0 min-h-52 rounded-t-2xl border-t border-rule bg-raised p-4 shadow-float transition-[translate,opacity] duration-(--duration-slow) ease-(--ease-sheet) ${
        sum ? "" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <h4 className="type-label">{COPY.summary.title}</h4>
      <dl className="mt-3 grid grid-cols-3 gap-2">
        <Stat
          label={COPY.summary.visits}
          value={`${sum?.visits ?? 0}`}
          note={sum?.duplicates ? `${sum.duplicates} duplicate` : undefined}
          pin={sum ? 3 : undefined}
        />
        <Stat label={COPY.summary.tasks} value={`${sum?.tasks ?? 0}`} />
        <Stat label={COPY.summary.route} value={`${sum?.route ?? 0}%`} />
      </dl>
      <p className="mt-3 type-micro text-ink-muted">{COPY.summary.note}</p>
    </section>
  );
}

function Stat({
  label,
  value,
  note,
  pin,
}: {
  label: string;
  value: string;
  note?: string;
  pin?: number;
}) {
  return (
    <div data-target={pin} className="flex flex-col rounded-sm">
      <dt className="type-micro text-ink-muted">{label}</dt>
      <dd className="order-first type-heading-3 tabular-nums">
        {/* The pin sits just after the number, clear of the next column */}
        <span className={pin ? "relative pr-5" : undefined}>
          {value}
          {pin && <SpecimenPin n={pin} />}
        </span>
      </dd>
      {note && <dd className="type-micro text-stop">{note}</dd>}
    </div>
  );
}

/* What reaches the server: what the admin portal would see */
function ServerPanel({ s }: { s: Snapshot }) {
  const { server, times } = s;
  const empty = !server.client1 && !server.routeShare;
  return (
    <section className="rounded-lg border border-rule bg-paper p-4">
      <h4 className="type-label">{COPY.server.title}</h4>
      <p className="type-micro text-ink-muted">{COPY.server.note}</p>
      {empty ? (
        <p className="mt-3 type-annotation text-ink-muted">
          {COPY.server.nothing}
        </p>
      ) : (
        <ul className="mt-3 grid gap-2 type-annotation">
          {server.client1 && (
            <ServerRow
              label={`${COPY.places.client1} visit`}
              time={times.client1}
              tag={
                server.checked ? (
                  <span className="inline-flex items-center gap-1 text-ok">
                    <Check aria-hidden="true" size={14} weight="bold" />
                    {COPY.server.checked}
                  </span>
                ) : null
              }
            />
          )}
          {server.duplicate && (
            <ServerRow
              label={`${COPY.places.client1} visit`}
              time={times.client1}
              tag={
                <span className="inline-flex items-center gap-1 text-stop">
                  <WarningCircle aria-hidden="true" size={14} weight="bold" />
                  {COPY.server.duplicate}
                </span>
              }
            />
          )}
          {server.client2 && (
            <ServerRow
              label={`${COPY.places.client2} visit`}
              time={times.client2}
            />
          )}
          <ServerRow
            label={COPY.server.route}
            time={`${server.routeShare}% of the shift`}
            tag={
              server.gapMinutes ? (
                <span
                  className={
                    s.version === "first" ? "text-stop" : "text-ink-muted"
                  }
                >
                  {duration(server.gapMinutes)} {COPY.server.gap[s.version]}
                </span>
              ) : null
            }
          />
        </ul>
      )}
    </section>
  );
}

const duration = (minutes: number) =>
  minutes < 60
    ? `${minutes} min`
    : `${Math.floor(minutes / 60)} h ${minutes % 60} min`;

function ServerRow({
  label,
  time,
  tag,
}: {
  label: string;
  time: string;
  tag?: React.ReactNode;
}) {
  return (
    <li className="flex flex-wrap items-baseline justify-between gap-x-3 border-t border-rule pt-2 first:border-t-0 first:pt-0">
      <span>
        {label} <span className="text-ink-muted">{time}</span>
      </span>
      {tag}
    </li>
  );
}

/* Hatched blocks in the shape of the screen, while a change loads */
function ScreenSkeleton() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col gap-3 p-3">
      <div className="flex justify-between">
        <div className="h-5 w-20 rounded-md skeleton" />
        <div className="h-5 w-16 rounded-full skeleton" />
      </div>
      <div className="aspect-[252/254] rounded-lg skeleton" />
      <div className="h-10 rounded-md skeleton" />
      <div className="h-9 rounded-md skeleton" />
      <div className="h-9 rounded-md skeleton" />
    </div>
  );
}
