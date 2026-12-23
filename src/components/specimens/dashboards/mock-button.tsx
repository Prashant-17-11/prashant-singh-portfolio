import { useHydrated } from "@/lib/use-hydrated";

/* A button inside the mock: disabled until JavaScript runs */
export function MockButton({
  className = "",
  ...props
}: React.ComponentProps<"button">) {
  const hydrated = useHydrated();
  return (
    <button
      type="button"
      disabled={!hydrated}
      className={`mock-button ${className}`}
      {...props}
    />
  );
}
