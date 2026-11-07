import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import Link from "next/link";

/* Links in running text. Paths inside the site use Next.js navigation; external
   ones open in a new tab and say so, visually and to screen readers. */
export function TextLink({
  href,
  external = false,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  const className =
    "text-pencil underline decoration-1 underline-offset-3 hover:decoration-2";

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  if (!external) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener" className={className}>
      {children}
      <ArrowUpRight
        aria-hidden="true"
        size={14}
        className="ml-0.5 inline align-baseline"
      />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
