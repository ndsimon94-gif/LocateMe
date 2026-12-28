/**
 * One Story, Many Peoples: tales from different cultures that share a figure, a pattern or a
 * question, so they can be read side by side.
 *
 * Each group was drawn from what the stories in the archive actually tell, not from a catalogue
 * of tale types. A story can belong to several groups. A group should hold stories from at least
 * three places; groups with fewer published stories are left off the site automatically.
 *
 * The order here is the order on /explore. Unknown or hidden slugs are skipped.
 */

export interface TaleKin {
  /** Shown on the filter and in the address bar. */
  name: string;
  /** One line on what the tales share. */
  note: string;
  slugs: string[];
}

export const TALE_KIN: TaleKin[] = [
  {
    name: "Tricksters",
    note: "Small, quick and not always kind: the hare, the spider and their cousins outwit the strong, and sometimes themselves.",
    slugs: [
      "the-hare-who-took-off-his-skin",
      "the-lion-who-pounded-bark-cloth",
      "anansi-and-wisdom",
      "the-smooth-billed-ani",
      "lanangmates-curious-bargains",
      "the-butter-in-the-middle",
      "the-owl-who-flew-low",
      "patima-and-the-fox",
    ],
  },
  {
    name: "How the animals got their looks",
    note: "Why the squirrel has stripes, the crow is black and the wallaby leaps: each tale explains something you can still see.",
    slugs: [
      "rama-and-the-squirrel",
      "why-the-crow-is-black",
      "how-the-doe-lost-her-antlers",
      "the-owl-who-flew-low",
      "why-the-wallaby-leaps",
      "the-chicken-and-the-swamphen",
      "the-voice-of-the-conch",
    ],
  },
  {
    name: "Ogres, giants and clever escapes",
    note: "Someone is caught by a creature far bigger than they are, and wit is the only way home.",
    slugs: [
      "hayna-and-the-ghoul",
      "mulongo-and-the-ogre",
      "the-mango-and-the-giant",
      "piipiiana-and-the-two-giants",
      "the-monster-and-the-basket-of-stones",
      "the-shepherd-and-bazhuk",
      "patima-and-the-fox",
    ],
  },
  {
    name: "The warning not heeded",
    note: "Don’t look, don’t go out, don’t eat it. Someone always does, and the story follows.",
    slugs: [
      "the-shepherd-and-bazhuk",
      "how-the-doe-lost-her-antlers",
      "the-mother-who-swam-away",
      "children-of-wax",
      "la-tunda",
      "hayna-and-the-ghoul",
    ],
  },
  {
    name: "The price of greed",
    note: "Gold, honey, wisdom, a pot of food: whoever tries to keep it all ends up with less.",
    slugs: [
      "the-legend-of-fausts-house",
      "the-fairies-of-the-apuan-alps",
      "urujangu-the-wild-mouse",
      "the-honeyguides-revenge",
      "anansi-and-wisdom",
      "three-lessons-in-fortune",
      "the-whale-around-efate",
      "the-day-the-earth-remembered",
    ],
  },
  {
    name: "Turned into something else",
    note: "A man becomes an eagle, a princess a fish, shepherds stone. Change of shape is how these tales close a life.",
    slugs: [
      "the-man-who-became-a-bird",
      "children-of-wax",
      "the-cape-of-tears",
      "the-shepherds-of-stone",
      "hayna-and-the-ghoul",
      "the-tale-of-kukufia",
      "children-of-the-crocodile",
      "fatik-and-the-speaking-bones",
    ],
  },
  {
    name: "How the land took its shape",
    note: "A cape, a reef, a hot spring, a ring of stones: tales that are told standing in the place they explain.",
    slugs: [
      "the-cape-of-tears",
      "the-cassowary-and-the-dog",
      "the-hot-springs-of-tuttaa",
      "the-shepherds-of-stone",
      "the-reef-that-carried-him-home",
      "the-stone-that-grew-to-the-sky",
      "yeyemoolu-the-queen-who-became-a-well",
      "the-whale-around-efate",
      "levator-the-river-dragon",
      "tales-of-daming-lake",
    ],
  },
  {
    name: "When the dead speak",
    note: "A corpse gives a warning, bones give help, a dead wife answers back. The dead are never quite gone.",
    slugs: [
      "the-world-is-cruel",
      "the-wife-who-fought-a-ghost",
      "the-three-wives-who-sang-a-man-back-to-life",
      "fatik-and-the-speaking-bones",
      "the-man-who-became-a-bird",
      "la-mona-del-tigre",
    ],
  },
  {
    name: "In a time of hunger",
    note: "Famine sends people out looking for food, and what they find, or do, is what gets remembered.",
    slugs: [
      "inkwano",
      "the-hare-who-took-off-his-skin",
      "mulongo-and-the-ogre",
      "the-stone-that-grew-to-the-sky",
      "the-butter-in-the-middle",
      "the-mother-who-swam-away",
      "the-first-corn",
      "after-labuyu",
    ],
  },
  {
    name: "Friendship put to the test",
    note: "Two friends, one comb, one swim, one silver belt. Some friendships hold, and some explain why animals keep apart.",
    slugs: [
      "the-chicken-and-the-swamphen",
      "why-the-wallaby-leaps",
      "the-voice-of-the-conch",
      "the-hare-who-took-off-his-skin",
      "why-the-crow-is-black",
      "the-silver-belt",
      "the-pigeon-the-rat-and-the-turtle",
    ],
  },
  {
    name: "Mothers and children",
    note: "A mother who walks into the sea, a son ashamed of a basket, children on a stone that will not stop growing.",
    slugs: [
      "the-mother-who-swam-away",
      "the-stone-that-grew-to-the-sky",
      "a-mothers-love",
      "the-mango-and-the-giant",
      "fatik-and-the-speaking-bones",
      "yeyemoolu-the-queen-who-became-a-well",
    ],
  },
  {
    name: "Women who found a way",
    note: "Barred by custom from the army, the school or even a husband’s name, they find another way through.",
    slugs: [
      "mulan-in-the-storytellers-words",
      "the-butterfly-lovers",
      "the-widow-who-could-not-say-his-name",
      "the-fairies-of-the-apuan-alps",
      "the-three-wives-who-sang-a-man-back-to-life",
      "patima-and-the-fox",
      "the-stories-sewn-into-a-gown",
    ],
  },
  {
    name: "Riddles and clever words",
    note: "A name told as a sum, a debt paid with a riddle, a warning wrapped in a story about a whale.",
    slugs: ["the-widow-who-could-not-say-his-name", "the-riddle-of-the-rice-fields", "the-whale-around-efate"],
  },
  {
    name: "Where a people began",
    note: "Two brothers in canoes, a crocodile twin, a bird that led to corn: how a family, a people or a custom came to be.",
    slugs: ["where-the-smoke-rose", "children-of-the-crocodile", "inkwano", "the-first-corn", "the-meaning-of-makara-sankranti", "the-swan-who-returned-to-the-sky", "the-antelope-who-crossed-the-lake"],
  },
];
