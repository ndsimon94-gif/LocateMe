/**
 * Site-wide settings. Anything that changes between the preview and the live
 * site is read from an environment variable here, so launch needs no code
 * edits. See `.env.example` for the full list.
 */
const env = (v: string | undefined) => (v && v.trim() ? v.trim() : undefined);

export const SITE = {
  /**
   * The site's public address, with no trailing slash, e.g. https://lorestories.org.
   * Link previews (the share image) and canonical links are built from it, so
   * set NEXT_PUBLIC_SITE_URL before the production build.
   */
  url: (env(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000").replace(/\/$/, ""),
  /** Art of Mastery's PayPal donate link (see src/lib/donate.ts). Until it's set, the site says giving opens soon. */
  donateUrl: env(process.env.NEXT_PUBLIC_DONATE_URL),
  /**
   * Set NEXT_PUBLIC_DONATE_PROVIDER=stripe to take gifts through Stripe Checkout
   * (one-time or monthly) via /api/donate. The secret STRIPE_SECRET_KEY must be
   * set on the worker. Stripe takes precedence over the PayPal link.
   */
  donateProvider: env(process.env.NEXT_PUBLIC_DONATE_PROVIDER) === "stripe" ? ("stripe" as const) : undefined,
  /** The public contact address shown on the site. Form messages go to FORMS_TO_EMAIL. */
  email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? "hello@lore.example",
  /** The "HTML tag" verification code from Google Search Console (only the content="..." value). */
  googleVerification: env(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION),
  artOfMastery: "https://artofmastery.org",
  social: {
    youtube: env(process.env.NEXT_PUBLIC_YOUTUBE_URL) ?? "#",
    /** Left out of the footer until it exists. */
    instagram: env(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
  },
};
