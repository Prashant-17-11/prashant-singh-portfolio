import { Plate } from "@/components/work/plate";
import { ALSO, PROJECTS, WORK_INTRO } from "@/content/work";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-heading" className="py-12">
      <h2 id="work-heading" className="type-heading-2">
        Selected work
      </h2>
      <p className="mt-4 max-w-text type-body text-ink-muted">{WORK_INTRO}</p>

      <div className="mt-10 grid grid-cols-1 gap-10">
        {PROJECTS.map((project, i) => (
          <Plate key={project.id} project={project} fig={i + 1} />
        ))}
      </div>

      <p className="mt-10 type-body">
        {ALSO} <span className="text-ink-muted">Case study coming soon.</span>
      </p>
    </section>
  );
}
