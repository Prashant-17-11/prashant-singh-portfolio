"use client";

import {
  Bank,
  Briefcase,
  Car,
  ChartPieSlice,
  Check,
  CloudArrowUp,
  CloudCheck,
  CloudSlash,
  ForkKnife,
  House,
  MagnifyingGlass,
  Plus,
  ShoppingCart,
  WarningCircle,
  X,
} from "@phosphor-icons/react";
import { useEffect, useId, useRef } from "react";
import { MockButton } from "@/components/specimens/dashboards/mock-button";
import {
  draftAmount,
  ledger,
  recent,
  syncLine,
  totals,
  type Action,
  type Entry,
  type State,
} from "@/components/specimens/swa/model";
import { SpecimenPin } from "@/components/specimens/thinking";
import {
  BUDGET,
  CATEGORIES,
  SWA_COPY as COPY,
  TODAY,
} from "@/content/specimens/swa";
import { useHydrated } from "@/lib/use-hydrated";

/* Paise show as two digits, or not at all */
export const money = (n: number) =>
  `${n < 0 ? "−" : ""}₹${Math.abs(n).toLocaleString("en-IN", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;

const dayOf = (date: string) =>
  date === TODAY
    ? COPY.today
    : new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        timeZone: "UTC",
      });

const ICONS: Record<string, typeof House> = {
  Groceries: ShoppingCart,
  Dining: ForkKnife,
  Transport: Car,
  Salary: Briefcase,
  Rent: House,
};

/* Swa on the phone: Home, and the log sheet over it. Its layout and words are
   the app's; its colours are the site's, like every other specimen. */
export function SwaPhone({
  state,
  manual,
  act,
}: {
  state: State;
  manual: boolean;
  act: (action: Action) => void;
}) {
  const entries = ledger(state);
  const sums = totals(entries);
  const fab = useRef<HTMLButtonElement>(null);
  const close = (action: Action) => {
    act(action);
    fab.current?.focus();
  };

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-raised text-ink">
      <header data-block className="border-b border-rule px-3 py-2.5">
        <p className="type-label">{COPY.greeting}</p>
        <p className="type-micro text-ink-muted">{COPY.date}</p>
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden p-2.5">
        <SyncLine state={state} />

        <section
          data-block
          data-target={4}
          className="relative rounded-md border border-rule bg-paper px-3 py-2"
        >
          <SpecimenPin n={4} />
          <h4 className="type-micro text-ink-muted">{COPY.yours}</h4>
          <p className="type-heading-3">{money(sums.yours)}</p>
          <dl className="mt-1.5 grid grid-cols-2 gap-2 border-t border-rule pt-1.5">
            {[
              [COPY.cameIn, sums.cameIn] as const,
              [COPY.spent, sums.spent] as const,
            ].map(([name, value]) => (
              <div key={name}>
                <dt className="type-micro text-ink-muted">{name}</dt>
                <dd className="type-label">{money(value)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Budget sums={sums} />

        <section data-block className="min-h-0 flex-1 overflow-hidden">
          <h4 className="type-micro text-ink-muted">{COPY.recent}</h4>
          <ul className="mt-1 divide-y divide-rule rounded-md border border-rule bg-paper px-2.5">
            {recent(entries, 4).map((entry, i) => (
              <RecentRow key={entry.id} entry={entry} newest={i === 0} />
            ))}
          </ul>
        </section>
      </div>

      <div className="relative grid h-13 shrink-0 grid-cols-4 items-center border-t border-rule bg-raised">
        <Tab icon={House} label={COPY.tabs.home} current />
        <span className="relative h-full">
          <MockButton
            ref={fab}
            data-target={5}
            aria-label={COPY.log.open}
            onClick={() => act({ type: "open" })}
            className="absolute -top-4 left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-full border-3 border-raised bg-ink text-paper"
          >
            <Plus aria-hidden="true" size={20} />
            <SpecimenPin n={5} />
          </MockButton>
        </span>
        <Tab icon={Bank} label={COPY.tabs.accounts} />
        <Tab icon={ChartPieSlice} label={COPY.tabs.budgets} />
      </div>

      {state.toast && !state.draft && (
        <div className="flow-now absolute inset-x-2.5 bottom-18 flex items-center justify-between gap-2 rounded-md bg-ink pl-3 text-paper shadow-float">
          <p className="flex items-center gap-1.5 type-micro">
            <Check aria-hidden="true" size={14} />
            {COPY.toast}
          </p>
          <MockButton
            onClick={() => close({ type: "undo" })}
            className="min-h-11 px-3 type-label text-paper underline underline-offset-4"
          >
            {COPY.undo}
          </MockButton>
        </div>
      )}

      {state.draft && (
        <LogSheet draft={state.draft} manual={manual} act={act} close={close} />
      )}
    </div>
  );
}

/* Hatched blocks in the shape of Home, while it loads */
export function SwaPhoneSkeleton() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col bg-raised">
      <div className="grid gap-1 border-b border-rule px-3 py-2.5">
        <div className="h-4 w-32 rounded-md skeleton" />
        <div className="h-4 w-24 rounded-md skeleton" />
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden p-2.5">
        <div className="h-4 w-44 shrink-0 rounded-md skeleton" />
        <div className="h-29 shrink-0 rounded-md skeleton" />
        <div className="h-18 shrink-0 rounded-md skeleton" />
        <div className="h-4 w-14 shrink-0 rounded-md skeleton" />
        <div className="min-h-0 flex-1 rounded-md skeleton" />
      </div>
      <div className="relative grid h-13 shrink-0 grid-cols-4 place-items-center border-t border-rule">
        <div className="h-8 w-10 rounded-md skeleton" />
        <div className="size-12 -translate-y-3 rounded-full skeleton" />
        <div className="h-8 w-10 rounded-md skeleton" />
        <div className="h-8 w-10 rounded-md skeleton" />
      </div>
    </div>
  );
}

function SyncLine({ state }: { state: State }) {
  const line = syncLine(state);
  const Icon = {
    saved: CloudCheck,
    sending: CloudArrowUp,
    checking: MagnifyingGlass,
    stuck: state.problem ? CloudSlash : WarningCircle,
  }[line.kind];
  const stuck = line.kind === "stuck";
  return (
    <div
      data-block
      data-sync
      className={`flex items-start gap-1.5 type-micro ${stuck ? "rounded-md border border-wait bg-paper p-2 text-wait" : "text-ink-muted"}`}
    >
      <Icon aria-hidden="true" size={16} className="shrink-0" />
      <div key={line.kind} className="flow-now">
        <p>{line.text}</p>
        {stuck && line.detail && (
          <p className="mt-1 font-medium">{line.detail}</p>
        )}
      </div>
    </div>
  );
}

function Budget({ sums }: { sums: ReturnType<typeof totals> }) {
  const left = BUDGET.limit - sums.budget;
  const tone = {
    ok: ["bg-ok", "text-ink-muted"],
    warning: ["bg-wait", "text-wait"],
    over: ["bg-stop", "text-stop"],
  }[sums.status];
  return (
    <section
      data-block
      data-budget
      data-target={2}
      className="relative rounded-md border border-rule bg-paper px-3 py-2"
    >
      <SpecimenPin n={2} />
      <div className="flex items-baseline justify-between gap-2">
        <h4 className="type-label">{BUDGET.category}</h4>
        <p className={`type-micro ${tone[1]}`}>
          {left < 0
            ? COPY.budgetOver(money(-left))
            : COPY.budgetLeft(money(left))}
        </p>
      </div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-rule">
        <div
          style={{ scale: `${Math.min(1, sums.share)} 1` }}
          className={`swa-bar h-full origin-left rounded-full ${tone[0]}`}
        />
      </div>
      <p className="mt-1.5 type-micro text-ink-muted">
        {money(sums.budget)} of {money(BUDGET.limit)}
      </p>
    </section>
  );
}

function RecentRow({ entry, newest }: { entry: Entry; newest: boolean }) {
  const Icon = ICONS[entry.category] ?? ShoppingCart;
  const income = entry.type === "income";
  return (
    <li
      data-newest={newest || undefined}
      className="flow-now flex items-center gap-2 py-1"
    >
      <span className="grid size-7 shrink-0 place-items-center rounded-md border border-rule text-ink-muted">
        <Icon aria-hidden="true" size={16} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate type-label">{entry.category}</span>
        <span className="block type-micro text-ink-muted">
          {dayOf(entry.date)}
        </span>
      </span>
      <span className={`type-label ${income ? "text-ok" : ""}`}>
        {income ? "+" : "−"}
        {money(entry.amount)}
      </span>
    </li>
  );
}

function Tab({
  icon: Icon,
  label,
  current = false,
}: {
  icon: typeof House;
  label: string;
  current?: boolean;
}) {
  return (
    <span
      className={`grid justify-items-center gap-0.5 text-[0.6875rem]/4 ${current ? "font-semibold text-ink" : "text-ink-muted"}`}
    >
      <Icon aria-hidden="true" size={18} />
      {label}
    </span>
  );
}

/* What Save still needs, under the field it is about */
function Missing({ id, children }: { id: string; children: string }) {
  return (
    <p
      id={id}
      role="alert"
      className="mt-1 flex items-center gap-1 type-micro text-stop"
    >
      <WarningCircle aria-hidden="true" size={14} className="shrink-0" />
      {children}
    </p>
  );
}

/* A sheet over Home, like the app's: an amount, a category, and Save */
function LogSheet({
  draft,
  manual,
  act,
  close,
}: {
  draft: NonNullable<State["draft"]>;
  manual: boolean;
  act: (action: Action) => void;
  close: (action: Action) => void;
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const hydrated = useHydrated();
  const categories = useRef<HTMLDivElement>(null);
  const noAmount = draftAmount(draft.amount) === null;
  const noCategory = draft.category === null;
  const askAmount = draft.tried && noAmount;
  const askCategory = draft.tried && noCategory;

  /* The script opens this sheet too; only a visitor's own one takes focus */
  useEffect(() => {
    if (manual) input.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- on opening only
  }, []);

  return (
    <div className="absolute inset-0 flex items-end bg-paper/75">
      <form
        role="dialog"
        aria-labelledby={`${id}-title`}
        onSubmit={(event) => {
          event.preventDefault();
          if (!noAmount && !noCategory) return close({ type: "save" });
          act({ type: "save" });
          if (noAmount) input.current?.focus({ preventScroll: true });
          else categories.current?.querySelector("button")?.focus();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") close({ type: "close" });
        }}
        className="swa-sheet-up grid w-full gap-2.5 rounded-t-2xl border-t border-rule bg-raised p-3 shadow-float"
      >
        <div className="flex items-center justify-between">
          <h4 id={`${id}-title`} className="type-label">
            {COPY.log.title}
          </h4>
          <MockButton
            aria-label={COPY.log.close}
            onClick={() => close({ type: "close" })}
            className="-m-2 grid size-11 place-items-center text-ink-muted"
          >
            <X aria-hidden="true" size={18} />
          </MockButton>
        </div>

        <div>
          <label className="type-micro text-ink-muted">
            {COPY.log.amount}
            <span
              className={`mt-1 flex items-center gap-1 rounded-md border px-3 ${askAmount ? "border-stop" : "border-rule"} text-[1.5rem]/11 font-medium text-ink focus-within:outline-2 focus-within:outline-pencil`}
            >
              ₹
              <input
                ref={input}
                inputMode="decimal"
                aria-invalid={askAmount || undefined}
                aria-describedby={askAmount ? `${id}-amount` : undefined}
                autoComplete="off"
                readOnly={!hydrated}
                value={draft.amount}
                onChange={(event) =>
                  act({ type: "amount", text: event.target.value })
                }
                className="w-full min-w-0 bg-transparent outline-none"
              />
            </span>
          </label>
          {askAmount && (
            <Missing id={`${id}-amount`}>{COPY.log.needAmount}</Missing>
          )}
        </div>

        <div>
          <div
            ref={categories}
            role="group"
            aria-label={COPY.log.category}
            aria-describedby={askCategory ? `${id}-category` : undefined}
            className="flex gap-1"
          >
            {CATEGORIES.map((name) => (
              <MockButton
                key={name}
                aria-pressed={draft.category === name}
                onClick={() => act({ type: "category", name })}
                className="min-h-11 flex-auto rounded-md border border-rule px-2 type-micro aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
              >
                {name}
              </MockButton>
            ))}
          </div>
          {askCategory && (
            <Missing id={`${id}-category`}>{COPY.log.needCategory}</Missing>
          )}
        </div>

        <p className="type-micro text-ink-muted">{COPY.log.filled}</p>

        <MockButton
          type="submit"
          className="min-h-11 rounded-lg bg-ink type-label text-paper"
        >
          {COPY.log.save}
        </MockButton>
      </form>
    </div>
  );
}
