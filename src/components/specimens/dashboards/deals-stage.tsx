"use client";

import {
  ArrowRight,
  Check,
  PencilSimple,
  WarningCircle,
} from "@phosphor-icons/react";
import { useLayoutEffect, useRef, useState } from "react";
import {
  block,
  columns,
  comparison,
  stageAt,
  type Placed,
} from "@/components/specimens/dashboards/layout";
import { DaysChart } from "@/components/specimens/dashboards/days-chart";
import { DealsTable } from "@/components/specimens/dashboards/deals-table";
import { MockButton } from "@/components/specimens/dashboards/mock-button";
import {
  LOSS,
  MONTH,
  atMedian,
  dealsAt,
  gainAt,
  isLoss,
  perPolicy,
  rupees,
  type Action,
  type State,
} from "@/components/specimens/dashboards/model";
import {
  DASHBOARDS_COPY as COPY,
  DEALS,
  SCALE,
} from "@/content/specimens/dashboards";
import { handRing } from "@/lib/hand-ring";

/*
  Leadership sees the month as 31 days (days-chart.tsx). Business development
  sees its 40 deals as 40 tiles, and the same tiles build every view: a column
  for each group, and dots against similar deals. When the reader changes, the
  days close into one block and the tiles open from it: the same money, divided
  another way. CSS transitions carry a tile from one place to the next, so a visitor
  can interrupt at any moment.

  Places are set in container units (cqw, cqh). Until the stage is measured it
  assumes a desktop window, and the units fit that picture to the real one, so
  the server's picture is right at any width.
*/

const ASSUMED = { width: 816, height: 340 };
const START = perPolicy(LOSS);
const LOSS_INDEX = DEALS.indexOf(LOSS);
/* Tiles leave a few at a time, in waves */
const delayOf = (index: number) => `${(index % 20) * 14}ms`;

