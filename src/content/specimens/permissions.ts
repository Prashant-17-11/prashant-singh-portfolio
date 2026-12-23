/* Words and invented data for specimen B, "One screen, three people"
   (content.md, case study B). Names, dealer, insurers and amounts are made up. */

export type Mode = "2023" | "today";
export type Person = "owner" | "accountant" | "executive";

export const PERMISSIONS_COPY = {
  try: "Try: switch people, then give the accountant one permission.",
  modeLabel: "How access was decided",
  modes: [
    { value: "2023", label: "2023" },
    { value: "today", label: "Today" },
  ] as { value: Mode; label: string }[],
  personLabel: "View as",
  noScript: "This demo needs JavaScript. Here’s how it ends.",

  people: {
    owner: { name: "Anita", role: "Owner" },
    accountant: { name: "Ravi", role: "Accountant" },
    executive: { name: "Kiran", role: "Executive" },
  } as Record<Person, { name: string; role: string }>,

  dealer: "Dhruvika Motors",
  nav: { policies: "Policies", settings: "Dealer settings" },
  signedIn: "Signed in as",
  checking: (name: string) => `Checking ${name}’s access.`,

  policies: {
    title: "Policies",
    issue: "Issue policy",
    issueReason: "Only executives issue policies.",
    issueOpens: "This would open the issue form, which isn’t part of the demo.",
    columns: ["Policy", "Customer", "Insurer", "Premium", "Commission"],
    hidden: "Hidden for your role",
  },

  payout: {
    title: "Payout due",
    to: "to Dhruvika Motors for October",
    approve: "Approve payout",
    ownerOnly: "Needs owner approval.",
    allowedUpTo: "You can approve payouts under ₹50,000.",
    approved: "Approved",
    notForRole: "Payouts aren’t part of your role.",
  },

  settings: {
    title: "This view isn’t available for your account.",
    body: "Ask your owner or admin if you need it.",
    back: "Back to Policies",
    /* The page itself, for someone who may open it */
    dealership: "Dealership",
    payoutAccount: "Payout account",
    payoutAccountValue: "Ending 4821",
    access: "People with access",
    extra: "can also approve payouts under ₹50,000",
  },

  admin: {
    title: "Admin portal: edit access",
    who: "Ravi, Accountant",
    permission: "Approve payouts under ₹50,000",
    grant: "Give permission",
    remove: "Remove",
    granted: "Given",
    release: "Needs a code change and a release.",
    openLink: "Open a link to Dealer settings as this person",
  },

  narration: {
    checking: {
      "2023":
        "The screen loads Anita’s role, and the frontend decides what each role sees.",
      today:
        "Nothing shows until the server says what Anita can do. Until then: a skeleton.",
    },
    owner:
      "Anita, the owner, sees commission and the payout, and can approve it.",
    accountant:
      "Ravi, the accountant: same layout. Commission shows, but issuing and approving are off, each with its reason.",
    executive:
      "Kiran, the executive: commission is hidden, the payout isn’t shown, and Issue policy is the main action.",
    grant: {
      "2023":
        "An admin wants Ravi to approve payouts under ₹50,000. In 2023 roles lived in the frontend: that needed a code change and a release.",
      today:
        "An admin lets Ravi approve payouts under ₹50,000. His permissions reload and the button turns on.",
    },
    settings:
      "Ravi opens a link to Dealer settings, a page his account can’t use.",
    back: "Back on Policies. The server checks every action too; the screen only reflects it.",

    /* Once the visitor takes over (narrate in the specimen's model) */
    remove:
      "An admin takes the permission back. Ravi’s button turns off again and says who to ask.",
    approve: "The payout is approved.",
    ownerApproved:
      "Anita, the owner, sees commission and the payout, which is already approved.",
    accountantGranted:
      "Ravi, the accountant, can now approve payouts under ₹50,000. Issuing is still off, with its reason.",
    accountantApproved:
      "Ravi, the accountant, sees that the payout is approved. Issuing is still off, with its reason.",
    settingsOpen:
      "Anita, the owner, can open Dealer settings. For anyone else, the same link shows a clear message.",
    settingsBlocked: (name: string) =>
      `${name} opens a link to Dealer settings, a page this account can’t use.`,
  },
};

export const POLICIES = [
  {
    id: "PL-10231",
    customer: "Meera Iyer",
    insurer: "Dhaal",
    premium: 14820,
    commission: 1334,
  },
  {
    id: "PL-10232",
    customer: "Arjun Mehta",
    insurer: "Nishchint",
    premium: 28450,
    commission: 2276,
  },
  {
    id: "PL-10233",
    customer: "Farah Khan",
    insurer: "Dhaal",
    premium: 3960,
    commission: 317,
  },
  {
    id: "PL-10234",
    customer: "Vikram Rao",
    insurer: "Dhaal and Nishchint",
    premium: 22300,
    commission: 1784,
  },
];

export const PAYOUT_DUE = 42800;
