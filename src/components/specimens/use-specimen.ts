"use client";

import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  boxIn,
  fade,
  prefersReducedMotion,
  traceChain,
  wait,
  wipe,
  type Job,
} from "@/lib/draw";

/*
  The shared life of a specimen (DESIGN.md 7.3 and motion 2).

  A script runs on a clock, t seconds from 0 to `end`. The server renders the
  last moment, so without JavaScript (or before it arrives) the plate shows how
  the demo ends.

  Inking: a plate that starts off screen is hidden behind its construction
  lines; when 30% of it comes into view, the pencil draws the device frame and
  each [data-block] inside it (or each [data-device], when there are several), the real UI wipes in, and the lines fade. A
  plate already on screen at load, or with reduced motion, is shown inked.

  Autoplay: after inking, once the device is mostly on screen, the script
  plays from the start. It pauses when the device leaves the screen or the tab
  is hidden (and resumes when it's back), and stops for good when the visitor
  clicks or taps the plate, drags a slider in it, or presses a key in it.
  Scrolling with a finger is none of these, so it never stops the script.
  Reduced motion: no autoplay; Play steps through the script's moments without
  movement.
*/

const SKELETON_MS = 600;
const PHONE_STEPS = Array.from({ length: 21 }, (_, i) => i / 20);
const SVG = "http://www.w3.org/2000/svg";

const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribeMotion(change: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", change);
  return () => query.removeEventListener("change", change);
}
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );
}

/* Draws the frame and its blocks, then wipes the real UI in. */
async function ink(
  wrapper: HTMLElement,
  overlay: SVGSVGElement,
  pencil: HTMLElement,
  radius: number,
  job: Job,
) {
  const target = wrapper.querySelector<HTMLElement>(".ink-target");
  if (!target) return;

  const outline = (el: Element, rx: number) => {
    const box = boxIn(el, wrapper);
    const rect = document.createElementNS(SVG, "rect");
    rect.setAttribute("x", `${box.x + 1}`);
    rect.setAttribute("y", `${box.y + 1}`);
    rect.setAttribute("width", `${Math.max(0, box.w - 2)}`);
    rect.setAttribute("height", `${Math.max(0, box.h - 2)}`);
    rect.setAttribute("rx", `${rx}`);
    rect.style.opacity = "0";
    overlay.append(rect);
    return rect;
  };

  /* One device, or the marked ones when a specimen shows several */
  const devices = [...target.querySelectorAll("[data-device]")];
  const frames = devices.length
    ? devices.map((el) =>
        outline(el, parseFloat(getComputedStyle(el).borderRadius) || radius),
      )
    : [outline(target, radius)];
  const blocks = [...target.querySelectorAll("[data-block]")].map((el) =>
    outline(el, 6),
  );

  await Promise.all([
    traceChain(frames, job, pencil, 800 + 400 * frames.length),
    ...blocks.map((block, i) =>
      wait(300 + i * 160, job).then(() =>
        traceChain([block], job, undefined, 700),
      ),
    ),
  ]);
  await wipe(
    target,
    { x: 0, y: 0, w: wrapper.clientWidth, h: wrapper.clientHeight },
    1000,
    job,
    pencil,
  );
  pencil.style.opacity = "0";
  if (!job.cancelled) {
    fade([...overlay.children], 0, 600);
    await wait(600, job);
  }
}

