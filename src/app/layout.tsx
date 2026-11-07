import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { GridPaper } from "@/components/grid-paper";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { SkipLink } from "@/components/skip-link";
import "./globals.css";

/* Variable font, self-hosted by next/font. Latin is preloaded; the extended
   subset (which holds ₹) loads only on pages that use it. */
const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
});

/* Applies a saved theme before first paint. Without one, CSS follows the system. */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}})()`;

export const metadata: Metadata = {
  title: "Prashant Singh, Product-minded Frontend Engineer",
  description:
    "Frontend engineer in Gurugram building business software people use all day: financial dashboards, policy workflows and offline first mobile apps. Case studies with interactive demos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={schibsted.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SkipLink />
        <GridPaper />
        <SiteNav />
        <div className="relative mx-auto max-w-page pr-4 pl-(--page-gutter) md:pr-6">
          {/* Datum line: the drawing's reference line down the left margin */}
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-3 w-px bg-ink-faint/50 md:left-5"
          />
          <main id="main" tabIndex={-1} className="focus:outline-none">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
