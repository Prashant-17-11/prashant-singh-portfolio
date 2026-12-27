import { SwaFigure } from "@/components/how-i-work/swa-figure";
import { PRINCIPLES } from "@/content/home";

/* Three principles in the reading column, with one figure that follows them
   (decision 38): pinned in the right column from 896 px; below that, above
   them and pinned until its story ends (decision 59). The list is ordered, so the pins repeat what a screen reader already
   announces and are hidden from it. */
export function HowIWork() {
  return (
    <section
      id="how-i-work"
      aria-labelledby="how-i-work-heading"
      className="hiw-section grid grid-cols-1 py-12 split:grid-cols-[minmax(0,1fr)_22.5rem] split:gap-x-8 xl:grid-cols-[minmax(0,var(--container-text))_minmax(0,1fr)] xl:gap-x-16"
    >
      <h2 id="how-i-work-heading" className="type-heading-2 split:col-span-2">
        How I work
      </h2>

      <div className="hiw-figure-subject mt-10 max-w-90 split:col-start-2 split:row-start-2">
        <div className="hiw-pinned split:sticky split:top-24">
          <SwaFigure />
        </div>
      </div>

      <ol className="hiw-text-subject mt-10 grid max-w-text grid-cols-1 gap-12 split:col-start-1 split:row-start-2">
        {PRINCIPLES.map(({ title, proof }, i) => (
          <li
            key={title}
            className="grid grid-cols-[auto_minmax(0,1fr)] content-start gap-x-4 split:min-h-[60svh]"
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
