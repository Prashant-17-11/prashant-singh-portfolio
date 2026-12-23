import { SwaFigure } from "@/components/how-i-work/swa-figure";
import { PRINCIPLES } from "@/content/home";

/* Three principles in the reading column, with one figure that follows them
   (decision 38): pinned in the right column from 1180 px, above them below
   that. The list is ordered, so the pins repeat what a screen reader already
   announces and are hidden from it. */
export function HowIWork() {
  return (
    <section
      id="how-i-work"
      aria-labelledby="how-i-work-heading"
      className="hiw-section grid grid-cols-1 gap-x-16 py-12 xl:grid-cols-[minmax(0,var(--container-text))_minmax(0,1fr)]"
    >
      <h2 id="how-i-work-heading" className="type-heading-2 xl:col-span-2">
        How I work
      </h2>

      <div className="hiw-figure-subject mt-10 max-w-90 xl:col-start-2 xl:row-start-2">
        <div className="xl:sticky xl:top-24">
          <SwaFigure />
        </div>
      </div>

      <ol className="hiw-text-subject mt-10 grid max-w-text grid-cols-1 gap-12 xl:col-start-1 xl:row-start-2">
        {PRINCIPLES.map(({ title, proof }, i) => (
          <li
            key={title}
            className="grid grid-cols-[auto_minmax(0,1fr)] content-start gap-x-4 xl:min-h-[60svh]"
          >
            <span aria-hidden="true" className="flex h-8 items-center">
              <span className="pin">{i + 1}</span>
            </span>
            <div>
              <h3 className="type-heading-3">{title}</h3>
              <p className="mt-3 type-body">{proof}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
