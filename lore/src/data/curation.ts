/**
 * Editorial curation, kept apart from the story records so the records themselves never change.
 *
 * HIDDEN: stories taken off the site. Their records, transcripts, stills and films are all kept,
 * so any one can come back by deleting its line here. A hidden story has no page, is left out of
 * every list, the map, search and the sitemap, and its old address redirects to /explore
 * (see next.config.ts). Do not re-add these films from Drive.
 *
 * VOICES: first-person accounts of a language, a home or a life, rather than a story passed down.
 * They are shown together under /voices, apart from the traditional stories on /explore and the
 * home page. They still appear on the map and in search.
 */

export const HIDDEN: Record<string, string> = {
  // Removed (decided 27 December 2026)
  "why-hippos-have-no-hair": "A modern picture book, read in a language from another region.",
  "hen-and-eagle": "A modern picture book, read in a language from another region.",
  "nozibele-and-the-three-hairs": "A modern picture book, read in a language from another region.",
  "the-tree-tied-to-the-sky": "The recording stops before the tale ends, and the content is disturbing.",
  "when-the-moon-was-born": "An excerpt, with mature content.",
  "the-harvest-of-nutmeg": "Too slight: an account of selling a harvest, not a story.",
  "the-garden-that-raised-us": "Too slight.",
  "when-the-elders-made-peace": "Too slight: a short fragment with unclear passages.",

  // Hidden until fixed
  "kurunmi-the-warlord-who-would-not-bend": "Until fixed: the music clearance and the English translation are awaiting review.",
  "yeyemoolu-the-queen-who-became-a-well": "Until fixed: the English has many gaps and needs review by a Yoruba speaker.",
};

export const VOICES: string[] = [
  "the-living-culture-of-asante",
  "the-voice-of-the-great-river",
  "the-taste-of-home",
  "a-village-of-three-worlds",
  "a-small-world-in-yiddish",
  "finding-my-welsh-again",
  "the-humor-of-a-mother-tongue",
  "so-that-our-script-may-live",
  "when-words-become-pictures",
  "the-language-i-return-to",
  "a-voice-for-madagascar",
  "a-language-carried-through-snow",
  "two-words-for-water",
  "the-words-we-heard-at-home",
  "the-house-of-belonging",
  "giving-gaelic-a-future",
  "seeing-home-from-far-away",
  "a-life-in-the-cameron-highlands",
  "a-language-without-barriers",
  "the-boy-who-collected-languages",
  "the-joke-in-the-shop",
  "the-promise-to-help-my-children",
  "the-languages-that-open-doors",
  "ile-ife-where-memory-becomes-art",
  "finding-my-voice-again",
];
