import {
  PAYOUT_DUE,
  PERMISSIONS_COPY as COPY,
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

/* What changing state means */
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

/* Changes that need the server's answer (a person, a page) show the skeleton
   first; approving doesn't. A permission change reloads only the accountant's
   screen, and in 2023 it changed nothing until a release. */
export const reloads = (state: State, action: Action, mode: Mode) =>
  action.type === "grant"
    ? mode === "today" && state.person === "accountant"
    : action.type !== "approve";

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

/* Each step: when it happens, what it does, and its line in the narration */
type ScriptLine = Exclude<keyof typeof COPY.narration, "settingsBlocked">;
export const SCRIPT: { t: number; action: Action; says: ScriptLine }[] = [
  {
    t: 4.2,
    action: { type: "person", person: "accountant" },
    says: "accountant",
  },
  {
    t: 7.4,
    action: { type: "person", person: "executive" },
    says: "executive",
  },
  {
    t: 10.6,
    action: { type: "person", person: "accountant" },
    says: "accountant",
  },
  { t: 12.2, action: { type: "grant", on: true }, says: "grant" },
  { t: 15.4, action: { type: "page", page: "settings" }, says: "settings" },
  { t: 18.2, action: { type: "page", page: "policies" }, says: "back" },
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
    if (reloads(state, action, mode)) loadingUntil = at + RELOAD;
  }
  return { state, loading: t < loadingUntil };
}

/* The narration line for this moment */
export function narrationKey(t: number): ScriptLine {
  const step = SCRIPT.findLast((step) => t >= step.t);
  return step?.says ?? (t >= FIRST_LOAD ? "owner" : "checking");
}

/* The line once the visitor has taken over: what their last action did, or
   else what the person on screen can see and do now */
export function narrate(state: State, action: Action, mode: Mode) {
  const lines = COPY.narration;
  if (action.type === "grant")
    return action.on ? lines.grant[mode] : lines.remove;
  if (action.type === "approve") return lines.approve;
  if (state.page === "settings")
    return can(state).openSettings
      ? lines.settingsOpen
      : lines.settingsBlocked(COPY.people[state.person].name);
  if (state.person === "owner")
    return state.approved ? lines.ownerApproved : lines.owner;
  if (state.person === "executive") return lines.executive;
  if (state.approved) return lines.accountantApproved;
  return can(state).approvePayout ? lines.accountantGranted : lines.accountant;
}

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
