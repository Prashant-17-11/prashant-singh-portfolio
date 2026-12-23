import { JourneyLine } from "@/components/journey/journey-line";
import { JOURNEY } from "@/content/home";

/* Journey (DESIGN.md 7.6): ten chapters with the branch line beside them. From
   1180 px each chapter's lesson and skills move into the right column, level
   with its story; below that they follow it. The line is decoration and hidden
   from assistive tech. */
export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-heading" className="py-12">
      <h2 id="journey-heading" className="type-heading-2">
        How I got here
      </h2>

      <div className="journey-track relative mt-10">
        <JourneyLine />
        <ol className="grid grid-cols-1 gap-12 pl-8 max-xl:max-w-text md:pl-10">
          {JOURNEY.map(({ when, dateTime, title, copy, lesson, skills }) => (
            <li
              key={title}
              className="grid grid-cols-1 gap-y-3 xl:grid-cols-[minmax(0,calc(var(--container-text)-2.5rem))_minmax(0,1fr)] xl:gap-x-16"
            >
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
              <p className="type-body xl:col-start-1">{copy}</p>
              {(lesson || skills.length > 0) && (
                <div className="grid content-start gap-1 type-annotation xl:pt-1">
                  {lesson && (
                    <p className="text-pencil">
                      Learned:{" "}
                      {lesson.charAt(0).toLowerCase() + lesson.slice(1)}
                    </p>
                  )}
                  {skills.length > 0 && (
                    <p className="text-ink-muted">
                      Picked up: {skills.join(", ")}
                    </p>
                  )}
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
