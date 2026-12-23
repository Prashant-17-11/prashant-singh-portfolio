import { EmailDraft } from "@/components/hero/email-draft";
import { HERO } from "@/content/home";
import { CONTACT } from "@/content/site";

/* Desktop: headline, title, availability and subline left, the drafted button
   right. Mobile: the button comes before the subline, so the main action is in
   the first screen at 390px. */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="grid grid-cols-1 gap-8 pt-12 pb-24 [grid-template-areas:'head'_'draft'_'sub'] lg:grid-cols-[minmax(0,var(--container-text))_1fr] lg:gap-x-16 lg:gap-y-6 lg:pt-24 lg:[grid-template-areas:'head_draft'_'sub_draft']"
    >
      <div className="[grid-area:head]">
        <h1 id="hero-heading" className="type-display">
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
        <div
          className="hero-reveal mt-6"
          style={{ "--i": HERO.headline.length } as React.CSSProperties}
        >
          <p className="type-title">{HERO.title}</p>
          <p className="type-body text-ink-muted">{HERO.availability}</p>
        </div>
      </div>

      <div className="[grid-area:draft] lg:mt-6">
        <EmailDraft
          email={CONTACT.email}
          resume={CONTACT.resume}
          notes={HERO.notes}
        />
      </div>

      <p
        className="hero-reveal max-w-text type-body-lg text-ink-muted [grid-area:sub]"
        style={{ "--i": HERO.headline.length + 1 } as React.CSSProperties}
      >
        {HERO.subline}
      </p>
    </section>
  );
}
