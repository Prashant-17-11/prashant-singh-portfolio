import { PartsList } from "@/components/case-study/parts-list";
import { TextLink } from "@/components/text-link";
import { TitleBlock } from "@/components/title-block";
import type { Block, CaseStudy } from "@/content/case-studies/types";

/*
  A case study sheet (DESIGN.md 7.4). From 1180 px: the parts list in the left
  margin, the text and its figures in one column, and the title block on the
  right. Below that, one column with the title block under the title.
*/
export function CaseStudyPage({
  study,
  figures,
}: {
  study: CaseStudy;
  figures: Record<string, React.ReactNode>;
}) {
  return (
    <article className="case-study grid grid-cols-1 gap-x-10 py-12 md:py-16 xl:grid-cols-[11rem_minmax(0,1fr)]">
      <div className="max-xl:hidden">
        <div className="sticky top-24">
          <PartsList
            parts={study.parts.map(({ id, title }) => ({ id, title }))}
          />
        </div>
      </div>

      <div className="min-w-0">
        <header className="grid grid-cols-1 gap-x-8 gap-y-6 xl:grid-cols-[minmax(0,1fr)_14rem]">
          <h1 className="max-w-text type-heading-1">{study.title}</h1>
          <TitleBlock
            {...study.sheet}
            className="self-start max-xl:max-w-sm xl:w-56"
          />
        </header>

        <section
          aria-labelledby="short-version"
          className="mt-10 max-w-text rounded-xl border border-rule bg-raised p-4 md:p-6"
        >
          <h2 id="short-version" className="type-label text-ink-muted">
            The 30-second version
          </h2>
          <p className="mt-2 type-body-lg">{study.short}</p>
        </section>

        {study.parts.map(({ id, title, blocks }, i) => (
          <section
            key={id}
            id={id}
            aria-labelledby={`${id}-heading`}
            className="mt-16"
          >
            <h2 id={`${id}-heading`} className="max-w-text type-heading-3">
              {i + 1}. {title}
            </h2>
            {blocks.map((block, j) => (
              <BlockView key={j} block={block} figures={figures} />
            ))}
          </section>
        ))}

        <p className="mt-16 type-body">
          <TextLink href="/#work">Back to selected work</TextLink>
        </p>
      </div>
    </article>
  );
}

function BlockView({
  block,
  figures,
}: {
  block: Block;
  figures: Record<string, React.ReactNode>;
}) {
  if (typeof block === "string")
    return <p className="mt-4 max-w-text type-body">{block}</p>;

  if (Array.isArray(block))
    return (
      <ul className="mt-6 grid max-w-text gap-4">
        {block.map(({ title, body }) => (
          <li key={title} className="border-l border-rule pl-4 type-body">
            <span className="font-medium">{title}</span> {body}
          </li>
        ))}
      </ul>
    );

  return <div className="mt-10 max-w-text">{figures[block.figure]}</div>;
}
