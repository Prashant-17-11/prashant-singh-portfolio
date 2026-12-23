import { JourneyLine } from "@/components/journey/journey-line";
import { SkillsStack } from "@/components/journey/skills-stack";
import { JOURNEY } from "@/content/home";

/* Journey (DESIGN.md 7.6): ten chapters in the reading column, the branch
   line beside them and, from 1180 px, the skills stack pinned on the right.
   The list carries the whole story, lessons and skills included; the line and
   the stack are decoration and hidden from assistive tech. */
export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-heading" className="py-12">
      <h2 id="journey-heading" className="type-heading-2">
        How I got here
      </h2>

      <div className="journey-track relative mt-10 xl:grid xl:grid-cols-[minmax(0,var(--container-text))_minmax(0,1fr)] xl:gap-x-16">
        <JourneyLine />
        <ol className="grid max-w-text grid-cols-1 gap-12 pl-8 md:pl-10">
          {JOURNEY.map(({ when, dateTime, title, copy, lesson, skills }) => (
            <li key={title}>
              <h3 data-node className="type-heading-3">
                {dateTime ? (
                  <time dateTime={dateTime} className="text-ink-muted">
                    {when}
                  </time>
                ) : (
                  <span className="text-ink-muted">{when}</span>
                )}{" "}
                {title}
              </h3>
              <p className="mt-3 type-body">{copy}</p>
              {lesson && (
                <p className="mt-3 type-annotation text-pencil">
                  Learned: {lesson.charAt(0).toLowerCase() + lesson.slice(1)}
                </p>
              )}
              {skills.length > 0 && (
                <p className="mt-1 type-annotation text-ink-muted">
                  Picked up: {skills.join(", ")}
                </p>
              )}
            </li>
          ))}
        </ol>
        <div className="hidden xl:block">
          <SkillsStack />
        </div>
      </div>
    </section>
  );
}
