import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prashant Singh, Product-minded Frontend Engineer",
  description:
    "Frontend engineer in Gurugram building business software people use all day: financial dashboards, policy workflows and offline first mobile apps. Case studies with interactive demos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
