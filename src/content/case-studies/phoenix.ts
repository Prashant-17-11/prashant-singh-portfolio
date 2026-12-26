import type { CaseStudy, FlowStep } from "@/content/case-studies/types";

/* Case study A, from content.md */
export const PHOENIX_STUDY: CaseStudy = {
  title: "The dashboard said healthy. The route had gaps.",
  sheet: {
    title: "Sheet A",
    lines: [
      "Phoenix Force",
      "Mobile app, 2026",
      "Planned and built it from the first user journeys, on top of an early feasibility build by a teammate",
    ],
  },
  short:
    "Phoenix Force is the app our field sales team runs their day on. It records their visits and the route between them. Our monitoring said tracking was healthy, but the daily reports still had gaps. I found that we were measuring the wrong thing, and that our own fixes were getting in each other’s way. So I stopped adding retries and built a native Android service to do the tracking.",
  parts: [
    {
      id: "the-job",
      title: "The job",
      blocks: [
        "Our reps spend the day visiting dealerships. The tool they used before didn’t connect to our systems, so the team copied their activity into the admin portal by hand. The data was always a step behind.",
        "Phoenix Force put the whole day in one place: start the shift, visit clients, log tasks, close the shift. For that to be useful, the record of the day has to be complete, even when the phone and the network don’t help.",
        { figure: "beforeAfter" },
      ],
    },
    {
      id: "half-the-team-first",
      title: "Half the team first",
      blocks: [
        "You can’t test a day on the road from a desk. Once the app worked, though far from perfectly, half the field team moved onto it. For about a month we read their feedback and followed each stage of their shifts in PostHog.",
        "That month changed the design. The first version sent the whole route when the shift closed, so one failure could cost the whole day. Now the route goes in 20 minute chunks as the day happens.",
        "Trade-off: two systems running side by side for a month.",
      ],
    },
    {
      id: "metrics-and-reports",
      title: "The metrics disagreed with the reports",
      blocks: [
        "Then the numbers stopped making sense. PostHog said tracking was healthy. The daily reports still had gaps.",
        "Both were right. Our health check asked “is the phone giving us locations?” It never asked “did we save them?” A shift could look healthy while nothing was being written down.",
        "So I stopped trusting the health signal and followed the route itself, from the phone’s location to the report, noting every place where a point could get lost.",
        { figure: "healthChecks" },
      ],
    },
    {
      id: "competing-fixes",
      title: "Our fixes were competing with each other",
      blocks: [
        "The easy answer was to blame the phones. Some of them do stop apps to save battery. But a good part of the problem was ours.",
        "Over the months we had added a retry here, a restart there and a cleanup after each shift. Each one made sense alone. Together they raced: one part could be tidying up while another was still sending.",
        "The fix was to give each job one owner and one rule: nothing is cleaned up after a shift until the server has it.",
      ],
    },
    {
      id: "the-decision",
      title: "The decision I had put off",
      blocks: [
        "There was a bigger problem underneath. We relied on a library, expo-location, to hand us locations, and everything we did with them ran in the app’s single JavaScript thread. When the phone stopped the app, tracking stopped with it. No retry can run inside an app that isn’t running.",
        "For a long time we avoided building our own tracker for Android, and kept improving the retries instead. In the end I decided the foundation was the problem, and built a dedicated native service for one job: recording the route in the background during a shift, on Android. The library still does what it’s good at, such as permissions, single location checks and everything on iOS.",
        [
          {
            title: "For it.",
            body: "Android treats a visible service as work the user cares about, and can start it again after stopping it.",
          },
          {
            title: "Against it.",
            body: "Native code to maintain ourselves, and new store releases where a small over the air update used to be enough.",
          },
          {
            title: "How I kept it safe.",
            body: "Each shift picks one way of tracking at the start and keeps it to the end, so the two never compete. If the service can’t start, that shift uses the library. I can also switch new shifts back remotely, without a store release.",
          },
          {
            title: "What that costs.",
            body: "Two ways of tracking to maintain on Android. I think a remote off switch is worth it.",
          },
        ],
      ],
    },
    {
      id: "how-it-works-now",
      title: "How it works now",
      blocks: [
        [
          {
            title: "Save first.",
            body: "On Android, every point is written to the phone before the app does anything else with it.",
          },
          {
            title: "Expect to be stopped.",
            body: "The Android service starts again after the phone stops it, restarts or updates the app. A rep can still force it to stop; then the app says so instead of hiding it.",
          },
          {
            title: "Report only what’s saved.",
            body: "The health signal reads the last point saved, nothing earlier.",
          },
          {
            title: "Check before sending again.",
            body: "No reply doesn’t mean a visit failed. The app looks at what the server has and sends only what’s missing.",
          },
        ],
        { figure: "specimen" },
      ],
    },
    {
      id: "what-i-learned",
      title: "What I learned",
      blocks: [
        [
          {
            title: "Measure the result, not the activity.",
            body: "“We received a location” felt like success. “The route is complete” is success.",
          },
          {
            title: "Question the foundation before adding another retry.",
            body: "Each retry was cheaper than the rebuild. All of them together weren’t.",
          },
          {
            title: "Look at your own code first.",
            body: "The phones were only part of the answer.",
          },
        ],
      ],
    },
    {
      id: "whats-next",
      title: "What’s next",
      blocks: [
        "Say why there’s a gap. A gap in the route can look like the rep’s fault. Showing the cause beside it lets a manager see a phone problem, not a person to question.",
      ],
    },
  ],
};

/* The words in figures 1 and 2 */
export const PHOENIX_FIGURES: {
  beforeAfter: Record<
    "before" | "after",
    { title: string; steps: FlowStep[] }
  > & {
    caption: string;
  };
  healthChecks: { steps: FlowStep[]; caption: string };
} = {
  beforeAfter: {
    before: {
      title: "Before",
      steps: [
        { name: "Rep’s phone" },
        { name: "Outside tool" },
        { name: "Admin portal", via: "Copied by hand", broken: true },
      ],
    },
    after: {
      title: "After",
      steps: [
        { name: "Rep’s phone" },
        { name: "Phoenix Force", main: true },
        { name: "Our core system" },
        { name: "Admin portal" },
      ],
    },
    caption:
      "Fig. 1. How a rep’s day reached the admin portal, before and after.",
  },
  healthChecks: {
    steps: [
      {
        name: "Location received",
        check: {
          title: "Old health check",
          body: "“Is the phone giving us locations?” It said healthy, even when nothing was saved.",
          tone: "stop",
        },
      },
      {
        name: "Point saved",
        main: true,
        broken: true,
        check: {
          title: "New health check",
          body: "“Did we save them?” It says healthy only when points are being saved.",
          tone: "ok",
        },
      },
      { name: "Chunk sent" },
      { name: "Route in the report" },
    ],
    caption:
      "Fig. 2. What we measured, and what mattered. A point lost at the broken line never showed up in the old check.",
  },
};
