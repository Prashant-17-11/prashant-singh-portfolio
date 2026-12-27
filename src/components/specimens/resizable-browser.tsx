"use client";

import { useEffect, useRef, useState } from "react";
import { Segmented } from "@/components/specimens/specimen-parts";

/*
  A browser frame the visitor can resize (decision 36), so a web specimen shows
  its responsive layouts. The mock inside responds to the frame's width through
  container queries, not to the window.

  - Drag the handle on the right edge, or focus it and use the arrow keys
    (Shift for bigger steps), Home and End. It's a slider with its width
    announced.
  - Desktop, Tablet and Mobile buttons set a width directly.
  - Where the plate is narrower than the chosen width (on phones), the frame is
    drawn at that width and scaled down to fit, and the handle is hidden.
  - "Drag the edge to resize" shows on devices with a fine pointer until the
    handle is first used.

  Layout widths: mobile below 560 px, tablet 560 to 859, desktop from 860.
*/

export const LAYOUT = { tablet: 560, desktop: 860 };
const MIN = 360;
const PRESETS = { mobile: 375, tablet: 720, desktop: 1024 } as const;
type Preset = keyof typeof PRESETS;

const layoutAt = (width: number): Preset =>
  width >= LAYOUT.desktop
    ? "desktop"
    : width >= LAYOUT.tablet
      ? "tablet"
      : "mobile";

const NAMES: Record<Preset, string> = {
  desktop: "Desktop",
  tablet: "Tablet",
  mobile: "Mobile",
};

export function ResizableBrowser({
  address,
  children,
  wrapFrame = (frame) => frame,
  floating,
}: {
  address: string;
  children: React.ReactNode;
  /* Wraps the window itself, e.g. in the inking stage */
  wrapFrame?: (frame: React.ReactNode) => React.ReactNode;
  /* Drawn over the window at full size, outside its scaling and clipping */
  floating?: React.ReactNode;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  /* null until measured: the frame fills the plate */
  const [space, setSpace] = useState<number | null>(null);
  const [width, setWidth] = useState<number | null>(null);
  const [frameHeight, setFrameHeight] = useState(0);
  const [used, setUsed] = useState(false);

  useEffect(() => {
    const outer = outerRef.current;
    const frame = frameRef.current;
    if (!outer || !frame) return;
    const observer = new ResizeObserver(() => {
      setSpace(outer.clientWidth);
      setFrameHeight(frame.offsetHeight);
    });
    observer.observe(outer);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const max = Math.max(MIN, space ?? MIN);
  /* Desktop is the full plate when it's wide enough, else 1024 scaled down */
  const presetWidth = (preset: Preset) =>
    preset === "desktop" ? Math.max(max, PRESETS.desktop) : PRESETS[preset];
  /* Until the visitor picks, a plate as narrow as a phone starts on the
     mobile layout; anything wider starts on desktop */
  const current =
    width ??
    (space ? presetWidth(space < LAYOUT.tablet ? "mobile" : "desktop") : null);
  const scale = space && current && current > space ? space / current : 1;
  const draggable = space !== null && space >= LAYOUT.tablet;
  const layout = layoutAt(current ?? PRESETS.desktop);

  const set = (next: number) => {
    setUsed(true);
    setWidth(Math.round(Math.min(max, Math.max(MIN, next))));
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!current) return;
    event.preventDefault();
    const handle = event.currentTarget;
    handle.setPointerCapture(event.pointerId);
    const startX = event.clientX;
    const startWidth = current;
    const move = (e: PointerEvent) => set(startWidth + (e.clientX - startX));
    const up = () => {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", up);
      handle.removeEventListener("pointercancel", up);
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", up);
    handle.addEventListener("pointercancel", up);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (!current) return;
    const step = event.shiftKey ? 64 : 16;
    const next = {
      ArrowLeft: current - step,
      ArrowDown: current - step,
      ArrowRight: current + step,
      ArrowUp: current + step,
      Home: MIN,
      End: max,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    set(next);
  };

  return (
    <div ref={outerRef} className="min-w-0">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <p className="needs-js type-micro text-ink-muted">
          {draggable && !used && (
            <span className="hidden pointer-fine:inline">
              Drag the edge to resize.{" "}
            </span>
          )}
          {NAMES[layout]} layout
          {current ? `, ${current} px wide` : ""}
          {scale < 1 ? `, shown at ${Math.round(scale * 100)}%` : ""}
        </p>
        <div className="needs-js">
          <Segmented
            label="Window size"
            options={(["desktop", "tablet", "mobile"] as Preset[]).map(
              (preset) => ({ value: preset, label: NAMES[preset] }),
            )}
            value={layout}
            onChange={(preset) => {
              setUsed(true);
              setWidth(presetWidth(preset));
            }}
          />
        </div>
      </div>

      <div className="relative">
        <div
          style={
            scale < 1
              ? { height: frameHeight * scale, overflow: "hidden" }
              : undefined
          }
        >
          <div
            ref={frameRef}
            style={{
              width: current ?? "100%",
              transform: scale < 1 ? `scale(${scale})` : undefined,
            }}
            className="relative origin-top-left"
          >
            {wrapFrame(
              <div className="overflow-hidden rounded-xl border-2 border-ink bg-paper">
                <div className="flex items-center gap-3 border-b border-rule px-3 py-2">
                  <span aria-hidden="true" className="flex gap-1.5">
                    <span className="size-2 rounded-full bg-ink-faint" />
                    <span className="size-2 rounded-full bg-ink-faint" />
                    <span className="size-2 rounded-full bg-ink-faint" />
                  </span>
                  <span className="type-micro text-ink-muted">{address}</span>
                </div>
                <div className="@container">{children}</div>
              </div>,
            )}

            {draggable && current && (
              <div
                role="slider"
                tabIndex={0}
                aria-label="Window width"
                aria-valuemin={MIN}
                aria-valuemax={max}
                aria-valuenow={current}
                aria-valuetext={`${current} pixels, ${NAMES[layout]} layout`}
                onPointerDown={onPointerDown}
                onKeyDown={onKeyDown}
                className="absolute top-1/2 -right-5 grid h-24 w-5 -translate-y-1/2 cursor-ew-resize touch-none place-items-center rounded-r-lg"
              >
                <span
                  aria-hidden="true"
                  className="h-12 w-1.5 rounded-full bg-ink-faint transition-colors duration-(--duration-fast) hover:bg-pencil"
                />
              </div>
            )}
          </div>
        </div>
        {floating}
      </div>
    </div>
  );
}
