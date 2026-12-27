import type { StoryImage } from "./types";

/**
 * The founder section on the About page.
 *
 * Every line here is Nick's to confirm. Only what Nick has said about
 * themselves is written in; leave a field empty rather than guess, and the
 * page simply leaves that part out.
 */
export const FOUNDER: {
  /** Name as it should appear on the site. */
  name: string;
  role: string;
  /** A 4:5 portrait. Without `src`, a quiet drawn placeholder stands in. */
  portrait: StoryImage;
  /** A short line in Nick's own words, shown large beside the portrait. Left out when empty. */
  quote?: string;
  /** Paragraphs, in order. The first is set slightly larger. */
  bio: string[];
} = {
  name: "Nick",
  role: "Founder",
  portrait: {
    alt: "Portrait of Nick, founder of LORE",
    // src: "/images/founder/nick.jpg",
    placeholder: { kind: "portrait", tones: ["#1d1914", "#6b5a48", "#d9c3a0"], seed: 23 },
  },
  quote: undefined,
  bio: [
    "LORE was started by Nick, who also founded Art of Mastery, a film project about the people who keep traditional crafts and practices alive.",
    "Through Art of Mastery, Nick has worked with more than a hundred independent filmmakers. LORE grew out of that work.",
  ],
};
