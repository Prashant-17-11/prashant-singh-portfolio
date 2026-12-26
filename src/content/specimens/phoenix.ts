/* Words for the Phoenix Force specimen, "A day on the road" (content.md,
   case study A). The script's timing lives with the specimen. */

export type Version = "first" | "now";

export const PHOENIX_COPY = {
  try: "Try: switch between First version and Now, then press Play.",
  versionLabel: "Which version of the app",
  versions: [
    { value: "first", label: "First version" },
    { value: "now", label: "Now" },
  ] as { value: Version; label: string }[],
  noScript: "This demo needs JavaScript. Here’s how it ends.",
  mapLabel:
    "Map of the shift: from Home (A) to Client 1, through an area with no signal, on to Client 2, and closing at B.",

  status: {
    online: "Online",
    noSignal: "No signal",
    stopped: "Stopped",
    closed: "Shift closed",
  },
  places: { home: "A", client1: "Client 1", client2: "Client 2", end: "B" },
  deadZone: "No signal",
  toast: {
    stopped: "Stopped by the battery saver",
    restarted: "Tracking restarted",
  },

  route: {
    now: "Route, in 20 minute chunks",
    first: "Route, sent when the shift closes",
  },
  visitsTitle: "Today’s visits",
  visit: {
    sending: "Sending",
    noReply: "No reply yet",
    sent: "Sent",
  },

  server: {
    title: "Received by the server",
    note: "What the admin portal sees.",
    nothing: "Nothing yet.",
    duplicate: "Duplicate",
    checked: "Already here, not sent again",
    route: "Route",
    gap: {
      first: "missing, no reason given",
      now: "missing: the phone stopped the app",
    },
  },

  summary: {
    title: "Shift closed at B",
    visits: "Visits on server",
    tasks: "Tasks",
    route: "Route captured",
    note: "Illustrative figures from this example shift.",
  },

  /* What just happened, at each moment of the script */
  narration: {
    start: "10:00. The shift starts at home.",
    client1:
      "Client 1. A visit with two tasks is logged and sent as the signal fades.",
    deadZone: {
      first:
        "No signal. The visit got no reply, so it waits to retry. The route stays on the phone until the shift closes.",
      now: "No signal. The visit got no reply, so the app can’t tell if it arrived. Each finished 20 minute chunk waits on the phone.",
    },
    signalBack: {
      first: "Signal is back.",
      now: "Signal is back. The waiting chunks are sent.",
    },
    retry: {
      first:
        "The visit is retried, and the server saves it a second time: a duplicate.",
      now: "Before sending the visit again, the app checks what the server has. It’s already there, so it isn’t sent twice.",
    },
    stopped: {
      first:
        "The battery saver stops the app. The route so far was only on the phone, and it’s lost.",
      now: "The battery saver stops the app. The route so far is already saved on the phone.",
    },
    restarted: {
      first: "Tracking restarts and the shift carries on.",
      now: "Tracking restarts. Only the minutes in between are missing.",
    },
    client2: "Client 2. A visit with one task is logged and sent.",
    closed: {
      first:
        "The shift closes at B and the route is sent, but everything before the app stopped is gone.",
      now: "The shift closes at B. The route was sent as the day went, with one short gap.",
    },
  },
};
