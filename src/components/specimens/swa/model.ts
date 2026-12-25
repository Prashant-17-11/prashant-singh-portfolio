import {
  BUDGET,
  OPENING_BALANCE,
  ROWS,
  SWA_COPY as COPY,
  TODAY,
  type ColumnKey,
  type Row,
} from "../../../content/specimens/swa.ts";

/*
  The Swa specimen's rules, from the app itself: columns are found by name and
  rows by id, a row that can't be read is left out and named, and the phone's
  numbers come from its last copy of the sheet plus the changes not sent yet.
  The script and the visitor use the same actions.
*/

export type Column = { key: ColumnKey; name: string };
export type Entry = {
  id: string;
  date: string;
  type: "income" | "expense";
  amount: number;
  category: string;
};
type Change = { kind: "add"; entry: Entry } | { kind: "remove"; id: string };
type SheetRead =
  | { ok: true; entries: Entry[]; skipped: string[] }
  | { ok: false; message: string };
export type Phase = "idle" | "sending" | "checking";
type Line = keyof typeof COPY.narration;

export type State = {
  columns: Column[];
  rows: Row[];
  /* The phone's last copy of the sheet, and its changes not sent yet */
  copy: Entry[];
  skipped: string[];
  waiting: Change[];
  problem: string | null;
  phase: Phase;
  /* What the visitor last changed in the sheet: a row's id or a column */
  touched: string | null;
  /* Rows the last write added; they fill in cell by cell */
  arrived: string[];
  /* Each spoiled row's last amount that could be read, to put it back */
  readable: Record<string, string>;
  /* `tried`: Save was pressed, so what is missing gets a message */
  draft: { amount: string; category: string | null; tried: boolean } | null;
  /* The entry Undo would remove */
  toast: string | null;
  logged: number;
  line: Line;
  /* The line to show when the sheet has been checked or written */
  next: Line;
};

export type Action =
  | { type: "open" | "close" | "save" | "undo" | "hideToast" | "settle" }
  | { type: "amount"; text: string }
  | { type: "category"; name: string }
  | { type: "move" | "change" | "spoil" | "fix" | "rename" | "nameBack" }
  | { type: "edit"; id: string; text: string };

/* Digits, with or without separators and decimals, above zero */
export function readAmount(text: string): number | null {
  const clean = text.replaceAll(",", "").trim();
  if (!/^\d+(\.\d{1,2})?$/.test(clean)) return null;
  const amount = Number(clean);
  return amount > 0 ? amount : null;
}

/* What the app's amount field keeps: digits and the first point, with at most
   two decimals. Six digits before the point are enough here. */
export function typedAmount(text: string): string {
  const [whole, ...rest] = text.replace(/[^\d.]/g, "").split(".");
  const digits = whole.replace(/^0+(?=\d)/, "").slice(0, 6);
  return rest.length ? `${digits || "0"}.${rest.join("").slice(0, 2)}` : digits;
}

/* The amount in the log sheet; "50." is still 50 */
export const draftAmount = (text: string) =>
  readAmount(text.replace(/\.$/, ""));

const NEEDED: ColumnKey[] = ["id", "date", "type", "amount", "category"];

/* The first row of the sheet is its header, so entries start at row 2 */
export function readSheet(columns: Column[], rows: Row[]): SheetRead {
  const at = new Map(
    columns.map((column) => [column.name.trim().toLowerCase(), column.key]),
  );
  const missing = NEEDED.find((name) => !at.has(name));
  if (missing) return { ok: false, message: COPY.problem.column(missing) };

  const entries: Entry[] = [];
  const skipped: string[] = [];
  rows.forEach((row, i) => {
    const cell = (name: ColumnKey) => row[at.get(name)!];
    const amount = readAmount(cell("amount"));
    if (amount === null) {
      skipped.push(COPY.problem.amount(i + 2, cell("amount")));
      return;
    }
    entries.push({
      id: cell("id"),
      date: cell("date"),
      type: cell("type") === "income" ? "income" : "expense",
      amount,
      category: cell("category"),
    });
  });
  return { ok: true, entries, skipped };
}

/* Everything the phone knows: its copy of the sheet plus what it still has
   to send */
export function ledger(state: Pick<State, "copy" | "waiting">): Entry[] {
  return state.waiting.reduce(
    (entries, change) =>
      change.kind === "add"
        ? [...entries.filter((e) => e.id !== change.entry.id), change.entry]
        : entries.filter((e) => e.id !== change.id),
    state.copy,
  );
}

export function totals(entries: Entry[]) {
  /* Added in paise, so decimals never drift */
  const sum = (list: Entry[]) =>
    list.reduce((all, e) => all + Math.round(e.amount * 100), 0) / 100;
  const cameIn = sum(entries.filter((e) => e.type === "income"));
  const spent = sum(entries.filter((e) => e.type === "expense"));
  const budget = sum(entries.filter((e) => e.category === BUDGET.category));
  const share = budget / BUDGET.limit;
  return {
    cameIn,
    spent,
    yours: OPENING_BALANCE + cameIn - spent,
    budget,
    share,
    status: share > 1 ? "over" : share >= 0.8 ? "warning" : "ok",
  } as const;
}

