/**
 * The LORE archive: one record per published film.
 *
 * To add a film, add a record here (see `Story` in ./types for every field),
 * put its stills in public/stories/<slug>/ and its video where MEDIA_BASE
 * points. Pages, filters, the map and search pick it up on their own.
 *
 * Only write what the storyteller says in the film or has approved.
 */
import { DAY_THE_EARTH_REMEMBERED } from "./transcripts/day-earth";
import { MOUNTAINS_UNSEEN_DOOR } from "./transcripts/door";
import { HEART_OF_THE_WORLD } from "./transcripts/heart";
import { LEGEND_OF_FAUSTS_HOUSE } from "./transcripts/faust";
import { INKWANO } from "./transcripts/inkwano";
import { MAKARA_SANKRANTI } from "./transcripts/makara";
import { WIFE_WHO_FOUGHT_A_GHOST } from "./transcripts/ghost";
import { HARE_WHO_TOOK_OFF_HIS_SKIN } from "./transcripts/hare-skin";
import { LION_WHO_POUNDED_BARK_CLOTH } from "./transcripts/lion";
import { RAMA_AND_THE_SQUIRREL } from "./transcripts/rama";
import { SEED_MOUNTAINS_MEMORY } from "./transcripts/seed";
import { THREE_WIVES } from "./transcripts/three-wives";
import { URUJANGU } from "./transcripts/urujangu";
import { WIDOW_WHO_COULD_NOT_SAY_HIS_NAME } from "./transcripts/widow";
import { YEYEMOOLU } from "./transcripts/yeyemoolu";
import { THE_WORLD_IS_CRUEL } from "./transcripts/world-cruel";
import { HAYNA } from "./transcripts/hayna";
import { KURUNMI } from "./transcripts/kurunmi";
import { FAIRIES } from "./transcripts/fairies";
import { LA_TUNDA } from "./transcripts/la-tunda";
import { LA_MONA } from "./transcripts/la-mona";
import { KUKUFIA } from "./transcripts/kukufia";
import { CHICKEN } from "./transcripts/chicken";
import { BIRD } from "./transcripts/bird";
import { CAPE } from "./transcripts/cape";
import { CASSOWARY } from "./transcripts/cassowary";
import { SHEPHERD } from "./transcripts/shepherd";
import { MOON } from "./transcripts/moon";
import { MANGO } from "./transcripts/mango";
import { LABUYU } from "./transcripts/labuyu";
import { SILVER_BELT } from "./transcripts/silver-belt";
import type { Language, Story } from "./types";

/**
 * Where the films are served from. Set NEXT_PUBLIC_MEDIA_BASE to the storage
 * bucket or CDN that holds them (for example https://media.lorestories.org);
 * locally, files in public/media/ are used.
 */
const MEDIA_BASE = (process.env.NEXT_PUBLIC_MEDIA_BASE ?? "/media").replace(/\/$/, "");
const film = (slug: string) => `${MEDIA_BASE}/${slug}.mp4`;
/** The soundtrack alone, for Listen. The private preview can't host .m4a files, so it names them <slug>.audio.mp4. */
const AUDIO_SUFFIX = process.env.NEXT_PUBLIC_AUDIO_SUFFIX ?? ".m4a";
const sound = (slug: string) => `${MEDIA_BASE}/${slug}${AUDIO_SUFFIX}`;

const L = {
  en: { code: "en", name: "English" },
  rw: { code: "rw", name: "Kinyarwanda", endonym: "Ikinyarwanda" },
  arh: { code: "arh", name: "Ika (Arhuaco)", endonym: "Ikʉ" },
  bem: { code: "bem", name: "Bemba", endonym: "Ichibemba" },
  or: { code: "or", name: "Odia (Baleswari)", endonym: "ଓଡ଼ିଆ" },
  yo: { code: "yo", name: "Yoruba", endonym: "Èdè Yorùbá" },
  ary: { code: "ary", name: "Moroccan Arabic (Darija)", endonym: "الدارجة" },
  it: { code: "it", name: "Italian", endonym: "Italiano" },
  es: { code: "es", name: "Spanish", endonym: "Español" },
  tci: { code: "tci", name: "Komnzo" },
  erk: { code: "erk", name: "Nafsan (South Efate)" },
  kac: { code: "kac", name: "Jinghpaw", endonym: "Jinghpaw ga" },
  smw: { code: "smw", name: "Sumbawa", endonym: "Basa Samawa" },
  kgv: { code: "kgv", name: "Kalamang" },
  dar: { code: "dar", name: "Sanzhi Dargwa" },
  boa: { code: "boa", name: "Bora" },
  tio: { code: "tio", name: "Teop" },
  atz: { code: "atz", name: "Arta" },
  tab: { code: "tab", name: "Tabasaran" },
  /** Not yet confirmed: hidden from cards, filters and the story page. */
  und: { code: "und", name: "To be confirmed" },
} satisfies Record<string, Language>;

const KJ_SRI_BIO =
  "K. J. Sri lives in Guntur, in Andhra Pradesh, in southern India. These stories and customs came from K. J. Sri’s elders and ancestors, and are still kept at home and in the village today.";

const ARHUACO = {
  storyteller: "The Arhuaco People of the Sierra Nevada",
  storytellerBio:
    "The Arhuaco are one of the Indigenous peoples of the Sierra Nevada de Santa Marta, in northern Colombia, a mountain range they know as the Heart of the World. Their spiritual guides, the Mamos, keep the ancestral knowledge that teaches how to care for the land.",
  community: "Arhuaco people",
  place: "Sierra Nevada de Santa Marta",
  country: "Colombia",
  region: "South America" as const,
  coordinates: [-73.69, 10.83] as [number, number],
  language: L.arh,
  subtitleLanguages: [L.en],
  culturalProtocol: {
    level: "attribution" as const,
    notes: ["Please credit the Arhuaco people of the Sierra Nevada and LORE when you share or quote this story."],
    steward: "LORE",
  },
  publicationDate: "2026-12-24",
};

const CATHERINE = {
  storyteller: "Catherine Mukandamage",
  storytellerBio: "Catherine Mukandamage is a storyteller from Kigali, in Rwanda, who passes on the stories told by the ancestors.",
  community: "Rwandan families",
  place: "Kigali",
  country: "Rwanda",
  region: "Africa" as const,
  coordinates: [30.06, -1.95] as [number, number],
  language: L.rw,
  subtitleLanguages: [L.en],
  culturalProtocol: {
    level: "attribution" as const,
    notes: ["Please credit Catherine Mukandamage and LORE when you share or quote this story."],
    steward: "LORE",
  },
  publicationDate: "2026-12-24",
};

/**
 * Robert Cancel's 1989 recordings of Bemba-speaking storytellers in northern
 * Zambia, published with his English translations in Storytelling in Northern
 * Zambia (Open Book Publishers, 2013) under CC BY 3.0. LORE reframed the
 * picture, revised the subtitles and added titles.
 */
const CANCEL_1989 = {
  region: "Africa" as const,
  country: "Zambia",
  language: L.bem,
  subtitleLanguages: [L.en],
  storyType: ["Folktale", "Teaching Story"],
  culturalProtocol: {
    level: "open" as const,
    summary:
      "This recording is shared under an open licence: you may watch, share and adapt it, as long as you credit the storyteller, the person who recorded it and the original publication.",
    notes: [],
  },
  source: {
    credit: "Recorded by Robert Cancel, 1989, with his published English translation",
    publication: {
      title: "Storytelling in Northern Zambia: Theory, Method, Practice and Other Necessary Fictions (Open Book Publishers, 2013)",
      url: "https://www.openbookpublishers.com/product/137",
    },
    license: { name: "Creative Commons Attribution 3.0", url: "https://creativecommons.org/licenses/by/3.0/" },
    changes:
      "Changes by LORE: picture reframed, subtitles revised, titles added, publisher cards replaced and audio level adjusted. No endorsement by the author or publisher is implied.",
  },
  publicationDate: "2026-12-25",
};

