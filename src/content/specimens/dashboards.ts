/* Words and invented data for specimen C, the admin dashboards (content.md, case study
   C). Insurers and makers are made up, and so is every amount: none is
   scaled from a real one. The cities are real, the business in them is not. */

export type Dimension = "insurer" | "area" | "maker" | "category";

export const DASHBOARDS_COPY = {
  try: "Try: group the deals another way, pick a tile to follow it, then compare the loss and drag it to the median.",
  noScript: "This demo needs JavaScript. Here’s how it ends.",
  viewLabel: "View as",

  portal: "Admin portal",
  signedIn: "Signed in as",
  readers: { overview: "Leadership", deals: "Business development" },
  nav: { overview: "Overview", deals: "Deals" },

  asks: {
    overview: "Leadership asks: how was August?",
    deals: "Business development asks: which deal to fix?",
    compare: "Is this deal worse than similar ones?",
  },
  netRevenue: "Net revenue in August",
  netRevenueNote: "What’s left after all deductions",
  ifMedian: "August, if this deal earned the median",
  ifValue: (value: string) => `August, if this deal earned ${value} a policy`,
  more: (amount: string) => `${amount} more`,
  premium: "Premium",
  policies: "Policies",
  loading: "Loading August",
  inLossLabel: "Deals in loss",
  inLossOf: (n: number, all: number) => `${n} of ${all}`,

  days: {
    label: "Net revenue by day",
    best: "Best day",
    average: (amount: string) => `Average day ${amount}`,
    weekend: "Weekend",
    name: (day: number) => `${WEEKDAYS[weekday(day)]}, ${day} August`,
    value: (amount: string, policies: number) =>
      `${amount} from ${policies} policies`,
  },

  groupBy: "Group by",
  dimensions: {
    insurer: "Insurer",
    area: "City",
    maker: "Maker",
    category: "Category",
  } as Record<Dimension, string>,
  similarBy: "Similar by",
  viewSwitch: "View of the deals",
  views: { tiles: "Tiles", table: "Table", compare: "Compare the loss" },
  inLoss: (n: number) => `${n} in loss: compare`,
  nowEarns: (amount: string) => `Now earns ${amount}: compare`,

  table: {
    caption: (by: string) => `Deals in August, by ${by.toLowerCase()}`,
    deal: "Deal",
    policies: "Policies",
    netRevenue: "Net revenue",
    perPolicy: "Per policy",
    loss: "In loss",
  },

  /* Nishchint, Gurugram: Safarnama, car */
  deal: (d: Deal) =>
    `${d.insurer}, ${d.area}: ${d.maker}, ${d.category.toLowerCase()}`,

  compare: {
    median: (value: string) => `Median ${value}`,
    average: (value: string) => `Average ${value}`,
    below: (gap: string) => `${gap} below the median`,
    at: "At the median",
    slider: "What this deal earns per policy",
    sliderValue: (value: string, month: string) =>
      `${value} per policy. August earns ${month}.`,
  },

  server: {
    title: "What the server sent",
    overview: "For Leadership",
    overviewNote: (n: number) => `${n} daily totals, ready to draw.`,
    deals: "For Business development",
    dealsNote: (n: number) => `${n} small totals, one for each deal.`,
    waiting: "Not asked for yet.",
    asking: "Asking…",
    ways: (n: number) => `Can be regrouped ${n} ways with 0 new requests.`,
  },

  narration: {
    loading: "Leadership opens August.",
    overview: (inLoss: number, all: number) =>
      `August, day by day. Every day makes money and the month looks fine, but ${inLoss} of its ${all} deals is in loss.`,
    asking:
      "Business development signs in to find it. The page asks for the same month, deal by deal.",
    split: (n: number, top: string) =>
      `Now there are ${n} small totals, one for each deal. ${top} earns the most, and one of its deals hangs below the line.`,
    regroup: (n: number, by: string) =>
      `The same ${n} deals, by ${by.toLowerCase()}. No new request, and the total never changes.`,
    compare: (n: number, gap: string) =>
      `Each dot is one of ${n} similar car deals. This one earns ${gap} less per policy than the median.`,
    move: "Move it towards the median, and the month moves with it.",
    fixed: (amount: string) =>
      `If this deal earned what similar ones do, August would earn ${amount} more.`,
    partly: (amount: string) =>
      `With this change, August would earn ${amount} more.`,
    follow: (deal: string, amount: string) =>
      `Following ${deal}. Its net revenue in August is ${amount}. Group the deals another way and watch where it goes.`,
  },
};

/* August's net revenue and policies, day by day. They add up to the same
   month as the deals (model.test.mjs). The month starts on a Saturday. */
export type Day = { netRevenue: number; policies: number };
const DAY_ROWS: [netRevenue: number, policies: number][] = [
  [33160, 130],
  [22010, 84],
  [52110, 204],
  [47320, 180],
  [48230, 178],
  [49580, 205],
  [45270, 187],
  [35780, 144],
  [23790, 94],
  [53780, 199],
  [45730, 167],
  [48670, 177],
  [46450, 165],
  [55800, 222],
  [27900, 105],
  [21750, 88],
  [59360, 223],
  [59610, 245],
  [56040, 226],
  [55980, 197],
  [50380, 184],
  [35300, 144],
  [25980, 99],
  [50220, 207],
  [52370, 197],
  [53470, 190],
  [50950, 199],
  [57350, 229],
  [41480, 153],
  [29410, 105],
  [59390, 221],
];
export const DAYS: Day[] = DAY_ROWS.map(([netRevenue, policies]) => ({
  netRevenue,
  policies,
}));

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const weekday = (day: number) => (day + 5) % 7;
export const isWeekend = (day: number) => [0, 6].includes(weekday(day));

