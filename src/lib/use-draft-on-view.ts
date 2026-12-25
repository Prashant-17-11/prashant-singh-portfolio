import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/draw";

/* A drawing that plays once, in time: hidden until most of it is on screen
   (data-draft="waiting"), then drawn (data-draft="play"). Finished as rendered
   with reduced motion, or when it is already on screen as the page loads. */
export function useDraftOnView<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) return;

    el.dataset.draft = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.draft = "play";
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}