export function DealsStage({
  state,
  loading,
  days,
  moving,
  dragging,
  followed,
  asTable,
  act,
  onFollow,
}: {
  state: State;
  loading: boolean;
  /* Days drawn so far; null before the first answer */
  days: number | null;
  /* The deal in loss is being moved, so its dot keeps up without easing */
  moving: boolean;
  /* The script moves it, so the pencil shows */
  dragging: boolean;
  followed: number | null;
  asTable: boolean;
  act: (action: Action) => void;
  onFollow: (index: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(ASSUMED);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout>;
    const measure = () => {
      /* Tiles follow a resize at once; they only travel between views */
      el.dataset.still = "";
      clearTimeout(timer);
      timer = setTimeout(() => delete el.dataset.still, 150);
      setSize({ width: el.clientWidth, height: el.clientHeight });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  const { by, offer, comparing } = state;
  const overview = state.view === "overview";
  /* The tiles are one block until the deals arrive */
  const whole = overview || loading;
  /* While the next reader's answer loads, the last reader's shapes are on
     screen. They close into the block that the next ones open from. */
  const tilesShown = days !== null && overview === loading;
  const stage = stageAt(DEALS, size.width, size.height);
  const x = (px: number) => `${(px / stage.width) * 100}cqw`;
  const y = (px: number) => `${(px / stage.height) * 100}cqh`;

  const deals = dealsAt(offer);
  const grouped = columns(deals, by, stage);
  const versus = comparison(DEALS, LOSS, by, stage, SCALE);
  const boxes: Placed[] = whole
    ? list(DEALS, block(DEALS, stage))
    : comparing
      ? list(DEALS, versus.placed)
      : list(deals, grouped.placed);

  const value = offer ?? START;
  const shift = comparing && !whole ? versus.x(value) - versus.x(START) : 0;
  const lossBox = boxes[LOSS_INDEX];
  const inLoss = isLoss(deals[LOSS_INDEX]);

  return (
    <div
      ref={ref}
      className="relative mt-3 min-h-0 flex-1"
      style={{ containerType: "size" }}
    >
      <div className={asTable && !whole && !comparing ? "invisible" : ""}>
        {/* The line that profit stands on and a loss hangs from */}
        <span
          className="flow-fade absolute inset-x-0 border-t border-ink-faint"
          style={{ top: y(stage.line), opacity: whole || comparing ? 0 : 1 }}
        />

        {!whole && comparing && (
          <Scale key={`scale-${by}`} stage={stage} {...versus} />
        )}

        <DaysChart
          stage={stage}
          x={x}
          y={y}
          days={days}
          closed={!overview || (loading && days !== null)}
          shown={overview !== loading}
          live={overview && !loading}
        />

        <div className={tilesShown ? "" : "invisible"}>
          {boxes.map((box, i) => (
            <Tile
              key={i}
              index={i}
              x={x(box.x + (i === LOSS_INDEX ? shift : 0))}
              y={y(box.y)}
              w={x(box.w)}
              h={y(box.h)}
              kind={box.kind}
              solid={whole}
              instant={moving && i === LOSS_INDEX}
              tone={
                whole
                  ? "plain"
                  : i === LOSS_INDEX && !inLoss
                    ? "fixed"
                    : i === LOSS_INDEX
                      ? "loss"
                      : i === followed
                        ? "followed"
                        : "plain"
              }
              onFollow={onFollow}
            />
          ))}
        </div>

        {/* Waiting for the server: hatched over */}
        {loading && (
          <div
            key={`${state.view}-loading`}
            aria-hidden="true"
            className={`absolute z-2 bg-raised ${days === null ? "" : "flow-in"}`}
            style={
              days === null
                ? { inset: `42px 0 calc(100cqh - ${y(stage.line)}) 0` }
                : { ...blockBox(boxes, x, y), animationDelay: "900ms" }
            }
          >
            <div className="size-full rounded-md skeleton" />
          </div>
        )}

        {!whole && !comparing && (
          <div key={by} className="flow-in">
            {grouped.heads.map((head) => (
              <p
                key={head.name}
                className="absolute -translate-x-1/2 -translate-y-full pb-1.5 text-center type-micro whitespace-nowrap"
                style={{ left: x(head.center), top: y(head.top) }}
              >
                {head.name}
                <span className="block text-ink-muted">
                  {rupees(head.netRevenue)}
                </span>
              </p>
            ))}
            <MockButton
              data-focus="loss"
              onClick={() => act({ type: "compare" })}
              className={`absolute z-2 inline-flex min-h-7 items-center gap-1 rounded-md border bg-raised px-1.5 type-micro whitespace-nowrap transition-colors duration-(--duration-fast) hover:bg-pencil-soft ${inLoss ? "border-stop text-stop" : "border-ok text-ok"}`}
              style={
                !inLoss
                  ? { left: x(lossBox.x), top: `calc(${y(stage.line)} + 6px)` }
                  : /* After the tile, or before it where there is no room */
                    lossBox.x + lossBox.w + 140 < stage.width
                    ? {
                        left: `calc(${x(lossBox.x + lossBox.w)} + 8px)`,
                        top: `calc(${y(stage.line)} + 6px)`,
                      }
                    : {
                        right: `calc(${x(stage.width - lossBox.x)} + 8px)`,
                        top: `calc(${y(stage.line)} + 6px)`,
                      }
              }
            >
              {inLoss ? (
                <WarningCircle aria-hidden="true" size={14} weight="bold" />
              ) : (
                <Check aria-hidden="true" size={14} weight="bold" />
              )}
              {inLoss
                ? COPY.inLoss(1)
                : COPY.nowEarns(rupees(deals[LOSS_INDEX].netRevenue))}
              <ArrowRight aria-hidden="true" size={14} />
            </MockButton>
          </div>
        )}

        {!whole && comparing && (
          <Measure
            key={`measure-${by}`}
            state={state}
            stage={stage}
            versus={versus}
            value={value}
            pencil={dragging}
            act={act}
          />
        )}

        {/* The followed deal's name travels with its tile */}
        {followed !== null && (
          <Tag
            deal={followed}
            left={Math.min(
              stage.width - TAG.width / 2,
              Math.max(
                TAG.width / 2,
                boxes[followed].x + boxes[followed].w / 2,
              ),
            )}
            top={tagTop(boxes[followed], stage.line)}
            hidden={whole || boxes[followed].kind === "hidden"}
          />
        )}
      </div>

      {asTable && !whole && !comparing && (
        <DealsTable
          deals={deals}
          by={by}
          followed={followed}
          onFollow={onFollow}
        />
      )}
    </div>
  );
}

const list = <T,>(deals: T[], placed: Map<T, Placed>) =>
  deals.map((deal) => placed.get(deal)!);

/* The tag sits under its tile, clear of the column's name, or over it where
   the line is too near */
const TAG = { width: 216, height: 44 };
const tagTop = ({ y, h }: Placed, line: number) =>
  y + h + 4 + TAG.height <= line ? y + h + 4 : y - 4 - TAG.height;

/* The box around the whole block */
function blockBox(
  boxes: Placed[],
  x: (px: number) => string,
  y: (px: number) => string,
) {
  const tiles = boxes.filter((box) => box.kind === "tile");
  const left = Math.min(...tiles.map((box) => box.x));
  const top = Math.min(...tiles.map((box) => box.y));
  return {
    left: x(left),
    top: y(top),
    width: x(Math.max(...tiles.map((box) => box.x + box.w)) - left + 2),
    height: y(Math.max(...tiles.map((box) => box.y + box.h)) - top + 2),
  };
}

/* One deal. Its two layers move on different curves, across and up, so it
   travels on an arc. The table is the way to pick a deal by keyboard. */
function Tile({
  index,
  x,
  y,
  w,
  h,
  kind,
  solid,
  instant,
  tone,
  onFollow,
}: {
  index: number;
  x: string;
  y: string;
  w: string;
  h: string;
  kind: Placed["kind"];
  solid: boolean;
  instant: boolean;
  tone: "plain" | "loss" | "fixed" | "followed";
  onFollow: (index: number) => void;
}) {
  const dot = kind === "dot";
  /* Gaps open between tiles once the block splits; before that they overlap
     by a pixel, so no seams show */
  const gap = dot || solid ? 0 : 1;
  const grow = solid ? 1 : -gap * 2;
  const delay = { "--delay": delayOf(index) } as React.CSSProperties;
  const live = !solid && kind !== "hidden";
  return (
    <span
      aria-hidden="true"
      data-instant={instant || undefined}
      className={`flow-x pointer-events-none absolute top-0 left-0 ${tone === "plain" ? "" : "z-1"}`}
      style={{ ...delay, translate: `${x} 0` }}
    >
      <span className="flow-y block" style={{ ...delay, translate: `0 ${y}` }}>
        <span
          onClick={live ? () => onFollow(index) : undefined}
          className={`flow-tile absolute ${
            {
              plain: "bg-ink-muted hover:bg-ink",
              fixed: "bg-ok",
              loss: "bg-stop",
              followed: "bg-pencil",
            }[tone]
          } ${live ? "pointer-events-auto cursor-pointer" : ""}`}
          style={{
            ...delay,
            left: gap,
            top: gap,
            width: `max(0px, ${w} + ${grow}px)`,
            height: `max(0px, ${h} + ${grow}px)`,
            borderRadius: dot ? 10 : solid ? 0 : 3,
            opacity: kind === "hidden" ? 0 : 1,
          }}
        />
      </span>
    </span>
  );
}

function Tag({
  deal: index,
  left,
  top,
  hidden,
}: {
  deal: number;
  left: number;
  top: number;
  hidden: boolean;
}) {
  const deal = DEALS[index];
  const delay = { "--delay": delayOf(index) } as React.CSSProperties;
  return (
    <span
      key={index}
      className="flow-x pointer-events-none absolute top-0 left-0 z-3"
      style={{ ...delay, translate: `${left}px 0` }}
    >
      <span
        className="flow-y block"
        style={{ ...delay, translate: `0 ${top}px` }}
      >
        <span
          className="flow-fade absolute w-54 -translate-x-1/2 rounded-md border border-pencil bg-raised px-2 py-1 text-center type-micro"
          style={{ opacity: hidden ? 0 : 1 }}
        >
          {COPY.deal(deal)}
          <span className="block text-ink-muted">
            {rupees(deal.netRevenue)}
          </span>
        </span>
      </span>
    </span>
  );
}

type Versus = ReturnType<typeof comparison>;
type Size = ReturnType<typeof stageAt>;

/* Zero, the average and the median, behind the dots */
function Scale({
  stage: { axis },
  x,
  average,
  median,
}: Versus & { stage: Size }) {
  return (
    <div className="type-micro">
      <span
        className="flow-in absolute inset-x-0 border-t border-rule"
        style={{ top: axis }}
      />
      <span
        className="flow-in absolute border-l border-dashed border-ink-faint"
        style={{ left: x(0), top: axis - 50, height: 100 }}
      />
      <span
        className="flow-in absolute -translate-x-1/2 text-ink-muted"
        style={{ left: x(0), top: axis + 54 }}
      >
        ₹0
      </span>
      <span
        className="flow-in absolute border-l-2 border-dotted border-ink-muted"
        style={{ left: x(average), top: axis - 62, height: 132 }}
      />
      <span
        className="flow-in absolute -translate-x-full pr-1.5 whitespace-nowrap text-ink-muted"
        style={{ left: x(average), top: axis + 54 }}
      >
        {COPY.compare.average(rupees(average))}
      </span>
      <span
        className="flow-in absolute border-l-2 border-ink"
        style={{ left: x(median), top: axis - 84, height: 164 }}
      />
      <span
        className="flow-in absolute -translate-x-1/2 whitespace-nowrap"
        style={{ left: x(median), top: axis + 84 }}
      >
        {COPY.compare.median(rupees(median))}
      </span>
    </div>
  );
}

/* The dimension line from the deal in loss to the median, and the handle that
   moves the deal along it */
function Measure({
  state,
  stage: { axis, width },
  versus: { x, median },
  value,
  pencil,
  act,
}: {
  state: State;
  stage: Size;
  versus: Versus;
  value: number;
  pencil: boolean;
  act: (action: Action) => void;
}) {
  const reached = atMedian(state);
  const at = x(value);
  const end = x(median);

  const move = (next: number) =>
    act({
      type: "offer",
      value: Math.min(median, Math.max(START, next)),
    });
  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    const handle = event.currentTarget;
    handle.focus({ preventScroll: true });
    handle.setPointerCapture(event.pointerId);
    const from = event.clientX;
    /* The window can be drawn scaled down (resizable-browser.tsx) */
    const drawn = handle.getBoundingClientRect().width / handle.offsetWidth;
    const perPx = (SCALE[1] - SCALE[0]) / (width * drawn);
    const drag = (e: PointerEvent) => move(value + (e.clientX - from) * perPx);
    const up = () => {
      handle.removeEventListener("pointermove", drag);
      handle.removeEventListener("pointerup", up);
      handle.removeEventListener("pointercancel", up);
    };
    handle.addEventListener("pointermove", drag);
    handle.addEventListener("pointerup", up);
    handle.addEventListener("pointercancel", up);
  };
  const onKeyDown = (event: React.KeyboardEvent) => {
    const next = {
      ArrowRight: value + 25,
      ArrowUp: value + 25,
      ArrowLeft: value - 25,
      ArrowDown: value - 25,
      Home: START,
      End: median,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    move(next);
  };

  return (
    <div className="type-micro">
      {!reached && (
        <span
          className="flow-measure absolute h-3 border-x border-pencil"
          style={{
            left: at,
            width: Math.max(0, end - at),
            top: axis - 84,
          }}
        >
          <span className="absolute inset-x-0 top-1/2 border-t border-pencil" />
        </span>
      )}
      <span
        className="flow-late absolute -translate-x-1/2 whitespace-nowrap text-pencil"
        style={{ left: Math.max(80, (at + end) / 2), top: axis - 106 }}
      >
        {reached ? COPY.compare.at : COPY.compare.below(rupees(median - value))}
      </span>

      {/* The pencil circles it; the ring goes once it's moved */}
      {state.offer === null && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute overflow-visible"
          style={{ left: at, top: axis }}
          width="1"
          height="1"
        >
          <path
            d={handRing(0, 0, 24, 20)}
            pathLength={1}
            className="flow-ring fill-none stroke-pencil"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </svg>
      )}
      {!reached && (
        <span
          className={`flow-late absolute -translate-x-1/2 whitespace-nowrap ${value < 0 ? "text-stop" : "text-ink"}`}
          style={{ left: Math.max(24, at), top: axis + 26 }}
        >
          {rupees(value)}
        </span>
      )}
      {pencil && (
        <PencilSimple
          aria-hidden="true"
          size={18}
          weight="fill"
          className="pointer-events-none absolute z-2 text-pencil"
          style={{ left: at + 5, top: axis - 24 }}
        />
      )}
      <div
        role="slider"
        data-focus="slider"
        tabIndex={0}
        aria-label={COPY.compare.slider}
        aria-valuemin={Math.round(START)}
        aria-valuemax={Math.round(median)}
        aria-valuenow={Math.round(value)}
        aria-valuetext={COPY.compare.sliderValue(
          rupees(value),
          rupees(MONTH.netRevenue + gainAt(state.offer)),
        )}
        onPointerDown={onPointerDown}
        onKeyDown={onKeyDown}
        className="absolute z-10 size-11 -translate-1/2 cursor-ew-resize touch-pan-y rounded-full"
        style={{ left: at, top: axis }}
      />
    </div>
  );
}
