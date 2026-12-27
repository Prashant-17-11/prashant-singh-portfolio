"use client";

import { Check, Info, LockSimple } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { ResizableBrowser } from "@/components/specimens/resizable-browser";
import { Amount } from "@/components/specimens/amount";
import {
  FloatingControls,
  InkStage,
  Narration,
  Segmented,
  SpecimenControls,
} from "@/components/specimens/specimen-parts";
import { SpecimenPin } from "@/components/specimens/thinking";
import { useSpecimen } from "@/components/specimens/use-specimen";
import { useHydrated } from "@/lib/use-hydrated";
import {
  PAYOUT_DUE,
  PERMISSIONS_COPY as COPY,
  POLICIES,
  type Mode,
  type Person,
} from "@/content/specimens/permissions";
import {
  END,
  FIRST_LOAD,
  INITIAL,
  MOMENTS,
  RELOAD,
  apply,
  can,
  narrate,
  narrationKey,
  reloads,
  rupees,
  scriptAt,
  type Action,
  type State,
} from "@/components/specimens/permissions/model";

/*
  Specimen B, "One screen, three people" (content.md, case study B). The same
  policies and payouts screen for an owner, an accountant and an executive,
  in a browser window the visitor can resize. The admin panel beside it gives
  the accountant one permission: in 2023 that meant a release, today it's
  immediate. The script plays the story; any control the visitor uses takes
  over from it.
*/
export function PermissionsSpecimen({
  intro,
  caption,
}: {
  intro: React.ReactNode;
  caption: React.ReactNode;
}) {
  const [mode, setMode] = useState<Mode>("today");
  const specimen = useSpecimen({
    end: END,
    ready: FIRST_LOAD,
    moments: MOMENTS,
    radius: 12,
  });
  /* Once the visitor acts, their state replaces the script's */
  const [manual, setManual] = useState<{ state: State; last: Action } | null>(
    null,
  );
  const [manualLoading, setManualLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const script = scriptAt(mode, specimen.t);
  const state = manual?.state ?? script.state;
  const loading = specimen.loading || (manual ? manualLoading : script.loading);

  const act = (action: Action) => {
    specimen.pause();
    setNotice(null);
    /* The script ends with the permission given. Switching people from there
       starts fresh, so the visitor can give it themselves. */
    const fresh = !manual && specimen.ended && action.type === "person";
    const from = fresh ? INITIAL : state;
    setManual({ state: apply(from, action, mode), last: action });
    if (reloads(from, action, mode)) {
      clearTimeout(timer.current);
      setManualLoading(true);
      timer.current = setTimeout(() => setManualLoading(false), RELOAD * 1000);
    }
  };

  const restart = () => {
    setManual(null);
    setNotice(null);
  };

  const line = COPY.narration[narrationKey(specimen.t)];
  const narration = manual
    ? narrate(state, manual.last, mode)
    : typeof line === "string"
      ? line
      : line[mode];

  const controls = {
    ...specimen,
    play: () => {
      restart();
      specimen.play();
    },
    reset: () => {
      restart();
      specimen.reset();
    },
  };

  return (
    <>
      <figure className="min-w-0 lg:col-span-2">
        <ResizableBrowser
          address={`dealer-portal.example/${state.page}`}
          floating={
            <FloatingControls specimen={controls} className="-bottom-28" />
          }
          wrapFrame={(frame) => (
            <InkStage specimen={specimen}>{frame}</InkStage>
          )}
        >
          <Portal
            state={state}
            loading={loading}
            act={act}
            notice={notice}
            setNotice={setNotice}
          />
        </ResizableBrowser>
        {/* The floating buttons come to rest at its right (-bottom-28: this
            margin and height), clear of the figures in the window */}
        <div className="mt-4 min-h-24 pr-14 md:hidden">
          <Narration on="phone">{narration}</Narration>
        </div>
        <figcaption className="mt-3 type-annotation text-ink-muted">
          {caption}
        </figcaption>
      </figure>

      <div className="grid content-start gap-4">
        <p className="needs-js type-annotation text-ink-muted">{COPY.try}</p>
        <SpecimenControls specimen={controls}>
          <Segmented
            label={COPY.modeLabel}
            options={COPY.modes}
            value={mode}
            onChange={(next) => {
              setMode(next);
              restart();
              specimen.restart(false);
            }}
          />
        </SpecimenControls>
        <div className="needs-js flex flex-wrap items-center gap-3">
          <span className="type-label text-ink-muted">{COPY.personLabel}</span>
          <Segmented
            label={COPY.personLabel}
            options={(["owner", "accountant", "executive"] as Person[]).map(
              (person) => ({ value: person, label: COPY.people[person].role }),
            )}
            value={state.person}
            onChange={(person) => act({ type: "person", person })}
          />
        </div>
        <noscript>
          <p className="type-annotation text-ink-muted">{COPY.noScript}</p>
        </noscript>
        <Narration on="wide">{narration}</Narration>
      </div>
      <AdminPanel state={state} mode={mode} act={act} />

      {intro}
    </>
  );
}

/* The dealership portal. Desktop: sidebar, table, payout panel. Tablet: tabs
   on top, payout below the table. Mobile: policies as cards. */
function Portal({
  state,
  loading,
  act,
  notice,
  setNotice,
}: {
  state: State;
  loading: boolean;
  act: (action: Action) => void;
  notice: string | null;
  setNotice: (notice: string | null) => void;
}) {
  const person = COPY.people[state.person];
  return (
    <div className="flex h-96 flex-col overflow-hidden bg-raised @min-[860px]:flex-row">
      <nav
        data-block
        aria-label="Portal"
        className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 border-b border-rule px-4 py-2 @min-[860px]:w-44 @min-[860px]:flex-col @min-[860px]:items-stretch @min-[860px]:border-r @min-[860px]:border-b-0 @min-[860px]:py-4"
      >
        <p className="type-label">{COPY.dealer}</p>
        <ul className="flex gap-1 @min-[860px]:mt-4 @min-[860px]:flex-col">
          <NavItem
            current={state.page === "policies"}
            onClick={() => act({ type: "page", page: "policies" })}
          >
            {COPY.nav.policies}
          </NavItem>
          {!loading && can(state).openSettings && (
            <NavItem
              current={state.page === "settings"}
              onClick={() => act({ type: "page", page: "settings" })}
            >
              {COPY.nav.settings}
            </NavItem>
          )}
        </ul>
        <p className="ml-auto type-micro text-ink-muted @min-[860px]:mt-auto @min-[860px]:ml-0">
          {COPY.signedIn}{" "}
          <span className="text-ink">
            {person.name}, {person.role}
          </span>
        </p>
      </nav>

      {/* Not <main>: the page has its own */}
      <div
        data-block
        aria-busy={loading}
        className="min-w-0 flex-1 overflow-y-auto p-4"
      >
        {loading ? (
          <PortalSkeleton name={person.name} />
        ) : state.page === "settings" && !can(state).openSettings ? (
          <NotAvailable
            onBack={() => act({ type: "page", page: "policies" })}
          />
        ) : state.page === "settings" ? (
          <SettingsPage granted={state.granted} />
        ) : (
          <PoliciesPage
            state={state}
            act={act}
            notice={notice}
            setNotice={setNotice}
          />
        )}
      </div>
    </div>
  );
}

function NavItem({
  current,
  onClick,
  children,
}: {
  current: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  const hydrated = useHydrated();
  return (
    <li>
      <button
        type="button"
        disabled={!hydrated}
        aria-current={current ? "page" : undefined}
        onClick={onClick}
        className="min-h-9 w-full rounded-md px-2 text-left type-label text-ink-muted transition-colors duration-(--duration-fast) hover:text-ink aria-[current=page]:bg-paper aria-[current=page]:text-ink"
      >
        {children}
      </button>
    </li>
  );
}

function PoliciesPage({
  state,
  act,
  notice,
  setNotice,
}: {
  state: State;
  act: (action: Action) => void;
  notice: string | null;
  setNotice: (notice: string | null) => void;
}) {
  const allowed = can(state);
  const hydrated = useHydrated();
  const issueReason = "issue-reason";

  return (
    <div className="grid gap-4 @min-[860px]:grid-cols-[minmax(0,1fr)_14rem] @min-[860px]:items-start">
      <div className="min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h4 className="type-heading-3">{COPY.policies.title}</h4>
          <div
            data-target={1}
            className="relative flex flex-col items-end gap-1 @max-[559px]:w-full @max-[559px]:items-stretch"
          >
            <SpecimenPin n={1} />
            <button
              type="button"
              disabled={!hydrated}
              aria-disabled={!allowed.issuePolicy}
              aria-describedby={allowed.issuePolicy ? undefined : issueReason}
              onClick={() =>
                allowed.issuePolicy && setNotice(COPY.policies.issueOpens)
              }
              className={
                allowed.issuePolicy
                  ? "mock-button button-primary justify-center"
                  : "mock-button button-secondary justify-center"
              }
            >
              {COPY.policies.issue}
            </button>
            {!allowed.issuePolicy && (
              <p id={issueReason} className="type-micro text-ink-muted">
                {COPY.policies.issueReason}
              </p>
            )}
          </div>
        </div>
        {notice && (
          <p role="status" className="mt-2 type-micro text-ink-muted">
            {notice}
          </p>
        )}

        <PolicyTable showCommission={allowed.seeCommission} />
      </div>

      <Payout state={state} act={act} />
    </div>
  );
}

function Commission({ value, show }: { value: number; show: boolean }) {
  return show ? (
    <Amount value={value} />
  ) : (
    <span className="inline-flex items-center gap-1 text-ink-muted">
      <LockSimple aria-hidden="true" size={12} />
      <span aria-hidden="true">••••</span>
      <span className="sr-only">{COPY.policies.hidden}</span>
    </span>
  );
}

function PolicyTable({ showCommission }: { showCommission: boolean }) {
  const [policy, customer, insurer, premium, commission] =
    COPY.policies.columns;
  return (
    <>
      {/* Tablet and up: a table */}
      <table className="mt-4 hidden w-full type-micro @min-[560px]:table">
        <thead className="text-left text-ink-muted">
          <tr className="border-b border-rule">
            <th className="py-2 pr-2 font-medium">{policy}</th>
            <th className="py-2 pr-2 font-medium">{customer}</th>
            <th className="py-2 pr-2 font-medium">{insurer}</th>
            <th className="py-2 pr-2 text-right font-medium">{premium}</th>
            <th
              data-target={2}
              className="relative py-2 text-right font-medium"
            >
              {commission}
              <SpecimenPin n={2} />
            </th>
          </tr>
        </thead>
        <tbody>
          {POLICIES.map((p) => (
            <tr key={p.id} className="border-b border-rule last:border-b-0">
              <td className="py-2 pr-2">{p.id}</td>
              <td className="py-2 pr-2">{p.customer}</td>
              <td className="py-2 pr-2 text-ink-muted">{p.insurer}</td>
              <td className="py-2 pr-2 text-right">
                <Amount value={p.premium} />
              </td>
              <td className="py-2 text-right">
                <Commission value={p.commission} show={showCommission} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile: one card per policy */}
      <ul className="mt-4 grid gap-2 @min-[560px]:hidden">
        {POLICIES.map((p) => (
          <li
            key={p.id}
            className="grid grid-cols-2 gap-1 rounded-md border border-rule bg-paper p-3 type-micro"
          >
            <span>{p.customer}</span>
            <span className="text-right text-ink-muted">{p.id}</span>
            <span className="text-ink-muted">{p.insurer}</span>
            <span className="text-right">
              <Amount value={p.premium} />
            </span>
            <span className="text-ink-muted">{commission}</span>
            <span className="text-right">
              <Commission value={p.commission} show={showCommission} />
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

function Payout({ state, act }: { state: State; act: (a: Action) => void }) {
  const allowed = can(state);
  const hydrated = useHydrated();
  if (!allowed.seePayout) {
    return (
      <p className="rounded-md border border-dashed border-rule p-3 type-micro text-ink-muted">
        {COPY.payout.notForRole}
      </p>
    );
  }
  const reasonId = "payout-reason";
  const reason =
    state.person === "accountant"
      ? allowed.approvePayout
        ? COPY.payout.allowedUpTo
        : COPY.payout.ownerOnly
      : null;

  return (
    <section className="rounded-md border border-rule bg-paper p-3">
      <h5 className="type-micro text-ink-muted">{COPY.payout.title}</h5>
      <p className="type-heading-3">{rupees(PAYOUT_DUE)}</p>
      <p className="type-micro text-ink-muted">{COPY.payout.to}</p>
      <div className="mt-3">
        {state.approved ? (
          <p
            role="status"
            className="inline-flex items-center gap-1 type-label text-ok"
          >
            <Check aria-hidden="true" size={16} weight="bold" />
            {COPY.payout.approved}
          </p>
        ) : (
          <button
            type="button"
            disabled={!hydrated}
            aria-disabled={!allowed.approvePayout}
            aria-describedby={reason ? reasonId : undefined}
            onClick={() => allowed.approvePayout && act({ type: "approve" })}
            className="mock-button button-secondary w-full justify-center"
          >
            {COPY.payout.approve}
          </button>
        )}
        {reason && !state.approved && (
          <p id={reasonId} className="mt-1 type-micro text-ink-muted">
            {reason}
          </p>
        )}
      </div>
    </section>
  );
}

/* Read only: enough to show what the other two people can't open */
function SettingsPage({ granted }: { granted: boolean }) {
  const { settings, people, dealer, nav } = COPY;
  return (
    <div className="max-w-text">
      <h4 className="type-heading-3">{nav.settings}</h4>
      <dl className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-3 type-annotation">
        <dt className="text-ink-muted">{settings.dealership}</dt>
        <dd>{dealer}</dd>
        <dt className="text-ink-muted">{settings.payoutAccount}</dt>
        <dd>{settings.payoutAccountValue}</dd>
        <dt className="text-ink-muted">{settings.access}</dt>
        <dd>
          <ul className="grid gap-1">
            {(Object.keys(people) as Person[]).map((id) => (
              <li key={id}>
                {people[id].name}, {people[id].role}
                {id === "accountant" && granted && (
                  <span className="text-ink-muted">, {settings.extra}</span>
                )}
              </li>
            ))}
          </ul>
        </dd>
      </dl>
    </div>
  );
}

function NotAvailable({ onBack }: { onBack: () => void }) {
  return (
    <div className="grid h-full place-content-center justify-items-center gap-2 text-center">
      <LockSimple aria-hidden="true" size={24} className="text-ink-muted" />
      <p className="type-title">{COPY.settings.title}</p>
      <p className="type-annotation text-ink-muted">{COPY.settings.body}</p>
      <button
        type="button"
        onClick={onBack}
        className="mt-2 type-label text-pencil underline decoration-1 underline-offset-3 hover:decoration-2"
      >
        {COPY.settings.back}
      </button>
    </div>
  );
}

/* Nothing is shown until permissions arrive: deny by default */
function PortalSkeleton({ name }: { name: string }) {
  return (
    <div className="grid gap-4">
      <p role="status" className="type-annotation text-ink-muted">
        {COPY.checking(name)}
      </p>
      <div aria-hidden="true" className="grid gap-3">
        <div className="flex justify-between">
          <div className="h-8 w-28 rounded-md skeleton" />
          <div className="h-11 w-32 rounded-lg skeleton" />
        </div>
        <div className="h-40 rounded-md skeleton" />
      </div>
    </div>
  );
}

/* What an admin changes, outside the portal */
function AdminPanel({
  state,
  mode,
  act,
}: {
  state: State;
  mode: Mode;
  act: (action: Action) => void;
}) {
  const on = mode === "today" && state.granted;
  return (
    <section className="self-start rounded-lg border border-rule bg-paper p-4">
      <h4 className="type-label">{COPY.admin.title}</h4>
      <p className="type-micro text-ink-muted">{COPY.admin.who}</p>
      <div
        data-target={3}
        className="relative mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-3"
      >
        <SpecimenPin n={3} />
        <span className="type-annotation">{COPY.admin.permission}</span>
        <span className="needs-js flex flex-wrap items-center gap-3">
          {on && (
            <span className="inline-flex items-center gap-1 type-micro text-ok">
              <Check aria-hidden="true" size={14} weight="bold" />
              {COPY.admin.granted}
            </span>
          )}
          <button
            type="button"
            onClick={() => act({ type: "grant", on: !on })}
            className="button-secondary"
          >
            {on ? COPY.admin.remove : COPY.admin.grant}
          </button>
        </span>
      </div>
      {mode === "2023" && state.askedIn2023 && (
        <p className="mt-2 inline-flex items-center gap-1.5 type-annotation text-wait">
          <Info aria-hidden="true" size={16} />
          {COPY.admin.release}
        </p>
      )}
      <button
        type="button"
        onClick={() => act({ type: "page", page: "settings" })}
        className="needs-js mt-2.5 -mb-0.5 py-0.5 type-annotation text-pencil underline decoration-1 underline-offset-3 hover:decoration-2"
      >
        {COPY.admin.openLink}
      </button>
    </section>
  );
}
