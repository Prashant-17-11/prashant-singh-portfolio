import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";

/* Add each case study here when its page exists */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }];
}
