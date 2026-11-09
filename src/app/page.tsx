import { Hero } from "@/components/hero/hero";
import { HowIWork } from "@/components/how-i-work/how-i-work";
import { Journey } from "@/components/journey/journey";
import { SelectedWork } from "@/components/work/selected-work";
import { TextLink } from "@/components/text-link";
import { CONTACT } from "@/content/site";

export default function Home() {
  return (
    <>
      <Hero />

      <SelectedWork />

      <HowIWork />

      <Journey />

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
