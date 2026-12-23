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
   specimen's own controls, such as a version switch. */
export function SpecimenControls({
  specimen,
  children,
}: {
  specimen: Specimen;
  children?: React.ReactNode;
}) {
  const { playing, ended, play, pause, reset, loading } = specimen;
  return (
    <div data-controls className="needs-js flex flex-wrap items-center gap-2">
      {children}
      <button
        type="button"
        onClick={playing ? pause : play}
        disabled={loading}
        className="button-secondary"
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
        className="button-secondary"
      >
        <ArrowCounterClockwise aria-hidden="true" size={20} />
        Reset
      </button>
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

/* What just happened, in words: shown, and announced politely */
export function Narration({ children }: { children: React.ReactNode }) {
  return (
    <p aria-live="polite" className="min-h-15 type-annotation text-ink">
      {children}
    </p>
  );
}
