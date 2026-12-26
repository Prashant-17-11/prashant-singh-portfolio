import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/case-study/case-study-page";
import {
  BeforeAfterFigure,
  HealthChecksFigure,
} from "@/components/case-study/phoenix-figures";
import { PhoenixSpecimen } from "@/components/specimens/phoenix/phoenix-specimen";
import { SpecimenBoundary } from "@/components/specimens/specimen-boundary";
import { PlateFrame } from "@/components/work/plate-frame";
import { PHOENIX_STUDY } from "@/content/case-studies/phoenix";
import { PROJECTS } from "@/content/work";

export const metadata: Metadata = {
  title: "Phoenix Force case study, Prashant Singh",
  description:
    "Monitoring said route tracking was healthy, but the daily reports had gaps. How I found out why, and why I built a native Android service instead of adding another retry.",
  alternates: { canonical: "/work/phoenix-force" },
};

const project = PROJECTS.find(({ id }) => id === "phoenix")!;

export default function PhoenixForcePage() {
  const caption = `Fig. 3. ${project.caption}`;

  return (
    <CaseStudyPage
      study={PHOENIX_STUDY}
      figures={{
        beforeAfter: <BeforeAfterFigure />,
        healthChecks: <HealthChecksFigure />,
        specimen: (
          <PlateFrame id="specimen-heading" title="A day on the road">
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-[17.5rem_1fr] md:grid-rows-[auto_1fr] md:items-start">
              <SpecimenBoundary
                intro={null}
                caption={caption}
                figureClass="md:row-span-4"
              >
                <PhoenixSpecimen intro={null} caption={caption} />
              </SpecimenBoundary>
            </div>
          </PlateFrame>
        ),
      }}
    />
  );
}
