import { DrawnFigure, Flow } from "@/components/case-study/flow";
import { PHOENIX_FIGURES as FIGURES } from "@/content/case-studies/phoenix";

/* Fig. 1: how a rep's day reached the admin portal, before and after */
export function BeforeAfterFigure() {
  const { before, after, caption } = FIGURES.beforeAfter;
  return (
    <DrawnFigure caption={caption}>
      <h3 className="mb-3 type-label text-ink-muted">{before.title}</h3>
      <Flow across steps={before.steps} />
      <h3 className="mt-8 mb-3 type-label">{after.title}</h3>
      <Flow across steps={after.steps} />
    </DrawnFigure>
  );
}

/* Fig. 2: the same four steps a location takes, and where each check looked */
export function HealthChecksFigure() {
  const { steps, caption } = FIGURES.healthChecks;
  return (
    <DrawnFigure caption={caption}>
      <Flow steps={steps} />
    </DrawnFigure>
  );
}
