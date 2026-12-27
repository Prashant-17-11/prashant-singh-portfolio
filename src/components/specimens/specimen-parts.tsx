"use client";

import {
  ArrowCounterClockwise,
  Pause,
  PencilSimple,
  Play,
} from "@phosphor-icons/react";
import type { useSpecimen } from "@/components/specimens/use-specimen";

type Specimen = ReturnType<typeof useSpecimen>;

/* The device, with the construction overlay and pencil used while it inks in.
   The device itself is the .ink-target, hidden until the wipe reveals it. */
export function InkStage({
  specimen,
  children,
}: {
  specimen: Specimen;
  children: React.ReactNode;
}) {
  const { deviceRef, overlayRef, pencilRef } = specimen.refs;
  return (
    <div ref={deviceRef} className="relative">
      <div className="ink-target">{children}</div>
      <svg
        ref={overlayRef}
        aria-hidden="true"
        className="ink-overlay pointer-events-none absolute inset-0 size-full overflow-visible"
      />
      <span ref={pencilRef} aria-hidden="true" className="draft-pencil">
        <PencilSimple size={16} weight="fill" />
      </span>
    </div>
  );
}

/* Pause or play, and reset. Real buttons, always visible (WCAG 2.2.2), and
   hidden without JavaScript, when they couldn't work. `children` holds the
   specimen's own controls, such as a version switch. On phones the two buttons
   float over the device instead (FloatingControls). */
export function SpecimenControls({
  specimen,
  children,
}: {
  specimen: Specimen;
  children?: React.ReactNode;
}) {
  const { playing, ended, play, pause, reset, loading } = specimen;
  return (
    <div
      data-controls
      className={`needs-js flex flex-wrap items-center gap-2 ${children ? "" : "max-md:hidden"}`}
    >
      {children}
      <button
        type="button"
        onClick={playing ? pause : play}
        disabled={loading}
        className="button-secondary max-md:hidden"
      >
        {playing ? (
          <Pause aria-hidden="true" size={20} />
        ) : (
          <Play aria-hidden="true" size={20} />
        )}
        {playing ? "Pause" : ended ? "Replay" : "Play"}
      </button>
      <button
        type="button"
        onClick={reset}
        disabled={loading}
        className="button-secondary max-md:hidden"
      >
        <ArrowCounterClockwise aria-hidden="true" size={20} />
        Reset
      </button>
    </div>
  );
}

/* The same two buttons on phones, where the row under the device is a scroll
   away from it. They stay at the lower right of the screen while any of the
   device is on it, partly in the plate's padding so they cover little of the
   mock. The parent is positioned and as tall as the device. It must not clip:
   sticky would then follow the parent, not the page. */
export function FloatingControls({
  specimen,
  className = "",
}: {
  specimen: Pick<
    Specimen,
    "playing" | "ended" | "play" | "pause" | "reset" | "loading"
  >;
  className?: string;
}) {
  const { playing, ended, play, pause, reset, loading } = specimen;
  return (
    <div
      className={`floating-controls needs-js pointer-events-none absolute inset-y-0 -right-2 z-20 flex flex-col justify-end md:hidden ${className}`}
    >
      <div
        data-controls
        className="pointer-events-auto sticky bottom-4 grid gap-2"
      >
        <button
          type="button"
          onClick={playing ? pause : play}
          disabled={loading}
          aria-label={playing ? "Pause" : ended ? "Replay" : "Play"}
          className="floating-button"
        >
          {playing ? (
            <Pause aria-hidden="true" size={20} />
          ) : (
            <Play aria-hidden="true" size={20} />
          )}
        </button>
        <button
          type="button"
          onClick={reset}
          disabled={loading}
          aria-label="Reset"
          className="floating-button"
        >
          <ArrowCounterClockwise aria-hidden="true" size={20} />
        </button>
      </div>
    </div>
  );
}

/* Two or more options shown as pressed buttons, e.g. "First version" / "Now" */
export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex max-w-full flex-wrap rounded-lg border border-rule p-0.5"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => option.value !== value && onChange(option.value)}
          className="segment"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/* What just happened, in words: shown, and announced politely. Each specimen
   has two, one directly under the device for phones and one beside the controls
   from 768 px. Only the one on show is announced. */
export function Narration({
  on,
  children,
}: {
  on: "phone" | "wide";
  children: React.ReactNode;
}) {
  return (
    <p
      aria-live="polite"
      className={`min-h-15 type-annotation text-ink ${on === "phone" ? "md:hidden" : "max-md:hidden"}`}
    >
      {children}
    </p>
  );
}
