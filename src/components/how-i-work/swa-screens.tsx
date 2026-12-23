import {
  at,
  Button,
  color,
  DESIGN,
  Keys,
  Lines,
  shape,
  StatusBar,
  SWA,
  Text,
  Tile,
  TopBar,
  type Tone,
} from "@/components/how-i-work/swa-parts";

/* Swa's onboarding screens, copied from its mockups (flow A) */

const SHIELD = "M44 100l10 4v8c0 7-5 11-10 13-5-2-10-6-10-13v-8z";
/* Tabler plug-connected (MIT), as on Swa's Reconnect mock */
const PLUG =
  "M7 12l5 5l-1.5 1.5a3.536 3.536 0 1 1 -5 -5l1.5 -1.5zM17 12l-5 -5l1.5 -1.5a3.536 3.536 0 1 1 5 5l-1.5 1.5zM3 21l2.5 -2.5M18.5 5.5l2.5 -2.5M10 11l-2 2M13 14l-2 2";

/* The pitch shared by Connect and Connection failed */
export function DrivePitch({ t }: { t: Tone }) {
  return (
    <>
      <Tile t={t} icon={SHIELD} />
      <Text t={t} x={20} y={178} size={19} weight={500}>
        Your data lives in your Drive
      </Text>
      {[
        "One spreadsheet in your Drive",
        "Open it in Sheets anytime",
        "Delete it anytime",
      ].map((line, i) => {
        const y = 222 + i * 32;
        return (
          <g key={line}>
            <circle cx={30} cy={y - 5} r={10} {...shape(t, SWA.teal50)} />
            <path
              d={`M25.5 ${y - 5}l3 3 6-6.5`}
              fill="none"
              style={{ stroke: color(t, SWA.sage) }}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Text t={t} x={50} y={y}>
              {line}
            </Text>
          </g>
        );
      })}
    </>
  );
}

/* A4 */
export function Connect({ t }: { t: Tone }) {
  return (
    <>
      <StatusBar t={t} />
      <TopBar t={t} step={2} />
      <DrivePitch t={t} />
      <Button t={t} y={520} label="Connect Google Account" />
      <Lines
        t={t}
        c={SWA.faint}
        size={11}
        x={160}
        y={592}
        gap={15}
        textAnchor="middle"
        lines={[
          "Swa collects anonymous usage analytics, like",
          "which screens get opened. Never amounts,",
          "names or anything in your sheet.",
        ]}
      />
    </>
  );
}

/* A5 */
export function SettingUp({ t }: { t: Tone }) {
  return (
    <>
      <StatusBar t={t} />
      <circle
        cx={160}
        cy={270}
        r={22}
        fill="none"
        style={{ stroke: color(t, SWA.teal50) }}
        strokeWidth={3}
      />
      <path
        d="M160 248a22 22 0 0 1 22 22"
        fill="none"
        style={{ stroke: color(t, SWA.teal) }}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <Text t={t} x={160} y={330} size={17} weight={500} textAnchor="middle">
        Setting up your space
      </Text>
      <Lines
        t={t}
        c={SWA.muted}
        size={13}
        x={160}
        y={356}
        textAnchor="middle"
        lines={[
          "Creating your spreadsheet in Google Drive.",
          "This only happens once.",
        ]}
      />
    </>
  );
}

/* A4b */
export function ConnectionFailed({ t }: { t: Tone }) {
  return (
    <>
      <StatusBar t={t} />
      <TopBar t={t} step={2} />
      <DrivePitch t={t} />
      <rect
        x={20}
        y={420}
        width={280}
        height={84}
        rx={10}
        {...shape(t, SWA.amberBg)}
      />
      <rect
        x={20}
        y={420}
        width={3}
        height={84}
        style={{ fill: color(t, SWA.amberBorder) }}
      />
      <Text
        t={t}
        c={SWA.amberTitle}
        x={34}
        y={446}
        size={13}
        weight={500}
        fontStyle="italic"
      >
        We couldn’t reach Google.
      </Text>
      <Lines
        t={t}
        c={SWA.amberText}
        size={12}
        x={34}
        y={468}
        gap={18}
        lines={[
          "Check your connection and try again. Nothing",
          "was created yet, so it’s safe to retry.",
        ]}
      />
      <Button t={t} y={520} label="Try again" />
    </>
  );
}

