import type { Day, Deal, Dimension } from "@/content/specimens/dashboards";
import { compare, dots, groupBy, isLoss, perPolicy, total } from "./model.ts";

/*
  Where each deal sits, for every view of the month. The same 40 tiles make
  every picture, and a tile keeps its area (its net revenue) in all of them:
  one block for the month, then a column for each group, filled with its deals.
  A deal in loss hangs below the line. In the comparison the tiles turn into
  dots on a line of net revenue per policy.

  Everything is in px, for a stage of the given width.
*/

export type Box = { x: number; y: number; w: number; h: number };
export type Placed = Box & { kind: "tile" | "dot" | "hidden" };

export type Stage = {
  width: number;
  height: number;
  line: number; /* profit stands on it, a loss hangs from it */
  tallest: number; /* the highest column */
  axis: number; /* the comparison's scale */
  area: number; /* px² for each rupee of net revenue */
};

const WIDEST = 0.34; /* the car column, the largest group, as a share */
export const dotSize = (width: number) => (width < 600 ? 14 : 20);

/* The area for a rupee comes from the real month, so a month that earns more
   is drawn larger */
export function stageAt(deals: Deal[], width: number, height: number): Stage {
  const line = height - 42;
  const tallest = line - 42;
  const largest = groupBy(deals, "category")[0].name;
  const earned = deals
    .filter((deal) => deal.category === largest && !isLoss(deal))
    .reduce((all, deal) => all + deal.netRevenue, 0);
  return {
    width,
    height,
    line,
    tallest,
    axis: Math.round(height / 2),
    area: (WIDEST * width * tallest) / earned,
  };
}

/* Fill a box with one tile per value, as near to square as they go
   (a squarified treemap). Values come largest first. */
export function fill(values: number[], box: Box): Box[] {
  const scale = (box.w * box.h) / values.reduce((a, b) => a + b, 0);
  const areas = values.map((value) => value * scale);
  const out: Box[] = [];
  let rest = { ...box };
  let i = 0;
  const worst = (row: number[], side: number) => {
    const sum = row.reduce((a, b) => a + b, 0);
    const depth = sum / side;
    return Math.max(
      ...row.map((a) => Math.max(depth / (a / depth), a / depth / depth)),
    );
  };
  while (i < areas.length) {
    const side = Math.min(rest.w, rest.h);
    const row = [areas[i]];
    while (
      i + row.length < areas.length &&
      worst([...row, areas[i + row.length]], side) <= worst(row, side)
    )
      row.push(areas[i + row.length]);
    const depth = row.reduce((a, b) => a + b, 0) / side;
    let along = 0;
    for (const area of row) {
      const length = area / depth;
      out.push(
        rest.w >= rest.h
          ? { x: rest.x, y: rest.y + along, w: depth, h: length }
          : { x: rest.x + along, y: rest.y, w: length, h: depth },
      );
      along += length;
    }
    rest =
      rest.w >= rest.h
        ? { ...rest, x: rest.x + depth, w: rest.w - depth }
        : { ...rest, y: rest.y + depth, h: rest.h - depth };
    i += row.length;
  }
  return out;
}

/* Tiles fill upwards from the line, the largest at the bottom */
const upwards = (boxes: Box[], line: number) =>
  boxes.map((box) => ({ ...box, y: line - box.y - box.h }));

const largestFirst = (deals: Deal[]) =>
  [...deals].sort((a, b) => b.netRevenue - a.netRevenue);

/* The whole month, as one block */
export function block(deals: Deal[], stage: Stage): Map<Deal, Placed> {
  const { width, line, tallest, area } = stage;
  const w = (total(deals).netRevenue * area) / tallest;
  const x = (width - w) / 2;
  const earning = largestFirst(deals.filter((deal) => !isLoss(deal)));
  const boxes = upwards(
    fill(
      earning.map((deal) => deal.netRevenue),
      { x, y: 0, w, h: tallest },
    ),
    line,
  );
  const placed = new Map<Deal, Placed>(
    earning.map((deal, i) => [deal, { ...boxes[i], kind: "tile" }]),
  );
  /* A total hides its losses: the deal waits inside the block */
  for (const deal of deals.filter(isLoss))
    placed.set(deal, {
      x: x + w / 2,
      y: line - 40,
      w: 24,
      h: 24,
      kind: "hidden",
    });
  return placed;
}