/* The comparison's scale, in rupees of net revenue per policy. It holds every
   car deal and stays the same for each grouping, so only the dots change. */
export const SCALE: [number, number] = [-300, 1050];

/* The smallest useful total: one month of one insurer's deal in one area, for
   one maker's vehicles of one category. Amounts are whole rupees. */
export type Deal = Record<Dimension, string> & {
  policies: number;
  premium: number;
  netRevenue: number; /* what's left after all deductions */
};

type Row = [
  insurer: string,
  area: string,
  maker: string,
  category: string,
  policies: number,
  premium: number,
  netRevenue: number,
];

/* August. Chhatri covers cars only. Every group makes money, whichever way
   the month is grouped; one deal inside them doesn't (Nishchint, Gurugram,
   Safarnama). */
const ROWS: Row[] = [
  ["Dhaal", "Jaipur", "Ghumakkad", "Two wheeler", 136, 225760, 10340],
  ["Dhaal", "Jaipur", "Safarnama", "Car", 78, 807530, 67860],
  ["Dhaal", "Jaipur", "Banjaara", "Two wheeler", 152, 200940, 11550],
  ["Dhaal", "Jaipur", "Banjaara", "Car", 57, 589550, 33920],
  ["Dhaal", "Gurugram", "Ghumakkad", "Two wheeler", 146, 271270, 10070],
  ["Dhaal", "Gurugram", "Safarnama", "Car", 45, 499180, 35730],
  ["Dhaal", "Gurugram", "Banjaara", "Two wheeler", 359, 616760, 40930],
  ["Dhaal", "Gurugram", "Banjaara", "Car", 54, 537950, 31320],
  ["Dhaal", "Pune", "Ghumakkad", "Two wheeler", 140, 222880, 14700],
  ["Dhaal", "Pune", "Safarnama", "Car", 53, 576960, 36520],
  ["Dhaal", "Pune", "Banjaara", "Two wheeler", 330, 512490, 45540],
  ["Dhaal", "Pune", "Banjaara", "Car", 59, 644460, 52510],
  ["Dhaal", "Lucknow", "Ghumakkad", "Two wheeler", 241, 387050, 32780],
  ["Dhaal", "Lucknow", "Safarnama", "Car", 35, 336770, 21420],
  ["Dhaal", "Lucknow", "Banjaara", "Two wheeler", 312, 410900, 27460],
  ["Dhaal", "Lucknow", "Banjaara", "Car", 46, 565020, 24610],
  ["Nishchint", "Jaipur", "Ghumakkad", "Two wheeler", 174, 299800, 20530],
  ["Nishchint", "Jaipur", "Safarnama", "Car", 55, 599560, 50980],
  ["Nishchint", "Jaipur", "Banjaara", "Two wheeler", 351, 546160, 30190],
  ["Nishchint", "Jaipur", "Banjaara", "Car", 70, 769650, 53620],
  ["Nishchint", "Gurugram", "Ghumakkad", "Two wheeler", 151, 218800, 15860],
  ["Nishchint", "Gurugram", "Safarnama", "Car", 118, 1432520, -25250],
  ["Nishchint", "Gurugram", "Banjaara", "Two wheeler", 332, 555440, 33860],
  ["Nishchint", "Gurugram", "Banjaara", "Car", 55, 548900, 50820],
  ["Nishchint", "Pune", "Ghumakkad", "Two wheeler", 286, 388960, 38040],
  ["Nishchint", "Pune", "Safarnama", "Car", 65, 647790, 39520],
  ["Nishchint", "Pune", "Banjaara", "Two wheeler", 228, 275650, 31460],
  ["Nishchint", "Pune", "Banjaara", "Car", 75, 748720, 64650],
  ["Nishchint", "Lucknow", "Ghumakkad", "Two wheeler", 334, 491310, 33730],
  ["Nishchint", "Lucknow", "Safarnama", "Car", 53, 537050, 39860],
  ["Nishchint", "Lucknow", "Banjaara", "Two wheeler", 233, 354390, 27490],
  ["Nishchint", "Lucknow", "Banjaara", "Car", 79, 758160, 63750],
  ["Chhatri", "Jaipur", "Safarnama", "Car", 43, 489860, 24510],
  ["Chhatri", "Jaipur", "Banjaara", "Car", 43, 463970, 26750],
  ["Chhatri", "Gurugram", "Safarnama", "Car", 70, 737030, 61950],
  ["Chhatri", "Gurugram", "Banjaara", "Car", 47, 615510, 25800],
  ["Chhatri", "Pune", "Safarnama", "Car", 91, 1218850, 60240],
  ["Chhatri", "Pune", "Banjaara", "Car", 75, 991200, 63380],
  ["Chhatri", "Lucknow", "Safarnama", "Car", 32, 323740, 24580],
  ["Chhatri", "Lucknow", "Banjaara", "Car", 45, 597420, 41040],
];

export const DEALS: Deal[] = ROWS.map(
  ([insurer, area, maker, category, policies, premium, netRevenue]) => ({
    insurer,
    area,
    maker,
    category,
    policies,
    premium,
    netRevenue,
  }),
);
