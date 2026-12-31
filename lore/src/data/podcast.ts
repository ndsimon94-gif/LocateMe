/**
 * The LORE podcast: the show and its episodes.
 *
 * The /podcast page and the podcast feed (/podcast/feed.xml) are both built from this file,
 * so adding an episode means adding one record to EPISODES:
 *
 *  1. Upload the MP3 to the media bucket under podcast/ (the same bucket as the films,
 *     NEXT_PUBLIC_MEDIA_BASE), and note its size in bytes and its length in seconds.
 *  2. Put its square cover (3000×3000 JPG) and an 800px WebP copy in public/podcast/.
 *  3. Copy the chapters, story links and credits from the episode's show notes.
 *  4. Give it a `published` date when it goes out. The feed lists only dated episodes,
 *     so Apple Podcasts and Spotify see nothing until a date is set.
 */

/** Where the films are served from; the podcast audio sits beside them, under podcast/. */
const MEDIA_BASE = (process.env.NEXT_PUBLIC_MEDIA_BASE ?? "/media").replace(/\/$/, "");
const audio = (file: string) => `${MEDIA_BASE}/podcast/${file}`;

export type PodcastChapter = {
  /** Seconds from the start of the episode. */
  start: number;
  title: string;
  /** The storyteller, as credited in the show notes. */
  teller?: string;
  /** The story's page on LORE, where its film and transcript are. */
  slug?: string;
};

export type PodcastEpisode = {
  /** Season number. Season One is episodes 1 to 6. */
  season: number;
  number: number;
  slug: string;
  title: string;
  /** One line, shown under the title and on the cover. */
  subtitle: string;
  /** The question the episode follows. */
  question: string;
  description: string;
  /** Shown before the player. Episodes with one are flagged explicit in the feed when `explicit` is set. */
  contentNote?: string;
  explicit: boolean;
  audio: { src: string; bytes: number; duration: number };
  cover: { full: string; small: string };
  chapters: PodcastChapter[];
  /** The listener prompt at the end of the episode. */
  prompt: string;
  credits: { text: string; href?: string }[];
  /** LORE films that go with the episode without being in it. */
  related?: { title: string; teller: string; slug: string; note?: string }[];
  /** ISO date (YYYY-MM-DD) the episode was released. Leave unset until then. */
  published?: string;
};

export const PODCAST = {
  title: "LORE",
  /** How the show is named on the site. */
  name: "The LORE Podcast",
  tagline: "A home for the stories that outlive us.",
  host: "Rowan",
  /** Said wherever the host is named, as in the episodes' show notes. */
  hostNote: "The storytellers speak in their own voices, from the original recordings.",
  description:
    "On LORE, people who have never met take up the same question. A student in Kenya makes an eight disappear from her report card. A teenager in Nigeria has to keep a secret from the woman who taught her to tell the truth. Rowan brings together family memories, folk tales and oral histories, told in the voices of the people who lived them or learned them by heart. Then watch the films and read along at lorestories.org.",
  questions: ["How far back do you remember?", "Who taught you to do your first job?", "What would you go back for if you had to leave home?"],
  author: "LORE, Living Oral Record Exchange",
  language: "en",
  categories: [["Society & Culture"], ["History"]] as string[][],
  cover: { full: "/podcast/lore-podcast-cover.jpg", small: "/podcast/lore-podcast-cover-800.webp" },
  banner: "/podcast/lore-podcast-banner.jpg",
  share: "/podcast/lore-podcast-share.jpg",
  trailer: {
    title: "Introducing LORE",
    description:
      "Do you know the story of Rama and the squirrel? K. J. Sri has a question for you. In Baltimore, an interviewer asks Fountain Hughes how far back he can remember. And in Devon, a man remembers when he joined a choir. Listen for what he says after the pause.",
    audio: { src: audio("lore-trailer.mp3"), bytes: 2414471, duration: 105 },
    published: undefined as string | undefined,
  },
  /**
   * Links to the show in podcast apps. Each appears on /podcast once it is filled in.
   * The RSS feed at /podcast/feed.xml is what you submit to each directory.
   */
  listenOn: {
    apple: undefined as string | undefined,
    spotify: undefined as string | undefined,
    youtube: undefined as string | undefined,
  },
};

