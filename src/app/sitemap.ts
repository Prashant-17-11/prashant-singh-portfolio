import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
import { PROJECTS } from "@/content/work";

/* The home page, and each case study that has a page */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    ...PROJECTS.flatMap(({ caseStudy }) =>
      caseStudy ? [{ url: `${SITE_URL}${caseStudy}` }] : [],
    ),
  ];
}
