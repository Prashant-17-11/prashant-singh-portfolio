import assert from "node:assert/strict";
import { test } from "node:test";
import { DAYS, DEALS, SCALE } from "../../../content/specimens/dashboards.ts";
import {
  DIMENSIONS,
  END,
  INITIAL,
  LOSS,
  MOMENTS,
  apply,
  asks,
  atMedian,
  average,
  compare,
  dealsAt,
  dots,
  gainAt,
  groupBy,
  isLoss,
  median,
  narrate,
  perPolicy,
  scriptAt,
  total,
} from "./model.ts";

const month = total(DEALS);

test("each deal appears once, with whole, sensible amounts", () => {
  const keys = DEALS.map((deal) => DIMENSIONS.map((d) => deal[d]).join("|"));
  assert.equal(new Set(keys).size, DEALS.length);
  for (const { policies, premium, netRevenue } of DEALS) {
    assert.ok([policies, premium, netRevenue].every(Number.isInteger));
    assert.ok(policies > 0 && premium > 0 && netRevenue < premium);
  }
});

for (const by of DIMENSIONS) {
  test(`grouped by ${by}, the parts add up to the month`, () => {
    const groups = groupBy(DEALS, by);
    for (const key of Object.keys(month))
      assert.equal(
        groups.reduce((all, group) => all + group[key], 0),
        month[key],
        key,
      );
  });

  test(`grouped by ${by}, no group is in loss and the highest is first`, () => {
    const nets = groupBy(DEALS, by).map((group) => group.netRevenue);
    assert.ok(nets.every((net) => net > 0));
    assert.deepEqual(
      nets,
      [...nets].sort((a, b) => b - a),
    );
  });

  test(`by ${by}, the deal in loss is below its similar deals`, () => {
    const deal = DEALS.find(isLoss);
    const result = compare(DEALS, deal, by);
    assert.ok(result.similar.includes(deal) && result.similar.length >= 5);
    assert.ok(result.similar.every((d) => d.category === deal.category));
    assert.equal(result.value, Math.min(...result.similar.map(perPolicy)));
    assert.ok(result.value < result.average && result.average < result.median);
    assert.equal(result.gap, result.value - result.median);
  });
}

test("exactly one deal is in loss", () => {
  assert.equal(month.inLoss, 1);
});

test("no two dots cover each other, for any grouping", () => {
  const deal = DEALS.find(isLoss);
  for (const by of DIMENSIONS) {
    const values = compare(DEALS, deal, by).similar.map(perPolicy);
    const placed = dots(values, SCALE);
    assert.ok(placed.every(({ at }) => at > 0 && at < 1));
    placed.forEach((a, i) =>
      placed
        .slice(i + 1)
        .forEach((b) =>
          assert.ok(a.lane !== b.lane || Math.abs(a.at - b.at) >= 0.035),
        ),
    );
  }
});

test("median and average", () => {
  assert.equal(median([9, 1, 5]), 5);
  assert.equal(median([10, 1, 4, 2]), 3);
  assert.equal(average([1, 2, 6]), 3);
});

test("the days add up to the same month as the deals", () => {
  assert.equal(DAYS.length, 31);
  for (const key of ["netRevenue", "policies"]) {
    assert.ok(DAYS.every((day) => Number.isInteger(day[key]) && day[key] > 0));
    assert.equal(
      DAYS.reduce((all, day) => all + day[key], 0),
      month[key],
    );
  }
});

test("only a new reader asks the server; regrouping never does", () => {
  const deals = apply(INITIAL, { type: "view", view: "deals" });
  assert.ok(asks(INITIAL, { type: "view", view: "deals" }));
  assert.ok(asks(deals, { type: "view", view: "overview" }));
  for (const action of [
    { type: "group", by: "area" },
    { type: "compare" },
    { type: "back" },
  ])
    assert.ok(!asks(deals, action));
});

test("the script starts loading and ends with the deal at the median", () => {
  assert.ok(scriptAt(0).loading);
  const { state, loading, days } = scriptAt(END);
  assert.ok(!loading && state.asked && state.view === "deals");
  assert.equal(state.regrouped, 2);
  assert.equal(days, DAYS.length);
  assert.ok(atMedian(state));
});

test("every moment of the script has its own line", () => {
  const lines = MOMENTS.map((t) => {
    const { state, loading } = scriptAt(t);
    return narrate(state, loading, null);
  });
  assert.ok(lines.every(Boolean));
  assert.ok(new Set(lines).size >= 7);
});

test("moving the deal changes the month by the same amount", () => {
  const { median } = compare(DEALS, LOSS, "maker");
  assert.equal(gainAt(null), 0);
  assert.equal(
    total(dealsAt(median)).netRevenue - month.netRevenue,
    gainAt(median),
  );
  assert.equal(total(dealsAt(median)).inLoss, 0);
});
