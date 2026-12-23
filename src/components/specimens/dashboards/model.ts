import {
  DASHBOARDS_COPY as COPY,
  DAYS,
  DEALS,
  type Deal,
  type Dimension,
} from "../../../content/specimens/dashboards.ts";

/*
  "One month, two readers". Everything the dashboard shows is worked out here
  from one list of deals, so the overview, every grouping and the comparison
  always agree. The screen's state is folded from a list of actions, so the
  script at any moment is a pure function of the clock (the server renders its
  end). Once the visitor takes over, the same actions change the state.
*/

export const DIMENSIONS: Dimension[] = ["insurer", "area", "maker", "category"];

export type View = "overview" | "deals";

export type State = {
  view: View;
  by: Dimension;
  /* The deal in loss is open, beside the deals it is compared with */
  comparing: boolean;
  /* What that deal earns per policy, once it's moved; null before */
  offer: number | null;
  /* Business development has signed in at least once */
  asked: boolean;
  regrouped: number;
};

export const INITIAL: State = {
  view: "overview",
  by: "insurer",
  comparing: false,
  offer: null,
  asked: false,
  regrouped: 0,
};

export type Action =
  | { type: "view"; view: View }
  | { type: "group"; by: Dimension }
  | { type: "compare" }
  | { type: "back" }
  | { type: "offer"; value: number }
  | { type: "follow" };

export function apply(state: State, action: Action): State {
  switch (action.type) {
    case "view":
      /* Another person signs in, to a fresh screen */
      return {
        ...INITIAL,
        view: action.view,
        offer: state.offer,
        asked: state.asked || action.view === "deals",
      };
    case "group":
      return {
        ...state,
        by: action.by,
        regrouped: state.regrouped + (action.by === state.by ? 0 : 1),
        /* Other similar deals have another median, so the move starts again */
        offer: state.comparing ? null : state.offer,
      };
    case "compare":
      return { ...state, comparing: true };
    case "back":
      return { ...state, comparing: false };
    case "offer":
      return { ...state, offer: action.value };
    case "follow":
      return state;
  }
}

/* Only signing in waits for the server; the rest is worked out here */
export const asks = (state: State, action: Action) =>
  action.type === "view" && action.view !== state.view;

export type Totals = {
  policies: number;
  premium: number;
  netRevenue: number;
  deals: number;
  inLoss: number;
};

export const isLoss = (deal: Deal) => deal.netRevenue < 0;

/* The overview, and the total of any group */
export function total(deals: Deal[]): Totals {
  const sum = (key: "policies" | "premium" | "netRevenue") =>
    deals.reduce((all, deal) => all + deal[key], 0);
  return {
    policies: sum("policies"),
    premium: sum("premium"),
    netRevenue: sum("netRevenue"),
    deals: deals.length,
    inLoss: deals.filter(isLoss).length,
  };
}

export type Group = Totals & { name: string };

/* The same deals, grouped another way; the highest net revenue comes first */
export function groupBy(deals: Deal[], by: Dimension): Group[] {
  const names = [...new Set(deals.map((deal) => deal[by]))];
  return names
    .map((name) => ({
      name,
      ...total(deals.filter((deal) => deal[by] === name)),
    }))
    .sort((a, b) => b.netRevenue - a.netRevenue);
}

/* Deals differ in size, so they are compared per policy */
export const perPolicy = (deal: Deal) => deal.netRevenue / deal.policies;

export function median(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2
    ? sorted[middle]
    : (sorted[middle - 1] + sorted[middle]) / 2;
}

export const average = (values: number[]) =>
  values.reduce((all, value) => all + value, 0) / values.length;

/* One deal against similar ones in the same month: those that share its
   insurer, area or maker, always within its vehicle category, since a car
   policy earns far more than a two wheeler's. The deal itself counts too. */
export function compare(deals: Deal[], deal: Deal, by: Dimension) {
  const similar = deals.filter(
    (other) => other[by] === deal[by] && other.category === deal.category,
  );
  const values = similar.map(perPolicy);
  const typical = median(values);
  return {
    similar,
    value: perPolicy(deal),
    median: typical,
    average: average(values),
    /* Negative when the deal earns less than the typical one */
    gap: perPolicy(deal) - typical,
  };
}

/* Where each dot sits on the comparison's scale: `at` is 0 to 1 along it, and
   `lane` moves a dot up or down so that none cover each other */
