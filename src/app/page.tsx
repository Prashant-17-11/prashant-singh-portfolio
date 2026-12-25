import type { Metadata } from "next";
import { ContactArc } from "@/components/contact/contact-arc";
import { Hero } from "@/components/hero/hero";
import { HowIWork } from "@/components/how-i-work/how-i-work";
import { CareerMap } from "@/components/journey/career-map";
import { SelectedWork } from "@/components/work/selected-work";
import { TextLink } from "@/components/text-link";
import { CONTACT } from "@/content/site";

/* Here, not in the layout, so other pages never claim to be the home page */
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero />

      <SelectedWork />

      <HowIWork />

      <CareerMap />

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="grid grid-cols-1 items-center gap-x-16 gap-y-10 py-12 xl:grid-cols-[minmax(0,var(--container-text))_minmax(0,1fr)]"
      >
        <div>
          <h2 id="contact-heading" className="type-heading-2">
            Contact
          </h2>
          <p className="mt-4 max-w-text type-body max-sm:wrap-anywhere">
            Email is the best way to reach me:{" "}
            <TextLink href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </TextLink>
            . You can also{" "}
            <TextLink href={CONTACT.linkedin} external>
              connect with me on LinkedIn
            </TextLink>
            , find me on{" "}
            <TextLink href={CONTACT.github} external>
              GitHub
            </TextLink>{" "}
            or{" "}
            <TextLink href={CONTACT.resume} external>
              see my résumé
            </TextLink>
            .
          </p>
        </div>
        <ContactArc />
      </section>
    </>
  );
}