/* The month by day: a bar for each day, and the same bars side by side as one
   block. A day's area is its net revenue, on the same scale as the deals, so
   the block is the one the deals split from. */
const BAR = 0.72; /* of a day's slot */
export function daily(days: Day[], stage: Stage) {
  const { width, line, tallest, area } = stage;
  const slot = width / days.length;
  const w = slot * BAR;
  const height = (netRevenue: number) => (netRevenue * area) / w;
  const earned = days.reduce((all, day) => all + day.netRevenue, 0);
  let x = (width - (earned * area) / tallest) / 2;
  return {
    slot,
    average: {
      value: earned / days.length,
      y: line - height(earned / days.length),
    },
    bars: days.map(({ netRevenue }, i): Box => ({
      x: slot * i + (slot - w) / 2,
      y: line - height(netRevenue),
      w,
      h: height(netRevenue),
    })),
    slices: days.map(({ netRevenue }): Box => {
      const box = {
        x,
        y: line - tallest,
        w: (netRevenue * area) / tallest,
        h: tallest,
      };
      x += box.w;
      return box;
    }),
  };
}

export type Column = {
  name: string;
  netRevenue: number;
  center: number;
  top: number;
  width: number;
};

/* One column per group, all as wide as each other */
export function columns(deals: Deal[], by: Dimension, stage: Stage) {
  const { width, line, area } = stage;
  const groups = groupBy(deals, by).map(({ name, netRevenue }) => {
    const own = deals.filter((deal) => deal[by] === name);
    const earning = largestFirst(own.filter((deal) => !isLoss(deal)));
    return {
      name,
      netRevenue,
      earning,
      losing: own.filter(isLoss),
      earned: earning.reduce((all, deal) => all + deal.netRevenue, 0),
    };
  });
  const most = Math.max(...groups.map((group) => group.earned));
  const w = (most * area) / stage.tallest;
  const slot = width / groups.length;
  const placed = new Map<Deal, Placed>();

  const heads: Column[] = groups.map((group, i) => {
    const center = slot * (i + 0.5);
    const x = center - w / 2;
    const h = (group.earned * area) / w;
    upwards(
      fill(
        group.earning.map((deal) => deal.netRevenue),
        { x, y: 0, w, h },
      ),
      line,
    ).forEach((box, j) =>
      placed.set(group.earning[j], { ...box, kind: "tile" }),
    );
    for (const deal of group.losing) {
      const size = -deal.netRevenue * area;
      const lossWidth = Math.min(w, Math.sqrt(size * 1.8));
      placed.set(deal, {
        x,
        y: line,
        w: lossWidth,
        h: size / lossWidth,
        kind: "tile",
      });
    }
    return {
      name: group.name,
      netRevenue: group.netRevenue,
      center,
      top: line - h,
      width: w,
    };
  });
  return { placed, heads };
}

/* The comparison: similar deals as dots, the rest out of the way */
export function comparison(
  deals: Deal[],
  deal: Deal,
  by: Dimension,
  stage: Stage,
  scale: [number, number],
) {
  const { width, height, axis } = stage;
  const result = compare(deals, deal, by);
  const size = dotSize(width);
  const x = (value: number) =>
    ((value - scale[0]) / (scale[1] - scale[0])) * width;
  const spots = dots(result.similar.map(perPolicy), scale, (size + 2) / width);
  const placed = new Map<Deal, Placed>(
    result.similar.map((similar, i) => [
      similar,
      {
        x: spots[i].at * width - size / 2,
        y: axis + spots[i].lane * (size + 2) - size / 2,
        w: size,
        h: size,
        kind: "dot",
      },
    ]),
  );
  for (const other of deals)
    if (!placed.has(other))
      placed.set(other, {
        x: x(perPolicy(other)),
        y: height,
        w: size,
        h: size,
        kind: "hidden",
      });
  return { placed, x, ...result };
}