export function dots(
  values: number[],
  [from, to]: [number, number],
  room = 0.035 /* a dot and its gap, as a share of the scale */,
) {
  const order = [0, -1, 1, -2, 2, -3, 3, -4, 4];
  const placed: { at: number; lane: number }[] = [];
  return values.map((value) => {
    const at = (value - from) / (to - from);
    const lane =
      order.find((lane) =>
        placed.every((p) => p.lane !== lane || Math.abs(p.at - at) >= room),
      ) ?? 0;
    const dot = { at, lane };
    placed.push(dot);
    return dot;
  });
}

export const rupees = (n: number) =>
  `${n < 0 ? "−" : ""}₹${Math.abs(Math.round(n)).toLocaleString("en-IN")}`;

export const MONTH = total(DEALS);
/* The month so far, after a number of days */
export const earnedBy = (days: number) =>
  DAYS.slice(0, days).reduce((all, day) => all + day.netRevenue, 0);
export const LOSS = DEALS.find(isLoss)!;
const START = perPolicy(LOSS);

/* What the month gains when the deal in loss earns this much per policy */
export const gainAt = (offer: number | null) =>
  offer === null ? 0 : Math.round((offer - START) * LOSS.policies);

/* The month as it would be with that change. Tiles need some area, so a deal
   that earns exactly nothing counts as one rupee. */
export const dealsAt = (offer: number | null) =>
  offer === null
    ? DEALS
    : DEALS.map((deal) =>
        deal === LOSS
          ? { ...deal, netRevenue: deal.netRevenue + gainAt(offer) || 1 }
          : deal,
      );

export const atMedian = (state: State) =>
  state.offer !== null &&
  state.offer >= compare(DEALS, LOSS, state.by).median - 0.5;

/* The script: what happens, and when, in seconds */
export const FIRST_LOAD = 1.2;
/* The bars come together into one block, then the answer arrives */
export const RELOAD = 1.6;
/* The days arrive one after the other, and the total counts up */
const RISE = 2.2;
const SCRIPT: { t: number; action: Action }[] = [
  { t: 7, action: { type: "view", view: "deals" } },
  { t: 12.6, action: { type: "group", by: "area" } },
  { t: 15.4, action: { type: "group", by: "maker" } },
  { t: 18.8, action: { type: "compare" } },
  { t: 27, action: { type: "back" } },
];
/* The deal in loss is moved to the median between these */
const MOVE = { from: 23, to: 25.2 };
export const END = 30.4;

export const MOMENTS = [
  0,
  FIRST_LOAD,
  SCRIPT[0].t,
  SCRIPT[0].t + RELOAD,
  ...SCRIPT.slice(1).map(({ t }) => t),
  MOVE.to,
  END,
].sort((a, b) => a - b);

export function scriptAt(t: number) {
  let state = INITIAL;
  let loadingUntil = FIRST_LOAD;
  for (const { t: at, action } of SCRIPT) {
    if (at > t) break;
    if (asks(state, action)) loadingUntil = at + RELOAD;
    state = apply(state, action);
  }
  if (t >= MOVE.from) {
    const u = Math.min(1, (t - MOVE.from) / (MOVE.to - MOVE.from));
    const eased = u * u * (3 - 2 * u);
    const { median } = compare(DEALS, LOSS, state.by);
    state = { ...state, offer: START + (median - START) * eased };
  }
  return {
    state,
    loading: t < loadingUntil,
    /* How many days are drawn */
    days: Math.round(
      Math.min(1, Math.max(0, (t - FIRST_LOAD) / RISE)) * DAYS.length,
    ),
    moving: t >= MOVE.from && t < MOVE.to,
  };
}

/* What just happened, in words. The amount while the deal moves is left to
   the slider, so a screen reader isn't told every step. */
export function narrate(
  state: State,
  loading: boolean,
  followed: Deal | null,
): string {
  const lines = COPY.narration;
  const gain = gainAt(state.offer);
  if (loading) return state.view === "deals" ? lines.asking : lines.loading;
  if (state.view === "overview")
    return lines.overview(MONTH.inLoss, MONTH.deals);
  if (state.comparing) {
    if (atMedian(state)) return lines.fixed(rupees(gain));
    if (gain > 0) return lines.move;
    const { similar, gap } = compare(DEALS, LOSS, state.by);
    return lines.compare(similar.length, rupees(-gap));
  }
  if (followed)
    return lines.follow(COPY.deal(followed), rupees(followed.netRevenue));
  if (gain > 0)
    return atMedian(state)
      ? lines.fixed(rupees(gain))
      : lines.partly(rupees(gain));
  return state.regrouped === 0 && state.by === INITIAL.by
    ? lines.split(DEALS.length, groupBy(DEALS, state.by)[0].name)
    : lines.regroup(DEALS.length, COPY.dimensions[state.by]);
}
