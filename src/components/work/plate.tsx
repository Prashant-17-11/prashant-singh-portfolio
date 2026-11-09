import { TextLink } from "@/components/text-link";
import { BrowserFrame, PhoneFrame } from "@/components/work/device-frame";
import { SpecimenPlaceholder } from "@/components/work/specimen-placeholder";
import { CONTACT } from "@/content/site";
import type { Project } from "@/content/work";

/* A specimen plate (DESIGN.md 7.3). The device sits beside the text: a phone
   in a narrow column, a browser in about 60% of the width. They stack on
   phones. */
export function Plate({ project, fig }: { project: Project; fig: number }) {
  const headingId = `${project.id}-plate`;
  const phone = project.device === "phone";

  const figure = (
    <figure>
      {phone ? (
        <PhoneFrame>
          <SpecimenPlaceholder id={project.id} />
        </PhoneFrame>
      ) : (
        <BrowserFrame address={project.address ?? ""}>
          <SpecimenPlaceholder id={project.id} />
        </BrowserFrame>
      )}
      <figcaption className="mt-3 type-annotation text-ink-muted">
        Fig. {fig}. {project.caption}
      </figcaption>
    </figure>
  );

  return (
    <article
      aria-labelledby={headingId}
      className="max-w-plate rounded-2xl border border-rule bg-raised p-4 md:p-6"
    >
      <header className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 id={headingId} className="type-title">
          {project.title}
        </h3>
        <p className="type-micro text-ink-muted">Specimen being drafted</p>
      </header>

      <div
        className={
          phone
            ? "grid gap-8 md:grid-cols-[17.5rem_1fr] md:items-start"
            : "grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start"
        }
      >
        {figure}
        <div className="max-w-text">
          <p className="type-body-lg">{project.cardLine}</p>
          <p className="mt-3 type-annotation text-ink-muted">{project.meta}</p>
          {project.beta && (
            <p className="mt-3 type-annotation">
              Want to try Swa before it launches?{" "}
              <TextLink href={`mailto:${CONTACT.email}`}>Email me</TextLink>.
            </p>
          )}
          <p className="mt-6 type-label text-ink-muted">
            Case study coming soon
          </p>
        </div>
      </div>
    </article>
  );
}
