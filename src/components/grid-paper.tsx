/* The drafting paper behind every page: minor lines every 8px, major every 40px,
   faded behind the reading column. Decorative, so hidden from assistive tech. */
export function GridPaper() {
  return <div aria-hidden="true" className="grid-paper" />;
}
