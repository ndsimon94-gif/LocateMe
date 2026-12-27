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
  quote: "Story is a way of bridging generations, bridging culture, bridging the world.",
  bio: [
    "I founded LORE after twelve years of travelling the world. Again and again, I was struck by how diverse we are, from one culture to the next and from one person to the next.",
    "I remember sitting in a circle in rural India, dancing and listening to stories being told, and evenings in rural Laos, sharing hand-rolled cigarettes and listening to stories I couldn’t understand. Everywhere I went, I saw generations quietly keeping their culture alive.",
    "Stories hold a particular kind of truth. They offer a way of understanding the universe, and our place in it as human beings, that our usual ways of thinking and studying cannot. I believe now is the time to protect what has been passed down over years, decades, centuries and millennia, by any means we can.",
    "Before LORE, I founded Art of Mastery, a film project about the people who keep traditional crafts and practices alive, and worked with more than a hundred independent filmmakers along the way.",
  ],
};
