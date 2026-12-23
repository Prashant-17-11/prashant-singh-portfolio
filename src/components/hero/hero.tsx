import { EmailDraft } from "@/components/hero/email-draft";
import { HERO } from "@/content/home";
import { CONTACT } from "@/content/site";

/* Desktop: headline and subline left, the drafted button right.
   Mobile: headline, then the button, then the subline, so the main action is
   in the first screen at 390px. */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="grid grid-cols-1 gap-8 pt-12 pb-24 [grid-template-areas:'head'_'draft'_'sub'] lg:grid-cols-[minmax(0,var(--container-text))_1fr] lg:gap-x-16 lg:gap-y-6 lg:pt-24 lg:[grid-template-areas:'head_draft'_'sub_draft']"
    >
      <h1 id="hero-heading" className="type-display [grid-area:head]">
        {HERO.headline.map((line, i) => (
          <span
            key={line}
            className="hero-reveal lg:block"
            style={{ "--i": i } as React.CSSProperties}
          >
            {line}{" "}
          </span>
        ))}
      </h1>

      <div className="[grid-area:draft] lg:mt-6">
        <EmailDraft
          email={CONTACT.email}
          resume={CONTACT.resume}
          notes={HERO.notes}
        />
      </div>

      <div
        className="hero-reveal [grid-area:sub]"
        style={{ "--i": HERO.headline.length } as React.CSSProperties}
      >
        <p className="max-w-text type-body-lg text-ink-muted">{HERO.subline}</p>
        <p className="mt-4 type-annotation text-ink-muted">
          {HERO.availability}
        </p>
      </div>
    </section>
  );
}
