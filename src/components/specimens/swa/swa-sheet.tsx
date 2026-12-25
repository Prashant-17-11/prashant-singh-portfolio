"use client";

import { useLayoutEffect, useRef, useState } from "react";
import {
  readAmount,
  type Action,
  type Column,
  type State,
} from "@/components/specimens/swa/model";
import { SpecimenPin } from "@/components/specimens/thinking";
import {
  SWA_COPY as COPY,
  type ColumnKey,
  type Row,
} from "@/content/specimens/swa";
import { prefersReducedMotion } from "@/lib/draw";
import { useHydrated } from "@/lib/use-hydrated";

/* The first entries stay in the sheet; these many are in view */
const IN_VIEW = 9;

/* Narrow sheets show the three columns the story needs */
const WIDTH: Record<ColumnKey, string> = {
  id: "hidden w-16 @md:table-cell",
  date: "w-24 @md:w-26",
  type: "hidden w-22 @md:table-cell",
  amount: "w-17 @md:w-24",
  category: "hidden @min-[15rem]:table-cell @xl:w-28",
  note: "hidden @xl:table-cell",
};

/* The Transactions tab, drawn as the site draws, not as Google does */
export function SwaSheet({
  state,
  act,
}: {
  state: State;
  act: (action: Action) => void;
}) {
  const { columns, rows } = state;
  const table = useRef<HTMLTableElement>(null);
  const before = useRef(new Map<string, number>());
  const order = columns.map((column) => column.key).join();

  /* A moved column slides to its new place */
  useLayoutEffect(() => {
    const cells = table.current?.querySelectorAll<HTMLElement>("[data-col]");
    for (const cell of cells ?? []) {
      const key = `${cell.closest("tr")?.rowIndex}-${cell.dataset.col}`;
      const from = before.current.get(key);
      const to = cell.offsetLeft;
      before.current.set(key, to);
      if (from !== undefined && from !== to && !prefersReducedMotion())
        cell.animate(
          [{ translate: `${from - to}px 0` }, { translate: "0 0" }],
          {
            duration: 600,
            easing: "cubic-bezier(0.77, 0, 0.175, 1)",
          },
        );
    }
  }, [order]);

  const start = Math.max(0, rows.length - IN_VIEW);
  const blank = Math.max(0, IN_VIEW - rows.length);

  return (
    <div
      data-device
      className="@container overflow-hidden rounded-xl border-2 border-ink bg-raised"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 border-b border-rule px-3 py-2">
        <h4 className="type-label">{COPY.sheet.title}</h4>
        <p
          data-target={1}
          className="relative rounded-sm pr-4 type-micro text-ink-muted"
        >
          {COPY.sheet.place}
          <SpecimenPin n={1} />
        </p>
      </div>
      <table
        ref={table}
        data-block
        aria-label={COPY.sheet.label}
        className="w-full table-fixed border-collapse text-left type-micro tabular-nums"
      >
        <thead>
          <tr className="h-8 border-b border-rule">
            <th
              scope="row"
              className="w-8 border-r border-rule text-center font-normal text-ink-muted"
            >
              1
            </th>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                data-col={column.key}
                data-touched={
                  state.touched === column.key && state.phase === "checking"
                    ? ""
                    : undefined
                }
                className={`relative border-r border-rule px-2 font-semibold last:border-r-0 data-touched:bg-pencil-soft ${WIDTH[column.key]} ${column.key === "amount" ? "text-right" : ""} ${state.problem && column.key === "amount" ? "text-wait" : ""}`}
              >
                {column.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.slice(start).map((row, i, shown) => (
            <SheetRow
              key={row.id}
              row={row}
              number={start + i + 2}
              columns={columns}
              state={state}
              act={act}
              /* Small screens keep the newest rows, so the phone and the
                 sheet fit together */
              early={shown.length - i > 3}
            />
          ))}
          {Array.from({ length: blank }, (_, i) => (
            <tr
              key={`blank-${rows.length + i}`}
              data-next-row={i === 0 ? "" : undefined}
              className={`h-7 border-b border-rule last:border-b-0 ${i > 0 ? "max-md:hidden" : ""}`}
            >
              <th
                scope="row"
                className="border-r border-rule text-center font-normal text-ink-muted"
              >
                {rows.length + i + 2}
              </th>
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={`border-r border-rule last:border-r-0 ${WIDTH[column.key]}`}
                />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-rule px-3 py-1.5 type-micro text-ink-muted">
        <span className="border-b-2 border-ok pb-0.5 text-ink">
          {COPY.sheet.tab}
        </span>
      </p>
    </div>
  );
}

function SheetRow({
  row,
  number,
  columns,
  state,
  act,
  early,
}: {
  row: Row;
  number: number;
  columns: Column[];
  state: State;
  act: (action: Action) => void;
  early: boolean;
}) {
  const fresh = state.arrived.includes(row.id);
  const touched = state.touched === row.id && state.phase === "checking";
  const unread = readAmount(row.amount) === null;
  return (
    <tr
      data-row={row.id}
      className={`h-7 border-b border-rule last:border-b-0 ${early ? "max-md:hidden" : ""}`}
    >
      <th
        scope="row"
        className="border-r border-rule text-center font-normal text-ink-muted"
      >
        {number}
      </th>
      {columns.map(({ key }, i) => (
        <td
          key={key}
          data-col={key}
          className={`border-r border-rule last:border-r-0 ${WIDTH[key]} ${key === "amount" ? "" : "truncate px-2"}`}
        >
          <span
            style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}
            className={fresh ? "swa-cell block" : "block truncate"}
          >
            {key === "amount" ? (
              <AmountCell
                /* A new value from a button or the script replaces typing */
                key={row.amount}
                row={row}
                touched={touched}
                unread={unread}
                onCommit={(text) => act({ type: "edit", id: row.id, text })}
              />
            ) : (
              row[key]
            )}
          </span>
        </td>
      ))}
    </tr>
  );
}

/* An editable cell: Enter or leaving it saves, Escape puts it back */
function AmountCell({
  row,
  touched,
  unread,
  onCommit,
}: {
  row: Row;
  touched: boolean;
  unread: boolean;
  onCommit: (text: string) => void;
}) {
  const [text, setText] = useState(row.amount);
  const hydrated = useHydrated();
  const commit = () => {
    if (text.trim() !== row.amount) onCommit(text);
  };
  return (
    <input
      aria-label={COPY.sheet.amountOf(row.note || row.category)}
      aria-invalid={unread || undefined}
      autoComplete="off"
      readOnly={!hydrated}
      maxLength={9}
      value={text}
      data-touched={touched ? "" : undefined}
      onChange={(event) => setText(event.target.value)}
      onBlur={commit}
      onKeyDown={(event) => {
        if (event.key === "Enter") commit();
        if (event.key === "Escape") setText(row.amount);
      }}
      className={`-mt-px block h-7 w-full bg-transparent px-2 text-right hover:bg-pencil-soft focus-visible:-outline-offset-2 data-touched:bg-pencil-soft ${unread ? "text-wait underline decoration-wavy underline-offset-2" : ""}`}
    />
  );
}