/* Newest first; entries of one day keep the order they were logged in */
export const recent = (entries: Entry[], count: number) =>
  entries
    .map((entry, i) => ({ entry, i }))
    .sort((a, b) => b.entry.date.localeCompare(a.entry.date) || b.i - a.i)
    .slice(0, count)
    .map(({ entry }) => entry);

const toRow = (entry: Entry): Row => ({
  id: entry.id,
  date: entry.date,
  type: entry.type,
  amount: String(entry.amount),
  category: entry.category,
  note: "",
});

/* The row the buttons change: the newest one in the budget's category */
export const target = (rows: Row[]) =>
  rows.findLast((row) => row.category === BUDGET.category)!;

const RENAMED = "cost";
export const isRenamed = (state: State) =>
  state.columns.some((column) => column.name === RENAMED);
export const isSpoiled = (state: State) =>
  state.rows.some((row) => readAmount(row.amount) === null);

const COLUMNS = (
  ["id", "date", "type", "amount", "category", "note"] as ColumnKey[]
).map((key) => ({ key, name: key }));

const first = readSheet(COLUMNS, ROWS);
export const INITIAL: State = {
  columns: COLUMNS,
  rows: ROWS,
  copy: first.ok ? first.entries : [],
  skipped: [],
  waiting: [],
  problem: null,
  phase: "idle",
  touched: null,
  readable: {},
  arrived: [],
  draft: null,
  toast: null,
  logged: 0,
  line: "start",
  next: "start",
};

/* A normal amount, one that comes near the budget, one that goes over it */
const AMOUNTS = ["2340", "3240", "5240"];

/* A change made in the sheet; Swa sees it on its next check */
const inSheet = (
  state: State,
  change: Partial<State>,
  line: Line,
  next: Line,
): State => ({
  ...state,
  arrived: [],
  ...change,
  phase: "checking",
  line,
  next,
});

const withName = (state: State, name: string) =>
  state.columns.map((column) =>
    column.key === "amount" ? { ...column, name } : column,
  );

function editAmount(state: State, id: string, text: string) {
  const row = state.rows.find((r) => r.id === id);
  if (!row || row.amount === text) return state;
  const readable = readAmount(text) !== null;
  return inSheet(
    state,
    {
      rows: state.rows.map((r) => (r === row ? { ...r, amount: text } : r)),
      touched: id,
      readable:
        readAmount(row.amount) === null
          ? state.readable
          : { ...state.readable, [id]: row.amount },
    },
    readable ? "changing" : "spoiling",
    readable ? "changed" : "spoiled",
  );
}

/* The phone reaches the sheet: it reads first, and writes only when the
   sheet makes sense */
function settle(state: State): State {
  if (state.phase === "idle") return state;
  const read = readSheet(state.columns, state.rows);
  if (!read.ok)
    return {
      ...state,
      phase: "idle",
      problem: read.message,
      line: state.waiting.length ? "kept" : "renamed",
    };

  const known = {
    ...state,
    copy: read.entries,
    skipped: read.skipped,
    problem: null,
    line: state.next,
  };
  if (!state.waiting.length) return { ...known, phase: "idle" };
  if (state.phase === "checking") return { ...known, phase: "sending" };

  const rows = state.waiting.reduce((all, change) => {
    if (change.kind === "remove") return all.filter((r) => r.id !== change.id);
    /* A row that already arrived is never added twice */
    if (all.some((r) => r.id === change.entry.id)) return all;
    return [...all, toRow(change.entry)];
  }, state.rows);
  const after = readSheet(state.columns, rows);
  return {
    ...known,
    rows,
    copy: after.ok ? after.entries : read.entries,
    skipped: after.ok ? after.skipped : read.skipped,
    waiting: [],
    arrived: rows.filter((r) => !state.rows.includes(r)).map((r) => r.id),
    phase: "idle",
  };
}

