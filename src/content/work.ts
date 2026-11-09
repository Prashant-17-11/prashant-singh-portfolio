/* Selected work, from content.md. Case study pages and specimens are added as
   each is built; until then a plate says so instead of linking anywhere. */

export type Device = "phone" | "browser";

export type Project = {
  id: "phoenix" | "permissions" | "dashboards" | "swa";
  title: string;
  cardLine: string;
  caption: string;
  meta: string;
  device: Device;
  /* Made-up address on browser frames: the reserved .example domain only */
  address?: string;
  beta?: boolean;
};

export const WORK_INTRO =
  "Most of my work sits behind company logins, so each project below will get a working specimen: a small rebuild of one real problem, with invented data.";

export const PROJECTS: Project[] = [
  {
    id: "phoenix",
    title: "Phoenix Force",
    cardLine: "A field sales app that keeps working when the network doesn’t.",
    caption:
      "Follow one shift through a dead zone and a killed app, first version against today’s.",
    meta: "Mobile app, 2026. I led it from scratch and ship its store releases.",
    device: "phone",
  },
  {
    id: "permissions",
    title: "One permission system for three products",
    cardLine: "One portal, many people, each seeing only what their job needs.",
    caption:
      "The same policies and payouts screen, seen by an owner, an accountant and an executive.",
    meta: "Web and mobile, 2023 to now. Access control for two portals and an app.",
    device: "browser",
    address: "dealer-portal.example/policies",
  },
  {
    id: "dashboards",
    title: "Admin portal dashboards",
    cardLine: "The dashboards and tools the business runs on every day.",
    caption: "Change the period, compare, drill down. Every chart follows.",
    meta: "Web app, 2023 to now. BI and finance dashboards over 7 lakh+ rows.",
    device: "browser",
    address: "admin.example/dashboard",
  },
  {
    id: "swa",
    title: "Swa",
    cardLine:
      "A personal finance app that keeps your data in your own Google Sheet.",
    caption: "Log one expense and follow it through the app.",
    meta: "Mobile app, launching on Google Play in December 2026. Designer and engineer, solo.",
    device: "phone",
    beta: true,
  },
];

export const ALSO = "Also: making two production portals fast to ship.";
