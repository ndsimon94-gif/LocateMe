import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

/* Fonts are self-hosted (variable, subset to Latin + Latin Extended) so no request goes to Google. */
const cormorant = localFont({
  src: [
    { path: "../fonts/CormorantGaramond.woff2", weight: "300 700", style: "normal" },
    { path: "../fonts/CormorantGaramond-Italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});
const newsreader = localFont({
  src: [
    { path: "../fonts/Newsreader.woff2", weight: "200 800", style: "normal" },
    { path: "../fonts/Newsreader-Italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--font-newsreader",
  display: "swap",
});
const instrument = localFont({
  src: [{ path: "../fonts/InstrumentSans.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-instrument",
  display: "swap",
});

/** The site's public address: set NEXT_PUBLIC_SITE_URL once a domain exists; Vercel's URL is used until then. */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "LORE — Living Oral Record Exchange",
    template: "%s — LORE",
  },
  description: "A home for the stories that outlive us. Stories passed between generations, told by the people who carry them.",
  openGraph: {
    title: "LORE — Living Oral Record Exchange",
    description: "A home for the stories that outlive us.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#13100d",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${newsreader.variable} ${instrument.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
