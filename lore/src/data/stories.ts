/**
 * The LORE archive: one record per published film.
 *
 * To add a film, add a record here (see `Story` in ./types for every field),
 * put its stills in public/stories/<slug>/ and its video where MEDIA_BASE
 * points. Pages, filters, the map and search pick it up on their own.
 *
 * Only write what the storyteller says in the film or has approved.
 */
import { MAKARA_SANKRANTI } from "./transcripts/makara";
import { RAMA_AND_THE_SQUIRREL } from "./transcripts/rama";
import type { Language, Story } from "./types";

/**
 * Where the films are served from. Set NEXT_PUBLIC_MEDIA_BASE to the storage
 * bucket or CDN that holds them (for example https://media.lore.org/films);
 * locally, files in public/media/ are used.
 */
const MEDIA_BASE = (process.env.NEXT_PUBLIC_MEDIA_BASE ?? "/media").replace(/\/$/, "");
const film = (slug: string) => `${MEDIA_BASE}/${slug}.mp4`;

const L = {
  en: { code: "en", name: "English" },
} satisfies Record<string, Language>;

const KJ_SRI_BIO =
  "K. J. Sri lives in Guntur, in Andhra Pradesh, in southern India. These stories and customs came from K. J. Sri’s elders and ancestors, and are still kept at home and in the village today.";

export const STORIES: Story[] = [
  {
    id: "lore-0001",
    slug: "rama-and-the-squirrel",
    title: "Rama and the Squirrel",
    storyteller: "K. J. Sri",
    storytellerBio: KJ_SRI_BIO,
    community: "Telugu families of Andhra Pradesh",
    place: "Guntur, Andhra Pradesh",
    country: "India",
    region: "Asia",
    coordinates: [80.44, 16.31],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 451,
    description:
      "A tiny squirrel helps Lord Rama build his bridge to Lanka, and earns the stripes every squirrel still carries.",
    storyContext: [
      "This is a story about a tiny squirrel who helped Lord Rama build his bridge, and earned her stripes. A beloved folk addition to the ancient Indian epic the Ramayana, it has been passed down for more than a thousand years, with early roots in the Tamil devotional poetry of South India.",
      "K. J. Sri tells it as it was handed down, then reflects on what it teaches: that when there is devotion, no work is too small.",
    ],
    lineage: [
      "K. J. Sri heard this story from elders in the family, and from the ancestors before them.",
      "As K. J. Sri has heard it, the story was not part of the original Valmiki Ramayana. Gurus told parables like it to teach dharma and the principles of morality to everyone, especially those who could not read, and that is how this story might have come to be.",
    ],
    themes: ["Devotion", "Humility", "Small acts", "Service", "Animals"],
    storyType: ["Folktale", "Sacred Story", "Teaching Story"],
    transcript: RAMA_AND_THE_SQUIRREL,
    culturalProtocol: {
      level: "attribution",
      notes: ["Please credit K. J. Sri and LORE when you share or quote this story."],
      steward: "LORE",
    },
    video: { src: film("rama-and-the-squirrel"), poster: "/stories/rama-and-the-squirrel/still.jpg", burnedInSubtitles: true },
    thumbnail: { src: "/stories/rama-and-the-squirrel/thumb.jpg", alt: "K. J. Sri, in a red sari, seated in a carved wooden chair" },
    still: { src: "/stories/rama-and-the-squirrel/still.jpg", position: "50% 18%", alt: "K. J. Sri listening, seated against a pale wall" },
    pullQuote: "When there is devotion, no work is too small.",
    featured: true,
    publicationDate: "2026-12-24",
  },
  {
    id: "lore-0002",
    slug: "the-meaning-of-makara-sankranti",
    title: "The Meaning of Makara Sankranti",
    storyteller: "K. J. Sri",
    storytellerBio: KJ_SRI_BIO,
    community: "Telugu families of Andhra Pradesh",
    place: "Guntur, Andhra Pradesh",
    country: "India",
    region: "Asia",
    coordinates: [80.44, 16.31],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 433,
    description:
      "Three winter days of bonfires, sesame and jaggery, garlanded buffaloes and rangoli at the door, and why each one matters.",
    storyContext: [
      "This is a story about Makara Sankranti, the three-day Telugu harvest festival. It takes place in the Telugu-speaking states of Andhra Pradesh and Telangana, in southern India, where families gather each January to give thanks for the harvest and celebrate the sun’s journey into Makara (Capricorn).",
      "K. J. Sri walks through each day, Bhogi, Makara Sankranti and Kanuma, as K. J. Sri’s family and village keep them, and explains the reason behind each custom, both spiritual and for health.",
    ],
    lineage: [
      "These are the customs of K. J. Sri’s own home and village, kept from one generation to the next.",
      "They are told here so they are not lost: “We definitely have to carry on these customs and traditions. Otherwise, we will lose all of them.”",
    ],
    themes: ["Harvest", "Winter", "Food", "Ritual", "Family", "Village life"],
    storyType: ["Festival & Custom", "Teaching Story"],
    transcript: MAKARA_SANKRANTI,
    culturalProtocol: {
      level: "attribution",
      notes: ["Please credit K. J. Sri and LORE when you share or quote this story."],
      steward: "LORE",
    },
    video: { src: film("the-meaning-of-makara-sankranti"), poster: "/stories/the-meaning-of-makara-sankranti/still.jpg", burnedInSubtitles: true },
    thumbnail: { src: "/stories/the-meaning-of-makara-sankranti/thumb.jpg", alt: "K. J. Sri, in a lilac sari, seated in a wooden chair" },
    still: { src: "/stories/the-meaning-of-makara-sankranti/still.jpg", position: "50% 18%", alt: "K. J. Sri with palms pressed together in greeting" },
    pullQuote: "We say goodbye to the old and welcome the new.",
    publicationDate: "2026-12-24",
  },
  {
    id: "lore-0003",
    slug: "the-legend-of-fausts-house",
    title: "The Legend of Faust’s House",
    storyteller: "Honza Petřišče",
    storytellerBio: "Honza Petřišče is a storyteller from Prague, in the Czech Republic.",
    community: "Prague",
    place: "Prague",
    country: "Czech Republic",
    region: "Europe",
    coordinates: [14.42, 50.08],
    language: L.en,
    subtitleLanguages: [],
    duration: 550,
    description:
      "A centuries-old Prague legend of alchemy, human greed and the price of a pact with the devil.",
    storyContext: [
      "This is a film about the mysterious legend of Faust’s House, a centuries-old tale from Prague, Czech Republic, exploring alchemy, human greed and the consequences of making a pact with the devil.",
    ],
    themes: ["Alchemy", "Greed", "The devil", "Cities", "Houses"],
    storyType: ["Legend", "Story of Place"],
    transcript: [],
    culturalProtocol: {
      level: "attribution",
      notes: ["Please credit Honza Petřišče and LORE when you share or quote this story."],
      steward: "LORE",
    },
    video: { src: film("the-legend-of-fausts-house"), poster: "/stories/the-legend-of-fausts-house/still.jpg" },
    thumbnail: { src: "/stories/the-legend-of-fausts-house/thumb.jpg", alt: "Honza Petřišče, in a flat cap and leather jacket, under the trees" },
    still: { src: "/stories/the-legend-of-fausts-house/still.jpg", position: "50% 18%", alt: "Honza Petřišče telling the story outdoors in Prague" },
    publicationDate: "2026-12-24",
  },
];
