"use client";

import { useMemo } from "react";
import { useCurrentSection } from "@/lib/use-current-section";

/* The page's parts, in the margin on wide screens; marks the current one */
export function PartsList({
  parts,
}: {
  parts: { id: string; title: string }[];
}) {
  const ids = useMemo(() => parts.map((part) => part.id), [parts]);
  const current = useCurrentSection(ids);

  return (
    <nav aria-label="On this page">
      <ol className="grid gap-1">
        {parts.map(({ id, title }, i) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={current === id ? "true" : undefined}
              className="flex gap-2 rounded-sm py-1 type-annotation text-ink-muted transition-colors duration-(--duration-fast) ease-out hover:text-ink aria-[current=true]:font-medium aria-[current=true]:text-pencil"
            >
              <span className="w-3 shrink-0 tabular-nums">{i + 1}</span>
              {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
