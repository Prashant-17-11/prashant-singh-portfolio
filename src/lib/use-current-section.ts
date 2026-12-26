import { useEffect, useState } from "react";

/* The current section is the last one whose top has passed 40% of the
   viewport; at the very bottom of the page it's the last section, which may be
   too short to ever reach that line. Sections are looked up on every check, so
   a replaced element is never missed. Pages without these sections have none. */
function findCurrentSection<Id extends string>(ids: readonly Id[]): Id | null {
  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2;
  let current: Id | null = null;

  for (const id of ids) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (atBottom || el.getBoundingClientRect().top <= window.innerHeight * 0.4)
      current = id;
  }
  return current;
}

/* `ids` in page order; pass the same array on every render */
export function useCurrentSection<Id extends string>(ids: readonly Id[]) {
  const [current, setCurrent] = useState<Id | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setCurrent(findCurrentSection(ids)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids]);

  return current;
}
