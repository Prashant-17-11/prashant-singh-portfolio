"use client";

import { useEffect, useState } from "react";
import {
  FloatingControls,
  InkStage,
  Narration,
  SpecimenControls,
} from "@/components/specimens/specimen-parts";
import {
  END,
  MOMENTS,
  apply,
  isRenamed,
  isSpoiled,
  scriptAt,
  type Action,
  type State,
} from "@/components/specimens/swa/model";
import { PhoneFrame } from "@/components/work/device-frame";
import {
  SwaPhone,
  SwaPhoneSkeleton,
} from "@/components/specimens/swa/swa-phone";
import { SwaSheet } from "@/components/specimens/swa/swa-sheet";
import { SpecimenPin } from "@/components/specimens/thinking";
import { SwaTravel } from "@/components/specimens/swa/swa-travel";
import { useSpecimen } from "@/components/specimens/use-specimen";
import { SWA_COPY as COPY } from "@/content/specimens/swa";

const SETTLE_MS = 2000;
const TOAST_MS = 7000;

/*
  Specimen D, "Your sheet is the database" (content.md, case study D). The phone beside the Google Sheet that
  holds its data. The script plays the story; the first thing the visitor does
  takes it over from where it stands.
*/
export function SwaSpecimen({
  intro,
  caption,
}: {
  intro: React.ReactNode;
  caption: React.ReactNode;
}) {
  const specimen = useSpecimen({ end: END, moments: MOMENTS, radius: 40 });
  const [manual, setManual] = useState<State | null>(null);
  const state = manual ?? scriptAt(specimen.t);

  const act = (action: Action) => {
    if (specimen.playing) specimen.pause();
    setManual((current) => apply(current ?? scriptAt(specimen.t), action));
  };

  /* After the visitor's own actions, the phone reaches the sheet by itself */
  const { phase, waiting, rows, columns, toast } = state;
  const byHand = manual !== null;
  useEffect(() => {
    if (!byHand || phase === "idle") return;
    const id = setTimeout(
      () => setManual((s) => s && apply(s, { type: "settle" })),
      SETTLE_MS,
    );
    return () => clearTimeout(id);
  }, [byHand, phase, waiting, rows, columns]);
  useEffect(() => {
    if (!byHand || !toast) return;
    const id = setTimeout(
      () => setManual((s) => s && apply(s, { type: "hideToast" })),
      TOAST_MS,
    );
    return () => clearTimeout(id);
  }, [byHand, toast]);

  const fromScript = {
    ...specimen,
    play: () => {
      setManual(null);
      if (byHand) specimen.restart(true);
      else specimen.play();
    },
    reset: () => {
      setManual(null);
      specimen.reset();
    },
  };

  const renamed = isRenamed(state);
  const spoiled = isSpoiled(state);
  const narration = COPY.narration[state.line];
  const { tamper } = COPY;
  const buttons: [string, Action][] = [
    [tamper.move, { type: "move" }],
    [tamper.change, { type: "change" }],
    [spoiled ? tamper.fix : tamper.bad, { type: spoiled ? "fix" : "spoil" }],
    [
      renamed ? tamper.nameBack : tamper.rename,
      { type: renamed ? "nameBack" : "rename" },
    ],
  ];

  return (
    <>
      <figure className="min-w-0 lg:col-span-2">
        <InkStage specimen={specimen}>
          <div className="relative grid grid-cols-1 gap-4 md:grid-cols-[17.5rem_minmax(0,1fr)] md:gap-x-8 lg:grid-rows-[auto_1fr]">
            <div
              data-phone
              aria-busy={specimen.loading}
              className="lg:row-span-2"
            >
              <PhoneFrame className="h-104 md:h-110 lg:aspect-[390/844] lg:h-auto">
                {specimen.loading ? (
                  <SwaPhoneSkeleton />
                ) : (
                  <SwaPhone state={state} manual={byHand} act={act} />
                )}
              </PhoneFrame>
            </div>
            <div className="md:hidden">
              <Narration on="phone">{narration}</Narration>
            </div>

            {/* Under the phone and its controls on tablets, beside it on
                desktop */}
            <div className="min-w-0 md:order-last md:col-span-2 lg:order-none lg:col-span-1">
              <SwaSheet state={state} act={act} />
            </div>

            <div className="grid min-w-0 content-start gap-4">
              <div className="needs-js grid gap-2">
                <p className="type-annotation text-ink-muted">{COPY.try}</p>
                <div
                  data-block
                  data-target={3}
                  role="group"
                  aria-label={COPY.tamperTitle}
                  className="relative flex flex-wrap gap-2 rounded-lg md:w-fit"
                >
                  <SpecimenPin n={3} />
                  {buttons.map(([label, action], i) => (
                    <button
                      key={i}
                      type="button"
                      disabled={specimen.loading}
                      onClick={() => act(action)}
                      className="button-secondary max-md:flex-auto max-md:justify-center max-md:px-2"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <Narration on="wide">{narration}</Narration>
              <SpecimenControls specimen={fromScript} />
              <noscript>
                <p className="type-annotation text-ink-muted">
                  {COPY.noScript}
                </p>
              </noscript>
            </div>
            <SwaTravel state={state} />
            {/* From the phone to the sheet, not the buttons under them */}
            <FloatingControls
              specimen={fromScript}
              className="row-start-1 row-end-4"
            />
          </div>
        </InkStage>
        <figcaption className="mt-3 type-annotation text-ink-muted">
          {caption}
        </figcaption>
      </figure>

      {intro}
    </>
  );
}
