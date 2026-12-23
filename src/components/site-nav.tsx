"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MobileMenu } from "@/components/mobile-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { SECTIONS, type SectionId } from "@/content/site";

/* The current section is the last one whose top has passed 40% of the
   viewport; at the very bottom of the page it's the last section, which may be
   too short to ever reach that line. Sections are looked up on every check, so
   a replaced element is never missed. Pages without these sections have none. */
function findCurrentSection(): SectionId | null {
  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2;
  let current: SectionId | null = null;

  for (const { id } of SECTIONS) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (atBottom || el.getBoundingClientRect().top <= window.innerHeight * 0.4)
      current = id;
  }
  return current;
}

function useCurrentSection() {
  const [current, setCurrent] = useState<SectionId | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setCurrent(findCurrentSection()));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return current;
}

export function SiteNav() {
  const current = useCurrentSection();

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
