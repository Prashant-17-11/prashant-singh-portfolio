/* Selected work, from content.md. Case study pages are added as each is built;
   until then a plate says so instead of linking anywhere. */

/* "Show the thinking": decisions actually made. `pinned` notes point at a part
   of the specimen (numbered pins); `further` holds anything the specimen does
   beyond the real product. */
export type Note = { title: string; body: string };
export type Thinking = { pinned: Note[]; also: Note[]; further: Note[] };

export type Project = {
  id: "phoenix" | "permissions" | "dashboards" | "swa";
  title: string;
  cardLine: string;
  caption: string;
  meta: string;
  /* The demo beside the plate's text, or across the plate above it */
  layout: "beside" | "wide";
  beta?: boolean;
  /* The case study's address, once its page exists */
  caseStudy?: `/work/${string}`;
  thinking: Thinking;
};

export const WORK_INTRO =
  "Most of my work sits behind company logins, so each project below has a working specimen: a small rebuild of one real problem, with invented data.";

export const PROJECTS: Project[] = [
  {
    id: "phoenix",
    title: "Phoenix Force",
    cardLine: "A field sales app that keeps working when the network doesn’t.",
    caption:
      "Follow one shift through a dead zone and a killed app, first version against today’s.",
    meta: "Mobile app, 2026. I planned and built it from the first user journeys, and ship its store releases.",
    layout: "beside",
    caseStudy: "/work/phoenix-force",
    thinking: {
      pinned: [
        {
          title: "Assume the phone will kill the app.",
          body: "Some phone makers’ battery savers stop background work. Rather than hoping the app survives, it recovers and resumes.",
        },
        {
          title: "Small chunks, not one big upload.",
          body: "Location is saved on the phone as it’s recorded and sent every 20 minutes instead of once at the end of the day, so a failure costs minutes, not a shift, and small uploads survive weak signal. Trade-off: many more requests, which the server has to put in order.",
        },
        {
          title: "No reply doesn’t mean it failed.",
          body: "The visit may have been saved just before the signal dropped. So the app checks what the server already has, and sends only what’s missing. Trade-off: one more request before a retry.",
        },
      ],
      also: [
        {
          title: "Build it in house instead of paying.",
          body: "All the data in one system, shaped around how our reps sell. Trade-off: we had to rebuild location tracking ourselves, with real trial and error.",
        },
        {
          title: "Release to half the team first.",
          body: "Field conditions can’t be tested at a desk. Trade-off: running two systems side by side for a month.",
        },
        {
          title: "Measure before fixing.",
          body: "Tracking each stage of a shift showed which failures were real and which only looked likely.",
        },
        {
          title: "Show reps their own sync status.",
          body: "Reps can see how much of their day has reached the server and what still waits on the phone, so a problem can be spotted before the shift ends.",
        },
      ],
      further: [
        {
          title: "Say why there’s a gap.",
          body: "A gap in the route can look like the rep’s fault. In this specimen the admin portal shows the cause beside it, so a manager sees a phone problem, not a person to question.",
        },
      ],
    },
  },
  {
    id: "permissions",
    title: "One permission system for three products",
    cardLine: "One portal, many people, each seeing only what their job needs.",
    caption:
      "The same policies and payouts screen, seen by an owner, an accountant and an executive.",
    meta: "Web and mobile, 2023 to now. Access control for two portals and an app.",
    layout: "wide",
    thinking: {
      pinned: [
        {
          title: "Permissions down to each action.",
          body: "What you can see and what you can do are controlled separately, button by button.",
        },
        {
          title: "Disable with a reason, mask what’s sensitive.",
          body: "A missing button looks like a bug; a disabled one with a reason tells people who to ask. Figures someone shouldn’t see are masked, not left blank.",
        },
        {
          title: "Fixed roles, permissions per person.",
          body: "New clients and cross team users get exactly what they need without a new role or a release. Trade-off: someone has to manage permission sets well.",
        },
      ],
      also: [
        {
          title: "Deny by default, and wait until permissions load.",
          body: "Until the server answers, you can access nothing and see a skeleton. Then you get the screens you’re allowed, or a clear message. Trade-off: a short wait on every load, accepted so nobody ever glimpses the wrong screen.",
        },
        {
          title: "The server enforces, the screen only reflects.",
          body: "A hidden button is never the security.",
        },
      ],
      further: [],
    },
  },
  {
    id: "dashboards",
    title: "Admin portal dashboards",
    cardLine: "The dashboards and tools the business runs on every day.",
    caption:
      "One month, two readers: the overview, then the deal that’s losing money.",
    meta: "Web app, 2023 to now. BI and finance dashboards over lakhs of rows.",
    layout: "wide",
    thinking: {
      pinned: [
        {
          title: "Start with who reads it.",
          body: "Leadership wants to know how the month is going. Business development wants to know which deal to fix. That decides which numbers matter.",
        },
        {
          title: "For an overview, ask for totals that are ready to show.",
          body: "The screen has almost nothing left to work out. Trade-off: a new question needs a new total from the server.",
        },
        {
          title: "For deep analysis, ask for the smallest useful totals.",
          body: "The frontend can then group and present them in many ways. Trade-off: more data to load, and more logic to keep correct on the frontend.",
        },
        {
          title: "One source behind every dashboard.",
          body: "However you group the month, it adds up to the same number.",
        },
      ],
      also: [],
      further: [
        {
          title: "Try a change before the negotiation.",
          body: "The real dashboards compare a deal in loss with the median and average of similar deals. Dragging it to the median, to see what the month would earn, is new in this specimen.",
        },
        {
          title: "Compare with previous months.",
          body: "A deal that’s getting worse would show up before it makes a loss.",
        },
      ],
    },
  },
  {
    id: "swa",
    title: "Swa",
    cardLine:
      "A personal finance app that keeps your data in your own Google Sheet.",
    caption:
      "Log one expense, follow it into the sheet, then try to break the sheet.",
    meta: "Mobile app, coming soon to Google Play. Designer and engineer, solo.",
    layout: "wide",
    beta: true,
    thinking: {
      pinned: [
        {
          title: "Privacy first, so there is no server.",
          body: "Nobody should have to trust me with their money. Entries live in a Google Sheet in your own Drive, and most people with an Android phone already have a Google account. Trade-off: a sheet can’t search or add up for the app, so the phone does that work.",
        },
        {
          title: "Calm, because money is sensitive.",
          body: "The app nudges, it doesn’t scold. Amber when you’re close to a limit, coral when you’re over, and always the amount in words. Never an alarm.",
        },
        {
          title: "Full control means you can break it.",
          body: "It’s your sheet, so you might move a column or mistype an amount. Swa finds columns by name and rows by their ID, leaves out what it can’t read, and tells you what to fix. It never guesses.",
        },
        {
          title: "One ledger on the phone.",
          body: "Every number comes from the same place: the last copy of the sheet plus the entries not sent yet. So the app works offline and its numbers always agree.",
        },
        {
          title: "Logging must not feel like work.",
          body: "The date and account are already filled in, saving never waits for the network, and a mistake has Undo.",
        },
      ],
      also: [
        {
          title: "A friend, not a bank.",
          body: "Money is a sensitive subject, so Swa should feel calm and helpful. Most finance apps are blue, which feels like a bank. Swa is a warm teal, speaks plainly, and never uses red, because red feels like a punishment.",
        },
        {
          title: "Count money in paise, not rupees.",
          body: "Decimals drift when a computer adds thousands of them; whole numbers don’t. The decision is written down, with the simpler option I turned down.",
        },
      ],
      further: [
        {
          title: "Keep a budget in view on Home.",
          body: "In the app, Home speaks up only when a budget is close to its limit. Showing the bar all the time is new in this specimen.",
        },
      ],
    },
  },
];

export const ALSO =
  "Also: making two production portals fast to ship. Production deploys now take about two thirds less time.";
