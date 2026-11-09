/* Drafted device frames (DESIGN.md 7.3): a phone at 390 x 844 proportions for
   mobile apps, a browser window for web apps. Drawn, not photo-real. */

export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto aspect-[390/844] w-full max-w-70 rounded-[2.5rem] border-2 border-ink bg-paper p-3 pt-8">
      <span
        aria-hidden="true"
        className="absolute top-3.5 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-ink"
      />
      <div className="h-full overflow-hidden rounded-3xl">{children}</div>
    </div>
  );
}

export function BrowserFrame({
  address,
  children,
}: {
  address: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border-2 border-ink bg-paper">
      <div className="flex items-center gap-3 border-b border-rule px-3 py-2">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2 rounded-full bg-ink-faint" />
          <span className="size-2 rounded-full bg-ink-faint" />
          <span className="size-2 rounded-full bg-ink-faint" />
        </span>
        <span className="type-micro text-ink-muted">{address}</span>
      </div>
      <div className="aspect-[16/9] p-4">{children}</div>
    </div>
  );
}
