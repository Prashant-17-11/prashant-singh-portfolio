import type { Note } from "@/content/work";

/* One case study page. A block is a paragraph, a list of points, or the name
   of a figure that the page supplies. */
export type Block = string | Note[] | { figure: string };

export type CaseStudy = {
  title: string;
  sheet: { title: string; lines: string[] };
  short: string;
  parts: { id: string; title: string; blocks: Block[] }[];
};
