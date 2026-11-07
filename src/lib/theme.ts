/*
  The theme in effect is the saved choice (data-theme on <html>, set before first
  paint by the script in layout.tsx), otherwise the system setting.
*/

export type Theme = "light" | "dark";

const listeners = new Set<() => void>();
const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");

export function getTheme(): Theme {
  const saved = document.documentElement.dataset.theme;
  if (saved === "light" || saved === "dark") return saved;
  return darkQuery().matches ? "dark" : "light";
}

/* For useSyncExternalStore: notifies on a switch here or a system change. */
export function subscribeTheme(onChange: () => void) {
  const query = darkQuery();
  listeners.add(onChange);
  query.addEventListener("change", onChange);
  return () => {
    listeners.delete(onChange);
    query.removeEventListener("change", onChange);
  };
}

/* Saves the choice. The new theme rolls down the page like a print (DESIGN.md,
   motion 6); instant with reduced motion or without View Transitions. */
export function setTheme(next: Theme) {
  const root = document.documentElement;
  const apply = () => {
    root.classList.add("theme-switching");
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* Storage blocked: the theme still applies for this visit. */
    }
    void root.offsetWidth;
    root.classList.remove("theme-switching");
    listeners.forEach((listener) => listener());
  };

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !document.startViewTransition) apply();
  else document.startViewTransition(apply);
}
