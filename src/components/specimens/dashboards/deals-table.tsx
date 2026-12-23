import { WarningCircle } from "@phosphor-icons/react";
import { Amount } from "@/components/specimens/amount";
import {
  DIMENSIONS,
  groupBy,
  isLoss,
  perPolicy,
} from "@/components/specimens/dashboards/model";
import {
  DASHBOARDS_COPY as COPY,
  type Deal,
  type Dimension,
} from "@/content/specimens/dashboards";

/* The tiles' own numbers, for anyone who reads better in rows, or uses a
   keyboard or a screen reader. A deal picked here is followed in the tiles. */
export function DealsTable({
  deals,
  by,
  followed,
  onFollow,
}: {
  deals: Deal[];
  by: Dimension;
  followed: number | null;
  onFollow: (index: number) => void;
}) {
  const rest = DIMENSIONS.filter((dimension) => dimension !== by);
  return (
    <div
      role="region"
      aria-label={COPY.table.caption(COPY.dimensions[by])}
      tabIndex={0}
      className="absolute inset-0 overflow-y-auto bg-raised"
    >
      <table className="w-full type-micro">
        <caption className="sr-only">
          {COPY.table.caption(COPY.dimensions[by])}
        </caption>
        <thead className="sticky top-0 z-1 bg-raised text-ink-muted">
          <tr>
            <th scope="col" className="py-2 pr-2 text-left font-medium">
              {COPY.table.deal}
            </th>
            <th
              scope="col"
              className="hidden py-2 pr-2 text-right font-medium @min-[480px]:table-cell"
            >
              {COPY.table.policies}
            </th>
            <th
              scope="col"
              className="hidden py-2 pr-2 text-right font-medium @min-[480px]:table-cell"
            >
              {COPY.table.perPolicy}
            </th>
            <th scope="col" className="py-2 pr-2 text-right font-medium">
              {COPY.table.netRevenue}
            </th>
          </tr>
        </thead>
        {groupBy(deals, by).map((group) => (
          <tbody key={group.name}>
            <tr className="border-y border-rule bg-paper">
              <th scope="rowgroup" className="py-2 pl-2 text-left font-medium">
                {group.name}
              </th>
              <td className="hidden py-2 pr-2 text-right @min-[480px]:table-cell">
                <Amount value={group.policies} currency={false} />
              </td>
              <td className="hidden @min-[480px]:table-cell" />
              <td className="py-2 pr-2 text-right">
                <Amount value={group.netRevenue} />
              </td>
            </tr>
            {deals.map((deal, i) =>
              deal[by] !== group.name ? null : (
                <tr key={i} className="border-b border-rule">
                  <th scope="row" className="pl-2 text-left font-normal">
                    <button
                      type="button"
                      aria-pressed={i === followed}
                      onClick={() => onFollow(i)}
                      className="min-h-8 text-left decoration-1 underline-offset-3 hover:underline aria-pressed:text-pencil aria-pressed:underline"
                    >
                      {rest.map((dimension) => deal[dimension]).join(", ")}
                    </button>
                    {isLoss(deal) && (
                      <span className="ml-2 inline-flex items-center gap-1 text-stop">
                        <WarningCircle
                          aria-hidden="true"
                          size={14}
                          weight="bold"
                        />
                        {COPY.table.loss}
                      </span>
                    )}
                  </th>
                  <td className="hidden pr-2 text-right text-ink-muted @min-[480px]:table-cell">
                    <Amount value={deal.policies} currency={false} />
                  </td>
                  <td className="hidden pr-2 text-right text-ink-muted @min-[480px]:table-cell">
                    <Amount value={Math.round(perPolicy(deal))} />
                  </td>
                  <td
                    className={`pr-2 text-right ${isLoss(deal) ? "text-stop" : ""}`}
                  >
                    <Amount value={deal.netRevenue} />
                  </td>
                </tr>
              ),
            )}
          </tbody>
        ))}
      </table>
    </div>
  );
}
