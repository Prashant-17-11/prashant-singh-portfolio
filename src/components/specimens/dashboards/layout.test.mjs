import assert from "node:assert/strict";
import { test } from "node:test";
import { DAYS, DEALS, SCALE } from "../../../content/specimens/dashboards.ts";
import { block, columns, comparison, daily, stageAt } from "./layout.ts";
import { DIMENSIONS, LOSS, compare, dealsAt, isLoss } from "./model.ts";

const overlap = (a, b) =>
  Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) > 0.01 &&
  Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) > 0.01;

const shown = (placed) =>
  [...placed].filter(([, box]) => box.kind !== "hidden");

/* Desktop, narrow desktop, tablet and mobile: about the stage's sizes in the window */
for (const [width, height] of [
  [866, 252],
  [650, 212],
  [684, 287],
  [335, 255],
  [311, 255],
]) {
  const stage = stageAt(DEALS, width, height);
  for (const by of DIMENSIONS) {
    /* The month as it was, and with the deal in loss at the median */
    const { median } = compare(DEALS, LOSS, by);
    for (const offer of [null, median])
      test(`${width} px, by ${by}, ${offer ? "repaired" : "as it was"}: each tile's area is its net revenue`, () => {
        const { placed, heads } = columns(dealsAt(offer), by, stage);
        const tiles = shown(placed);
        assert.equal(tiles.length, DEALS.length);
        for (const head of heads) assert.ok(head.top >= 40, "room for names");
        tiles.forEach(([deal, box], i) => {
          const rate = (box.w * box.h) / Math.abs(deal.netRevenue);
          assert.ok(Math.abs(rate / stage.area - 1) < 0.0001);
          assert.ok(box.x >= 0 && box.x + box.w <= width);
          assert.ok(box.y >= 0 && box.y + box.h <= height);
          assert.ok(Math.min(box.w, box.h) >= 6, `${box.w} x ${box.h}`);
          assert.ok(
            isLoss(deal)
              ? box.y >= stage.line
              : box.y + box.h <= stage.line + 0.01,
          );
          tiles
            .slice(i + 1)
            .forEach(([, other]) => assert.ok(!overlap(box, other)));
        });
      });

    test(`${width} px, by ${by}: no two dots cover each other`, () => {
      const { placed, similar } = comparison(DEALS, LOSS, by, stage, SCALE);
      const spots = shown(placed);
      assert.equal(spots.length, similar.length);
      spots.forEach(([, a], i) =>
        spots.slice(i + 1).forEach(([, b]) => assert.ok(!overlap(a, b))),
      );
    });
  }
  test(`${width} px: the block holds every deal but the loss, then all`, () => {
    assert.equal(shown(block(DEALS, stage)).length, DEALS.length - 1);
    assert.equal(shown(block(dealsAt(700), stage)).length, DEALS.length);
  });

  test(`${width} px: the days close into the block the deals open from`, () => {
    const { bars, slices } = daily(DAYS, stage);
    for (const boxes of [bars, slices])
      boxes.forEach((box, i) => {
        const rate = (box.w * box.h) / DAYS[i].netRevenue;
        assert.ok(Math.abs(rate / stage.area - 1) < 0.0001);
        assert.ok(box.x >= 0 && box.x + box.w <= width);
        assert.ok(box.y >= stage.line - stage.tallest - 0.01);
      });
    const tiles = shown(block(DEALS, stage)).map(([, box]) => box);
    const edges = (boxes) => [
      Math.min(...boxes.map((b) => b.x)),
      Math.max(...boxes.map((b) => b.x + b.w)),
      Math.min(...boxes.map((b) => b.y)),
      Math.max(...boxes.map((b) => b.y + b.h)),
    ];
    edges(slices).forEach((edge, i) =>
      assert.ok(Math.abs(edge - edges(tiles)[i]) < 0.01),
    );
  });
}
