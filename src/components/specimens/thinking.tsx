import type { Thinking as ThinkingNotes } from "@/content/work";

/* "Show the thinking" (DESIGN.md 7.3): the decisions behind a specimen.
   A native <details>, so it opens and closes, and says so to screen readers,
   with or without JavaScript. While open, the specimen shows numbered pins on
   the parts the first notes are about; hovering a note highlights its part
   (globals.css, .thinking). Notes without a part follow, unnumbered. Anything
   the specimen does beyond the real product is kept apart under "How I'd
   take it further", so every claim holds up. */
export function Thinking({ notes }: { notes: ThinkingNotes }) {
  return (
    <details className="thinking group/thinking">
      <summary className="button-secondary w-fit cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <span className="group-open/thinking:hidden">Show the thinking</span>
        <span className="hidden group-open/thinking:inline">
          Hide the thinking
        </span>
      </summary>

      <div className="mt-6 grid gap-6">
        <ol className="grid gap-4">
          {notes.pinned.map((note, i) => (
            <li key={note.title} data-n={i + 1} className="note flex gap-3">
              <span aria-hidden="true" className="mt-0.5 pin">
                {i + 1}
              </span>
              <Note {...note} />
            </li>
          ))}
        </ol>

        {notes.also.length > 0 && (
          <ul className="grid gap-4">
            {notes.also.map((note) => (
              <li key={note.title}>
                <Note {...note} />
              </li>
            ))}
          </ul>
        )}

        {notes.further.length > 0 && (
          <div>
            <h4 className="type-title">How I’d take it further</h4>
            <ul className="mt-3 grid gap-4">
              {notes.further.map((note) => (
                <li key={note.title}>
                  <Note {...note} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </details>
  );
}

function Note({ title, body }: { title: string; body: string }) {
  return (
    <p className="type-annotation text-ink-muted">
      <span className="font-medium text-ink">{title}</span> {body}
    </p>
  );
}

/* A numbered pin on the part a note is about; shown while the thinking is open */
export function SpecimenPin({ n }: { n: number }) {
  return (
    <span aria-hidden="true" className="spec-pin pin">
      {n}
    </span>
  );
}
