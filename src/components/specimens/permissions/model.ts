import {
  PAYOUT_DUE,
  type Mode,
  type Person,
} from "@/content/specimens/permissions";

/*
  "One screen, three people". The screen's state is folded from a list of
  events, so the script at any moment is a pure function of the clock (the
  server renders its end). Once the visitor takes over, the same actions
  change the state directly.
*/

export type Page = "policies" | "settings";

export type State = {
  person: Person;
  page: Page;
  /* The accountant may approve payouts under ₹50,000 */
  granted: boolean;
  /* 2023: the admin asked for it, and was told it needs a release */
  askedIn2023: boolean;
  approved: boolean;
};

export const INITIAL: State = {
  person: "owner",
  page: "policies",
  granted: false,
  askedIn2023: false,
  approved: false,
};

export type Action =
  | { type: "person"; person: Person }
  | { type: "page"; page: Page }
  | { type: "grant"; on: boolean }
  | { type: "approve" };

/* What changing state means. Changes that need the server's answer (a person,
   a page, permissions) show the skeleton first; approving doesn't. */
export function apply(state: State, action: Action, mode: Mode): State {
  switch (action.type) {
    case "person":
      return { ...state, person: action.person, page: "policies" };
    case "page":
      return { ...state, page: action.page };
    case "grant":
      return mode === "today"
        ? { ...state, granted: action.on, approved: false }
        : { ...state, askedIn2023: true };
    case "approve":
      return { ...state, approved: true };
  }
}
export const reloads = (action: Action, mode: Mode) =>
  action.type !== "approve" && !(action.type === "grant" && mode === "2023");

/* What each person can see and do: fixed roles, plus per person grants */
export function can(state: State) {
  const { person, granted } = state;
  return {
    seeCommission: person !== "executive",
    seePayout: person !== "executive",
    issuePolicy: person === "executive",
    approvePayout:
      person === "owner" ||
      (person === "accountant" && granted && PAYOUT_DUE < 50000),
    openSettings: person === "owner",
  };
}

/* First load waits longer: that's where the permissions arrive */
export const FIRST_LOAD = 1.4;
export const RELOAD = 0.8;

export const SCRIPT: { t: number; action: Action }[] = [
  { t: 4.2, action: { type: "person", person: "accountant" } },
  { t: 7.4, action: { type: "person", person: "executive" } },
  { t: 10.6, action: { type: "person", person: "accountant" } },
  { t: 12.2, action: { type: "grant", on: true } },
  { t: 15.4, action: { type: "page", page: "settings" } },
  { t: 18.2, action: { type: "page", page: "policies" } },
];
export const END = 21;

export const MOMENTS = [
  0,
  FIRST_LOAD,
  ...SCRIPT.flatMap(({ t }) => [t, t + RELOAD]),
  END,
];

export function scriptAt(mode: Mode, t: number) {
  let state = INITIAL;
  let loadingUntil = FIRST_LOAD;
  for (const { t: at, action } of SCRIPT) {
    if (at > t) break;
    state = apply(state, action, mode);
    if (reloads(action, mode)) loadingUntil = at + RELOAD;
  }
  return { state, loading: t < loadingUntil };
}

export function narrationKey(t: number) {
  if (t >= 18.2) return "back";
  if (t >= 15.4) return "settings";
  if (t >= 12.2) return "grant";
  if (t >= 10.6) return "accountant";
  if (t >= 7.4) return "executive";
  if (t >= 4.2) return "accountant";
  if (t >= FIRST_LOAD) return "owner";
  return "checking";
}

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
