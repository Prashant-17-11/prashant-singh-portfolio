/* The drafted phone (DESIGN.md 7.3), at 390 x 844 proportions. Drawn, not
   photo-real. Web apps use the resizable browser window. */

export function PhoneFrame({
  className = "aspect-[390/844]",
  children,
}: {
  /* Its height: a specimen can shorten the phone on small screens */
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      data-device
      className={`relative mx-auto w-full max-w-70 rounded-[2.5rem] border-2 border-ink bg-paper p-3 pt-8 ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute top-3.5 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-ink"
      />
      <div className="h-full overflow-hidden rounded-3xl">{children}</div>
    </div>
  );
}
