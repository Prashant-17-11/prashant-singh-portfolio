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

/* One step of a drawn flow (components/case-study/flow.tsx) */
export type FlowStep = {
  name: string;
  /* The subject of the figure, drawn in pencil */
  main?: boolean;
  /* How it arrives from the step before, written on the arrow */
  via?: string;
  /* The arrow into this step is where things go wrong */
  broken?: boolean;
  check?: { title: string; body: string; tone: "stop" | "ok" };
};
