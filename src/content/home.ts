/* Home page copy, from content.md. */

export const HERO = {
  /* Hand-set line breaks apply from 1024px; below that, balanced wrapping. */
  headline: ["I build the software", "people use", "to run a business."],
  subline:
    "I’m Prashant, a frontend engineer in Gurugram. For three years at AegisCovenant I’ve built the dashboards, policy workflows and field sales app behind an insurance platform for vehicle dealerships. A good first impression is the easy part. I care about the whole visit, so the ease lasts until people have done what they came to do.",
  availability: "Open to product frontend roles, remote or in Delhi NCR.",
  /* Callouts on the drafted email button, numbered top to bottom */
  notes: [
    "Copies my address and says “Copied” for 2\u00a0seconds.",
    "If the browser blocks copying, it selects the address instead, so it can be copied by hand.",
    "44\u00a0px tall, so it’s easy to tap. Corners at 8\u00a0px, like every button on the site.",
  ],
} as const;
