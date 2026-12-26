import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Schibsted_Grotesk } from "next/font/google";
import localFont from "next/font/local";
import { GridPaper } from "@/components/grid-paper";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { SkipLink } from "@/components/skip-link";
import { SITE_URL } from "@/content/site";
import "./globals.css";

/* Variable font, self-hosted by next/font, with Latin preloaded */
const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
});

/* ₹ alone, cut from the same font (1 KB). It comes first in the font stack, so
   the 21 KB extended subset that also holds ₹ is never needed. That file came
   late on slow phones and made the headline paint again (decision 56). */
const rupee = localFont({
  src: "./fonts/schibsted-grotesk-rupee.woff2",
  weight: "400 900",
  variable: "--font-rupee",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
});

/* Runs before first paint. Marks that JavaScript runs (data-js: controls that
   need it are hidden without it), applies a saved theme (without one, CSS
   follows the system), and marks the hero to be drafted unless motion is
   reduced, so the email button never shows finished for a moment first. If the
   drawing hasn't taken over within 3 s (scripts slow or failed), the mark is
   removed and the finished button shows. */
const headScript = `(function(){var d=document.documentElement;d.dataset.js="";try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")d.dataset.theme=t}catch(e){}if(!matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.hero="draft";setTimeout(function(){if(d.dataset.hero==="draft")delete d.dataset.hero},3000)}})()`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Prashant Singh, Product-minded Frontend Engineer",
  description:
    "Frontend engineer in Gurugram building business software people use all day: financial dashboards, policy workflows and offline first mobile apps. With interactive demos.",
  /* The share image is opengraph-image.png; pages fill in title and description */
  openGraph: { type: "website", siteName: "Prashant Singh", locale: "en_IN" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${rupee.variable} ${schibsted.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body suppressHydrationWarning>
        <SkipLink />
        <GridPaper />
        <SiteNav />
        <div className="relative mx-auto max-w-page pr-4 pl-(--page-gutter) md:pr-6">
          {/* Datum line: the drawing's reference line down the left margin */}
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-(--datum-x) w-px bg-ink-faint/50"
          />
          <main id="main" tabIndex={-1} className="focus:outline-none">
            {children}
          </main>
          <SiteFooter />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