export function useSpecimen({
  end,
  ready = 0,
  moments,
  radius,
}: {
  /* Length of the script, in seconds */
  end: number;
  /* When its first screen can be used: Reset stops here, so a script that opens
     with a loading step is never left waiting in it */
  ready?: number;
  /* Times the script's state changes; reduced motion jumps between them */
  moments: number[];
  /* Corner radius of the device frame, for its construction outline */
  radius: number;
}) {
  const deviceRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<SVGSVGElement>(null);
  const pencilRef = useRef<HTMLSpanElement>(null);

  const [t, setT] = useState(end);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const reduced = useReducedMotion();

  const clock = useRef(end);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const flags = useRef({
    started: false,
    tookOver: false,
    byTouch: false,
    autoPaused: false,
  });

  /* The clock, while playing */
  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let id = requestAnimationFrame(function frame(now) {
      clock.current = Math.min(end, clock.current + (now - last) / 1000);
      last = now;
      setT(clock.current);
      if (clock.current >= end) setPlaying(false);
      else id = requestAnimationFrame(frame);
    });
    return () => cancelAnimationFrame(id);
  }, [playing, end]);

  useEffect(() => () => clearTimeout(timer.current), []);

  /* Every change of state shows the loading skeleton first */
  const restart = (thenPlay: boolean) => {
    clearTimeout(timer.current);
    setPlaying(false);
    setLoading(true);
    clock.current = thenPlay ? 0 : ready;
    setT(clock.current);
    timer.current = setTimeout(() => {
      setLoading(false);
      setPlaying(thenPlay);
    }, SKELETON_MS);
  };

  const play = () => {
    flags.current.autoPaused = false;
    /* On a phone, Play can be off screen from the device: scrolling back to it
       must resume the script, even after an earlier tap stopped it */
    if (flags.current.byTouch) flags.current.tookOver = false;
    if (clock.current >= end) {
      restart(true);
      return;
    }
    /* After Reset, the story still opens with its loading step */
    if (clock.current === ready) {
      clock.current = 0;
      setT(0);
    }
    setPlaying(true);
  };
  const pause = () => {
    flags.current.autoPaused = false;
    setPlaying(false);
  };
  const reset = () => restart(false);

  const onTakeOver = useEffectEvent((event: Event, byTouch: boolean) => {
    /* The controls do their own thing; anything else in the plate stops autoplay */
    if ((event.target as Element).closest("[data-controls]")) return;
    flags.current.tookOver = true;
    flags.current.byTouch = byTouch;
    flags.current.autoPaused = false;
    setPlaying(false);
  });

  const onSeen = useEffectEvent((seen: boolean) => {
    const f = flags.current;
    if (!seen) {
      if (playing) {
        f.autoPaused = true;
        setPlaying(false);
      }
      return;
    }
    if (f.tookOver || loading) return;
    if (!f.started) {
      f.started = true;
      if (clock.current >= end) restart(true);
      else setPlaying(true);
    } else if (f.autoPaused) {
      f.autoPaused = false;
      setPlaying(true);
    }
  });

  const onDrawStart = useEffectEvent(() => {
    clock.current = 0;
    setT(0);
  });

  useEffect(() => {
    const device = deviceRef.current;
    const overlay = overlayRef.current;
    const pencil = pencilRef.current;
    const plate = device?.closest("article");
    if (!device || !overlay || !pencil || !plate || prefersReducedMotion())
      return;

    const job: Job = { cancelled: false };
    const box = device.getBoundingClientRect();
    const offScreen = box.top >= window.innerHeight || box.bottom <= 0;
    let phase: "waiting" | "drawing" | "inked" = offScreen
      ? "waiting"
      : "inked";
    if (offScreen) plate.dataset.ink = "waiting";

    let inView = false;
    const seen = () =>
      phase === "inked" && inView && document.visibilityState === "visible";

    const finish = () => {
      const target = device.querySelector<HTMLElement>(".ink-target");
      if (target) target.style.clipPath = "";
      delete plate.dataset.ink;
      overlay.replaceChildren();
      pencil.style.opacity = "0";
      phase = "inked";
      onSeen(seen());
    };

    /* On a phone a device can be taller than the screen, so 60% of the screen
       is reached between the device's own steps: report more often */
    const phone = window.matchMedia("(width < 48rem)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        /* "Mostly on screen": 60% of the device, or 60% of a short screen */
        inView =
          entry.intersectionRatio >= 0.6 ||
          entry.intersectionRect.height >= window.innerHeight * 0.6;
        if (phase === "waiting" && entry.intersectionRatio >= 0.3) {
          phase = "drawing";
          onDrawStart();
          ink(device, overlay, pencil, radius, job).then(finish);
        } else if (phase === "drawing" && !entry.isIntersecting) {
          /* Scrolled past mid-drawing: jump to inked */
          job.cancelled = true;
        }
        if (phase === "inked") onSeen(seen());
      },
      { threshold: phone ? PHONE_STEPS : [0, 0.3, 0.6, 1] },
    );
    observer.observe(device);

    const onVisibility = () => onSeen(seen());
    /* A mouse takes over as it presses. A finger may be starting a scroll, so
       it takes over with a finished tap (click), or a finished drag on a
       slider, which has no click. A scroll ends in pointercancel instead. */
    let touch = false;
    const onPointerDown = (event: PointerEvent) => {
      touch = event.pointerType !== "mouse";
      if (!touch) onTakeOver(event, false);
    };
    const onPointerUp = (event: PointerEvent) => {
      if (touch && (event.target as Element).closest("[role=slider]"))
        onTakeOver(event, true);
    };
    const onClick = (event: MouseEvent) => {
      if (touch) onTakeOver(event, true);
    };
    const onKeyDown = (event: KeyboardEvent) => onTakeOver(event, touch);
    document.addEventListener("visibilitychange", onVisibility);
    plate.addEventListener("pointerdown", onPointerDown);
    plate.addEventListener("pointerup", onPointerUp);
    plate.addEventListener("click", onClick);
    plate.addEventListener("keydown", onKeyDown);

    return () => {
      job.cancelled = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      plate.removeEventListener("pointerdown", onPointerDown);
      plate.removeEventListener("pointerup", onPointerUp);
      plate.removeEventListener("click", onClick);
      plate.removeEventListener("keydown", onKeyDown);
    };
  }, [radius]);

  /* Reduced motion steps from moment to moment instead of moving */
  const shown = reduced ? moments.reduce((at, m) => (m <= t ? m : at), 0) : t;

  return {
    t: shown,
    playing,
    loading,
    ended: t >= end && !playing,
    play,
    pause,
    reset,
    restart,
    refs: { deviceRef, overlayRef, pencilRef },
  };
}
