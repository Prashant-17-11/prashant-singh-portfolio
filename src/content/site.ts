/* Site-wide content: home page sections (in page order) and contact details. */

export const SECTIONS = [
  { id: "work", label: "Work" },
  { id: "how-i-work", label: "How I work" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

export const CONTACT = {
  email: "prashantsingh.999000@gmail.com",
  linkedin: "https://www.linkedin.com/in/prashant17-11/",
  github: "https://github.com/Prashant-17-11",
  resume:
    "https://drive.google.com/file/d/1hq2we2n5myg1kXI79HtS2uuQC-pMtnJR/view",
} as const;