const FOLKLIFE = "American Folklife Center, Library of Congress";

export const EPISODES: PodcastEpisode[] = [
  {
    season: 1,
    number: 1,
    slug: "the-nineteenth-of-june",
    title: "The Nineteenth of June",
    subtitle: "Voices remembering slavery",
    question: "How far back do you remember?",
    description:
      "How far back do you remember? For Fountain Hughes, it depends on whether he’s standing up or lying down. Seven people born into slavery recall childhood, work, separation and freedom. In Hempstead, Texas, Laura Smalley remembers the news that was kept from her family, and explains why they celebrated the nineteenth of June.",
    contentNote: "Firsthand accounts of slavery, family separation and a brief reference to preferring death to re-enslavement. The last interview contains a racial slur.",
    explicit: true,
    audio: { src: audio("lore-01-the-nineteenth-of-june.mp3"), bytes: 21026017, duration: 1037 },
    cover: { full: "/podcast/episode-1-cover.jpg", small: "/podcast/episode-1-cover-800.webp" },
    chapters: [
      { start: 0, title: "Opening" },
      { start: 115.9, title: "I Never Had Shoes Until I Was Thirteen", teller: "Fountain Hughes", slug: "i-never-had-shoes-until-i-was-thirteen" },
      { start: 274.5, title: "I Was Big Enough to Carry Water", teller: "Isom Moseley", slug: "i-was-big-enough-to-carry-water" },
      { start: 414.4, title: "Straw Will Keep Ice", teller: "Susanna Rebecca Wright Thompson", slug: "straw-will-keep-ice" },
      { start: 512.7, title: "Old John and the Baby", teller: "Joe McDonald", slug: "old-john-and-the-baby" },
      { start: 603.7, title: "A Letter Anywhere in the World", teller: "Bob Ledbetter", slug: "a-letter-anywhere-in-the-world" },
      { start: 735, title: "And They Left Me", teller: "Alice Gaston", slug: "and-they-left-me" },
      { start: 835.5, title: "The Nineteenth of June", teller: "Laura Smalley", slug: "the-nineteenth-of-june" },
      { start: 931.9, title: "Reflection and credits" },
    ],
    prompt: "Who first told you about a day your family remembers?",
    credits: [
      { text: `All seven interviews are held by the ${FOLKLIFE}. The episode uses excerpts.` },
      { text: "Fountain Hughes with Hermond Norwood, Baltimore, Maryland, 11 June 1949. Cyrus B. Koonce Collection, AFC 1950/037.", href: "https://www.loc.gov/item/afc1950037_afs09990a/" },
      { text: "Isom Moseley with Robert Sonkin, Gee’s Bend, Alabama, 1941. Robert Sonkin Alabama and New Jersey Collection, AFC 1941/018.", href: "https://www.loc.gov/item/afc1941018_afs05091a/" },
      { text: "Susanna Rebecca Wright Thompson, recorded by Archibald A. Hill and Guy S. Lowman in Oldhams, Virginia, 1935. American Dialect Society Collection, AFC 1984/011.", href: "https://www.loc.gov/item/afc1984011_afs25734a/" },
      { text: "Joe McDonald, Livingston, Alabama, 1940. John and Ruby Lomax 1940 Southern States Recordings Collection, AFC 1940/003.", href: "https://www.loc.gov/item/afc1940003_afs04034a/" },
      { text: "Bob Ledbetter with John A. Lomax, Oil City, Louisiana, 1940. John and Ruby Lomax 1940 Southern States Recordings Collection, AFC 1940/003.", href: "https://www.loc.gov/item/afc1940003_afs03992a/" },
      { text: "Alice Gaston with Robert Sonkin, Gee’s Bend, Alabama, 1941. Robert Sonkin Alabama and New Jersey Collection, AFC 1941/018.", href: "https://www.loc.gov/item/afc1941018_afs05091b/" },
      { text: "Laura Smalley with John Henry Faulk and an unidentified woman interviewer, Hempstead, Texas, 1941. John Henry Faulk Recordings, AFC 1941/016.", href: "https://www.loc.gov/item/afc1941016_afs05496a/" },
      { text: "Read General Order No. 3 at the National Archives.", href: "https://www.archives.gov/news/articles/juneteenth-original-document" },
    ],
  },
  {
    season: 1,
    number: 2,
    slug: "the-work-of-our-hands",
    title: "The Work of Our Hands",
    subtitle: "Horses, ships and the river in old England",
    question: "What was the first job anyone trusted you to do?",
    description:
      "What was the first job anyone trusted you to do? In Kent it was testing a pony on the road. In Devon it meant climbing down into a sawpit. In London, with the docks on fire, a young man set out to find water for tea. Six memories from four men, and a question about the people whose work made theirs possible.",
    contentNote: "Includes accounts of workplace injuries, loss of sight in one eye and wartime bombing.",
    explicit: false,
    audio: { src: audio("lore-02-the-work-of-our-hands.mp3"), bytes: 25585439, duration: 1264 },
    cover: { full: "/podcast/episode-2-cover.jpg", small: "/podcast/episode-2-cover-800.webp" },
    chapters: [
      { start: 0, title: "Opening" },
      { start: 93.5, title: "A Horseman’s Childhood", teller: "Kent horse dealer’s son", slug: "a-horsemans-childhood" },
      { start: 282.2, title: "Nothing Is Fast Enough Today", teller: "Kent farm worker", slug: "nothing-is-fast-enough-today" },
      { start: 491.3, title: "The Letter That Kept Me Singing", teller: "Devon choir singer", slug: "the-letter-that-kept-me-singing" },
      { start: 590.4, title: "Six Years in the Shipyard", teller: "Devon shipwright", slug: "six-years-in-the-shipyard" },
      { start: 813.8, title: "The Jacket in the Cupboard", teller: "East London", slug: "the-jacket-in-the-cupboard" },
      { start: 1004.1, title: "Tea on the Thames", teller: "East London", slug: "tea-on-the-thames" },
      { start: 1179.8, title: "Reflection and credits" },
    ],
    prompt: "What was the first job anyone trusted you to do?",
    credits: [
      {
        text: "These recordings come from English oral history interviews later assembled in the Freiburg English Dialect Corpus (FRED) at the University of Freiburg, via Multi-CAST English, compiled by Nils Norman Schiborr. The collection documents the audio as public domain.",
        href: "https://doi.org/10.48564/unibafd-4nays-jwa80",
      },
      { text: "EN01, Kent, 1975. EN03, Kent, 1976. EN02, Devon, 1980, two excerpts. EN04, East London, 1985, two excerpts." },
    ],
  },
  {
    season: 1,
    number: 3,
    slug: "what-we-give-what-we-take",
    title: "What We Give, What We Take",
    subtitle: "A squirrel’s offering, a harvest festival and a devil’s coin",
    question: "How much is enough?",
    description:
      "How much is enough? A squirrel carries a few grains of sand to the edge of the sea. An entire village brings cooked rice to a temple. A student finds a silver coin on a black marble plate. Dr. K. J. Sri tells two stories from southern India. In Lisbon, Honza Petřišče tells a Prague legend about a house you can still walk past.",
    contentNote: "Includes a ghost story with violence and references to blood and death. The harvest customs and health beliefs are shared as personal tradition.",
    explicit: false,
    audio: { src: audio("lore-03-what-we-give-what-we-take.mp3"), bytes: 30405278, duration: 1502 },
    cover: { full: "/podcast/episode-3-cover.jpg", small: "/podcast/episode-3-cover-800.webp" },
    chapters: [
      { start: 0, title: "Opening" },
      { start: 90.5, title: "Rama and the Squirrel", teller: "K. J. Sri", slug: "rama-and-the-squirrel" },
      { start: 539.8, title: "The Meaning of Makara Sankranti", teller: "K. J. Sri", slug: "the-meaning-of-makara-sankranti" },
      { start: 978.2, title: "The Legend of Faust’s House", teller: "Honza Petřišče", slug: "the-legend-of-fausts-house" },
      { start: 1420.5, title: "Reflection and credits" },
    ],
    prompt: "Finish this thought in your own words. “In our home…”",
    credits: [
      { text: "Rama and the Squirrel and The Meaning of Makara Sankranti, told by Dr. K. J. Sri from Guntur, Andhra Pradesh, India. LORE archive." },
      { text: "The Legend of Faust’s House, told by Honza Petřišče from Prague, Czech Republic, at Havel’s Bench in Lisbon. LORE archive." },
    ],
  },
  {
    season: 1,
    number: 4,
    slug: "the-truth-can-wait",
    title: "The Truth Can Wait",
    subtitle: "An eraser, a promise and an invitation to cook",
    question: "Who made it easier for you to come back after a long silence?",
    description:
      "Esther Ngumbi can fix her report card with a single rub of an eraser. It’s the visit to the headmistress that’s going to be tricky. In eastern Nigeria, Okeoma Erojikwe’s father needs her to keep a secret. How do you lie to the woman who taught you to tell the truth?",
    contentNote: "Includes the death of a grandparent.",
    explicit: false,
    audio: { src: audio("lore-04-the-truth-can-wait.mp3"), bytes: 26284843, duration: 1295 },
    cover: { full: "/podcast/episode-4-cover.jpg", small: "/podcast/episode-4-cover-800.webp" },
    chapters: [
      { start: 0, title: "Opening" },
      { start: 85.2, title: "The Missing Eight", teller: "Esther Ngumbi", slug: "the-missing-eight" },
      { start: 735.7, title: "Come, Let’s Cook", teller: "Okeoma Erojikwe", slug: "come-lets-cook" },
      { start: 1209.3, title: "Reflection and credits" },
    ],
    prompt: "Who made it easier for you to come back after a long silence? What did they ask you to do?",
    credits: [
      { text: "LORE’s films in Collection 16 draw from these same two performances. This episode uses the longer recordings, including a short opening passage from Esther’s story." },
      { text: "The Missing Eight. Esther Ngumbi, Number 38 to 3, The Moth, 10 November 2015.", href: "https://www.themoth.org/stories/number-38-to-3" },
      { text: "Come, Let’s Cook. Okeoma Erojikwe, Honest Colors, The Moth, 10 September 2020.", href: "https://www.themoth.org/stories/honest-colors" },
    ],
  },
  {
    season: 1,
    number: 5,
    slug: "someone-at-the-door",
    title: "Someone at the Door",
    subtitle: "A locked door, a bell and a stranger at a bus stop",
    question: "Who would recognize you from just the first two words of a letter?",
    description:
      "In Uganda, a little girl reaches for a doorknob. Her father wants her to open the door. Her mother says to leave it shut. In Maine, a newly arrived family runs outside at the sound of a bell. And in Wellington, a knock at a motel door begins a friendship that survives a lost address.",
    contentNote: "Includes family violence and memories of fleeing war.",
    explicit: false,
    audio: { src: audio("lore-05-someone-at-the-door.mp3"), bytes: 20573369, duration: 1008 },
    cover: { full: "/podcast/episode-5-cover.jpg", small: "/podcast/episode-5-cover-800.webp" },
    chapters: [
      { start: 0, title: "Opening" },
      { start: 82, title: "The Hand on the Doorknob", teller: "Primah Kwagala", slug: "the-hand-on-the-doorknob" },
      { start: 391.2, title: "The First Doorbell", teller: "Abeny Kucha", slug: "the-first-doorbell" },
      { start: 729.2, title: "Dear Adrienne", teller: "Amarjit Kaur with Sukhjit Khalsa", slug: "dear-adrienne" },
      { start: 933.9, title: "Reflection and credits" },
    ],
    prompt: "Who would recognize you from just the first two words of a letter?",
    credits: [
      { text: "These excerpts follow the film edits from LORE Collections 15 and 16. The opening line comes from Abeny Kucha’s performance." },
      { text: "The Hand on the Doorknob. Primah Kwagala, First Love, The Moth.", href: "https://www.themoth.org/stories/first-love" },
      { text: "The First Doorbell. Abeny Kucha, The First Cow, The Moth, 4 June 2016.", href: "https://www.themoth.org/stories/the-first-cow" },
      {
        text: "Dear Adrienne. Amarjit Kaur with Sukhjit Khalsa, Looking for Adrianne Smith, Saga Sisterhood, Centre for Stories. Recorded at Bread & Butter, 14 August 2019. © 2019 Amarjit Kaur. The Centre for Stories spells the name “Adrianne”; the episode follows the account itself.",
        href: "https://centreforstories.com/stories/saga-sisterhood/amarjit-kaur-looking-for-adrianne-smith/",
      },
    ],
  },
  {
    season: 1,
    number: 6,
    slug: "what-the-water-left",
    title: "What the Water Left",
    subtitle: "A camera, a pair of shoes and a jar of sourdough starter",
    question: "What’s one thing in your home that would take a whole story to explain?",
    description:
      "The first thing Sharon Cole forgets is the dog food. Brian Rasmussen turns back for a camera. In Boulder, a woman asks for her walking shoes. Four people remember the Colorado flood of September 2013, down to the last jar in a chef’s refrigerator.",
    contentNote: "Includes flooding, evacuation and dementia care.",
    explicit: false,
    audio: { src: audio("lore-06-what-the-water-left.mp3"), bytes: 22988474, duration: 1127 },
    cover: { full: "/podcast/episode-6-cover.jpg", small: "/podcast/episode-6-cover-800.webp" },
    chapters: [
      { start: 0, title: "Opening" },
      { start: 75.9, title: "The sound of boulders", teller: "Sharon Cole" },
      { start: 275.4, title: "The driveway bridge", teller: "Brian D. Rasmussen" },
      { start: 495.3, title: "A pair of shoes", teller: "Katie Hanczaryk" },
      { start: 746.3, title: "The starter", teller: "Deborah DeBord" },
      { start: 1036.8, title: "Reflection and credits" },
    ],
    prompt: "What’s one thing in your home that would take a whole story to explain?",
    related: [
      { title: "Twelve Days on the Roof", teller: "Claudio Peralta", slug: "twelve-days-on-the-roof", note: "Santa Fe, Argentina, 2003. In Spanish with English subtitles." },
      { title: "The Photograph the Water Spared", teller: "Gladys Barbatto", slug: "the-photograph-the-water-spared", note: "Santa Fe, Argentina, 2003. In Spanish with English subtitles." },
    ],
    credits: [
      {
        text: "Oral histories in this episode were accessed from the Carnegie Library for Local History, Boulder, Colorado. These interviews are part of the Maria Rogers Oral History Program. The original recordings are available under the Creative Commons Attribution-NonCommercial 4.0 International license.",
        href: "https://creativecommons.org/licenses/by-nc/4.0/",
      },
      { text: "The podcast uses continuous excerpts in their original order within each passage, level-matched in the episode. No endorsement by the interview participants or the archive is implied." },
      { text: "Oral history interview with Sharon Cole, 28 May 2014 (OH1962-V). Interviewed by Martha Dick. Recorded on video by Donald Dick. Archive transcript by Susan Becker.", href: "https://boulderarchive.marmot.org/boulder%3A148015" },
      { text: "Oral History with Brian D. Rasmussen, 16 March 2015 (OH2014). Interviewed by Martha Dick. Recorded on video by Donald Dick. Archive transcript by John Dungan.", href: "https://boulderarchive.marmot.org/boulder%3A148652" },
      { text: "Oral history interview with Katie Hanczaryk and Travis Weed, 31 December 2013 (OH1907-V). Katie Hanczaryk interviewed by Christina Ostrom. Recorded on video by Dorothy Ciarlo. Archive transcript by Kelly Crandall.", href: "https://boulderarchive.marmot.org/boulder%3A147873" },
      { text: "Oral History with Deborah DeBord, 11 March 2014 (OH1939). Interviewed by Peg Brown. Recorded on video by Anne Marie Pois. Archive transcript by Dolly Gavino.", href: "https://boulderarchive.marmot.org/boulder%3A148638" },
    ],
  },
];

/** Seasons, for the page's headings. */
export const SEASONS: Record<number, { title: string; note: string }> = {
  1: {
    title: "Season One",
    note: "Six episodes, six questions, and recordings made between 1935 and 2020: Library of Congress interviews, English and Colorado oral histories, family stories and stories told on stage.",
  },
};

/** In order, as a season is meant to be heard. */
export function getEpisodesInOrder(): PodcastEpisode[] {
  return [...EPISODES].sort((a, b) => a.season - b.season || a.number - b.number);
}

/** Newest first, as podcast apps list them. */
export function getEpisodes(): PodcastEpisode[] {
  return [...EPISODES].sort((a, b) => b.number - a.number);
}
