/* Words and invented data for the Swa specimen, "Your sheet is the database"
   (content.md, case study D). The rules live with the specimen. */

export type ColumnKey = "id" | "date" | "type" | "amount" | "category" | "note";
export type Row = Record<ColumnKey, string>;

export const TODAY = "2026-08-20";
export const OPENING_BALANCE = 18400;
export const BUDGET = { category: "Groceries", limit: 10000 };
export const CATEGORIES = ["Groceries", "Dining", "Transport"];

const row = (
  id: string,
  date: string,
  type: string,
  amount: string,
  category: string,
  note: string,
): Row => ({ id, date, type, amount, category, note });

/* The sheet as it is before the demo starts */
export const ROWS: Row[] = [
  row("a7k2", "2026-08-01", "income", "62000", "Salary", "August salary"),
  row("c4m9", "2026-08-02", "expense", "18000", "Rent", "Rent for August"),
  row("d1x6", "2026-08-04", "expense", "2150", "Groceries", "Rice and dal"),
  row("f8q3", "2026-08-09", "expense", "640", "Dining", "Dosa with Meera"),
  row(
    "h5t0",
    "2026-08-12",
    "expense",
    "1600",
    "Groceries",
    "Fruit and vegetables",
  ),
  row(
    "j2w7",
    "2026-08-15",
    "expense",
    "320",
    "Transport",
    "Auto to the station",
  ),
  row("m9b4", "2026-08-18", "expense", "1450", "Groceries", "Tea and snacks"),
];

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);

export const SWA_COPY = {
  try: "Try: log an expense on the phone, or change the sheet yourself.",
  noScript: "This demo needs JavaScript. Here’s how it ends.",

  greeting: "Good evening, Asha",
  date: "Thursday, 20 August",
  yours: "Yours right now",
  cameIn: "In",
  spent: "Spent",
  recent: "Recent",
  today: "Today",
  tabs: { home: "Home", accounts: "Accounts", budgets: "Budgets" },
  budgetLeft: (left: string) => `${left} left`,
  budgetOver: (over: string) => `${over} over`,

  sync: {
    saved: "Saved to your sheet · just now",
    sending: (n: number) => `Saved on this phone · sending ${n}`,
    checking: "Checking your sheet…",
    waiting: (n: number) =>
      `${n} waiting on this phone. ${plural(n, "It’s", "They’re")} sent when the name is back.`,
  },
  problem: {
    column: (name: string) =>
      `The Transactions tab has no ‘${name}’ column. Rename it back in the sheet to continue.`,
    amount: (row: number, text: string) =>
      `Transactions row ${row}: The amount ‘${text}’ isn’t an amount above zero. Swa leaves it out until it’s fixed in the sheet.`,
  },

  log: {
    open: "Log a transaction",
    title: "Log an expense",
    amount: "Amount",
    category: "Category",
    filled: "Salary account · Today",
    save: "Save",
    needAmount: "Enter an amount above ₹0.",
    needCategory: "Choose a category.",
    close: "Close",
  },
  toast: "Saved on this phone",
  undo: "Undo",

  sheet: {
    title: "Your Google Sheet",
    place: "In your own Drive",
    tab: "Transactions",
    label: "The Transactions tab of the sheet, with one row for each entry",
    amountOf: (note: string) => `Amount of ${note}`,
  },
  direct: "No Swa server\nin between",

  tamperTitle: "Change the sheet yourself",
  tamper: {
    move: "Move a column",
    change: "Change an amount",
    bad: "Type “abc” as an amount",
    fix: "Fix the amount",
    rename: "Rename a column",
    nameBack: "Name it back",
  },

  /* What just happened, in words */
  narration: {
    start: "Asha’s money lives in a sheet in Asha’s own Google Drive.",
    logging:
      "Logging an expense. The account and the date are already filled in.",
    logged: "The phone shows it at once. Then it goes straight to the sheet.",
    sent: "It’s a row in the sheet now. There’s no Swa server, so Swa has no copy.",
    undone: "Undone. The entry is gone from the phone.",
    undoneSent: "Undone. The row is gone from the sheet too.",
    moving: "Someone moved the amount column.",
    moved: "Nothing breaks. Swa finds each column by its name, not its place.",
    changing: "Someone changed an amount in the sheet itself.",
    changed:
      "Swa follows the sheet. The balance and the budget are right again.",
    spoiling: "Someone typed something that isn’t an amount.",
    spoiled:
      "Swa leaves that row out and says which one to fix. It never guesses.",
    renaming: "Someone renamed the amount column.",
    renamed:
      "Swa stops reading and names the column it needs. The numbers stay.",
    kept: "New entries still work. They wait safely on the phone.",
    restoring: "The name is back.",
    restored: "Swa reads the sheet again. Nothing was lost.",
  },
};
