/* First focusable element on every page (WCAG 2.4.1). Parked above the viewport
   until focused; screen readers can always reach it. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="fixed top-4 left-4 z-50 -translate-y-24 rounded-lg bg-ink px-4 py-3 type-label text-paper focus:translate-y-0"
    >
      Skip to content
    </a>
  );
}
