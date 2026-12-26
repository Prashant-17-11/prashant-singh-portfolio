const FRAME_LABEL =
  "Specimen. Rebuilt with invented data. Not the production UI.";

/* The sheet a specimen sits on: its title and the label every specimen has */
export function PlateFrame({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article
      aria-labelledby={id}
      className="plate rounded-2xl border border-rule bg-raised p-4 md:p-6"
    >
      <header className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 id={id} className="type-title">
          {title}
        </h3>
        <p className="type-micro text-ink-muted">{FRAME_LABEL}</p>
      </header>
      {children}
    </article>
  );
}
