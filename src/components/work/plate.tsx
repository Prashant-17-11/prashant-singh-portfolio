import { DashboardsSpecimen } from "@/components/specimens/dashboards/dashboards-specimen";
import { PermissionsSpecimen } from "@/components/specimens/permissions/permissions-specimen";
import { PhoenixSpecimen } from "@/components/specimens/phoenix/phoenix-specimen";
import { SpecimenBoundary } from "@/components/specimens/specimen-boundary";
import { Thinking } from "@/components/specimens/thinking";
import { TextLink } from "@/components/text-link";
import { BrowserFrame, PhoneFrame } from "@/components/work/device-frame";
import { SpecimenPlaceholder } from "@/components/work/specimen-placeholder";
import { CONTACT } from "@/content/site";
import type { Project } from "@/content/work";

const FRAME_LABEL =
  "Specimen. Rebuilt with invented data. Not the production UI.";

/* Built specimens, by project. The rest show their placeholder. */
const SPECIMENS: Partial<
  Record<
    Project["id"],
    React.ComponentType<{ intro: React.ReactNode; caption: React.ReactNode }>
  >
> = {
  phoenix: PhoenixSpecimen,
  permissions: PermissionsSpecimen,
  dashboards: DashboardsSpecimen,
};

/* Built plates: a phone sits in a column beside its text. A browser window
   spans the plate; under it, its controls beside the panel they work with,
   then the plate's text beside the thinking. */
const GRID = {
  phone: {
    grid: "md:grid-cols-[17.5rem_1fr] md:grid-rows-[auto_auto_auto_1fr]",
    figure: "md:row-span-4",
    text: "md:col-start-2",
    thinking: "md:col-start-2",
  },
  browser: {
    grid: "lg:grid-cols-2",
    figure: "lg:col-span-2",
    text: "",
    thinking: "",
  },
};

/* A specimen plate (DESIGN.md 7.3). The device sits beside the text: a phone
   in a narrow column, a browser in about 60% of the width. They stack on
   phones. */
export function Plate({ project, fig }: { project: Project; fig: number }) {
  const headingId = `${project.id}-plate`;
  const phone = project.device === "phone";
  const Specimen = SPECIMENS[project.id];
  const caption = `Fig. ${fig}. ${project.caption}`;
  const layout = GRID[project.device];

  const intro = (
    <div className={`max-w-text ${Specimen ? layout.text : ""}`}>
      <p className="type-body-lg">{project.cardLine}</p>
      <p className="mt-3 type-annotation text-ink-muted">{project.meta}</p>
      {project.beta && (
        <p className="mt-3 type-annotation">
          Want to try Swa before it launches?{" "}
          <TextLink href={`mailto:${CONTACT.email}`}>Email me</TextLink>.
        </p>
      )}
    </div>
  );

  const comingSoon = (
    <p className="type-label text-ink-muted">Case study coming soon</p>
  );

  return (
    <article
      aria-labelledby={headingId}
      className="plate rounded-2xl border border-rule bg-raised p-4 md:p-6"
    >
      <header className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 id={headingId} className="type-title">
          {project.title}
        </h3>
        <p className="type-micro text-ink-muted">
          {Specimen ? FRAME_LABEL : "Specimen being drafted"}
        </p>
      </header>

      {Specimen ? (
        <div
          className={`grid grid-cols-1 gap-x-8 gap-y-6 md:items-start ${layout.grid}`}
        >
          <SpecimenBoundary
            intro={intro}
            caption={caption}
            figureClass={layout.figure}
          >
            <Specimen intro={intro} caption={caption} />
          </SpecimenBoundary>
          <div
            className={`grid max-w-text grid-cols-1 content-start gap-6 ${layout.thinking}`}
          >
            {project.thinking && <Thinking notes={project.thinking} />}
            {comingSoon}
          </div>
        </div>
      ) : (
        <div
          className={
            phone
              ? "grid grid-cols-1 gap-8 md:grid-cols-[17.5rem_1fr] md:items-start"
              : "grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start"
          }
        >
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
              {caption}
            </figcaption>
          </figure>
          <div className="max-w-text">
            {intro}
            <div className="mt-6">{comingSoon}</div>
          </div>
        </div>
      )}
    </article>
  );
}
