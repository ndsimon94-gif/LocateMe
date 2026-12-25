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
import type { Language, Story } from "./types";

/**
 * Where the films are served from. Set NEXT_PUBLIC_MEDIA_BASE to the storage
 * bucket or CDN that holds them (for example https://media.lorestories.org);
 * locally, files in public/media/ are used.
 */
const MEDIA_BASE = (process.env.NEXT_PUBLIC_MEDIA_BASE ?? "/media").replace(/\/$/, "");
const film = (slug: string) => `${MEDIA_BASE}/${slug}.mp4`;

const L = {
  en: { code: "en", name: "English" },
  rw: { code: "rw", name: "Kinyarwanda", endonym: "Ikinyarwanda" },
  arh: { code: "arh", name: "Ika (Arhuaco)", endonym: "Ikʉ" },
  bem: { code: "bem", name: "Bemba", endonym: "Ichibemba" },
  or: { code: "or", name: "Odia (Baleswari)", endonym: "ଓଡ଼ିଆ" },
  yo: { code: "yo", name: "Yoruba", endonym: "Èdè Yorùbá" },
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

const images = (slug: string, portraitAlt: string, stillAlt: string) => ({
  video: { src: film(slug), poster: `/stories/${slug}/thumbnail.jpg`, burnedInSubtitles: true },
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
    video: { src: film("rama-and-the-squirrel"), poster: "/stories/rama-and-the-squirrel/thumbnail.jpg", burnedInSubtitles: true },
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
    video: { src: film("the-meaning-of-makara-sankranti"), poster: "/stories/the-meaning-of-makara-sankranti/thumbnail.jpg", burnedInSubtitles: true },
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
    video: { src: film("the-legend-of-fausts-house"), poster: "/stories/the-legend-of-fausts-house/thumbnail.jpg" },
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
];
