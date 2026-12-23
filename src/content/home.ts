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

/* Journey: ten chapters on the branch line (DESIGN.md motion 5, decisions 39
   and 40). Each says what changed, what it taught, and what it led to.
   lanes: the lines with a node at this chapter. "main" becomes frontend after
   the merge; "branch" is backend (Dec 2021 to Apr 2023), then products (Swa).
   skills: what was picked up, in order; they fall into the skills stack. */
export type Lane = "main" | "branch";

export type Chapter = {
  when: string;
  dateTime?: string;
  title: string;
  copy: string;
  lesson?: string;
  skills: string[];
  lanes: Lane[];
};

export const JOURNEY: Chapter[] = [
  {
    when: "2021",
    dateTime: "2021",
    title: "Puzzles first",
    copy: "Computers fascinated me from the first time I used one, so computer science was never in doubt. My first two years of college went into competitive programming: C++, contest after contest, wanting to get better every week. Once I finished 118th of 9,100 in a CodeChef contest.",
    lesson: "Break the problem down first.",
    skills: ["C++", "data structures", "algorithms"],
    lanes: ["main"],
  },
  {
    when: "2021",
    dateTime: "2021",
    title: "Skills over syllabus",
    copy: "Watching Aman Dhattarwal on YouTube, I decided what I could build mattered more than what the syllabus covered. I taught myself web development through courses, and small React apps followed.",
    lesson: "Teach myself.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    lanes: ["main"],
  },
  {
    when: "Dec 2021",
    dateTime: "2021-12",
    title: "Real users, at college",
    copy: "I joined the college’s website cell. It began with small UI fixes; by the end I was adding pages and rebuilding the admin login from reusable components, and I handed juniors a cleaner codebase than I found. On the side I built Dev-edIn, a social app on MongoDB, Express, React and Node.",
    lesson: "Leave the code better for the next person.",
    skills: ["Redux", "Bootstrap", "Node", "Express", "MongoDB"],
    lanes: ["main", "branch"],
  },
  {
    when: "Apr 2023",
    dateTime: "2023-04",
    title: "First real team",
    copy: "An Internshala listing took me to SortWind for four months. I worked across several projects on GitHub and GitLab, building whole features from the component to the API: over 50 REST APIs, and a static site rebuilt as a web app in Qwik and TypeScript.",
    lesson: "How a team ships.",
    skills: ["TypeScript", "Next.js", "Qwik", "Firebase", "Material UI"],
    lanes: ["main", "branch"],
  },
  {
    when: "Sep 2023",
    dateTime: "2023-09",
    title: "Choosing the screen",
    copy: "I joined AegisCovenant as an intern before finishing my degree, just as an MVP was being rebuilt into a real system. I built whole user journeys and took part in the decisions. For the first time the user wasn’t me or my team but a dealer running a business on it, with mentors who trusted me with that. That’s when I chose the screen.",
    lesson: "Design for the person at the other end.",
    skills: ["WebSockets", "access control", "Figma"],
    lanes: ["main"],
  },
  {
    when: "2024",
    dateTime: "2024",
    title: "Production is different",
    copy: "Associate SDE, and graduated in June. Before launch, small issues could wait. After it, nothing was minor: a shared module changed for one feature, tested and approved, could still break another service for real users. The wins changed too: fixing what users reported and watching their day get easier. I led frontend maintenance and rebuilt access control so permissions come from the server.",
    lesson: "Test what you didn’t touch.",
    skills: ["AWS Cognito", "DynamoDB", "CI/CD"],
    lanes: ["main"],
  },
  {
    when: "2025",
    dateTime: "2025",
    title: "One thing at a time",
    copy: "We tried rewriting a portal from scratch. The basics alone took months, the live app kept moving, and every feature had to be built twice. When priorities changed, the gap only grew, and we dropped it. As SDE 1 I built finance and BI dashboards for leadership and reviewed other engineers’ work. The portals finally got fast in 2026, in two careful steps instead of one big rewrite.",
    lesson: "Fix one thing at a time.",
    skills: [
      "TanStack Query",
      "TanStack Table",
      "data visualisation",
      "Tailwind",
      "Vite",
    ],
    lanes: ["main"],
  },
  {
    when: "Mar 2026",
    dateTime: "2026-03",
    title: "Software people work by",
    copy: "I led Phoenix Force from scratch, a field sales app that replaced a third party tool. I listened to reps in the field, checked what they told me against the code and the analytics, and fixed things, sometimes breaking them on the way. Their travel logs, shifts and incentives depended on it.",
    lesson: "Listen, then verify.",
    skills: ["React Native", "Expo", "SQLite", "offline sync", "PostHog"],
    lanes: ["main"],
  },
  {
    when: "2026",
    dateTime: "2026",
    title: "My own product",
    copy: "My money moved through too many apps to remember, and a weekly notebook only worked if I remembered every expense. I built a dashboard for myself, saw it only worked for me, and started over as Swa: an app for logging money the moment it moves, kept in your own Google Sheet.",
    lesson: "Build for the moment of use.",
    skills: [
      "Expo Router",
      "NativeWind",
      "Google sign-in",
      "Sheets API",
      "Drive API",
    ],
    lanes: ["branch"],
  },
  {
    when: "Next",
    title: "What’s next",
    copy: "A product frontend role on the way to tech lead, and Swa on Google Play soon.",
    skills: [],
    lanes: ["main", "branch"],
  },
];

/* Where the branch line changes: the chapter the backend branch reaches, the
   one where it merges back, and the one the products branch reaches */
export const JOURNEY_SHAPE = { split: 2, merge: 4, products: 8 } as const;
