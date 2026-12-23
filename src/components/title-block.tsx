/* The drawing's title block (DESIGN.md, drafting elements): one item per line,
   the first as its title. Never joined with separators. */
export function TitleBlock({
  title,
  lines,
  className = "",
}: {
  title: string;
  lines: string[];
  className?: string;
}) {
  return (
    <div
      className={`grid w-fit max-w-full min-w-[min(14rem,100%)] gap-0.5 rounded-xl border border-rule bg-raised px-4 py-3 type-annotation text-ink-muted ${className}`}
    >
      <p className="type-label text-ink">{title}</p>
      {lines.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </div>
  );
}
