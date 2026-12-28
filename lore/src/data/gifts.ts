/**
 * What each gift amount on the Support page goes toward. The amounts match the
 * Stripe Payment Links in src/data/donate-links.ts.
 *
 * The $100 figure is what LORE pays a local filmmaker to film and edit one
 * story. The others describe where the money goes, not a fixed price.
 */
export type GiftTier = {
  amount: number;
  /** Short name of what the gift supports. */
  title: string;
  /** One or two sentences, written to the giver. */
  once: string;
  /** The same, for a monthly gift. */
  monthly: string;
};

export const GIFT_TIERS: GiftTier[] = [
  {
    amount: 25,
    title: "Carry a story into another language",
    once: "Helps translate and subtitle a story, so someone who doesn’t speak the teller’s language can still sit and listen.",
    monthly: "Helps translate and subtitle a new story every month, so each one reaches past the language it was told in.",
  },
  {
    amount: 50,
    title: "Keep the archive open to everyone",
    once: "Helps keep every film online and free to watch, with no paywall, no ads and no account.",
    monthly: "Helps keep the whole archive online, safely stored and free to hear, month after month.",
  },
  {
    amount: 100,
    title: "Record one story",
    once: "Pays a local filmmaker to sit with one storyteller, then film and edit their story, so it isn’t lost.",
    monthly: "Records a new story every month: a local filmmaker sits with a storyteller, then films and edits what they share.",
  },
  {
    amount: 250,
    title: "Honor a storyteller and their community",
    once: "Helps us care for the people behind the stories, and give finished films back to the families and communities they came from.",
    monthly: "Helps us stay in relationship with storytellers and their communities, and care for their recordings for the long term.",
  },
];

/** LORE's aims, shown above the gift choices. */
export const GOALS = [
  {
    title: "Record stories while they can still be told",
    text: "Many of the people who carry these stories are elders. We work with local filmmakers to record them, in their own words and their own languages, with their consent.",
  },
  {
    title: "Let anyone, anywhere, listen",
    text: "Every story is subtitled and free to hear. No paywall, no ads, no algorithm deciding which stories matter most.",
  },
  {
    title: "Care for the stories, and for those who told them",
    text: "Recordings are kept safely for the long term, and storytellers and their communities stay at the center of how their stories are shared.",
  },
];