/* A4c */
export function Reconnect({ t }: { t: Tone }) {
  return (
    <>
      <StatusBar t={t} />
      <Tile t={t} icon={PLUG} tabler />
      <Lines
        t={t}
        size={19}
        weight={500}
        x={20}
        y={178}
        gap={26}
        lines={["Reconnect your Google", "account"]}
      />
      <Lines
        t={t}
        c={SWA.muted}
        size={13}
        x={20}
        y={238}
        lines={[
          "Welcome back, Prashant. Swa lost access to",
          "your sheet, so nothing has synced since",
          "12 October. Your data is still safe in",
          "your Drive.",
        ]}
      />
      <rect
        x={20.5}
        y={326.5}
        width={279}
        height={52}
        rx={10}
        {...(t === "ink"
          ? { fill: SWA.white, stroke: SWA.line }
          : shape(t, SWA.white))}
      />
      <Text t={t} x={36} y={348} size={13} weight={500}>
        Swa, Prashant Singh
      </Text>
      <Text t={t} c={SWA.faint} x={36} y={366} size={11}>
        Last synced 12 Oct
      </Text>
      <Button t={t} y={520} label="Reconnect Google Account" />
      <Text
        t={t}
        c={SWA.teal}
        x={160}
        y={600}
        size={14}
        weight={500}
        textAnchor="middle"
      >
        Use a different account
      </Text>
    </>
  );
}

const DIGITS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

/* A2, inked: the custom keypad from the mockup, then the phone's own keyboard */
export function Income() {
  const t = "ink";
  return (
    <>
      <rect width={DESIGN.w} height={DESIGN.h} fill={SWA.paper} />
      <StatusBar t={t} />
      <TopBar t={t} step={0} />
      <Lines
        t={t}
        size={19}
        weight={500}
        x={20}
        y={112}
        gap={26}
        lines={["What do you earn each", "month?"]}
      />
      <Lines
        t={t}
        c={SWA.muted}
        size={13}
        x={20}
        y={170}
        lines={[
          "This anchors all your budget percentages.",
          "You can change it anytime.",
        ]}
      />
      <rect
        x={20.75}
        y={208.75}
        width={278.5}
        height={54.5}
        rx={12}
        fill={SWA.white}
        stroke={SWA.teal}
        strokeWidth={1.5}
      />
      <Text t={t} c={SWA.muted} x={36} y={244} size={18}>
        ₹
      </Text>
      <Text t={t} x={54} y={245} size={24} weight={500}>
        1,20,000
      </Text>
      <Button t={t} y={284} label="Continue" />
      <Text
        t={t}
        c={SWA.teal}
        x={160}
        y={358}
        size={14}
        weight={500}
        textAnchor="middle"
      >
        Skip for now
      </Text>

      <g className="hiw-out" style={at(90, 93)}>
        <Keys
          keys={[...DIGITS, ".", "0", "⌫"].map((k) => [k, false])}
          cols={3}
          x0={20}
          y0={400}
          w={88}
          h={50}
          gap={8}
          light={SWA.white}
          dark={SWA.white}
        />
      </g>
      <g className="hiw-in" style={at(90, 93)}>
        <rect x={0} y={392} width={DESIGN.w} height={248} fill={SWA.keyboard} />
        <Keys
          keys={[
            ["1", false],
            ["2", false],
            ["3", false],
            ["−", true],
            ["4", false],
            ["5", false],
            ["6", false],
            ["", true],
            ["7", false],
            ["8", false],
            ["9", false],
            ["⌫", true],
            [",", true],
            ["0", false],
            [".", true],
            ["↵", true],
          ]}
          cols={4}
          x0={6}
          y0={400}
          w={72.5}
          h={50}
          gap={6}
          light={SWA.white}
          dark={SWA.keyDark}
        />
      </g>
    </>
  );
}
