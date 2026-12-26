"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MobileMenu } from "@/components/mobile-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { SECTIONS } from "@/content/site";
import { isCaseStudy } from "@/lib/is-case-study";
import { useCurrentSection } from "@/lib/use-current-section";

const SECTION_IDS = SECTIONS.map(({ id }) => id);

export function SiteNav() {
  const scrolledTo = useCurrentSection(SECTION_IDS);
  /* Case studies are part of Work, wherever you are on the page */
  const current = isCaseStudy(usePathname()) ? "work" : scrolledTo;

  return (
    <header className="sticky top-3 z-40 mt-3 px-4 md:px-6">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-page items-center justify-between gap-4 rounded-xl border border-rule bg-paper/80 py-2 pr-2 pl-4 backdrop-blur-md no-js:flex-wrap no-js:gap-y-0"
      >
        <Link href="/" className="py-2 type-label">
          Prashant Singh
        </Link>

        {/* Without JavaScript the menu can't open, so phones get the links */}
        <ul className="hidden items-center gap-6 md:flex no-js:flex">
          {SECTIONS.map((section) => (
            <li key={section.id}>
              <Link
                href={`/#${section.id}`}
                aria-current={current === section.id ? "true" : undefined}
                className="relative block py-2 type-label text-ink-muted transition-colors duration-(--duration-fast) ease-out after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-pencil after:transition-transform after:duration-(--duration-base) after:ease-out hover:text-ink aria-[current=true]:text-ink aria-[current=true]:after:scale-x-100"
              >
                {section.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <MobileMenu current={current} />
        </div>
      </nav>
    </header>
  );
}
