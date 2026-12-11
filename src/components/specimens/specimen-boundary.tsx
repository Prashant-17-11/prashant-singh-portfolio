"use client";

import { catchError, type ErrorInfo } from "next/error";

/* A crash stays inside its plate (DESIGN.md 8): the device is replaced by a
   message and a way to reload just this demo. The plate's text and "Show the
   thinking" sit outside the boundary, so they keep working. `intro` and
   `caption` are the plate's own text, which the specimen would otherwise
   render, so the fallback keeps them. */
function SpecimenCrashed(
  {
    intro,
    caption,
    figureClass,
  }: {
    intro: React.ReactNode;
    caption: React.ReactNode;
    figureClass: string;
  },
  { reset }: ErrorInfo,
) {
  return (
    <>
      <figure className={figureClass}>
        <div
          role="alert"
          className="grid min-h-60 place-content-center justify-items-center gap-4 rounded-lg border border-rule p-6 text-center"
        >
          <p className="type-title">This demo stopped working.</p>
          <button type="button" onClick={reset} className="button-secondary">
            Reload demo
          </button>
        </div>
        <figcaption className="mt-3 type-annotation text-ink-muted">
          {caption}
        </figcaption>
      </figure>
      {intro}
    </>
  );
}

export const SpecimenBoundary = catchError(SpecimenCrashed);
