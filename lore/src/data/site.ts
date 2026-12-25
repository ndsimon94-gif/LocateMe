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
  /** Payment provider checkout (Zeffy, or Art of Mastery's page). Placeholder until connected. */
  donateUrl: env(process.env.NEXT_PUBLIC_DONATE_URL) ?? "#donate-placeholder",
  /** The public contact address shown on the site. Form messages go to FORMS_TO_EMAIL. */
  email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? "hello@lore.example",
  artOfMastery: "https://artofmastery.org",
  social: {
    youtube: env(process.env.NEXT_PUBLIC_YOUTUBE_URL) ?? "#",
    instagram: env(process.env.NEXT_PUBLIC_INSTAGRAM_URL) ?? "#",
  },
};
