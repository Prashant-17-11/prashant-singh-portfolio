import { TextLink } from "@/components/text-link";
import { CONTACT, SECTIONS } from "@/content/site";

/* Placeholder until Phase 3: every section the nav links to exists, so no link
   is dead, and Contact is already real. */
export default function Home() {
  const drafting = SECTIONS.filter(({ id }) => id !== "contact");

  return (
    <>
      <section className="py-24">
        <h1 className="type-display">Prashant Singh</h1>
        <p className="mt-6 max-w-text type-body-lg text-ink-muted">
          Portfolio in progress. The rest of the site is being drafted; you can
          reach me now through the details below.
        </p>
      </section>

      {drafting.map(({ id, label }) => (
        <section
          key={id}
          id={id}
          aria-labelledby={`${id}-heading`}
          className="py-12"
        >
          <h2 id={`${id}-heading`} className="type-heading-2">
            {label}
          </h2>
          <p className="mt-4 type-body text-ink-muted">Being drafted.</p>
        </section>
      ))}

      <section id="contact" aria-labelledby="contact-heading" className="py-12">
        <h2 id="contact-heading" className="type-heading-2">
          Contact
        </h2>
        <p className="mt-4 max-w-text type-body">
          Email is the best way to reach me:{" "}
          <TextLink href={`mailto:${CONTACT.email}`}>{CONTACT.email}</TextLink>.
          You can also{" "}
          <TextLink href={CONTACT.linkedin} external>
            connect with me on LinkedIn
          </TextLink>{" "}
          or{" "}
          <TextLink href={CONTACT.resume} external>
            see my résumé
          </TextLink>
          .
        </p>
      </section>
    </>
  );
}