export function apply(state: State, action: Action): State {
  switch (action.type) {
    case "open":
      return {
        ...state,
        draft: { amount: "", category: null, tried: false },
        toast: null,
        line: "logging",
      };
    case "close":
      return { ...state, draft: null, line: "start" };
    case "amount":
      return state.draft
        ? {
            ...state,
            draft: {
              ...state.draft,
              amount: typedAmount(action.text),
            },
          }
        : state;
    case "category":
      return state.draft
        ? { ...state, draft: { ...state.draft, category: action.name } }
        : state;
    case "save": {
      if (!state.draft) return state;
      const amount = draftAmount(state.draft.amount);
      const { category } = state.draft;
      if (amount === null || !category)
        return { ...state, draft: { ...state.draft, tried: true } };
      const entry: Entry = {
        id: `n${state.logged + 1}s${(state.logged * 7 + 3) % 10}`,
        date: TODAY,
        type: "expense",
        amount,
        category,
      };
      return {
        ...state,
        draft: null,
        waiting: [...state.waiting, { kind: "add", entry }],
        toast: entry.id,
        logged: state.logged + 1,
        phase: "sending",
        line: state.problem ? "kept" : "logged",
        next: "sent",
      };
    }
    case "undo": {
      const id = state.toast;
      if (!id) return state;
      const others = state.waiting.filter(
        (change) => change.kind !== "add" || change.entry.id !== id,
      );
      const sent = others.length === state.waiting.length;
      return {
        ...state,
        toast: null,
        waiting: sent ? [...others, { kind: "remove", id }] : others,
        phase: sent ? "sending" : others.length ? state.phase : "idle",
        line: sent ? "undoneSent" : "undone",
        next: sent ? "undoneSent" : "undone",
      };
    }
    case "hideToast":
      return { ...state, toast: null };
    case "settle":
      return settle(state);

    case "move": {
      const amount = state.columns.find((c) => c.key === "amount")!;
      const others = state.columns.filter((c) => c !== amount);
      /* Between date and type, or back after type */
      const at = state.columns.indexOf(amount) === 3 ? 1 : 3;
      return inSheet(
        state,
        { columns: others.toSpliced(at, 0, amount), touched: "amount" },
        "moving",
        "moved",
      );
    }
    case "change": {
      const row = target(state.rows);
      const next = AMOUNTS[(AMOUNTS.indexOf(row.amount) + 1) % AMOUNTS.length];
      return editAmount(state, row.id, next);
    }
    case "spoil":
      return editAmount(state, target(state.rows).id, "abc");
    case "fix":
      return state.rows
        .filter((row) => readAmount(row.amount) === null)
        .reduce(
          (fixed, row) =>
            editAmount(fixed, row.id, state.readable[row.id] ?? AMOUNTS[0]),
          state,
        );
    case "edit":
      return editAmount(state, action.id, action.text.trim());
    case "rename":
      return inSheet(
        state,
        { columns: withName(state, RENAMED), touched: "amount" },
        "renaming",
        "renamed",
      );
    case "nameBack":
      return inSheet(
        state,
        { columns: withName(state, "amount"), touched: "amount" },
        "restoring",
        "restored",
      );
  }
}

/* The story: log, edit in the sheet, rename a column, log while it's broken,
   name it back */
const SCRIPT: [number, Action][] = [
  [1, { type: "open" }],
  [1.6, { type: "amount", text: "2" }],
  [1.8, { type: "amount", text: "23" }],
  [2, { type: "amount", text: "234" }],
  [2.2, { type: "amount", text: "2340" }],
  [2.8, { type: "category", name: "Groceries" }],
  [3.5, { type: "save" }],
  [5.7, { type: "settle" }],
  [7.4, { type: "hideToast" }],
  [9, { type: "change" }],
  [11, { type: "settle" }],
  [13.6, { type: "rename" }],
  [15.4, { type: "settle" }],
  [18, { type: "open" }],
  [18.5, { type: "amount", text: "1" }],
  [18.7, { type: "amount", text: "18" }],
  [18.9, { type: "amount", text: "180" }],
  [19.4, { type: "category", name: "Transport" }],
  [20, { type: "save" }],
  [21.8, { type: "settle" }],
  [23, { type: "hideToast" }],
  [24.4, { type: "nameBack" }],
  [26, { type: "settle" }],
  [28, { type: "settle" }],
];
export const END = 30;
export const MOMENTS = [0, ...SCRIPT.map(([at]) => at), END];

/* The state after each action; a clock tick only has to find its place */
const FRAMES = SCRIPT.reduce<[number, State][]>(
  (frames, [at, action]) => [
    ...frames,
    [at, apply(frames[frames.length - 1][1], action)],
  ],
  [[0, INITIAL]],
);
export const scriptAt = (t: number) =>
  FRAMES.findLast(([at]) => at <= t)?.[1] ?? INITIAL;

/* The phone's sync line: always words and an icon, never colour alone */
export function syncLine(state: State) {
  if (state.phase === "checking")
    return { kind: "checking", text: COPY.sync.checking } as const;
  const count = state.waiting.length;
  if (state.problem)
    return {
      kind: "stuck",
      text: state.problem,
      detail: count ? COPY.sync.waiting(count) : undefined,
    } as const;
  if (state.phase === "sending")
    return { kind: "sending", text: COPY.sync.sending(count) } as const;
  if (state.skipped.length)
    return {
      kind: "stuck",
      text: state.skipped[0],
      detail: undefined,
    } as const;
  return { kind: "saved", text: COPY.sync.saved } as const;
}
