"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MobileMenu } from "@/components/mobile-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { SECTIONS, type SectionId } from "@/content/site";

/* The section crossing the middle of the viewport is the current one. Pages
   without these sections simply have none. */
function useCurrentSection() {
  const [current, setCurrent] = useState<SectionId | null>(null);

  useEffect(() => {
    const targets = SECTIONS.map(({ id }) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return current;
}

export function SiteNav() {
  const current = useCurrentSection();

  return (
    <header className="sticky top-3 z-40 mt-3 px-4 md:px-6">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-page items-center justify-between gap-4 rounded-xl border border-rule bg-paper/80 py-2 pr-2 pl-4 backdrop-blur-md"
      >
        <Link href="/" className="py-2 type-label">
          Prashant Singh
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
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
