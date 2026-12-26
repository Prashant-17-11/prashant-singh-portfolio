import assert from "node:assert/strict";
import { test } from "node:test";
import { CHUNKS, MOMENTS, T, snapshot } from "./model.ts";

test("now: a stopped app costs only the minutes until the restart", () => {
  const s = snapshot("now", T.end);
  assert.equal(s.counts.sent, CHUNKS);
  assert.equal(s.counts.lostMinutes, 6);
  assert.equal(s.server.routeShare, 97);
});

test("first version: the route before the restart never arrives", () => {
  const s = snapshot("first", T.end);
  assert.equal(s.server.routeShare, 38);
});

test("the retry is saved twice only in the first version", () => {
  assert.equal(snapshot("first", T.end).summary.visits, 3);
  assert.equal(snapshot("now", T.end).summary.visits, 2);
  assert.equal(snapshot("now", T.retry).server.checked, true);
});

test("the server hears of the gap only when its chunk arrives", () => {
  assert.equal(snapshot("now", T.restarted).server.gapMinutes, 0);
  assert.equal(snapshot("now", T.end).server.gapMinutes, 6);
  assert.equal(snapshot("first", T.closed).server.gapMinutes, 0);
  assert.equal(snapshot("first", T.end).server.gapMinutes, 111);
});

test("finished chunks wait in the area with no signal, then are sent", () => {
  assert.equal(snapshot("now", T.signalBack).counts.waiting, 2);
  assert.equal(snapshot("now", T.chunksSent).counts.waiting, 0);
});

test("the drawn pieces cover the travelled route with no overlap", () => {
  for (const version of ["first", "now"])
    for (const t of MOMENTS) {
      const { trail, p } = snapshot(version, t);
      let at = 0;
      for (const piece of trail) {
        assert.ok(Math.abs(piece.from - at) < 1e-9);
        at = piece.to;
      }
      assert.ok(Math.abs(at - p) < 1e-9);
    }
});