const BY_SA_4 = {
  name: "Creative Commons Attribution-ShareAlike 4.0 International",
  url: "https://creativecommons.org/licenses/by-sa/4.0/",
};
const BY_4 = {
  name: "Creative Commons Attribution 4.0 International",
  url: "https://creativecommons.org/licenses/by/4.0/",
};
const SHARE_ALIKE_SUMMARY =
  "This recording is shared under an open licence: you may watch, share and adapt it, as long as you credit the storyteller and the people who recorded it, and share what you make under the same licence.";

/** Spoken-language recordings from the Multi-CAST archive (University of Bamberg), told by speakers it names only by code. */
const MULTI_CAST = {
  storytellerRole: "storyteller (archive recording)",
  subtitleLanguages: [L.en],
  culturalProtocol: {
    level: "open" as const,
    summary:
      "This archive recording is shared under an open licence: you may watch, share and adapt it, as long as you credit the storyteller, the researchers who recorded it and the Multi-CAST archive.",
    notes: [],
  },
  publicationDate: "2026-12-27",
};
const MULTI_CAST_NOTE =
  "The recording comes from the Multi-CAST archive of spoken language. The English follows the archive's own translation, lightly copyedited, and the film's pictures are AI-assisted illustrations, not documentary images.";
const MULTI_CAST_CHANGES =
  "Adapted by LORE: archive English captions copyedited, titles and AI-assisted illustrations (not documentary images). Archive translation checked.";

