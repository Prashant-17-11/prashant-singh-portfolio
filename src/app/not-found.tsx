import type { Metadata } from "next";
import Link from "next/link";
import { TextLink } from "@/components/text-link";
import { TitleBlock } from "@/components/title-block";
import { SECTIONS } from "@/content/site";
import { PROJECTS } from "@/content/work";

export const metadata: Metadata = {
  title: "Page not found, Prashant Singh",
};

/* Every unknown address lands here (DESIGN.md section 8). Lists what does
   exist: the home page's sections and each case study that has a page. */
export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="flex flex-col gap-10 py-24 lg:flex-row lg:items-start lg:justify-between"
    >
      <div className="max-w-text">
        <h1 id="not-found-heading" className="type-heading-1">
          This page doesn’t exist.
        </h1>
        <p className="mt-6 type-body-lg text-ink-muted">
          Nothing is drawn at this address. Here’s what is:
        </p>
        <ul className="mt-6 grid gap-2 type-body">
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <TextLink href={`/#${id}`}>{label}</TextLink>
            </li>
          ))}
          {PROJECTS.map(
            ({ id, title, caseStudy }) =>
              caseStudy && (
                <li key={id}>
                  <TextLink href={caseStudy}>{title}, case study</TextLink>
                </li>
              ),
          )}
        </ul>
        <p className="mt-10">
          <Link href="/" className="button-primary">
            Back to the start
          </Link>
        </p>
      </div>
      <TitleBlock
        title="Sheet not found"
        lines={["Error 404", "Prashant Singh, portfolio"]}
      />
    </section>
  );
}
