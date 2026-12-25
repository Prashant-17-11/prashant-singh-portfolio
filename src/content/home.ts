/* Home page copy, from content.md. */

export const HERO = {
  /* Hand-set line breaks apply from 1024px; below that, balanced wrapping. */
  headline: ["I build the software", "people use", "to run a business."],
  title: "Product-minded Frontend Engineer",
  subline:
    "I’m Prashant, based in Gurugram. For three years at AegisCovenant I’ve built the dashboards, policy workflows and field sales app behind an insurance platform for vehicle dealerships. A good first impression is the easy part. I care about the whole visit, so the ease lasts until people have done what they came to do.",
  availability: "Open to product frontend roles, remote or in Delhi NCR.",
  /* Callouts on the drafted email button, numbered top to bottom */
  notes: [
    "Copies my address and says “Copied” for 2\u00a0seconds.",
    "If the browser blocks copying, it selects the address instead, so it can be copied by hand.",
    "44\u00a0px tall, so it’s easy to tap. Corners at 8\u00a0px, like the site’s other main buttons.",
  ],
} as const;

/* How I work: three principles, each backed by something real */
export const PRINCIPLES = [
  {
    title: "I design the states, not just the screen.",
    proof:
      "A screen has a loading state, an empty state, an error state and a “you can’t do this” state. In Phoenix Force a failed sync isn’t hidden: the item says it failed and offers retry or discard. In Swa an overspent budget turns coral, never red, because money already makes people anxious.",
  },
  {
    title: "I write the decision down.",
    proof:
      "Swa has a decision record for every choice that would be hard to undo. When I moved the admin portal to a new build tool, I measured before and after and wrote down what got worse as well as what got better.",
  },
  {
    title: "I stay after launch.",
    proof:
      "I’ve worked on the same production platform since 2023: reviewing pull requests, mentoring newer engineers, and owning the frontend during incidents and critical releases. Most of what I know about good UI comes from fixing things real users ran into.",
  },
] as const;
