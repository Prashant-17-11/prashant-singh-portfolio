"use client";

import { usePathname } from "next/navigation";
import { isCaseStudy } from "@/lib/is-case-study";

/* The drafting paper behind every page: minor lines every 8px, major every 40px,
   faded behind the reading column. Decorative, so hidden from assistive tech.
   The page kind comes from the address, not from the document: Next.js keeps
   the page you left there, hidden, and CSS would still find it. */
export function GridPaper() {
  const caseStudy = isCaseStudy(usePathname());
  return (
    <div
      aria-hidden="true"
      data-page={caseStudy ? "case-study" : undefined}
      className="grid-paper"
    />
  );
}
