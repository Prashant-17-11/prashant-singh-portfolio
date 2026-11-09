import type { Project } from "@/content/work";

/* Static hatched blocks shaped like each future specimen. Nothing is loading,
   so they don't pulse. Decorative: the plate says in words that the specimen
   is being drafted. */
const LAYOUTS: Record<Project["id"], React.ReactNode> = {
  /* Route map, then the day's location chunks */
  phoenix: (
    <div className="flex h-full flex-col gap-2">
      <div className="h-1/2 rounded-xl skeleton" />
      <div className="h-9 rounded-lg skeleton" />
      <div className="h-9 rounded-lg skeleton" />
      <div className="h-9 rounded-lg skeleton" />
    </div>
  ),
  /* Role switch, then a table */
  permissions: (
    <div className="flex h-full flex-col gap-3">
      <div className="flex gap-2">
        <div className="h-6 w-20 rounded-full skeleton" />
        <div className="h-6 w-20 rounded-full skeleton" />
        <div className="h-6 w-20 rounded-full skeleton" />
      </div>
      <div className="flex-1 rounded-lg skeleton" />
    </div>
  ),
  /* Three tiles, then a chart */
  dashboards: (
    <div className="flex h-full flex-col gap-3">
      <div className="grid grid-cols-3 gap-3">
        <div className="h-14 rounded-lg skeleton" />
        <div className="h-14 rounded-lg skeleton" />
        <div className="h-14 rounded-lg skeleton" />
      </div>
      <div className="flex-1 rounded-lg skeleton" />
    </div>
  ),
  /* Balance, two budgets, then the log sheet */
  swa: (
    <div className="flex h-full flex-col gap-3">
      <div className="h-7 w-2/3 rounded-md skeleton" />
      <div className="h-2.5 rounded-full skeleton" />
      <div className="h-2.5 w-3/4 rounded-full skeleton" />
      <div className="mt-auto h-2/5 rounded-t-2xl rounded-b-lg skeleton" />
    </div>
  ),
};

export function SpecimenPlaceholder({ id }: { id: Project["id"] }) {
  return (
    <div aria-hidden="true" className="h-full">
      {LAYOUTS[id]}
    </div>
  );
}
