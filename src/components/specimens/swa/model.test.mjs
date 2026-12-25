import assert from "node:assert/strict";
import { test } from "node:test";
import { ROWS } from "../../../content/specimens/swa.ts";
import {
  END,
  INITIAL,
  MOMENTS,
  apply,
  isRenamed,
  isSpoiled,
  ledger,
  readAmount,
  recent,
  scriptAt,
  syncLine,
  target,
  totals,
  typedAmount,
} from "./model.ts";

const run = (state, ...actions) =>
  actions.reduce(
    (s, a) => apply(s, typeof a === "string" ? { type: a } : a),
    state,
  );
const log = (amount, name = "Groceries") => [
  "open",
  { type: "amount", text: amount },
  { type: "category", name },
  "save",
];
const sums = (state) => totals(ledger(state));

test("the data adds up", () => {
  assert.deepEqual(sums(INITIAL), {
    cameIn: 62000,
    spent: 24160,
    yours: 56240,
    budget: 5200,
    share: 0.52,
    status: "ok",
  });
  assert.equal(new Set(ROWS.map((r) => r.id)).size, ROWS.length);
});

test("an amount is digits above zero", () => {
  assert.equal(readAmount("2,340"), 2340);
  assert.equal(readAmount("12.50"), 12.5);
  for (const bad of ["abc", "", "0", "-5", "1e3", "12 abc"])
    assert.equal(readAmount(bad), null, bad);
});

test("the amount field never turns one amount into another", () => {
  for (const [typed, kept] of [
    ["50.75", "50.75"],
    ["50.", "50."],
    [".5", "0.5"],
    ["1.2.3", "1.23"],
    ["12.345", "12.34"],
    ["₹1,200", "1200"],
    ["007", "7"],
    ["abc", ""],
  ])
    assert.equal(typedAmount(typed), kept, typed);
  const sent = run(INITIAL, ...log("50.75"), "settle");
  assert.equal(sent.rows.at(-1).amount, "50.75");
  assert.equal(sums(sent).yours, 56189.25);
  assert.equal(run(INITIAL, ...log("50.")).waiting[0].entry.amount, 50);
  const paise = run(INITIAL, ...log("0.1"), "settle", ...log("0.2"), "settle");
  assert.equal(sums(paise).budget, 5200.3);
});

test("Save without an amount or a category asks for it and logs nothing", () => {
  for (const amount of ["", "0", "0.00"]) {
    const asked = run(INITIAL, ...log(amount));
    assert.equal(asked.draft.tried, true, amount);
    assert.equal(asked.waiting.length, 0);
  }
  const noCategory = run(
    INITIAL,
    "open",
    { type: "amount", text: "50" },
    "save",
  );
  assert.equal(noCategory.draft.tried, true);
  assert.equal(run(noCategory, "close", "open").draft.tried, false);
});

test("a logged entry counts at once, and the numbers stay when it's sent", () => {
  const saved = run(INITIAL, ...log("2340"));
  assert.equal(saved.rows.length, ROWS.length);
  assert.equal(sums(saved).yours, 53900);
  assert.equal(syncLine(saved).kind, "sending");
  const sent = run(saved, "settle");
  assert.equal(sent.rows.at(-1).amount, "2340");
  assert.deepEqual(sums(sent), sums(saved));
  assert.equal(syncLine(sent).kind, "saved");
  assert.deepEqual(sent.arrived, [sent.rows.at(-1).id]);
  assert.deepEqual(run(sent, "move").arrived, []);
  assert.equal(recent(ledger(sent), 1)[0].amount, 2340);
});

test("Save needs an amount and a category", () => {
  assert.equal(run(INITIAL, "open", "save").waiting.length, 0);
  assert.equal(
    run(INITIAL, "open", { type: "amount", text: "0" }, "save").waiting.length,
    0,
  );
});

test("Undo works before and after the entry is sent", () => {
  const before = run(INITIAL, ...log("500"), "undo");
  assert.deepEqual([before.waiting, before.phase], [[], "idle"]);
  const after = run(INITIAL, ...log("500"), "settle", "undo");
  assert.deepEqual(sums(after), sums(INITIAL));
  assert.deepEqual(run(after, "settle").rows, ROWS);
});

test("a moved column changes nothing", () => {
  const moved = run(INITIAL, "move", "settle");
  assert.notDeepEqual(moved.columns, INITIAL.columns);
  assert.deepEqual(moved.copy, INITIAL.copy);
  assert.deepEqual(run(moved, "move").columns, INITIAL.columns);
});

test("an edited amount is followed after the check, through every status", () => {
  let state = run(INITIAL, ...log("2340"), "settle");
  const seen = [sums(state).status];
  for (let i = 0; i < 2; i++) {
    const edited = run(state, "change");
    assert.deepEqual(sums(edited), sums(state));
    state = run(edited, "settle");
    seen.push(sums(state).status);
  }
  assert.deepEqual(seen, ["ok", "warning", "over"]);
});

test("a row that can't be read is left out and named, then comes back", () => {
  const bad = run(INITIAL, "spoil", "settle");
  assert.ok(isSpoiled(bad));
  assert.equal(bad.copy.length, ROWS.length - 1);
  assert.match(syncLine(bad).text, /row 8.*‘abc’/);
  const fixed = run(bad, "fix", "settle");
  assert.deepEqual(fixed.copy, INITIAL.copy);
  assert.equal(syncLine(fixed).kind, "saved");
});

test("a renamed column stops Swa, keeps the numbers, and loses nothing", () => {
  const broken = run(INITIAL, "rename", "settle");
  assert.ok(isRenamed(broken));
  assert.match(syncLine(broken).text, /no ‘amount’ column/);
  assert.deepEqual(sums(broken), sums(INITIAL));
  const waiting = run(broken, ...log("180", "Transport"), "settle");
  assert.equal(waiting.rows.length, ROWS.length);
  assert.equal(waiting.waiting.length, 1);
  assert.match(syncLine(waiting).detail, /1 waiting/);
  const back = run(waiting, "nameBack", "settle", "settle");
  assert.equal(back.rows.length, ROWS.length + 1);
  assert.deepEqual(sums(back), sums(waiting));
  assert.equal(syncLine(back).kind, "saved");
});

test("an edit made in the sheet survives an entry on its way", () => {
  const both = run(
    INITIAL,
    ...log("500"),
    { type: "edit", id: "m9b4", text: "1000" },
    "settle",
    "settle",
  );
  assert.equal(both.rows.length, ROWS.length + 1);
  assert.equal(sums(both).budget, 5200 - 450 + 500);
});

test("the script tells the whole story and ends saved", () => {
  const states = MOMENTS.map(scriptAt);
  const lines = new Set(states.map((s) => syncLine(s).kind));
  assert.deepEqual([...lines].sort(), [
    "checking",
    "saved",
    "sending",
    "stuck",
  ]);
  const end = scriptAt(END);
  assert.equal(end.phase, "idle");
  assert.equal(end.rows.length, ROWS.length + 2);
  assert.equal(end.toast ?? end.draft ?? end.problem, null);
  assert.equal(target(end.rows).amount, "3240");
  assert.equal(sums(end).status, "warning");
  assert.deepEqual(scriptAt(0), INITIAL);
});
