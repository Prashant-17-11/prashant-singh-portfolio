"use client";

import { WarningCircle } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { Amount } from "@/components/specimens/amount";
import { DealsStage } from "@/components/specimens/dashboards/deals-stage";
import { MockButton } from "@/components/specimens/dashboards/mock-button";
import {
  DIMENSIONS,
  END,
  FIRST_LOAD,
  MOMENTS,
  MONTH,
  RELOAD,
  apply,
  asks,
  atMedian,
  earnedBy,
  gainAt,
  narrate,
  rupees,
  scriptAt,
  type Action,
  type State,
  type View,
} from "@/components/specimens/dashboards/model";
import { ResizableBrowser } from "@/components/specimens/resizable-browser";
import {
  FloatingControls,
  InkStage,
  Narration,
  Segmented,
  SpecimenControls,
} from "@/components/specimens/specimen-parts";
import { SpecimenPin } from "@/components/specimens/thinking";
import {
  useReducedMotion,
  useSpecimen,
} from "@/components/specimens/use-specimen";
import {
  DASHBOARDS_COPY as COPY,
  DAYS,
  DEALS,
  type Dimension,
} from "@/content/specimens/dashboards";

/*
  Specimen C, "One month, two readers" (content.md, case study C). Leadership
  sees August day by day: it looks fine, with one deal in loss. Business
  development signs in, sees the same month as 40 deals, regroups them and finds
  it; moved to the median of similar deals, it changes the month. Each reader
  has only their own screen in the menu. The
  script tells that story; any control the visitor uses takes over from it.
*/
export function DashboardsSpecimen({
  intro,
  caption,
}: {
  intro: React.ReactNode;
  caption: React.ReactNode;
}) {
  const specimen = useSpecimen({
    end: END,
    ready: FIRST_LOAD,
    moments: MOMENTS,
    radius: 12,
  });
  /* Once the visitor acts, their state replaces the script's */
  const [manual, setManual] = useState<{ state: State; last: Action } | null>(
    null,
  );
  const [manualLoading, setManualLoading] = useState(false);
  const [followed, setFollowed] = useState<number | null>(null);
  const [asTable, setAsTable] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const windowRef = useRef<HTMLDivElement>(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const script = scriptAt(specimen.t);
  const state = manual?.state ?? script.state;
  const loading = specimen.loading || (manual ? manualLoading : script.loading);
  const reduced = useReducedMotion();
  /* The bars rise only while the script plays; stopped, the month is whole */
  const rising = !manual && specimen.playing && !reduced;
  const days =
    specimen.loading || (!manual && specimen.t < FIRST_LOAD)
      ? null
      : rising
        ? script.days
        : DAYS.length;
  const moving = manual ? manual.last.type === "offer" : script.moving;

  const act = (action: Action) => {
    specimen.pause();
    /* The script ends with the deal repaired. The visitor starts from the
       month as it was, so they can find the loss and move it themselves. */
    const fresh = !manual && specimen.ended && action.type !== "compare";
    const from = fresh ? { ...state, offer: null } : state;
    setManual({ state: apply(from, action), last: action });
    if (asks(from, action)) {
      clearTimeout(timer.current);
      setManualLoading(true);
      timer.current = setTimeout(() => setManualLoading(false), RELOAD * 1000);
    }
    /* The button at the tile goes with its view, so focus moves to the deal */
    if (
      action.type === "compare" &&
      document.activeElement?.matches('[data-focus="loss"]')
    )
      requestAnimationFrame(() =>
        windowRef.current
          ?.querySelector<HTMLElement>('[data-focus="slider"]')
          ?.focus({ preventScroll: true }),
      );
  };

  const follow = (index: number) => {
    setFollowed(index === followed ? null : index);
    act({ type: "follow" });
  };

  const restart = () => {
    clearTimeout(timer.current);
    setManualLoading(false);
    setManual(null);
    setFollowed(null);
    setAsTable(false);
  };

  const controls = {
    ...specimen,
    play: () => {
      /* After the visitor's own changes, the story starts again */
      if (manual) specimen.restart(true);
      else specimen.play();
      restart();
    },
    reset: () => {
      /* Back to Leadership's month, ready to use */
      restart();
      specimen.reset();
    },
  };
  const narration = narrate(
    state,
    loading,
    followed === null ? null : DEALS[followed],
  );

  return (
    <>
      <figure className="min-w-0 lg:col-span-2">
        <ResizableBrowser
          address={`admin-portal.example/${state.view}`}
          floating={
            <FloatingControls specimen={controls} className="-bottom-28" />
          }
          wrapFrame={(frame) => (
            <InkStage specimen={specimen}>{frame}</InkStage>
          )}
        >
          <div
            ref={windowRef}
            className="flex h-128 flex-col overflow-hidden bg-raised @min-[860px]:h-96 @min-[860px]:flex-row"
          >
            <PortalNav state={state} act={act} />
            {/* Not <main>: the page has its own */}
            <div
              data-block
              aria-busy={loading}
              className="flex min-h-0 min-w-0 flex-1 flex-col p-4"
            >
              <Header
                state={state}
                loading={loading}
                days={days ?? 0}
                asTable={asTable}
                show={(next) => {
                  if (next !== "compare") setAsTable(next === "table");
                  act({ type: next === "compare" ? "compare" : "back" });
                }}
                act={act}
              />
              <DealsStage
                state={state}
                loading={loading}
                days={days}
                moving={moving}
                dragging={!manual && script.moving}
                followed={followed}
                asTable={asTable}
                act={act}
                onFollow={follow}
              />
            </div>
          </div>
        </ResizableBrowser>
        {/* The floating buttons come to rest at its right (-bottom-28: this
            margin and height), clear of the figures in the window */}
        <div className="mt-4 min-h-24 pr-14 md:hidden">
          <Narration on="phone">{narration}</Narration>
        </div>
        <figcaption className="mt-3 type-annotation text-ink-muted">
          {caption}
        </figcaption>
      </figure>

      <div className="grid content-start gap-4">
        <p className="needs-js type-annotation text-ink-muted">{COPY.try}</p>
        <SpecimenControls specimen={controls} />
        <div className="needs-js flex flex-wrap items-center gap-3">
          <span className="type-label text-ink-muted">{COPY.viewLabel}</span>
          <Segmented
            label={COPY.viewLabel}
            options={(["overview", "deals"] as View[]).map((view) => ({
              value: view,
              label: COPY.readers[view],
            }))}
            value={state.view}
            onChange={(view) => act({ type: "view", view })}
          />
        </div>
        <noscript>
          <p className="type-annotation text-ink-muted">{COPY.noScript}</p>
        </noscript>
        <Narration on="wide">{narration}</Narration>
      </div>
      <ServerPanel state={state} loading={loading} />

      {intro}
    </>
  );
}

/* Desktop: a sidebar. Below 860 px: tabs on top. */
function PortalNav({
  state: { view, comparing },
  act,
}: {
  state: State;
  act: (action: Action) => void;
}) {
  return (
    <nav
      data-block
      aria-label={COPY.portal}
      className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 border-b border-rule px-4 py-2 @min-[860px]:w-44 @min-[860px]:flex-col @min-[860px]:items-stretch @min-[860px]:border-r @min-[860px]:border-b-0 @min-[860px]:py-4"
    >
      <p className="type-label">{COPY.portal}</p>
      <ul className="flex gap-1 @min-[860px]:mt-4 @min-[860px]:flex-col">
        {/* Only what this reader's role opens */}
        <li>
          <MockButton
            aria-current="page"
            onClick={() => comparing && act({ type: "back" })}
            className="min-h-9 w-full rounded-md px-2 text-left type-label text-ink-muted transition-colors duration-(--duration-fast) hover:text-ink aria-[current=page]:bg-paper aria-[current=page]:text-ink"
          >
            {COPY.nav[view]}
          </MockButton>
        </li>
      </ul>
      <p className="ml-auto type-micro text-ink-muted @min-[860px]:mt-auto @min-[860px]:ml-0">
        <span className="@max-[559px]:sr-only">{COPY.signedIn} </span>{" "}
        <span className="text-ink">{COPY.readers[view]}</span>
      </p>
    </nav>
  );
}

type DealsView = keyof typeof COPY.views;

/* Who is asking, the month's total, and what this reader can do with it */
function Header({
  state,
  loading,
  days,
  asTable,
  show,
  act,
}: {
  state: State;
  loading: boolean;
  days: number;
  asTable: boolean;
  show: (next: DealsView) => void;
  act: (action: Action) => void;
}) {
  const { view, by, comparing, offer } = state;
  /* The change is only tried out; Leadership sees the month as it was */
  const gain = view === "overview" ? 0 : gainAt(offer);
  const earned = view === "overview" ? earnedBy(days) : MONTH.netRevenue;
  const question = comparing ? COPY.asks.compare : COPY.asks[view];
  const shown: DealsView = comparing ? "compare" : asTable ? "table" : "tiles";
  const small =
    "min-h-8 rounded-md border border-rule px-2 text-ink-muted transition-colors duration-(--duration-fast) hover:text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper";

  return (
    /* Its height is the same for each view, so the stage below never jumps */
    <header className="min-h-40 shrink-0 @min-[560px]:min-h-32 @min-[960px]:min-h-22">
      <p
        data-target={1}
        className="relative w-fit rounded-sm pr-3 type-annotation text-pencil"
      >
        <span key={question} className="flow-now">
          {question}
        </span>
        <SpecimenPin n={1} />
      </p>
      <div className="mt-1 flex flex-wrap items-start gap-x-4 gap-y-2 @min-[960px]:items-end">
        <div className="min-w-44 flex-1 @min-[350px]:whitespace-nowrap">
          <p
            data-target={4}
            className="relative w-fit rounded-sm pr-3 type-heading-2"
          >
            {loading ? (
              <>
                <span className="sr-only">{COPY.loading}</span>
                <span
                  aria-hidden="true"
                  className="inline-block h-[0.8em] w-44 rounded-md skeleton align-middle"
                />
              </>
            ) : (
              <Amount value={earned + gain} />
            )}
            <SpecimenPin n={4} />
          </p>
          <p className="type-micro text-ink-muted">
            {gain <= 0
              ? view === "overview"
                ? `${COPY.netRevenue}. ${COPY.netRevenueNote}.`
                : COPY.netRevenue
              : atMedian(state)
                ? COPY.ifMedian
                : COPY.ifValue(rupees(offer ?? 0))}
            {gain > 0 && (
              <span className="text-ok"> · {COPY.more(rupees(gain))}</span>
            )}
          </p>
        </div>

        {view === "overview" ? (
          <dl className="flex gap-6 type-micro text-ink-muted @min-[560px]:ml-auto">
            <div>
              <dt>{COPY.premium}</dt>
              <dd className="type-label text-ink">
                {loading ? <Blank /> : <Amount value={MONTH.premium} />}
              </dd>
            </div>
            <div>
              <dt>{COPY.policies}</dt>
              <dd className="type-label text-ink">
                {loading ? (
                  <Blank />
                ) : (
                  <Amount value={MONTH.policies} currency={false} />
                )}
              </dd>
            </div>
            <div>
              <dt>{COPY.inLossLabel}</dt>
              <dd className="type-label text-stop">
                {loading ? (
                  <Blank />
                ) : (
                  <span className="inline-flex items-center gap-1">
                    <WarningCircle aria-hidden="true" size={14} weight="bold" />
                    {COPY.inLossOf(MONTH.inLoss, MONTH.deals)}
                  </span>
                )}
              </dd>
            </div>
          </dl>
        ) : (
          !loading && (
            <>
              {/* The three ways to see the deals, always in the same place */}
              <div
                role="group"
                aria-label={COPY.viewSwitch}
                className="flex items-center gap-1 type-micro @min-[560px]:ml-auto"
              >
                {(Object.keys(COPY.views) as DealsView[]).map((next) => (
                  <MockButton
                    key={next}
                    aria-pressed={shown === next}
                    onClick={() => shown !== next && show(next)}
                    className={small}
                  >
                    {COPY.views[next]}
                  </MockButton>
                ))}
              </div>
              <div
                role="group"
                aria-label={comparing ? COPY.similarBy : COPY.groupBy}
                className="flex items-center gap-1 type-micro"
              >
                <span aria-hidden="true" className="mr-1 text-ink-muted">
                  {comparing ? COPY.similarBy : COPY.groupBy}
                </span>
                {DIMENSIONS.map((next: Dimension) => (
                  <MockButton
                    key={next}
                    aria-pressed={by === next}
                    onClick={() => act({ type: "group", by: next })}
                    className={small}
                  >
                    {COPY.dimensions[next]}
                  </MockButton>
                ))}
              </div>
            </>
          )
        )}
      </div>
    </header>
  );
}

const Blank = () => (
  <span
    aria-hidden="true"
    className="inline-block h-3 w-16 rounded-sm skeleton"
  />
);

/* What each reader's page asked for: days ready to draw, or deals to group */
function ServerPanel({ state, loading }: { state: State; loading: boolean }) {
  const { server } = COPY;
  const overviewIn = state.view !== "overview" || !loading;
  const dealsIn = state.asked && !(loading && state.view === "deals");
  return (
    <section className="self-start rounded-lg border border-rule bg-paper p-4">
      <h4 className="type-label">{server.title}</h4>
      <div data-target={2} className="relative mt-3 border-t border-rule pt-3">
        <SpecimenPin n={2} />
        <Sent
          title={server.overview}
          note={overviewIn ? server.overviewNote(DAYS.length) : server.asking}
          count={DAYS.length}
          arrived={overviewIn}
        />
      </div>
      <div data-target={3} className="relative mt-3 border-t border-rule pt-3">
        <SpecimenPin n={3} />
        <Sent
          title={server.deals}
          note={
            dealsIn
              ? server.dealsNote(DEALS.length)
              : state.asked
                ? server.asking
                : server.waiting
          }
          count={DEALS.length}
          arrived={dealsIn}
        />
        {/* Its space is kept, so the panel never changes height */}
        <p className={`mt-1 type-annotation ${dealsIn ? "" : "invisible"}`}>
          {server.ways(DIMENSIONS.length)}
        </p>
      </div>
    </section>
  );
}

/* One answer from the server, with a square for each total in it */
function Sent({
  title,
  note,
  count,
  arrived,
}: {
  title: string;
  note: string;
  count: number;
  arrived: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="type-annotation">
        <p>{title}</p>
        <p className="text-ink-muted">{note}</p>
      </div>
      <span
        aria-hidden="true"
        className="mt-1 grid shrink-0 auto-cols-max grid-flow-col grid-rows-4 gap-0.5"
      >
        {Array.from({ length: count }, (_, i) => (
          <span
            key={i}
            className={`size-2 rounded-[1px] border transition-colors duration-(--duration-slow) ${arrived ? "border-ink-muted bg-ink-muted" : "border-rule"}`}
          />
        ))}
      </span>
    </div>
  );
}
