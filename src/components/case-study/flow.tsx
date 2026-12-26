import { CaretDown } from "@phosphor-icons/react/ssr";
import type { FlowStep } from "@/content/case-studies/types";

/*
  Steps joined by arrows, down the page. From 640 px each step's check sits
  beside it. `across` turns the flow sideways from 768 px, on a grid of four,
  so flows drawn one above the other line up; there, a step with a `via` label
  takes two columns, and its longer arrow carries the label. A broken arrow
  marks where something goes wrong. The words are real text; the lines are
  decoration.
*/
export function Flow({
  steps,
  across = false,
}: {
  steps: FlowStep[];
  across?: boolean;
}) {
  return (
    <ol className={across ? "grid md:grid-cols-4 md:gap-x-8" : "grid"}>
      {steps.map((step, i) => (
        <li
          key={step.name}
          className={
            across
              ? `relative ${step.via ? "md:col-span-2 md:pl-[calc(50%+1rem)]" : ""}`
              : "grid gap-x-6 sm:grid-cols-2"
          }
        >
          {i > 0 && (
            <Arrow via={step.via} broken={step.broken} across={across} />
          )}
          <p
            className={`flex min-h-14 items-center justify-center rounded-lg border px-3 py-2 text-center type-label ${across ? "" : "sm:col-start-1"} ${
              step.main
                ? "border-pencil bg-pencil-soft"
                : "border-rule bg-paper"
            }`}
          >
            {step.name}
          </p>
          {step.check && (
            <div
              className={`border-l-2 pl-3 type-annotation max-sm:mt-3 max-sm:mb-2 ${
                step.check.tone === "stop" ? "border-stop" : "border-ok"
              }`}
            >
              <p className="font-medium">{step.check.title}</p>
              <p className="mt-1 text-ink-muted">{step.check.body}</p>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}

function Arrow({
  via,
  broken,
  across,
}: {
  via?: string;
  broken?: boolean;
  across: boolean;
}) {
  const place = across
    ? `ml-6 md:absolute md:top-0 md:-left-8 md:ml-0 md:h-14 md:flex-row ${
        via ? "md:w-[calc(50%+3rem)]" : "md:w-8"
      }`
    : "ml-6 sm:col-start-1 sm:ml-0 sm:justify-self-center";
  const line = broken ? "border-l-2 border-dashed" : "border-l";
  const lineAcross = broken
    ? "md:border-t-2 md:border-l-0"
    : "md:border-t md:border-l-0";

  return (
    <div
      className={`relative flex h-12 w-3 flex-col items-center ${place} ${
        broken ? "text-stop" : "text-construction"
      }`}
    >
      <span
        aria-hidden="true"
        className={`flex-1 border-current ${line} ${across ? lineAcross : ""}`}
      />
      <CaretDown
        aria-hidden="true"
        size={12}
        weight="bold"
        className={`-mt-2 shrink-0 ${across ? "md:mt-0 md:-ml-2 md:-rotate-90" : ""}`}
      />
      {via && (
        <span
          className={`absolute top-1/2 left-6 -translate-y-1/2 type-micro whitespace-nowrap ${
            across
              ? "md:top-1 md:left-1/2 md:-translate-x-1/2 md:translate-y-0"
              : ""
          }`}
        >
          {via}
        </span>
      )}
    </div>
  );
}

/* The sheet a drawn figure sits on, with its caption under it */
export function DrawnFigure({
  caption,
  children,
}: {
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <figure>
      <div className="rounded-2xl border border-rule bg-raised p-4 md:p-6">
        {children}
      </div>
      <figcaption className="mt-3 type-annotation text-ink-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
