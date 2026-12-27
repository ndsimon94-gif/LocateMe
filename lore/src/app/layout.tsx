import { SITE } from "@/data/site";
import { ORGANIZATION_LD, SHARE_DEFAULTS, jsonLd } from "@/lib/seo";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { AppRuntime } from "@/components/app/AppRuntime";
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "LORE — Living Oral Record Exchange",
    template: "%s — LORE",
  },
  description: "A home for the stories that outlive us. Stories passed between generations, told by the people who carry them.",
  // No title or description here, so each page's own fill in its link preview.
  openGraph: SHARE_DEFAULTS,
  applicationName: "LORE",
  // Opened from an iPhone's home screen: full screen, titled LORE, dark status bar to match the site.
  appleWebApp: { capable: true, title: "LORE", statusBarStyle: "black" },
  formatDetection: { telephone: false },
  // Proves to Google Search Console that LORE owns the site. Set the code Search Console gives in the build environment.
  ...(SITE.googleVerification ? { verification: { google: SITE.googleVerification } } : {}),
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ORGANIZATION_LD) }} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <AppRuntime />
      </body>
    </html>
  );
}