const images = (slug: string, portraitAlt: string, stillAlt: string) => ({
  video: { src: film(slug), audio: sound(slug), poster: `/stories/${slug}/thumbnail.jpg`, burnedInSubtitles: true },
  // The title is set on the thumbnail and repeated beside it, so it needs no alt text.
  thumbnail: { src: `/stories/${slug}/thumbnail.jpg`, alt: "" },
  portrait: { src: `/stories/${slug}/portrait.jpg`, alt: portraitAlt },
  still: { src: `/stories/${slug}/still.jpg`, position: "50% 25%", alt: stillAlt },
});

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
    video: { src: film("rama-and-the-squirrel"), audio: sound("rama-and-the-squirrel"), poster: "/stories/rama-and-the-squirrel/thumbnail.jpg", burnedInSubtitles: true },
    thumbnail: { src: "/stories/rama-and-the-squirrel/thumbnail.jpg", alt: "" },
    portrait: { src: "/stories/rama-and-the-squirrel/portrait.jpg", alt: "K. J. Sri, in a red sari, seated in a carved wooden chair" },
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
    video: { src: film("the-meaning-of-makara-sankranti"), audio: sound("the-meaning-of-makara-sankranti"), poster: "/stories/the-meaning-of-makara-sankranti/thumbnail.jpg", burnedInSubtitles: true },
    thumbnail: { src: "/stories/the-meaning-of-makara-sankranti/thumbnail.jpg", alt: "" },
    portrait: { src: "/stories/the-meaning-of-makara-sankranti/portrait.jpg", alt: "K. J. Sri, in a lilac sari, seated in a wooden chair" },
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
    subtitleLanguages: [L.en],
    duration: 550,
    description:
      "A centuries-old Prague legend of alchemy, human greed and the price of a pact with the devil.",
    storyContext: [
      "This is a film about the mysterious legend of Faust’s House, a centuries-old tale from Prague, Czech Republic, exploring alchemy, human greed and the consequences of making a pact with the devil.",
    ],
    themes: ["Alchemy", "Greed", "The devil", "Cities", "Houses"],
    storyType: ["Legend", "Story of Place"],
    transcript: LEGEND_OF_FAUSTS_HOUSE,
    culturalProtocol: {
      level: "attribution",
      notes: ["Please credit Honza Petřišče and LORE when you share or quote this story."],
      steward: "LORE",
    },
    video: { src: film("the-legend-of-fausts-house"), audio: sound("the-legend-of-fausts-house"), poster: "/stories/the-legend-of-fausts-house/thumbnail.jpg" },
    thumbnail: { src: "/stories/the-legend-of-fausts-house/thumbnail.jpg", alt: "" },
    portrait: { src: "/stories/the-legend-of-fausts-house/portrait.jpg", alt: "Honza Petřišče, in a flat cap and leather jacket, under the trees" },
    still: { src: "/stories/the-legend-of-fausts-house/still.jpg", position: "50% 18%", alt: "Honza Petřišče telling the story outdoors in Prague" },
    publicationDate: "2026-12-24",
  },
  {
    ...ARHUACO,
    id: "lore-0004",
    slug: "the-heart-of-the-world",
    title: "The Heart of the World",
    duration: 349,
    description:
      "Ancestral teachings from Colombia’s Sierra Nevada de Santa Marta on Mother Earth, and our shared duty to restore the balance that sustains life.",
    storyContext: [
      "An Arhuaco storyteller shares ancestral teachings from Colombia’s Sierra Nevada de Santa Marta, known as the Heart of the World. The testimony explores humanity’s connection to Mother Earth and our responsibility to restore the balance that sustains life.",
    ],
    lineage: ["It is a teaching passed down from one generation to the next, and shared here with all of humanity."],
    themes: ["Mother Earth", "Balance", "Mountains", "Sacred sites", "Responsibility"],
    storyType: ["Teaching Story", "Ancestral Story", "Story of Place"],
    transcript: HEART_OF_THE_WORLD,
    ...images("the-heart-of-the-world", "An Arhuaco storyteller in white, seated against a stone wall", "An Arhuaco storyteller seated outside a thatched house of stone and clay"),
    pullQuote: "When we protect the Heart of the World, we protect life itself.",
  },
  {
    ...ARHUACO,
    id: "lore-0005",
    slug: "the-day-the-earth-remembered",
    title: "The Day the Earth Remembered",
    duration: 212,
    description:
      "People forgot the Creator’s teachings and took from the Earth without giving back, until an elder reminded them that the Earth remembers.",
    storyContext: [
      "An Arhuaco story tells of people who forgot the Creator’s teachings and took from the Earth without giving back. As rivers and rains changed, an elder reminded them that the Earth remembers our actions, and that a different way of living remains possible.",
    ],
    themes: ["Mother Earth", "Balance", "Elders", "Consequences", "Rivers"],
    storyType: ["Teaching Story", "Ancestral Story"],
    transcript: DAY_THE_EARTH_REMEMBERED,
    ...images("the-day-the-earth-remembered", "An Arhuaco elder in a white woven cloak, under the trees", "Arhuaco elders seated together under the trees"),
    pullQuote: "The Earth has not lost its voice.",
  },
  {
    ...ARHUACO,
    id: "lore-0006",
    slug: "the-seed-that-carried-the-mountains-memory",
    title: "The Seed That Carried the Mountain’s Memory",
    duration: 263,
    description:
      "An elder places a seed beside a cup of coffee, and it becomes a promise that prosperity and care for the land must travel together.",
    storyContext: [
      "An Arhuaco account of ancestral land recovery tells of an elder who places a seed beside a cup of coffee. The seed becomes a promise to carry the mountain’s memory with every harvest, so prosperity and care for the land travel together.",
    ],
    themes: ["Land", "Harvest", "Coffee", "Elders", "Trade", "Mountains"],
    storyType: ["Ancestral Story", "Historical Memory", "Teaching Story"],
    transcript: SEED_MOUNTAINS_MEMORY,
    ...images("the-seed-that-carried-the-mountains-memory", "An Arhuaco storyteller in white, seated beneath a tree", "An Arhuaco storyteller seated among trees and boulders"),
    pullQuote: "A product is more than what the eye can see.",
  },
  {
    ...ARHUACO,
    id: "lore-0007",
    slug: "the-mountains-unseen-door",
    title: "The Mountain’s Unseen Door",
    duration: 167,
    description:
      "A traveler climbs a mountain to explore, and learns why sacred places must be approached with permission.",
    storyContext: [
      "An Arhuaco story tells of a traveler who climbs a mountain seeking to explore. An elder explains why sacred places must be approached with permission, and how the Mamos guide visitors. The traveler learns that the mountain’s unseen door opens with respect.",
    ],
    themes: ["Sacred sites", "Respect", "Mountains", "Travel", "Permission"],
    storyType: ["Sacred Story", "Story of Place", "Teaching Story"],
    transcript: MOUNTAINS_UNSEEN_DOOR,
    ...images("the-mountains-unseen-door", "An Arhuaco storyteller in white, seated against a tree trunk", "An Arhuaco storyteller seated on a dry mountainside"),
    pullQuote: "The mountain’s unseen door opens to those who arrive with respect.",
  },
  {
    ...CATHERINE,
    id: "lore-0008",
    slug: "inkwano",
    title: "Inkwano: The Story of Bride Price",
    duration: 188,
    description:
      "In a time of famine, three men go looking for food, and what happens at one in-law’s home gives rise to inkwano, the Rwandan bride price.",
    storyContext: [
      "An ancestral Rwandan story exploring the origins of inkwano (bride price), revealing the traditions, values, and family bonds that shaped Rwandan marriage customs.",
    ],
    lineage: ["Catherine Mukandamage tells the story as it was passed down by the ancestors."],
    themes: ["Marriage", "Family", "Famine", "Hospitality", "Origins"],
    storyType: ["Creation", "Ancestral Story", "Festival & Custom"],
    transcript: INKWANO,
    ...images("inkwano", "Catherine Mukandamage, in a yellow top and beaded necklace, seated in a woven chair", "Catherine Mukandamage seated outdoors among green trees"),
    pullQuote: "Before then, bride price did not exist.",
  },
  {
    ...CATHERINE,
    id: "lore-0009",
    slug: "urujangu-the-wild-mouse",
    title: "Urujangu: The Wild Mouse",
    duration: 112,
    description:
      "A house mouse boasts to Urujangu, the wild mouse of the fields, about the food it eats indoors, until they reach the house.",
    storyContext: [
      "This is a traditional Rwandan story about Urujangu, the wild mouse of the forest and mountains, and the house mouse that feeds on people’s food.",
      "Catherine Mukandamage tells it as parents tell it to children, to teach through an example.",
    ],
    themes: ["Greed", "Animals", "Children", "Family values", "Home"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: URUJANGU,
    ...images("urujangu-the-wild-mouse", "An illustration of two mice on a country path", "An illustration of the house mouse and Urujangu, the wild mouse"),
    pullQuote: "They should not be greedy or act recklessly.",
  },
  {
    ...CANCEL_1989,
    id: "lore-0010",
    slug: "the-three-wives-who-sang-a-man-back-to-life",
    title: "The Three Wives Who Sang a Man Back to Life",
    storyteller: "Elizabeth (Bana Chinondo)",
    storytellerBio:
      "Elizabeth, known as Bana Chinondo, told this song-story at Malole, in Zambia’s Northern Province, when Robert Cancel recorded storytellers there in 1989.",
    community: "Bemba-speaking people of northern Zambia",
    place: "Malole, Northern Province",
    coordinates: [31.3, -10.1],
    duration: 297,
    description:
      "Three wives go looking for a hunter who has not come home. One can gather, one can join, and one can give life.",
    storyContext: [
      "Three wives go looking for a hunter who has not come home. One can gather, one can join, and one can give life. A Bemba song-story about what is lost when one of them is cast aside.",
      "The wives’ names carry their gifts: Ntoole means “pick up”, Nunde means “join”, and Mweo means “life”. Each one sings her part to bring their husband back.",
    ],
    themes: ["Marriage", "Jealousy", "Song", "Life and death", "Family"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: THREE_WIVES,
    ...images(
      "the-three-wives-who-sang-a-man-back-to-life",
      "Elizabeth (Bana Chinondo) telling the story",
      "Elizabeth (Bana Chinondo) seated outdoors, telling the story",
    ),
    pullQuote: "Let me put back my husband’s life, yes, let me put it back.",
  },
  {
    ...CANCEL_1989,
    id: "lore-0011",
    slug: "the-hare-who-took-off-his-skin",
    title: "The Hare Who Took Off His Skin",
    storyteller: "Henry Chakobe",
    storytellerBio:
      "Henry Chakobe was the village headman at Ilondola, in Zambia’s Northern Province, when he told this story to Robert Cancel in 1989.",
    storytellerRole: "village headman",
    community: "Bemba-speaking people of northern Zambia",
    place: "Ilondola, Northern Province",
    coordinates: [32.05, -10.58],
    duration: 427,
    description:
      "In a time of famine, Kalulu the Hare finds a tree he cannot climb and a friend he can cheat.",
    storyContext: [
      "In a time of famine, Kalulu the Hare finds a tree he cannot climb and a friend he can cheat. His trick works again and again, until his friend begins to watch him. A Bemba trickster tale, told in 1989.",
      "Kalulu the Hare is the great trickster of Bemba stories. Henry Chakobe calls the tale a mulumbe, the Bemba word for a told story, and opens with a proverb: “The roan antelope is clever, but its burden is on its back.”",
    ],
    themes: ["Trickery", "Friendship", "Famine", "Animals", "Consequences"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: HARE_WHO_TOOK_OFF_HIS_SKIN,
    ...images("the-hare-who-took-off-his-skin", "Henry Chakobe telling the story", "Henry Chakobe seated outdoors, telling the story"),
    pullQuote: "If you deal cunningly with your friend, he will deal cunningly with you.",
  },
  {
    ...CANCEL_1989,
    id: "lore-0012",
    slug: "the-wife-who-fought-a-ghost",
    title: "The Wife Who Fought a Ghost",
    storyteller: "Luva Kombe",
    storytellerBio:
      "Luva Kombe told this story at Mkomba Village, in Zambia’s Luapula Province, when Robert Cancel recorded storytellers there in 1989.",
    community: "Bemba-speaking people of Luapula",
    place: "Mkomba Village, Luapula Province",
    coordinates: [28.95, -10.2],
    duration: 590,
    description:
      "A jealous young wife goes to the graveyard to fight the wife who died before her. Then the dead decide to answer.",
    storyContext: [
      "A jealous young wife is so sure of her husband’s unfaithfulness that she goes to the graveyard to fight the wife who died before her. Then the dead decide to answer.",
      "Told in 1989. The camera missed the opening moments, so the film begins after the story has started.",
    ],
    themes: ["Jealousy", "Marriage", "Ancestors", "Song", "Community"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: WIFE_WHO_FOUGHT_A_GHOST,
    ...images("the-wife-who-fought-a-ghost", "Luva Kombe telling the story", "Luva Kombe seated outdoors, telling the story"),
    pullQuote: "I died long ago, yet you follow me.",
  },
  {
    ...CANCEL_1989,
    id: "lore-0013",
    slug: "the-world-is-cruel",
    title: "The World Is Cruel",
    storyteller: "Paolo Kaoma",
    storytellerBio:
      "Paolo Kaoma told this story at Mbereshi, in Zambia’s Luapula Province, when Robert Cancel recorded storytellers there in 1989.",
    community: "Bemba-speaking people of Luapula",
    place: "Mbereshi, Luapula Province",
    coordinates: [28.73, -9.73],
    duration: 426,
    description:
      "A child is warned before his birth to stay silent, so that he may see how cruel the world is.",
    storyContext: [
      "A child is warned before his birth to stay silent, so that he may see how cruel the world is. He holds his tongue through theft and blame, until his mother’s life depends on a single word.",
      "Paolo Kaoma tells it to explain a saying: “We Bemba-speaking people often say, ‘The world is cruel.’ Many do not know what we mean when we say it.”",
    ],
    themes: ["Silence", "Injustice", "Childhood", "Proverbs", "Family"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: THE_WORLD_IS_CRUEL,
    ...images("the-world-is-cruel", "Paolo Kaoma telling the story", "Paolo Kaoma seated outdoors, telling the story"),
    pullQuote: "Truly, I was told that the world is cruel.",
  },
  {
    ...CANCEL_1989,
    id: "lore-0014",
    slug: "the-lion-who-pounded-bark-cloth",
    title: "The Lion Who Pounded Bark Cloth",
    storyteller: "Stanley Kalumba",
    storytellerBio:
      "Stanley Kalumba told this Tabwa story at Kaputa, in northern Zambia, when Robert Cancel recorded storytellers there in 1989.",
    community: "Tabwa people of northern Zambia",
    place: "Kaputa, Northern Province",
    coordinates: [29.67, -8.47],
    duration: 398,
    description:
      "A stranger frightens the mighty lion into making him a fine bark cloth, and Kalulu the Hare needs someone else to be wearing it.",
    storyContext: [
      "A stranger frightens the mighty lion into making him a fine bark cloth. When the lion calls every animal together to find him, Kalulu the Hare needs someone else to be wearing it. A Tabwa trickster tale, told in 1989.",
    ],
    themes: ["Trickery", "Power", "Animals", "Pride", "Clothing"],
    storyType: ["Folktale"],
    transcript: LION_WHO_POUNDED_BARK_CLOTH,
    ...images("the-lion-who-pounded-bark-cloth", "Stanley Kalumba telling the story", "Stanley Kalumba seated outdoors, telling the story"),
    pullQuote: "A slave dies with his words in his mouth.",
  },
  {
    id: "lore-0015",
    slug: "the-widow-who-could-not-say-his-name",
    title: "The Widow Who Could Not Say His Name",
    storyteller: "Musamoni Panigrahi",
    storytellerBio:
      "Musamoni Panigrahi, who has since passed away, told stories in Baleswari, the northern dialect of Odia, in Odisha, India. Subhashish Panigrahi filmed her telling this one in 2014.",
    community: "Odia families of northern Odisha",
    place: "Odisha",
    country: "India",
    region: "Asia",
    coordinates: [86.93, 21.49],
    language: L.or,
    subtitleLanguages: [L.en],
    duration: 173,
    description:
      "Forbidden by custom to speak her husband’s name, a widow turns to a riddle to tell the magistrate who he was.",
    storyContext: [
      "When her husband dies, a widow finds herself with a child to raise and land taken from her. Forbidden by custom to speak her husband’s name, she turns to a riddle to tell the magistrate who he was.",
      "Her riddle, “four multiplied by fourteen, and four more”, makes sixty, and her husband’s name, Sathia, means sixty.",
    ],
    themes: ["Widowhood", "Riddles", "Names", "Land", "Justice"],
    storyType: ["Folktale", "Historical Memory"],
    transcript: WIDOW_WHO_COULD_NOT_SAY_HIS_NAME,
    culturalProtocol: {
      level: "open",
      summary:
        "This recording is shared under an open licence: you may watch, share and adapt it, as long as you credit the storyteller and the filmmaker, and share what you make under the same licence.",
      notes: [],
    },
    source: {
      credit: "Filmed by Subhashish Panigrahi, 20 January 2014",
      publication: {
        title: "Oral history of Odisha – Storytelling (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:Oral_history_of_Odisha_-_Storytelling.webm",
      },
      license: {
        name: "Creative Commons Attribution-ShareAlike 3.0 Unported",
        url: "https://creativecommons.org/licenses/by-sa/3.0/",
      },
      changes:
        "Adapted by LORE: English subtitles adapted from the Odia and English timed-text tracks, titles added, audio level adjusted.",
    },
    ...images("the-widow-who-could-not-say-his-name", "Musamoni Panigrahi telling the story", "Musamoni Panigrahi telling the story"),
    pullQuote: "That is what my husband was called.",
    publicationDate: "2026-12-25",
  },
  {
    id: "lore-0016",
    slug: "yeyemoolu-the-queen-who-became-a-well",
    title: "Yeyemoolu, the Queen Who Became a Well",
    storyteller: "Ademola Ayomide",
    storytellerBio:
      "Ademola Ayomide is a storyteller and stage actress from Lagos, in Nigeria. This telling was recorded before an audience in 2025, for the Yoruba Wikimedians User Group.",
    storytellerRole: "storyteller and stage actress",
    community: "Yoruba people",
    place: "Lagos",
    country: "Nigeria",
    region: "Africa",
    coordinates: [3.38, 6.52],
    language: L.yo,
    subtitleLanguages: [L.en],
    duration: 543,
    description:
      "Yeyemoolu, the first queen of the Ooni of Ife, supports her husband with devotion, until that devotion is met with betrayal.",
    storyContext: [
      "Yeyemoolu, the first queen of the Ooni of Ife, supports her husband with devotion. Yet when that devotion is met with betrayal, she becomes a sacred well, her legacy enduring in Ile-Ife.",
      "Ademola Ayomide plays out the voices of the story, then tells what it means: the well is still in the palace of the Ooni of Ife, and people say that when they draw water from it and pray, their prayers are answered.",
      "The English subtitles are a machine-assisted translation that a Yoruba speaker has not yet reviewed, and they mark the passages they could not translate.",
    ],
    themes: ["Devotion", "Betrayal", "Children", "Marriage", "Sacred sites", "Water"],
    storyType: ["Legend", "Sacred Story", "Story of Place"],
    transcript: YEYEMOOLU,
    culturalProtocol: {
      level: "open",
      summary:
        "This recording is shared under an open licence: you may watch, share and adapt it, as long as you credit the storyteller and the filmmakers, and share what you make under the same licence.",
      notes: [],
    },
    source: {
      credit: "Directed and produced by Tunde Oladimeji for the Yoruba Wikimedians User Group, 22 April 2025",
      publication: { title: "Itan Yeyemoolu ti Ile-Ife (Yoruba Wikimedians User Group, Wikimedia Commons)" },
      license: {
        name: "Creative Commons Attribution-ShareAlike 4.0 International",
        url: "https://creativecommons.org/licenses/by-sa/4.0/",
      },
      changes:
        "English subtitles: machine-assisted translation, review by a Yoruba speaker pending. Adapted by LORE: edited introduction, subtitles, titles and sound levels.",
    },
    ...images(
      "yeyemoolu-the-queen-who-became-a-well",
      "Ademola Ayomide telling the story",
      "Ademola Ayomide telling the story before an audience",
    ),
    pullQuote: "I want to become something that will be of use to everyone.",
    publicationDate: "2026-12-25",
  },
  {
    id: "lore-0017",
    slug: "hayna-and-the-ghoul",
    title: "Hayna and the Ghoul",
    storyteller: "Ibtissam El Jaouhari",
    storytellerBio:
      "Ibtissam El Jaouhari tells folktales from Morocco in Moroccan Arabic. This telling was recorded in May 2023 and shared on Wikimedia Commons.",
    storytellerRole: "storyteller",
    community: "Moroccan storytellers",
    place: "Morocco",
    country: "Morocco",
    region: "Africa",
    coordinates: [-6.85, 33.97],
    language: L.ary,
    subtitleLanguages: [L.en],
    duration: 924,
    description:
      "When Hayna is taken by a ghoul, her beloved sets out to find her. A tale of devotion, cunning, transformation and escape, told in the rich tradition of Moroccan folklore.",
    storyContext: [
      "When Hayna is taken by a ghoul, her beloved sets out to find her. A tale of devotion, cunning, transformation and escape, told in the rich tradition of Moroccan folklore.",
      "Before the story begins, Ibtissam El Jaouhari explains what such tales meant: until the 1960s and 1970s, families gathered at night to hear grandmothers and mothers tell them, and the tales kept words and proverbs that have vanished from everyday speech.",
      "The film's pictures are AI-assisted illustrations, not documentary images. The English subtitles are awaiting review by a Darija speaker.",
    ],
    themes: ["Devotion", "Cunning", "Transformation", "Escape", "Ghouls", "Marriage"],
    storyType: ["Folktale", "Wonder Tale"],
    transcript: HAYNA,
    culturalProtocol: {
      level: "open",
      summary: SHARE_ALIKE_SUMMARY,
      notes: [],
    },
    source: {
      credit: "Recording credited to Ibtissam El Jaouhari, 30 May 2023",
      publication: { title: "Hayna and the Ghoul (1).ogg (Wikimedia Commons)" },
      license: BY_SA_4,
      changes:
        "Adapted by LORE: English subtitles, AI-assisted illustrations and sound levels. The translation is awaiting review by a Darija speaker.",
    },
    ...images(
      "hayna-and-the-ghoul",
      "An illustration of a Moroccan family gathered on cushions in a lamplit room",
      "An illustration of girls carrying bundles of firewood along a hill path at sunset",
    ),
    pullQuote: "My tale has gone down this river, and I remain with you, good people.",
    publicationDate: "2026-12-27",
  },
  {
    id: "lore-0018",
    slug: "kurunmi-the-warlord-who-would-not-bend",
    title: "Kurunmi, the Warlord Who Would Not Bend",
    storyteller: "Esuola Adeyemi Olubanjo",
    storytellerBio:
      "Esuola Adeyemi Olubanjo is a local chief of Ìjàyè, in Oyo State, Nigeria, and tells the history of Kurunmi as his descendants keep it. He was interviewed in Ìjàyè in November 2024.",
    storytellerRole: "local chief of Ìjàyè",
    community: "Yoruba people of Ìjàyè",
    place: "Ìjàyè, Oyo State",
    country: "Nigeria",
    region: "Africa",
    coordinates: [3.87, 7.6],
    language: L.yo,
    subtitleLanguages: [L.en],
    duration: 599,
    description:
      "In nineteenth-century Yorubaland, the warrior Kurunmi defies a change in royal tradition. A struggle for power and honor divides his people, and the once-formidable town of Ìjàyè falls.",
    storyContext: [
      "In nineteenth-century Yorubaland, the warrior Kurunmi defies a change in royal tradition. A struggle for power and honor divides his people, and the once-formidable town of Ìjàyè falls.",
      "Esuola Adeyemi Olubanjo tells it as family history: how Kurunmi's descendants changed their names to survive, and why so many people still regard Ìjàyè as their home.",
      "This is a shortened edit of the interview. The English translation is awaiting review, and the subtitles mark the passages they could not make out.",
    ],
    themes: ["Power", "Honor", "War", "Tradition", "Kingship", "Family history"],
    storyType: ["History", "Legend", "Story of Place"],
    transcript: KURUNMI,
    culturalProtocol: {
      level: "open",
      summary: SHARE_ALIKE_SUMMARY,
      notes: [],
    },
    source: {
      credit: "Interview recorded in Ìjàyè, 10 November 2024. Produced and directed by Tunde Oladimeji for the Yoruba Wikimedians User Group",
      publication: { title: "Are Kunrunmi.webm (Wikimedia Commons)" },
      license: BY_SA_4,
      changes:
        "Adapted by LORE: shortened edit, English subtitles, titles and sound levels. The English translation and the clearance of the soundtrack are awaiting review.",
    },
    ...images(
      "kurunmi-the-warlord-who-would-not-bend",
      "Esuola Adeyemi Olubanjo in a blue cap and patterned robe",
      "Esuola Adeyemi Olubanjo seated before a weathered wall",
    ),
    pullQuote: "You cannot serve the father and then serve the son.",
    publicationDate: "2026-12-27",
  },
  {
    id: "lore-0019",
    slug: "the-fairies-of-the-apuan-alps",
    title: "The Fairies of the Apuan Alps",
    storyteller: "Antonia Cerboncini",
    storytellerBio:
      "Antonia Cerboncini is a former schoolteacher in Forno, a village in the mountains above Massa, in Tuscany. She was interviewed at home in May 2010 for the Museo Italiano dell'Immaginario Folklorico.",
    storytellerRole: "former schoolteacher",
    community: "Forno, in the Apuan Alps",
    place: "Forno, Massa, Tuscany",
    country: "Italy",
    region: "Europe",
    coordinates: [10.18, 44.08],
    language: L.it,
    subtitleLanguages: [L.en],
    duration: 218,
    description:
      "In the Apuan Alps, shimmering stones and moonlit caves inspired tales of fairies. Antonia recalls the gifts of their enchanted cloth, and how human greed drove them away forever.",
    storyContext: [
      "In the Apuan Alps, shimmering stones and moonlit caves inspired tales of fairies. Antonia recalls the gifts of their enchanted cloth, and how human greed drove them away forever.",
      "In Forno's tradition, she explains, the fairies were not the usual sort: they were ordinary women who grew tired of men and went away to live in the onyx quarry.",
      "The opening words are by the interviewer, Walter Fiani. The English subtitles are machine-assisted and awaiting review by an Italian speaker.",
    ],
    themes: ["Fairies", "Greed", "Gifts", "Mountains", "Moonlight"],
    storyType: ["Legend", "Story of Place", "Memory"],
    transcript: FAIRIES,
    culturalProtocol: {
      level: "open",
      summary: SHARE_ALIKE_SUMMARY,
      notes: [],
    },
    source: {
      credit: "Interview recorded 9 May 2010 by Umbertobertolini, Museo Italiano dell'Immaginario Folklorico",
      publication: { title: "Wikimedia Commons" },
      license: BY_SA_4,
      changes:
        "Adapted by LORE: titles, English subtitles and sound levels; the interview footage is kept in full. Subtitles machine-assisted, review by an Italian speaker pending.",
    },
    ...images(
      "the-fairies-of-the-apuan-alps",
      "Antonia Cerboncini at home, in glasses and a brown jacket",
      "Antonia Cerboncini seated in her sitting room",
    ),
    pullQuote: "They said the moon whitened it, making the cloth even more beautiful.",
    publicationDate: "2026-12-27",
  },
  {
    id: "lore-0020",
    slug: "la-tunda",
    title: "La Tunda",
    storyteller: "Telmo Santiago Angulo Caicedo",
    storytellerBio:
      "Telmo Santiago Angulo Caicedo, known as Telmo el Decimero, is a poet from Tumaco, on Colombia's Pacific coast, who tells stories in décima verse. He was 28 when this was recorded in 2020 for Relatos Libres del Pacífico.",
    storytellerRole: "décima poet",
    community: "Afro-Colombian communities of the Pacific coast",
    place: "Tumaco, Nariño",
    country: "Colombia",
    region: "South America",
    coordinates: [-78.79, 1.8],
    language: L.es,
    subtitleLanguages: [L.en],
    duration: 280,
    description:
      "In the mangroves of Colombia's Pacific coast, a shapeshifting spirit guards the forest and lures the unruly away in a familiar form. Telmo recounts her legend in décima cimarrona verse.",
    storyContext: [
      "In the mangroves of Colombia's Pacific coast, a shapeshifting spirit guards the forest and lures the unruly away in a familiar form. Telmo recounts her legend in décima cimarrona verse.",
      "La Tunda punishes rude children and womanising men, but she is also a guardian of the forest. Telmo first speaks of oral literature on the Pacific coast, then gives his own version in verse.",
      "The film's pictures are AI-assisted illustrations. The English subtitles are machine-assisted and awaiting review.",
    ],
    themes: ["Spirits", "Shapeshifting", "Mangroves", "Children", "Warnings", "Verse"],
    storyType: ["Legend", "Poem", "Cautionary Tale"],
    transcript: LA_TUNDA,
    culturalProtocol: {
      level: "open",
      summary: SHARE_ALIKE_SUMMARY,
      notes: [],
    },
    source: {
      credit: "Relatos Libres del Pacífico, 2020. Audio by Vlahebo, with support from Cultura Viva, Nariño",
      publication: { title: "Wikimedia Commons" },
      license: BY_SA_4,
      changes:
        "Adapted by LORE: English subtitles (machine-assisted, review pending), titles and AI-assisted illustrations.",
    },
    ...images(
      "la-tunda",
      "An illustration of a shadowy figure among mangrove roots",
      "An illustration of stilt houses over the water at sunset",
    ),
    pullQuote: "La Tunda is a spirit, respected and renowned.",
    publicationDate: "2026-12-27",
  },
  {
    id: "lore-0021",
    slug: "la-mona-del-tigre",
    title: "La Mona del Tigre",
    storyteller: "Helmer Hernández Rosales",
    storytellerBio:
      "Helmer Hernández Rosales is a teacher and a lover of literature in Tumaco, on Colombia's Pacific coast. This was recorded in 2021 for Relatos Libres del Pacífico.",
    storytellerRole: "teacher",
    community: "Afro-Colombian communities of the Pacific coast",
    place: "Tumaco, Nariño",
    country: "Colombia",
    region: "South America",
    coordinates: [-78.76, 1.82],
    language: L.es,
    subtitleLanguages: [L.en],
    duration: 289,
    description:
      "In Tumaco, a mysterious blonde woman appears by the roadside after dark, asking drivers for a ride. The men who stop for her discover that her destination is the local cemetery.",
    storyContext: [
      "In Tumaco, a mysterious blonde woman appears by the roadside after dark, asking drivers for a ride. The men who stop for her discover that her destination is the local cemetery. A legend from Colombia's Pacific coast.",
      "She was called La Mona because she was blonde, and del Tigre after El Tigre, the place at the entrance to Tumaco where she appeared most often.",
      "This is an excerpt: the programme's introduction and closing are left out. The film's pictures are AI-assisted illustrations, and the English captions are awaiting review by a fluent speaker.",
    ],
    themes: ["Ghosts", "Roads", "Night", "Warnings", "Cemeteries"],
    storyType: ["Legend", "Urban Legend", "Cautionary Tale"],
    transcript: LA_MONA,
    culturalProtocol: {
      level: "open",
      summary: SHARE_ALIKE_SUMMARY,
      notes: [],
    },
    source: {
      credit: "Relatos Libres del Pacífico, 2021. Research, recording, editing and music by Vladimir Hernández Botina, with support from Cultura Viva, Nariño",
      publication: { title: "Wikimedia Commons" },
      license: BY_SA_4,
      changes:
        "LORE excerpt: the programme introduction and closing funding credit are omitted. English captions cross-checked against Spanish speech recognition, fluent review pending. AI-assisted illustrations.",
    },
    ...images(
      "la-mona-del-tigre",
      "An illustration of a blonde woman at a rainy roadside at night, waving down a taxi",
      "An illustration of a cemetery at night, with a taxi passing on the road",
    ),
    pullQuote: "For every situation, every event, there is a story to tell, real or imagined.",
    publicationDate: "2026-12-27",
  },
  {
    id: "lore-0022",
    slug: "the-tale-of-kukufia",
    title: "The Tale of Kukufia",
    storyteller: "Abia Bai",
    storytellerBio:
      "Abia Bai is from Rouku, a village in the Western Province of Papua New Guinea, and tells this story in Komnzo. It was recorded and translated by the linguist Christian Döhler in September 2010.",
    storytellerRole: "storyteller",
    community: "Komnzo speakers of Rouku",
    place: "Rouku, Western Province",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [141.6, -8.7],
    language: L.tci,
    subtitleLanguages: [L.en],
    duration: 403,
    description:
      "A man named Kukufia takes two children fishing. When he harms the boy, their father must find out what happened and confront him. A traditional story from Rouku village.",
    storyContext: [
      "A man named Kukufia takes two children fishing. When he harms the boy, their father must find out what happened and confront him. A traditional story from Rouku village.",
      "The places in the story, such as Masu, Mnzärfr and Zöfäthak, are named in Komnzo as the storyteller gives them.",
      "The film's pictures are AI-assisted illustrations. The English follows Christian Döhler's translation.",
    ],
    themes: ["Children", "Fishing", "Justice", "Transformation", "Rivers"],
    storyType: ["Folktale", "Traditional Story"],
    transcript: KUKUFIA,
    culturalProtocol: {
      level: "attribution",
      summary:
        "This recording is shared under a noncommercial licence: you may watch, share and adapt it for noncommercial purposes, as long as you credit the storyteller and the researcher. It may not be used commercially.",
      notes: [],
    },
    source: {
      credit: "Recorded and translated by Christian Döhler, 5 September 2010",
      publication: {
        title: "Komnzo text corpus (2024), doi:10.5281/zenodo.11440671; original recording doi:10.5281/zenodo.11189889",
        url: "https://doi.org/10.5281/zenodo.11440671",
      },
      license: {
        name: "Creative Commons Attribution-NonCommercial 4.0 International",
        url: "https://creativecommons.org/licenses/by-nc/4.0/",
      },
      changes: "Adapted by LORE: English subtitles from the corpus translation, titles and AI-assisted illustrations. Noncommercial use only.",
    },
    ...images(
      "the-tale-of-kukufia",
      "An illustration of a dugout canoe on a quiet river",
      "An illustration of a river winding through grassland and palms",
    ),
    pullQuote: "He came up and shouted out his name: Kukufia!",
    publicationDate: "2026-12-27",
  },
  {
    ...MULTI_CAST,
    id: "lore-0023",
    slug: "the-chicken-and-the-swamphen",
    title: "The Chicken and the Swamphen",
    storyteller: "Archive speaker NF02",
    storytellerBio:
      "A speaker of Nafsan from Efate, in Vanuatu, recorded in 1998. The archive identifies the storyteller only by the code NF02.",
    community: "Nafsan (South Efate) speakers",
    place: "Efate",
    country: "Vanuatu",
    region: "Oceania",
    coordinates: [168.33, -17.74],
    language: L.erk,
    duration: 172,
    description:
      "Two birds go swimming together. When one takes the other's comb, the forest and the village become their worlds.",
    storyContext: [
      "Two birds go swimming together. When one takes the other's comb, the forest and the village become their worlds.",
      "It explains why the chicken stays around the house, and why the swamphen hides in the bush.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Animals", "Theft", "Shame", "Friendship", "Origins"],
    storyType: ["Animal Tale", "Origin Story"],
    transcript: CHICKEN,
    source: {
      credit: "Recorded by Nick Thieberger; corpus by Nick Thieberger and Timothy Brickell, 1998",
      publication: {
        title: "Multi-CAST Nafsan, text mc_nafsan_taapes (audio doi:10.48564/unibafd-jq8x6-d8p78)",
        url: "https://doi.org/10.48564/unibafd-jq8x6-d8p78",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "the-chicken-and-the-swamphen",
      "An illustration of a red-brown chicken outside a thatched hut",
      "An illustration of a chicken and a blue swamphen at the edge of the sea",
    ),
    pullQuote: "Today the chicken stays around the house because it stole the swamphen’s comb.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0024",
    slug: "the-man-who-became-a-bird",
    title: "The Man Who Became a Bird",
    storyteller: "Archive speaker JG01",
    storytellerBio:
      "A speaker of Jinghpaw from Kachin State, in Myanmar, recorded in 2017. The archive identifies the storyteller only by the code JG01.",
    community: "Jinghpaw (Kachin) people",
    place: "Kachin State",
    country: "Myanmar",
    region: "Asia",
    coordinates: [97.4, 25.38],
    language: L.kac,
    duration: 249,
    description:
      "Two travelers spend the night in an abandoned village. When morning comes, one encounters a spirit and undergoes a mysterious transformation.",
    storyContext: [
      "Two travelers spend the night in an abandoned village. When morning comes, one encounters a spirit and undergoes a mysterious transformation.",
      "The bird is called a mad eagle here, following the archive's English.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Spirits", "Journeys", "Transformation", "Birds", "Graves"],
    storyType: ["Folktale", "Origin Story"],
    transcript: BIRD,
    source: {
      credit: "Recorded by Keita Kurabe, 2017",
      publication: {
        title: "Multi-CAST Jinghpaw, text mc_jinghpaw_galang (audio doi:10.48564/unibafd-jav5f-paa07)",
        url: "https://doi.org/10.48564/unibafd-jav5f-paa07",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "the-man-who-became-a-bird",
      "An illustration of two travelers walking a forest path",
      "An illustration of a ruined stilt house in the forest",
    ),
    pullQuote: "You sleep where you wish, and so will I.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0025",
    slug: "the-cape-of-tears",
    title: "The Cape of Tears",
    storyteller: "Archive speaker SB03",
    storytellerBio:
      "A speaker of Sumbawa (Samawa) from the island of Sumbawa, in Indonesia, recorded in 1997. The archive identifies the storyteller only by the code SB03.",
    community: "Samawa people of Sumbawa",
    place: "Sumbawa",
    country: "Indonesia",
    region: "Asia",
    coordinates: [117.42, -8.49],
    language: L.smw,
    duration: 428,
    description:
      "In this Sumbawa legend, a princess is healed by a stranger, but her father breaks a promise. A story of love, pride and the origin of a cape.",
    storyContext: [
      "In this Sumbawa legend, a princess is healed by a stranger, but her father breaks a promise. A story of love, pride and the origin of a cape.",
      "The cape is Tanjung Menangis, the Weeping Cape. Part of the verse the stranger recites is untranslated in the archive.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Promises", "Love", "Pride", "Healing", "The sea"],
    storyType: ["Legend", "Story of Place", "Origin Story"],
    transcript: CAPE,
    source: {
      credit: "Recorded by Asako Shiohara, 1997",
      publication: {
        title: "Multi-CAST Sumbawa, text mc_sumbawa_menangis (audio doi:10.48564/unibafd-p63kx-vzd97)",
        url: "https://doi.org/10.48564/unibafd-p63kx-vzd97",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "the-cape-of-tears",
      "An illustration of a woman on the shore watching a sailing boat leave",
      "An illustration of a bay below green mountains, with a village on the shore",
    ),
    pullQuote: "I hear your voice, my younger sister, at the tip of Tanjung Menangis.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0026",
    slug: "the-cassowary-and-the-dog",
    title: "The Cassowary and the Dog",
    storyteller: "Archive speaker KL01",
    storytellerBio:
      "A speaker of Kalamang from the Karas Islands, in West Papua, Indonesia, recorded in 2018 with an audience listening in. The archive identifies the storyteller only by the code KL01.",
    community: "Kalamang speakers of the Karas Islands",
    place: "Karas Islands",
    country: "Indonesia",
    region: "Asia",
    coordinates: [132.75, -3.55],
    language: L.kgv,
    duration: 307,
    description:
      "A dog chases a cassowary from the forest into the sea. Their journey becomes a legend of the islands, shoals and stones of Karas.",
    storyContext: [
      "A dog chases a cassowary from the forest into the sea. Their journey becomes a legend of the islands, shoals and stones of Karas.",
      "The audience's voices are kept in the subtitles, and the storyteller ends with why the Buruwai people still keep away from that island.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Animals", "Islands", "The sea", "Taboo", "Landscape"],
    storyType: ["Legend", "Story of Place", "Origin Story"],
    transcript: CASSOWARY,
    source: {
      credit: "Recorded by Eline Visser, 2018",
      publication: {
        title: "Multi-CAST Kalamang, text mc_kalamang_kasuari (audio doi:10.48564/unibafd-z9wt8-jwd54)",
        url: "https://doi.org/10.48564/unibafd-z9wt8-jwd54",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "the-cassowary-and-the-dog",
      "An illustration of a dog on a rocky shore looking out to sea",
      "An illustration of forested islands in a turquoise sea",
    ),
    pullQuote: "The two had become stone.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0027",
    slug: "the-shepherd-and-bazhuk",
    title: "The Shepherd and Bazhuk",
    storyteller: "Archive speaker SD02",
    storytellerBio:
      "A speaker of Sanzhi Dargwa from Daghestan, in the Russian Caucasus, recorded in 2013. The archive identifies the storyteller only by the code SD02.",
    community: "Sanzhi Dargwa speakers",
    place: "Daghestan",
    country: "Russia",
    region: "Europe",
    coordinates: [47.7, 42.15],
    language: L.dar,
    duration: 301,
    description:
      "A young shepherd is warned not to look at a certain grove of apple trees. His curiosity brings him face to face with Bazhuk.",
    storyContext: [
      "A young shepherd is warned not to look at a certain grove of apple trees. His curiosity brings him face to face with Bazhuk.",
      "Bazhuk is a kind of witch. The boy escapes her by trickery, calling out from one hiding place after another.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Curiosity", "Witches", "Trickery", "Warnings", "Children"],
    storyType: ["Folktale", "Wonder Tale"],
    transcript: SHEPHERD,
    source: {
      credit: "Recorded by Diana Forker and Nils Norman Schiborr, 2013; translated by Diana Forker with Gadzhimurad Gadzhimuradov",
      publication: {
        title: "Multi-CAST Sanzhi Dargwa (audio doi:10.48564/unibafd-fahwc-1ha62)",
        url: "https://doi.org/10.48564/unibafd-fahwc-1ha62",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "the-shepherd-and-bazhuk",
      "An illustration of an apple tree heavy with red fruit",
      "An illustration of sheep grazing below apple trees in a mountain valley",
    ),
    pullQuote: "Whatever happens, don’t look at them!",
  },
  {
    ...MULTI_CAST,
    id: "lore-0028",
    slug: "when-the-moon-was-born",
    title: "When the Moon Was Born",
    storyteller: "Archive speaker BR01",
    storytellerBio:
      "A speaker of Bora from the Amazon borderlands of Colombia and Peru, recorded in 2005. The archive identifies the storyteller only by the code BR01.",
    community: "Bora people",
    place: "Colombian and Peruvian Amazon",
    country: "Peru",
    region: "South America",
    coordinates: [-72.0, -2.6],
    language: L.boa,
    duration: 370,
    description:
      "In the opening episode of a Bora creation narrative, a secret is revealed, a young man leaves his family, and the moon of the night comes into being.",
    storyContext: [
      "In the opening episode of a Bora creation narrative, a secret is revealed, a young man leaves his family, and the moon of the night comes into being.",
      "This is an excerpt: the story continues beyond this self-contained opening episode. It touches on mature themes, including incest.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Creation", "The moon", "Family", "Shame", "Transformation"],
    storyType: ["Creation Story", "Origin Story", "Myth"],
    transcript: MOON,
    source: {
      credit: "Recorded and annotated by Frank Seifart, 2005; transcribed and translated with Clever Panduro. Corpus by Frank Seifart and Tai Hong",
      publication: {
        title: "Multi-CAST Bora, text mc_bora_ajyuwa, excerpt 00:13.45–05:39.25 (audio doi:10.48564/unibafd-zcyz8-x7f04)",
        url: "https://doi.org/10.48564/unibafd-zcyz8-x7f04",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "when-the-moon-was-born",
      "An illustration of a figure lying in a hammock in a dark thatched house",
      "An illustration of rainforest and a misty river at dusk",
    ),
    pullQuote: "And he left, turning into what would become the moon of the night.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0029",
    slug: "the-mango-and-the-giant",
    title: "The Mango and the Giant",
    storyteller: "Archive speaker TP02",
    storytellerBio:
      "A speaker of Teop from Bougainville Island, in Papua New Guinea, recorded in 2004. The archive identifies the storyteller only by the code TP02.",
    community: "Teop speakers of Bougainville",
    place: "Bougainville Island",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [155.2, -5.6],
    language: L.tio,
    duration: 459,
    description:
      "A woman follows a rolling mango into a giant's cave. Years pass, until she finds a way to return home with her son.",
    storyContext: [
      "A woman follows a rolling mango into a giant's cave. Years pass, until she finds a way to return home with her son.",
      "The words that open and shut the cave door are kept in Teop, and the boy's bird-call song names his home and the giant.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Giants", "Mothers and sons", "Escape", "Homecoming", "Cunning"],
    storyType: ["Folktale", "Wonder Tale"],
    transcript: MANGO,
    source: {
      credit: "Recording project by Ulrike Mosel and Enoch Horai Magum, 2004; annotations by Ulrike Mosel and Stefan Schnell",
      publication: {
        title: "Multi-CAST Teop, text mc_teop_mat (audio doi:10.48564/unibafd-03n2z-bm579)",
        url: "https://doi.org/10.48564/unibafd-03n2z-bm579",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "the-mango-and-the-giant",
      "An illustration of a mother and child at the mouth of a cave",
      "An illustration of a mother and son walking home toward a village by the water",
    ),
    pullQuote: "Roll, mango, roll, mango, roll, mango.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0030",
    slug: "after-labuyu",
    title: "After Labuyu",
    storyteller: "Archive speaker AR01",
    storytellerBio:
      "A woman who speaks Arta, from Quirino Province on Luzon, in the Philippines, recorded in 2018. The archive identifies her only by the code AR01.",
    community: "Arta people of Quirino",
    place: "Nagtipunan, Quirino, Luzon",
    country: "Philippines",
    region: "Asia",
    coordinates: [121.6, 16.2],
    language: L.atz,
    duration: 398,
    description:
      "A woman remembers the typhoon they call Labuyu. In her own words: shelter, lost crops, wet rice and the difficult days that followed.",
    storyContext: [
      "A woman remembers the typhoon they call Labuyu. In her own words: shelter, lost crops, wet rice and the difficult days that followed.",
      "This is a personal account rather than a traditional tale, with the interviewer's questions and the unclear passages kept.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Storms", "Survival", "Neighbors", "Food", "Memory"],
    storyType: ["Personal Account", "Memory"],
    transcript: LABUYU,
    source: {
      credit: "Recorded, transcribed and translated by Yukinori Kimoto, 2018",
      publication: {
        title: "Multi-CAST Arta, text mc_arta_typhoon (audio doi:10.48564/unibafd-c0jd0-7qt52)",
        url: "https://doi.org/10.48564/unibafd-c0jd0-7qt52",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "after-labuyu",
      "An illustration of a hut and a bowl of wet rice below the mountains",
      "An illustration of a muddy road through the hills after a storm",
    ),
    pullQuote: "We are grateful: even though the road was destroyed, God did not forsake us.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0031",
    slug: "the-silver-belt",
    title: "The Silver Belt",
    storyteller: "Archive speaker TS01",
    storytellerBio:
      "A speaker of Tabasaran from Dagestan, in the North Caucasus, recorded in 2010 with an audience responding. The archive identifies the storyteller only by the code TS01.",
    community: "Tabasaran people of Dagestan",
    place: "Dagestan, North Caucasus",
    country: "Russia",
    region: "Europe",
    coordinates: [48.1, 41.95],
    language: L.tab,
    duration: 391,
    description:
      "In two villages, a stolen silver belt threatens a friendship. A trusted guard must choose how to restore what has been taken.",
    storyContext: [
      "In two villages, a stolen silver belt threatens a friendship. A trusted guard must choose how to restore what has been taken.",
      "The story is set between the villages of Mezhgul and Qaratsan, and the audience's responses are kept in the subtitles.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Friendship", "Theft", "Justice", "Honor", "Villages"],
    storyType: ["Traditional Story", "Moral Tale"],
    transcript: SILVER_BELT,
    source: {
      credit: "Recorded by Natalia Bogomolova with Dmitry Ganenkov, 2010; translated by Natalia Bogomolova. Corpus by Bogomolova, Ganenkov and Nils Norman Schiborr",
      publication: {
        title: "Multi-CAST Tabasaran, text mc_tabasaran_belt (audio doi:10.48564/unibafd-vqjky-k8g84)",
        url: "https://doi.org/10.48564/unibafd-vqjky-k8g84",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "the-silver-belt",
      "An illustration of two men and an ox outside a stone house in the mountains",
      "An illustration of a stone village on a mountainside",
    ),
    pullQuote: "Nurali showed this courage and responsibility among the people of Mezhgul.",
  },
];
