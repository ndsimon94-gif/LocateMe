/**
 * LORE's own picks: a short, hand-chosen set shown on the home page under
 * "Chosen by LORE". This is an editorial choice, not a ranking by views or votes.
 *
 * Each entry names a story by slug and says, in a line, why it is a good place to begin.
 * The large spotlight above it is still the story marked `featured: true` in ./stories.
 * A slug that no longer exists is skipped, so removing a story never breaks the page.
 *
 * What we weighed: the storyteller is seen or heard telling it whole, the English has
 * been checked, there are no content notes for younger listeners, and together the
 * picks reach across regions, languages and kinds of story.
 */
export interface FeaturedPick {
  slug: string;
  /** One sentence, in LORE's voice: why start here. */
  why: string;
}

export const FEATURED_PICKS: FeaturedPick[] = [
  {
    slug: "the-three-wives-who-sang-a-man-back-to-life",
    why: "A song-story with the whole family listening in. Each wife sings her part, and the last verse lands hard.",
  },
  {
    slug: "the-widow-who-could-not-say-his-name",
    why: "Under three minutes. A grandmother in Odisha tells a riddle that carries grief, custom and a sly laugh.",
  },
  {
    slug: "the-heart-of-the-world",
    why: "A message from the Sierra Nevada to everyone else: what is lost when a sacred mountain is quarried away.",
  },
  {
    slug: "a-language-is-a-people",
    why: "A family history from the mountains of Dagestan, told by a grandson, that ends with a plea to keep speaking.",
  },
  {
    slug: "inkwano",
    why: "In a time of famine, one hungry visit to the in-laws explains how the Rwandan bride price began.",
  },
  {
    slug: "the-smooth-billed-ani",
    why: "A bird fakes his grandmother’s funeral, and the teller performs his weeping the way the Upper Xingu weeps.",
  },
  {
    slug: "the-reef-that-carried-him-home",
    why: "In Vanuatu, a reef rises in the night and carries a man across the sea to another island, and back.",
  },
  {
    slug: "the-legend-of-fausts-house",
    why: "A Prague ghost story told with relish, about a real house you can still walk past today.",
  },
];
