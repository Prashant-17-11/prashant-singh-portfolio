import type { Project } from "@/content/work";

/* How I got here, by role (content.md, section 4). `from` and `to` are in
   months from January 2021, so a bar is as long as the time it stands for. */

export type Role = {
  title: string;
  place: string;
  when: string;
  from: number;
  to: number;
  row: Row;
  story: string;
  did: { text: string; proof?: Project["id"] }[];
  learned: string;
  skills: string[];
  /* Lanes of the vertical line on small screens */
  lanes: ("main" | "branch")[];
};

/* Rows of the map, top to bottom */
export type Row = "degree" | "college" | "work" | "own";

/* The last month drawn: the end of 2026, and still going */
export const NOW = 72;

export const ROLES: Role[] = [
  {
    title: "BTech, Computer Science",
    place: "Finding what clicks",
    when: "Dec 2020 to Jun 2024",
    from: -1,
    to: 42,
    row: "degree",
    story:
      "Computers fascinated me from the first time I used one, so computer science was never in doubt. Which part of it was the real question. I started with competitive programming, contest after contest. Then, watching Aman Dhattarwal on YouTube, I decided that what I could build mattered more than the syllabus. So I built small things in web, data and machine learning, to see what clicked before going deep. Web did: I could make something and watch a person use it.",
    did: [
      { text: "Finished 118th of 9,100 in a CodeChef contest." },
      {
        text: "Tried web, data and machine learning through small personal projects.",
      },
      { text: "Taught myself web development, and stayed with it." },
    ],
    learned: "try widely, then go deep.",
    skills: ["C++", "Python", "JavaScript", "React"],
    lanes: ["main"],
  },
  {
    title: "Full Stack Web Developer",
    place: "College website cell",
    when: "Dec 2021 to Dec 2023",
    from: 11,
    to: 36,
    row: "college",
    story:
      "My first real users were the staff and students of my own college. It began with small UI fixes. By the end I was adding pages and rebuilding the admin login from reusable components. Other students would look after the site when I left, so the code had to make sense to them too.",
    did: [
      { text: "Maintained the official college website for two years." },
      { text: "Rebuilt the admin login from reusable components." },
      { text: "Handed juniors a cleaner codebase than I found." },
    ],
    learned: "leave the code better for the next person.",
    skills: ["Redux", "Bootstrap", "Node", "Express", "MongoDB"],
    lanes: ["main", "branch"],
  },
  {
    title: "Full Stack Developer",
    place: "SortWind",
    when: "Apr to Jul 2023",
    from: 27,
    to: 31,
    row: "work",
    story:
      "An Internshala listing took me to my first real team. In four months I worked across six projects, each with its own codebase and its own way of working. I built whole features, from the component on the screen to the API behind it, and saw how much one depends on the other.",
    did: [
      { text: "Built over 50 REST APIs." },
      { text: "Rebuilt a static site as a web app in Qwik and TypeScript." },
    ],
    learned: "a feature runs from the button to the API.",
    skills: ["TypeScript", "Next.js", "Qwik", "Firebase", "Material UI"],
    lanes: ["main", "branch"],
  },
  {
    title: "SDE Intern",
    place: "AegisCovenant",
    when: "Sep 2023 to Feb 2024",
    from: 32,
    to: 38,
    row: "work",
    story:
      "I joined before finishing my degree, just as an MVP was being rebuilt into a real system. I built whole user journeys and took part in the decisions. For the first time the user wasn’t me or my team, but a dealer running a business on it, and mentors trusted me with that. That’s when I chose the screen.",
    did: [
      { text: "Built the first role based navigation." },
      { text: "Added live dashboard updates over WebSockets." },
    ],
    learned: "design for the person at the other end.",
    skills: ["WebSockets", "access control", "Figma"],
    lanes: ["main"],
  },
  {
    title: "Associate SDE",
    place: "AegisCovenant",
    when: "Mar 2024 to Mar 2025",
    from: 38,
    to: 51,
    row: "work",
    story:
      "Before launch, small issues could wait. After it, nothing was minor: a shared module changed for one feature, tested and approved, could still break another for real users. The wins changed too: fixing what people reported and watching their day get easier. We also tried rewriting a portal from scratch. Every feature had to be built twice, the gap only grew, and we dropped it.",
    did: [
      { text: "Led frontend maintenance for the platform." },
      {
        text: "Rebuilt access control, so permissions come from the server.",
        proof: "permissions",
      },
      { text: "Graduated in June 2024, while working full time." },
    ],
    learned: "test what you didn’t touch, and fix one thing at a time.",
    skills: ["AWS Cognito", "DynamoDB", "CI/CD"],
    lanes: ["main"],
  },
  {
    title: "SDE 1",
    place: "AegisCovenant",
    when: "Apr 2025 to now",
    from: 51,
    to: NOW,
    row: "work",
    story:
      "The work moved from keeping a platform running to deciding what it needs next. Leadership wanted to see which deals lost money. The field team wanted one app instead of two paid tools. Reps’ shifts and incentives depended on that app, so I listened to them, then checked what they said against the code and the analytics.",
    did: [
      {
        text: "Planned and built Phoenix Force, and took it to both stores.",
        proof: "phoenix",
      },
      {
        text: "Built the finance and business dashboards over lakhs of rows.",
        proof: "dashboards",
      },
      { text: "Build policy flows that cover multi insurer combo policies." },
      { text: "Made both portals fast to ship, in small measured steps." },
      {
        text: "Review pull requests, mentor newer engineers, and lead the frontend during incidents.",
      },
    ],
    learned: "listen, then verify.",
    skills: ["React Native", "Expo", "SQLite", "TanStack Query", "Vite"],
    lanes: ["main"],
  },
  {
    title: "Swa",
    place: "My own product, designer and engineer",
    when: "2026 to now",
    from: 62,
    to: NOW,
    row: "own",
    story:
      "My money moved through too many apps to remember, and a weekly notebook only worked if I remembered every expense. I built a dashboard for myself, then saw it only worked for me. So I started over as Swa: an app for logging money the moment it moves, kept in your own Google Sheet.",
    did: [
      {
        text: "Designed and built the app alone, with a written record of each decision.",
      },
      {
        text: "Kept people’s data in their own Google Drive, with no Swa server.",
        proof: "swa",
      },
    ],
    learned: "build for the moment of use.",
    skills: ["Expo Router", "NativeWind", "Google sign-in", "Sheets API"],
    lanes: ["branch"],
  },
];

/* The role the map opens on: the present job */
export const PRESENT = 5;

export const MAP_COPY = {
  rows: { degree: "Learning", work: "Work", own: "My own" },
  projects: { text: "Small projects: web, data, ML", from: 0, to: 36 },
  company: { name: "AegisCovenant", from: 32, to: NOW },
  next: "next",
};

export const NEXT =
  "A product frontend role on the way to tech lead, and Swa on Google Play soon.";

/* Where the branches leave and join the line on small screens */
export const ROLE_SHAPE = { split: 1, merge: 3, products: 6 };
