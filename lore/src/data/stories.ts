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
import { FIRST_CORN } from "./transcripts/the-first-corn";
import { SMOOTH_BILLED_ANI } from "./transcripts/the-smooth-billed-ani";
import { CHILDREN_OF_THE_CROCODILE } from "./transcripts/children-of-the-crocodile";
import { WHERE_THE_SMOKE_ROSE } from "./transcripts/where-the-smoke-rose";
import { SWEETNESS_OF_THE_PALM } from "./transcripts/the-sweetness-of-the-palm";
import { A_CANOE_FROM_THE_FOREST } from "./transcripts/a-canoe-from-the-forest";
import { LEVATOR } from "./transcripts/levator-the-river-dragon";
import { SHEPHERDS_OF_STONE } from "./transcripts/the-shepherds-of-stone";
import { MULONGO } from "./transcripts/mulongo-and-the-ogre";
import { CHILDREN_OF_WAX } from "./transcripts/children-of-wax";
import { WHEN_THE_FOREST_FED_US } from "./transcripts/when-the-forest-fed-us";
import { A_LANGUAGE_IS_A_PEOPLE } from "./transcripts/a-language-is-a-people";
import { REEF_THAT_CARRIED_HIM_HOME } from "./transcripts/the-reef-that-carried-him-home";
import { PIIPIIANA } from "./transcripts/piipiiana-and-the-two-giants";
import { PRAYERS_BEFORE_THE_BOATS } from "./transcripts/prayers-before-the-boats";
import { THREE_LESSONS_IN_FORTUNE } from "./transcripts/three-lessons-in-fortune";
import { ANANSI_AND_WISDOM } from "./transcripts/anansi-and-wisdom";
import { HONEYGUIDES_REVENGE } from "./transcripts/the-honeyguides-revenge";
import { WHY_THE_CROW_IS_BLACK } from "./transcripts/why-the-crow-is-black";
import { TREE_TIED_TO_THE_SKY } from "./transcripts/the-tree-tied-to-the-sky";
import { MILL_AT_NOON_SUMMIT } from "./transcripts/the-mill-at-noon-summit";
import { HOT_SPRINGS_OF_TUTTAA } from "./transcripts/the-hot-springs-of-tuttaa";
import { DOE_LOST_HER_ANTLERS } from "./transcripts/how-the-doe-lost-her-antlers";
import { VOICE_OF_THE_CONCH } from "./transcripts/the-voice-of-the-conch";
import { STRENGTH_OF_WORKING_TOGETHER } from "./transcripts/the-strength-of-working-together";
import { UNTIL_WE_GROW_OLD } from "./transcripts/until-we-grow-old";
import { RIDDLE_OF_THE_RICE_FIELDS } from "./transcripts/the-riddle-of-the-rice-fields";
import { WHY_HIPPOS_HAVE_NO_HAIR } from "./transcripts/why-hippos-have-no-hair";
import { HEN_AND_EAGLE } from "./transcripts/hen-and-eagle";
import { NOZIBELE } from "./transcripts/nozibele-and-the-three-hairs";
import { MONSTER_AND_THE_BASKET_OF_STONES } from "./transcripts/the-monster-and-the-basket-of-stones";
import { FOX_WHO_CAME_BEFORE_DAWN } from "./transcripts/the-fox-who-came-before-dawn";
import { LIVING_CULTURE_OF_ASANTE } from "./transcripts/the-living-culture-of-asante";
import { VOICE_OF_THE_GREAT_RIVER } from "./transcripts/the-voice-of-the-great-river";
import { TASTE_OF_HOME } from "./transcripts/the-taste-of-home";
import { VILLAGE_OF_THREE_WORLDS } from "./transcripts/a-village-of-three-worlds";
import { SMALL_WORLD_IN_YIDDISH } from "./transcripts/a-small-world-in-yiddish";
import { FINDING_MY_WELSH_AGAIN } from "./transcripts/finding-my-welsh-again";
import { HUMOR_OF_A_MOTHER_TONGUE } from "./transcripts/the-humor-of-a-mother-tongue";
import { SO_THAT_OUR_SCRIPT_MAY_LIVE } from "./transcripts/so-that-our-script-may-live";
import { WHEN_WORDS_BECOME_PICTURES } from "./transcripts/when-words-become-pictures";
import { THE_LANGUAGE_I_RETURN_TO } from "./transcripts/the-language-i-return-to";
import { A_VOICE_FOR_MADAGASCAR } from "./transcripts/a-voice-for-madagascar";
import { A_LANGUAGE_CARRIED_THROUGH_SNOW } from "./transcripts/a-language-carried-through-snow";
import { TWO_WORDS_FOR_WATER } from "./transcripts/two-words-for-water";
import { THE_WORDS_WE_HEARD_AT_HOME } from "./transcripts/the-words-we-heard-at-home";
import { THE_HOUSE_OF_BELONGING } from "./transcripts/the-house-of-belonging";
import { GIVING_GAELIC_A_FUTURE } from "./transcripts/giving-gaelic-a-future";
import { SEEING_HOME_FROM_FAR_AWAY } from "./transcripts/seeing-home-from-far-away";
import { A_LIFE_IN_THE_CAMERON_HIGHLANDS } from "./transcripts/a-life-in-the-cameron-highlands";
import { A_HORSEMANS_CHILDHOOD } from "./transcripts/a-horsemans-childhood";
import { MULAN_IN_THE_STORYTELLERS_WORDS } from "./transcripts/mulan-in-the-storytellers-words";
import { PATIMA_AND_THE_FOX } from "./transcripts/patima-and-the-fox";
import { THE_OWL_WHO_FLEW_LOW } from "./transcripts/the-owl-who-flew-low";
import { THE_GARDEN_THAT_RAISED_US } from "./transcripts/the-garden-that-raised-us";
import { WHY_THE_WALLABY_LEAPS } from "./transcripts/why-the-wallaby-leaps";
import { THE_HARVEST_OF_NUTMEG } from "./transcripts/the-harvest-of-nutmeg";
import { LANANGMATES_CURIOUS_BARGAINS } from "./transcripts/lanangmates-curious-bargains";
import { WHEN_THE_ELDERS_MADE_PEACE } from "./transcripts/when-the-elders-made-peace";
import { A_LANGUAGE_WITHOUT_BARRIERS } from "./transcripts/a-language-without-barriers";
import { THE_BUTTER_IN_THE_MIDDLE } from "./transcripts/the-butter-in-the-middle";
import { A_MOTHERS_LOVE } from "./transcripts/a-mothers-love";
import { THE_BOY_WHO_COLLECTED_LANGUAGES } from "./transcripts/the-boy-who-collected-languages";
import { THE_MAN_WHO_BUILT_WITH_HIS_HANDS } from "./transcripts/the-man-who-built-with-his-hands";
import { THE_JOKE_IN_THE_SHOP } from "./transcripts/the-joke-in-the-shop";
import { THE_MOTHER_WHO_SWAM_AWAY } from "./transcripts/the-mother-who-swam-away";
import { THE_BUTTERFLY_LOVERS } from "./transcripts/the-butterfly-lovers";
import { THE_WHALE_AROUND_EFATE } from "./transcripts/the-whale-around-efate";
import { THE_STONE_THAT_GREW_TO_THE_SKY } from "./transcripts/the-stone-that-grew-to-the-sky";
import { THE_PROMISE_TO_HELP_MY_CHILDREN } from "./transcripts/the-promise-to-help-my-children";
import { THE_PIGEON_THE_RAT_AND_THE_TURTLE } from "./transcripts/the-pigeon-the-rat-and-the-turtle";
import { FATIK_AND_THE_SPEAKING_BONES } from "./transcripts/fatik-and-the-speaking-bones";
import { THE_LANGUAGES_THAT_OPEN_DOORS } from "./transcripts/the-languages-that-open-doors";
import { ILE_IFE_WHERE_MEMORY_BECOMES_ART } from "./transcripts/ile-ife-where-memory-becomes-art";
import { FINDING_MY_VOICE_AGAIN } from "./transcripts/finding-my-voice-again";
import { THE_STORIES_SEWN_INTO_A_GOWN } from "./transcripts/the-stories-sewn-into-a-gown";
import { THE_SWAN_WHO_RETURNED_TO_THE_SKY } from "./transcripts/the-swan-who-returned-to-the-sky";
import { EVERY_DAY_BY_THE_SEA } from "./transcripts/every-day-by-the-sea";
import { I_NEVER_HAD_SHOES } from "./transcripts/i-never-had-shoes-until-i-was-thirteen";
import { MY_FATHER_LOVES_ME_IN_SPANISH } from "./transcripts/my-father-loves-me-in-spanish";
import { PASS_ME_THE_SALT_IN_CORNISH } from "./transcripts/pass-me-the-salt-in-cornish";
import { THE_ANTELOPE_WHO_CROSSED_THE_LAKE } from "./transcripts/the-antelope-who-crossed-the-lake";
import { THE_FOOD_WE_REMEMBER } from "./transcripts/the-food-we-remember";
import { THE_MEAT_HE_WOULD_NOT_LEAVE_BEHIND } from "./transcripts/the-meat-he-would-not-leave-behind";
import { THE_WISDOM_OF_AN_OLD_FATHER } from "./transcripts/the-wisdom-of-an-old-father";
import { TALES_OF_DAMING_LAKE } from "./transcripts/tales-of-daming-lake";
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
/** The English narration (AI voice over the storyteller's soundtrack), for "In English". See src/data/narration.ts. */
export const narrationFile = (slug: string) => `${MEDIA_BASE}/${slug}.en${AUDIO_SUFFIX}`;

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
  skf: { code: "skf", name: "Sakurabiat" },
  tpy: { code: "tpy", name: "Trumai" },
  woi: { code: "woi", name: "Kamang" },
  mjk: { code: "mjk", name: "Matukar Panau" },
  tdn: { code: "tdn", name: "Tondano (Toulour)" },
  urn: { code: "urn", name: "Uruangnirin" },
  tlq: { code: "tlq", name: "Tulil" },
  chirag: { code: "dar", name: "Chirag Dargwa" },
  myx: { code: "myx", name: "Lumasaaba", endonym: "Lumasaaba" },
  lg: { code: "lg", name: "Luganda", endonym: "Oluganda" },
  vra: { code: "vra", name: "Vera'a" },
  ryu: { code: "ryu", name: "Okinawan (Itoman)", endonym: "Uchinaaguchi" },
  kmr: { code: "kmr", name: "Northern Kurdish (Kurmanji)", endonym: "Kurmancî" },
  sw: { code: "sw", name: "Swahili", endonym: "Kiswahili" },
  ar: { code: "ar", name: "Arabic", endonym: "العربية" },
  am: { code: "am", name: "Amharic", endonym: "አማርኛ" },
  so: { code: "so", name: "Somali", endonym: "Soomaali" },
  suy: { code: "suy", name: "Kĩsêdjê" },
  tba: { code: "tba", name: "Aikanã" },
  tw: { code: "tw", name: "Twi (Asante)", endonym: "Asante Twi" },
  tyv: { code: "tyv", name: "Tuvan", endonym: "Тыва дыл" },
  gn: { code: "gn", name: "Guarani", endonym: "Avañe’ẽ" },
  bgq: { code: "bgq", name: "Bagri" },
  yi: { code: "yi", name: "Yiddish", endonym: "ייִדיש" },
  cy: { code: "cy", name: "Welsh", endonym: "Cymraeg" },
  vai: { code: "vai", name: "Vai", endonym: "ꕙꔤ" },
  henan: { code: "zh", name: "Henan Chinese (Central Plains Mandarin)", endonym: "河南话" },
  jam: { code: "jam", name: "Jamaican Patois and English", endonym: "Patwa" },
  pt: { code: "pt", name: "Portuguese (Brazil)", endonym: "Português" },
  mg: { code: "mg", name: "Malagasy", endonym: "Malagasy" },
  ks: { code: "ks", name: "Kashmiri", endonym: "कॉशुर" },
  wuu: { code: "wuu", name: "Shanghainese", endonym: "上海话" },
  ca: { code: "ca", name: "Catalan", endonym: "Català" },
  gd: { code: "gd", name: "Scottish Gaelic", endonym: "Gàidhlig" },
  nl: { code: "nl", name: "Dutch", endonym: "Nederlands" },
  ta: { code: "ta", name: "Tamil", endonym: "தமிழ்" },
  kent: { code: "en", name: "English (Kent)" },
  cmn: { code: "cmn", name: "Mandarin Chinese", endonym: "普通话" },
  fse: { code: "fse", name: "Finnish Sign Language", endonym: "Suomalainen viittomakieli" },
  frca: { code: "fr-CA", name: "Québécois French", endonym: "Français québécois" },
  yoife: { code: "yo", name: "Yoruba (Ife dialect)", endonym: "Yorùbá" },
  ht: { code: "ht", name: "Haitian Creole", endonym: "Kreyòl ayisyen" },
  bxrsh: { code: "bxr", name: "Shinekhen Buryat" },
  abs: { code: "abs", name: "Dobo Malay (Bahasa Aru)" },
  kw: { code: "kw", name: "Cornish", endonym: "Kernewek" },
  kqo: { code: "kqo", name: "Konobo (Eastern Krahn)" },
  ng: { code: "ng", name: "Oshiwambo", endonym: "Oshiwambo" },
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

/** Recordings from the Voices from Amazonia collection, under CC BY 4.0. */
const AMAZONIA = {
  ...MULTI_CAST,
  culturalProtocol: {
    level: "open" as const,
    summary:
      "This recording is shared under an open licence: you may watch, share and adapt it, as long as you credit the storyteller, the researchers who recorded it and the Voices from Amazonia collection.",
    notes: [],
  },
};
const AMAZONIA_NOTE =
  "The recording comes from the Voices from Amazonia collection. The English follows the collection’s own translation, lightly copyedited, and the film’s pictures are AI-assisted illustrations, not documentary images.";
const AMAZONIA_CHANGES =
  "Adapted by LORE: the collection's English translation copyedited, titles and AI-assisted illustrations (not documentary images).";

const BY_3 = {
  name: "Creative Commons Attribution 3.0",
  url: "https://creativecommons.org/licenses/by/3.0/",
};
/** Readings of African Storybook Project books, from the Global African Storybook Project, under CC BY 3.0. */
const STORYBOOK = {
  storytellerRole: "reader",
  subtitleLanguages: [L.en],
  culturalProtocol: {
    level: "open" as const,
    summary:
      "This storybook reading is shared under an open licence: you may watch, share and adapt it, as long as you credit the author, translator and reader and the African Storybook Project.",
    notes: [],
  },
  publicationDate: "2026-12-27",
};
const STORYBOOK_NOTE =
  "The reading comes from the Global African Storybook Project. The English subtitles are the storybook’s own parallel English text, aligned page by page with the reading: they follow the story, not the reader word for word. The film’s pictures are AI-assisted illustrations.";
const STORYBOOKS_CANADA_NOTE =
  "The reading comes from Storybooks Canada, which publishes African Storybook Project books in many languages. The English subtitles are the storybook’s own English text, aligned page by page with the reading: they follow the story, not the reader word for word. The film’s pictures are AI-assisted illustrations.";
const STORYBOOK_CHANGES =
  "Adapted by LORE: the storybook's parallel English used as subtitles, aligned page by page and lightly edited (not a word-for-word translation of the reading); titles and AI-assisted illustrations added.";

/** Hideo Miyagi's account of Yukkanuhii in Itoman, recorded by Kanji Kato, under CC BY 4.0. */
const ITOMAN = {
  ...MULTI_CAST,
  culturalProtocol: {
    level: "open" as const,
    summary:
      "This recording is shared under an open licence: you may watch, share and adapt it, as long as you credit Hideo Miyagi and Kanji Kato, who recorded and translated it.",
    notes: [],
  },
};
const ITOMAN_NOTE =
  "The English is LORE’s best interpretation, adapted from Kanji Kato’s time-aligned Japanese translation. If you speak Itoman Okinawan and spot something we got wrong, we’d be glad to hear from you. The speaker refers to photographs that are not shown, and the film’s pictures are AI-assisted illustrations, not documentary images.";
const ITOMAN_CHANGES =
  "Adapted by LORE: English subtitles adapted from the Japanese translation (LORE’s best interpretation; corrections welcome), titles and AI-assisted illustrations (not documentary images).";

/** Speakers recorded by Wikitongues and shared on Wikimedia Commons, under CC BY-SA 4.0. */
const WIKITONGUES = {
  storytellerRole: "speaker",
  subtitleLanguages: [L.en],
  culturalProtocol: {
    level: "open" as const,
    summary: SHARE_ALIKE_SUMMARY,
    notes: [],
  },
  publicationDate: "2026-12-27",
};
const WIKITONGUES_NOTE =
  "The recording comes from Wikitongues and is shared on Wikimedia Commons. The English follows the translation published with it, lightly edited. The speaker’s own video is kept; the film adds titles and a few credited contextual images.";
const WIKITONGUES_CHANGES =
  "Adapted by LORE: framing, English caption edits, titles, contextual cutaways and sound levelling. Original voice retained; no music or synthesized speech. The adapted film is shared under CC BY-SA 4.0.";

const WIKITONGUES_ANIMATED_NOTE =
  "The recording comes from Wikitongues and is shared on Wikimedia Commons. The English follows the translation published with it, lightly edited. The speaker’s own voice is kept, and the pictures are AI-assisted animated illustrations that interpret the account. They are not documentary images and do not show the speaker.";
const WIKITONGUES_ANIMATED_CHANGES =
  "Adapted by LORE: English caption edits, titles, and AI-assisted illustration and animation in place of the original video (not documentary images). Original voice retained; no synthesized speech. The adapted film is shared under CC BY-SA 4.0.";
const WIKIMEDIA_NIGERIA_ANIMATED_NOTE =
  "The recording was made for the Wikimedia Nigeria Foundation and is shared on Wikimedia Commons. The English follows the translation published with it, lightly edited, and has not yet been reviewed by an Ife Yoruba speaker. The speaker’s own voice is kept, and the pictures are AI-assisted animated illustrations, not documentary images.";
const WIKITONGUES_ILLUSTRATED_NOTE =
  "The recording comes from Wikitongues and is shared on Wikimedia Commons. The English follows the translation published with it, lightly edited. The speaker’s own video is kept; the film adds titles, credited contextual photographs and AI-assisted illustrations, which are not documentary images.";
const WIKITONGUES_ILLUSTRATED_CHANGES =
  "Adapted by LORE: framing, English caption edits, titles, credited contextual photographs, AI-assisted illustrations (not documentary images) and sound levelling. Original voice retained; no synthesized speech. The adapted film is shared under CC BY-SA 4.0.";
const WIKITONGUES_SIGNED_NOTE =
  "The recording comes from Wikitongues and is shared on Wikimedia Commons. The English follows the translation published with it, lightly edited. The signing stays on screen throughout, including beside the few credited contextual images and AI-assisted illustrations.";
const WIKITONGUES_SIGNED_CHANGES =
  "Adapted by LORE: framing, English subtitles, titles, credited contextual images and AI-assisted illustrations (not documentary images) shown beside the signing. Original signing retained in full. The adapted film is shared under CC BY-SA 4.0.";
const PUBLIC_DOMAIN = {
  name: "Public domain",
  url: "https://creativecommons.org/publicdomain/mark/1.0/",
};

const MULTI_CAST_FILM_NOTE =
  "The recording comes from the Multi-CAST archive of spoken language. The English follows the archive’s own translation, lightly copyedited. The film’s illustrations are AI-assisted interpretation, not documentary images; any real photographs are credited contextual images, not pictures of the storyteller or the events told.";
const MULTI_CAST_FILM_CHANGES =
  "Adapted by LORE: archive English captions copyedited and timed, titles, AI-assisted illustrations and animation (not documentary images) and credited contextual photographs. Original voice retained; no music or synthesized speech.";
const MULTI_CAST_VIDEO_NOTE =
  "The recording comes from the Multi-CAST archive of spoken language. The English follows the archive’s own translation, lightly copyedited. The speaker’s own video is kept; the film adds titles, a credited contextual photograph and AI-assisted illustrations, which are not documentary images.";
const MULTI_CAST_VIDEO_CHANGES =
  "Adapted by LORE: archive English captions copyedited and timed, titles, AI-assisted illustrations (not documentary images) and a credited contextual photograph. Original video and voice retained; no music or synthesized speech. The adapted film is shared under CC BY-SA 4.0.";
const WIKIMEDIA_NIGERIA_NOTE =
  "The recording was made for the Wikimedia Nigeria Foundation and is shared on Wikimedia Commons. The English follows the translation published with it, lightly edited, and has not yet been reviewed by an Ife Yoruba speaker. The speaker’s own video is kept; the film adds titles, credited contextual photographs and AI-assisted illustrations.";

const YAMAKOSHI_BURYAT = {
  storytellerRole: "storyteller",
  subtitleLanguages: [L.en],
  culturalProtocol: {
    level: "open" as const,
    summary: SHARE_ALIKE_SUMMARY,
    notes: [],
  },
  publicationDate: "2026-12-28",
};
const YAMAKOSHI_BURYAT_NOTE =
  "The recording was made by the linguist Yasuhiro Yamakoshi and is shared in the Online Text of Mongolic Languages. The English follows his translation, with light edits for reading. His photographs appear in the film; the other pictures are AI-assisted illustrations, not documentary images.";
const YAMAKOSHI_BURYAT_CHANGES =
  "Adapted by LORE: English caption typography, line breaks and some timings, titles, reframed source photographs, and AI-assisted illustration and animation (not documentary images). Original recording unchanged; no generated audio or music. The adapted film is shared under CC BY-SA 4.0.";
const LOC_INTERVIEW = {
  storytellerRole: "interviewee",
  subtitleLanguages: [L.en],
  culturalProtocol: {
    level: "open" as const,
    summary:
      "This archive recording has no known restrictions on use. Please credit the speaker, the interviewer and the Library of Congress, and remember it is a person’s account of slavery.",
    notes: [],
  },
  publicationDate: "2026-12-28",
};
const LOC_INTERVIEW_NOTE =
  "The recording is held by the Library of Congress American Folklife Center. The captions follow the archive’s own transcript. The pictures are AI-assisted engraved illustrations and a 1943 photograph of Baltimore; they do not show the speaker.";
const LOC_INTERVIEW_CHANGES =
  "Adapted by LORE: a 1 minute 45 second excerpt, English captions checked against the archive transcript, titles, a contextual photograph and AI-assisted illustration and animation (not documentary images). Original audio unchanged.";
const LOC_NO_KNOWN = {
  name: "No known restrictions (Library of Congress)",
  url: "https://www.loc.gov/collections/voices-remembering-slavery/about-this-collection/rights-and-access/",
};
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
      "The English subtitles are LORE's best interpretation of the Yoruba. If you speak Yoruba and spot something we got wrong, we'd be glad to hear from you.",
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
        "Adapted by LORE: edited introduction, English subtitles, titles and sound levels. The English is LORE's best interpretation, made with machine help; corrections are welcome.",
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
      "The film's pictures are AI-assisted illustrations, not documentary images. The English subtitles are LORE's best interpretation of the Darija. If you speak it and spot something we got wrong, we'd be glad to hear from you.",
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
        "Adapted by LORE: English subtitles, AI-assisted illustrations and sound levels. The English is LORE's best interpretation; corrections are welcome.",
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
      "This is a shortened edit of the interview. LORE took out the background music of the original film, so you hear only his voice. The English subtitles are LORE's best interpretation of the Yoruba. If you speak Yoruba and spot something we got wrong, we'd be glad to hear from you.",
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
        "Adapted by LORE: shortened edit, English subtitles, titles and sound levels. The original film's background music was removed, leaving only the storyteller's voice. The English is LORE's best interpretation, made with machine help; corrections are welcome.",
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
      "The opening words are by the interviewer, Walter Fiani. The English subtitles are LORE's best interpretation of the Italian. If you spot something we got wrong, we'd be glad to hear from you.",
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
        "Adapted by LORE: titles, English subtitles and sound levels; the interview footage is kept in full. The English is LORE's best interpretation, made with machine help; corrections are welcome.",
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
      "The film's pictures are AI-assisted illustrations. The English subtitles are LORE's best interpretation of the Spanish verse. If you spot something we got wrong, we'd be glad to hear from you.",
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
        "Adapted by LORE: English subtitles, titles and AI-assisted illustrations. The English is LORE's best interpretation, made with machine help; corrections are welcome.",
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
      "This is an excerpt: the programme's introduction and closing are left out. The film's pictures are AI-assisted illustrations. The English captions are LORE's best interpretation of the Spanish. If you spot something we got wrong, we'd be glad to hear from you.",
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
        "LORE excerpt: the programme introduction and closing funding credit are omitted. English captions cross-checked against Spanish speech recognition; they are LORE's best interpretation, and corrections are welcome. AI-assisted illustrations.",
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
  {
    ...AMAZONIA,
    id: "lore-0032",
    slug: "the-first-corn",
    title: "The First Corn",
    storyteller: "Mercedes Guaratira Sakyrabiar",
    storytellerRole: "storyteller",
    storytellerBio:
      "Mercedes Guaratira Sakyrabiar is a Sakurabiat elder from Rondônia, in the Brazilian Amazon. She told this story in Sakurabiat for the Voices from Amazonia collection, recorded with the linguist Ana Vilacy Galucio.",
    community: "Sakurabiat people of Rondônia",
    place: "Rondônia, Brazilian Amazon",
    country: "Brazil",
    region: "South America",
    coordinates: [-61.6, -12.6],
    language: L.skf,
    duration: 295,
    description:
      "A forest bird leads a man to the source of maize. With seeds and food from Kõtkõrã’s village, a new way of eating comes into being.",
    storyContext: [
      "A forest bird leads a man to the source of maize. With seeds and food from Kõtkõrã’s village, a new way of eating comes into being.",
      "The story is a fragment of a longer Sakurabiat creation narrative. Kõtkõrã is the Cicada, and Arɨkʷajõ is the man who carries the first crops home; it also explains why children’s teeth fall out and grow back.",
      AMAZONIA_NOTE,
    ],
    themes: ["Origins", "Food", "Corn", "Birds", "Family"],
    storyType: ["Creation Story", "Origin Story"],
    transcript: FIRST_CORN,
    source: {
      credit: "Told by Mercedes Guaratira Sakyrabiar with Manoel Ferreira, Rosalina Guaratira and Olimpia Ferreira Sakyrabiar; recorded by Ana Vilacy Galucio",
      publication: {
        title: "Voices from Amazonia, Sakurabiat: Kõtkõra asisi (doi:10.5281/zenodo.997447)",
        url: "https://doi.org/10.5281/zenodo.997447",
      },
      license: BY_4,
      changes: AMAZONIA_CHANGES,
    },
    ...images(
      "the-first-corn",
      "An illustration of a man walking through the forest under a black bird",
      "An illustration of hands holding an ear of corn in a garden",
    ),
    pullQuote: "If it were not for Kõtkõrã, there would be nothing, no corn.",
  },
  {
    ...AMAZONIA,
    id: "lore-0033",
    slug: "the-smooth-billed-ani",
    title: "The Smooth-billed Ani",
    storyteller: "Kumaru Trumai",
    storytellerRole: "storyteller",
    storytellerBio:
      "Kumaru Trumai is a Trumai storyteller from the Upper Xingu, in Brazil. He learned this story from his father, a respected storyteller, and told it in 2000 to the linguist Raquel Guirardello-Damian.",
    community: "Trumai people of the Upper Xingu",
    place: "Upper Xingu, Mato Grosso",
    country: "Brazil",
    region: "South America",
    coordinates: [-53.2, -12.0],
    language: L.tpy,
    duration: 294,
    description:
      "A bird pretends that his grandmother has died. A strange lament follows, in a story handed down from Kumaru’s father, a respected storyteller.",
    storyContext: [
      "A bird pretends that his grandmother has died. A strange lament follows, in a story handed down from Kumaru’s father, a respected storyteller.",
      "The ani, a black bird of the Upper Xingu, fakes his grandmother’s death and weeps the way the people of the Xingu weep, until she walks home with her firewood.",
      AMAZONIA_NOTE,
    ],
    themes: ["Birds", "Grandparents", "Mourning", "Trickery", "Family"],
    storyType: ["Myth", "Animal Tale"],
    transcript: SMOOTH_BILLED_ANI,
    source: {
      credit: "Told by Kumaru Trumai with Tarukuy Trumai; recorded and analysed by Raquel Guirardello-Damian, 2000",
      publication: {
        title: "Voices from Amazonia, Trumai: the myth of the Smooth-billed Ani (doi:10.5281/zenodo.997451)",
        url: "https://doi.org/10.5281/zenodo.997451",
      },
      license: BY_4,
      changes: AMAZONIA_CHANGES,
    },
    ...images(
      "the-smooth-billed-ani",
      "An illustration of a hammock inside a thatched house",
      "An illustration of a black bird on a branch above a river at dusk",
    ),
    pullQuote: "That is how the Indigenous people of the Upper Xingu weep. They cry the way he cried.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0034",
    slug: "children-of-the-crocodile",
    title: "Children of the Crocodile",
    storyteller: "Archive speaker KM01",
    storytellerBio:
      "A speaker of Kamang from Alor Island, in eastern Indonesia, telling the origin of their own family. The archive identifies the storyteller only by the code KM01.",
    community: "Kamang people of Alor",
    place: "Alor Island, East Nusa Tenggara",
    country: "Indonesia",
    region: "Asia",
    coordinates: [124.8, -8.3],
    language: L.woi,
    duration: 280,
    description:
      "Kollau gives birth to twins: a human child and a crocodile. The storyteller recounts the origins of a family and its extraordinary connection to a pond.",
    storyContext: [
      "Kollau gives birth to twins: a human child and a crocodile. The storyteller recounts the origins of a family and its extraordinary connection to a pond.",
      "This is a complete family origin story. The crocodile twin is placed in the pond called Gengbika, and the betel in Kollau’s hand becomes a gong. The opening seconds have no English in the archive.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Origins", "Family", "Twins", "Crocodiles", "Ancestors"],
    storyType: ["Origin Story", "Family History"],
    transcript: CHILDREN_OF_THE_CROCODILE,
    source: {
      credit: "Recorded and translated by Katherine Walker, George Saad, Antoinette Schapper and Clemens Mayer",
      publication: {
        title: "Multi-CAST Kamang (2026), text mc_kamang_crocodile (doi:10.48564/unibafd-ryx6m-gx868)",
        url: "https://doi.org/10.48564/unibafd-ryx6m-gx868",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "children-of-the-crocodile",
      "An illustration of a house on stilts under a stormy sky",
      "An illustration of a hillside village above dry fields",
    ),
    pullQuote: "And so we are descended from crocodiles.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0035",
    slug: "where-the-smoke-rose",
    title: "Where the Smoke Rose",
    storyteller: "Archive speaker MP04",
    storytellerBio:
      "A speaker of Matukar Panau from Madang Province, on the north coast of Papua New Guinea. The archive identifies the storyteller only by the code MP04.",
    community: "Matukar Panau people of Madang",
    place: "Madang Province",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [145.78, -4.92],
    language: L.mjk,
    duration: 388,
    description:
      "Two brothers travel along the coast in their canoes. They find places to stay, and their descendants remember how their families came to live there.",
    storyContext: [
      "Two brothers travel along the coast in their canoes. They find places to stay, and their descendants remember how their families came to live there.",
      "This is the community’s account of the brothers Manub and Kulbob. The younger brother follows the smoke of Dador’s fire to Kutur beach, and the older settles at the mouth of the Burar River.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Brothers", "Canoes", "Settlement", "Ancestors", "Coast"],
    storyType: ["Origin Story", "Legend"],
    transcript: WHERE_THE_SMOKE_ROSE,
    source: {
      credit: "Recorded by Danielle Barth, Kira Davey and Maria Matheas, with community translation support from Kadagoi Rawad Forepiso and Rudolf Raward",
      publication: {
        title: "Multi-CAST Matukar Panau, text mc_matukar_manub (doi:10.48564/unibafd-0sa31-g8r71)",
        url: "https://doi.org/10.48564/unibafd-0sa31-g8r71",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "where-the-smoke-rose",
      "An illustration of a thatched house with smoke rising among trees",
      "An illustration of two men paddling a canoe along a forested coast",
    ),
    pullQuote: "Our legend from long ago, from our ancestors, our grandparents. They live on to this day.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0036",
    slug: "the-sweetness-of-the-palm",
    title: "The Sweetness of the Palm",
    storyteller: "Archive speaker TN01",
    storytellerBio:
      "A speaker of Tondano (Toulour) from Minahasa, in North Sulawesi, Indonesia, describing palm-sugar making as it happens. The archive identifies the storyteller only by the code TN01.",
    community: "Tondano (Toulour) people of Minahasa",
    place: "Minahasa, North Sulawesi",
    country: "Indonesia",
    region: "Asia",
    coordinates: [124.9, 1.3],
    language: L.tdn,
    duration: 659,
    description:
      "A speaker describes the work of collecting palm sap and boiling it into sugar, patiently transforming the sweetness of the forest into food.",
    storyContext: [
      "A speaker describes the work of collecting palm sap and boiling it into sugar, patiently transforming the sweetness of the forest into food.",
      "This is a running commentary on men tapping a sugar palm and boiling the sap into palm sugar. The speaker slips briefly into Manado Malay and Indonesian, as people there do.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Food", "Craft", "Palm Sugar", "Work", "Forest"],
    storyType: ["Customs and Knowledge"],
    transcript: SWEETNESS_OF_THE_PALM,
    source: {
      credit: "Recorded, transcribed and translated by Timothy Brickell",
      publication: {
        title: "Multi-CAST Tondano (2016), text mc_tondano_gulamera (doi:10.48564/unibafd-1nkkj-f9352)",
        url: "https://doi.org/10.48564/unibafd-1nkkj-f9352",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "the-sweetness-of-the-palm",
      "An illustration of a man stirring a wok of palm sap over a fire",
      "An illustration of forested hills and a small hut in North Sulawesi",
    ),
    pullQuote: "Oh! This palm sap is incredible, very sweet.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0037",
    slug: "a-canoe-from-the-forest",
    title: "A Canoe from the Forest",
    storyteller: "Archive speaker UR02",
    storytellerBio:
      "A speaker of Uruangnirin from the Karas Islands, off the coast of West Papua, recorded between 2022 and 2023 with others joining in. The archive identifies the storyteller only by the code UR02.",
    community: "Uruangnirin people of the Karas Islands",
    place: "Karas Islands, West Papua",
    country: "Indonesia",
    region: "Asia",
    coordinates: [132.7, -3.5],
    language: L.urn,
    duration: 520,
    description:
      "From choosing a tree to bringing a finished canoe to the sea, a speaker describes knowledge held in hands, tools, and the work of a whole community.",
    storyContext: [
      "From choosing a tree to bringing a finished canoe to the sea, a speaker describes knowledge held in hands, tools, and the work of a whole community.",
      "The speaker explains how a dugout canoe is carved on the mainland, pushed through the forest to the sea and sold in Fakfak. The audience’s interjections are kept in the subtitles, marked with dashes.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Canoes", "Craft", "Community", "Work", "Sea"],
    storyType: ["Customs and Knowledge"],
    transcript: A_CANOE_FROM_THE_FOREST,
    source: {
      credit: "Recorded, documented and annotated in English by Eline Visser",
      publication: {
        title: "Multi-CAST Uruangnirin (2025), text mc_uruangnirin_perahu (doi:10.48564/unibafd-jyv7d-5hk35)",
        url: "https://doi.org/10.48564/unibafd-jyv7d-5hk35",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "a-canoe-from-the-forest",
      "An illustration of two men finishing a canoe on a beach below a village",
      "An illustration of a finished canoe on the shore of a calm bay",
    ),
    pullQuote: "We go up and push the canoe through the forest.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0038",
    slug: "levator-the-river-dragon",
    title: "Levator, the River Dragon",
    storyteller: "Augustine Rickie",
    storytellerRole: "storyteller (archive recording)",
    storytellerBio:
      "Augustine Rickie is a Tulil speaker from East New Britain, in Papua New Guinea. He tells a story he learned from his grandfather.",
    community: "Tulil people of East New Britain",
    place: "East New Britain",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [151.9, -4.6],
    language: L.tlq,
    duration: 365,
    description:
      "A hunter finds what seems to be a fallen tree across a flooded river. The log is not a log at all. Augustine tells the story he learned from his grandfather.",
    storyContext: [
      "A hunter finds what seems to be a fallen tree across a flooded river. The log is not a log at all. Augustine tells the story he learned from his grandfather.",
      "Levator travels the Voi Bali and Vargoi rivers to the sea, and people in New Ireland are said to see her as a moving island. The story names Butam, the Pig River and the storyteller’s own family.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Rivers", "Dragons", "Floods", "Grandparents", "Kinship"],
    storyType: ["Legend", "Traditional Story"],
    transcript: LEVATOR,
    source: {
      credit: "Told by Augustine Rickie; recorded, transcribed and translated by Chenxi Meng",
      publication: {
        title: "Multi-CAST Tulil (2019), text mc_tulil_all1 (doi:10.48564/unibafd-h1wq5-wzh05)",
        url: "https://doi.org/10.48564/unibafd-h1wq5-wzh05",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "levator-the-river-dragon",
      "An illustration of a hunter beside a flooded jungle river",
      "An illustration of an island with canoes under shafts of light",
    ),
    pullQuote: "If you were not my relative, I would have killed you today.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0039",
    slug: "the-shepherds-of-stone",
    title: "The Shepherds of Stone",
    storyteller: "Archive speaker CH02",
    storytellerBio:
      "A speaker of Chirag Dargwa from the village of Chirag, in Dagestan, in the North Caucasus. The archive identifies the storyteller only by the code CH02.",
    community: "Chirag village, Dagestan",
    place: "Chirag, Dagestan",
    country: "Russia",
    region: "Europe",
    coordinates: [47.55, 41.85],
    language: L.chirag,
    duration: 328,
    description:
      "Above the village, rocks resemble shepherds. The elders tell two versions of how they came to be, both reminding listeners to treat pregnant women with respect.",
    storyContext: [
      "Above the village, rocks resemble shepherds. The elders tell two versions of how they came to be, both reminding listeners to treat pregnant women with respect.",
      "The speaker gives two traditional versions of how the rocks above Chuduqe came to be. In both, shepherds mock a pregnant woman and her curse turns them to stone.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Landscape", "Respect", "Curses", "Shepherds", "Elders"],
    storyType: ["Legend", "Moral Tale"],
    transcript: SHEPHERDS_OF_STONE,
    source: {
      credit: "Recorded, transcribed and translated by Dmitry Ganenkov; corpus by Ganenkov and Nils Norman Schiborr",
      publication: {
        title: "Multi-CAST Chirag (2025), text mc_chirag_curka (doi:10.48564/unibafd-gryr8-j8p15)",
        url: "https://doi.org/10.48564/unibafd-gryr8-j8p15",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "the-shepherds-of-stone",
      "An illustration of tall rock pillars on a mountainside",
      "An illustration of a stone village below jagged mountains",
    ),
    pullQuote: "That is why we say a pregnant woman must never be disrespected.",
  },
  {
    ...STORYBOOK,
    id: "lore-0040",
    slug: "mulongo-and-the-ogre",
    title: "Mulongo and the Ogre",
    storyteller: "Stella Maris Namae",
    storytellerRole: "reader",
    storytellerBio:
      "Stella Maris Namae reads this story in Lumasaaba, the language of the Bamasaaba people of the Mount Elgon region of eastern Uganda, for the Global African Storybook Project.",
    community: "Bamasaaba people of Mount Elgon",
    place: "Mount Elgon region, eastern Uganda",
    country: "Uganda",
    region: "Africa",
    coordinates: [34.4, 1.1],
    language: L.myx,
    duration: 498,
    description:
      "During a famine, a family finds refuge in a stranger’s garden. But their host is an ogre, and the family must rely on their ingenuity to escape.",
    storyContext: [
      "During a famine, a family finds refuge in a stranger’s garden. But their host is an ogre, and the family must rely on their ingenuity to escape.",
      "Fabian Wakholi wrote the story and its English version for the African Storybook Project. Two lines of the reading differ from the English edition and are marked in the subtitles.",
      STORYBOOK_NOTE,
    ],
    themes: ["Famine", "Family", "Ogres", "Cleverness", "Survival"],
    storyType: ["Folktale", "Storybook Reading"],
    transcript: MULONGO,
    source: {
      credit: "Story and English version by Fabian Wakholi; read in Lumasaaba by Stella Maris Namae",
      publication: {
        title: "African Storybook Project, story 0165 “Mulongo ni wanasilikhe”, Global African Storybook Project audio",
        url: "https://global-asp.github.io/audio/asp/myx/0165_mulongo-ni-wanasilikhe_audio-slides.html",
      },
      license: BY_3,
      changes: STORYBOOK_CHANGES,
    },
    ...images(
      "mulongo-and-the-ogre",
      "An illustration of a thatched house in a banana garden",
      "An illustration of a family walking along a path in green hills",
    ),
    pullQuote: "Mulongo, his wife and children climbed down and took over the ogre’s home and belongings.",
  },
  {
    ...STORYBOOK,
    id: "lore-0041",
    slug: "children-of-wax",
    title: "Children of Wax",
    storyteller: "Elizabeth Namazzi",
    storytellerRole: "reader",
    storytellerBio:
      "Elizabeth Namazzi reads this Southern African folktale in Luganda, the language of the Baganda of central Uganda, for the Global African Storybook Project.",
    community: "Luganda speakers of Uganda",
    place: "Uganda",
    country: "Uganda",
    region: "Africa",
    coordinates: [32.6, 0.35],
    language: L.lg,
    duration: 138,
    description:
      "Children made of wax work only at night. When a brother longs for sunlight, his siblings find a beautiful way to carry him into the dawn.",
    storyContext: [
      "Children made of wax work only at night. When a brother longs for sunlight, his siblings find a beautiful way to carry him into the dawn.",
      "This is a traditional Southern African folktale from the African Storybook Project, translated into Luganda by Mwesigwa Joshua Waswa.",
      STORYBOOK_NOTE,
    ],
    themes: ["Family", "Sunlight", "Loss", "Birds", "Transformation"],
    storyType: ["Folktale", "Storybook Reading"],
    transcript: CHILDREN_OF_WAX,
    source: {
      credit: "Traditional Southern African folktale; Luganda translation by Mwesigwa Joshua Waswa; read by Elizabeth Namazzi",
      publication: {
        title: "African Storybook Project, story 0337 “Abaana abaava mu nvumbo”, Global African Storybook Project audio",
        url: "https://global-asp.github.io/audio/asp/lg/0337_abaana-abaava-mu-nvumbo_audio-slides.html",
      },
      license: BY_3,
      changes: STORYBOOK_CHANGES,
    },
    ...images(
      "children-of-wax",
      "An illustration of a wax child at an open door looking into the sunlight",
      "An illustration of a family working in moonlit fields",
    ),
    pullQuote: "When the sun rose, he flew away singing in the morning light.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0042",
    slug: "when-the-forest-fed-us",
    title: "When the Forest Fed Us",
    storyteller: "Archive speaker AR03",
    storytellerBio:
      "An Arta speaker from Quirino Province, in the northern Philippines, remembering childhood in the mountains of Disubu. The archive identifies the storyteller only by the code AR03.",
    community: "Arta people of Quirino",
    place: "Quirino Province, Luzon",
    country: "Philippines",
    region: "Asia",
    coordinates: [121.6, 16.3],
    language: L.atz,
    duration: 349,
    description:
      "An Arta speaker remembers the food of Disubu: the roots, fruits and seasonings of a forest that once sustained her community.",
    storyContext: [
      "An Arta speaker remembers the food of Disubu: the roots, fruits and seasonings of a forest that once sustained her community.",
      "The speaker recalls life at Disubu, upriver from Aglipay, before settlers arrived, and the move to Nagtipunan. Giwat, ippet and kangpeppet are named in Arta.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Food", "Forest", "Memory", "Hunting", "Childhood"],
    storyType: ["Life Story", "Customs and Knowledge"],
    transcript: WHEN_THE_FOREST_FED_US,
    source: {
      credit: "Recorded, transcribed and translated by Yukinori Kimoto",
      publication: {
        title: "Multi-CAST Arta, text mc_arta_disubu (doi:10.48564/unibafd-c0jd0-7qt52)",
        url: "https://doi.org/10.48564/unibafd-c0jd0-7qt52",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "when-the-forest-fed-us",
      "An illustration of a cooking pot steaming in a hillside shelter",
      "An illustration of a small house by a river among palms",
    ),
    pullQuote: "That was our life in Disubu in those days.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0043",
    slug: "a-language-is-a-people",
    title: "A Language Is a People",
    storyteller: "Ismail",
    storytellerRole: "storyteller (archive recording)",
    storytellerBio:
      "Ismail was born in 1951 and raised in Chirag, in Dagestan, by his grandmother Aysha. He worked in a shipbuilding factory and later taught in schools, and he tells his family’s history in Chirag Dargwa.",
    community: "Chirag village, Dagestan",
    place: "Chirag, Dagestan",
    country: "Russia",
    region: "Europe",
    coordinates: [47.55, 41.85],
    language: L.chirag,
    duration: 746,
    description:
      "Ismail remembers his grandfather, a village blacksmith, his grandmother’s perseverance, and his own life. His final plea is to keep speaking their language.",
    storyContext: [
      "Ismail remembers his grandfather, a village blacksmith, his grandmother’s perseverance, and his own life. His final plea is to keep speaking their language.",
      "This is a personal family history. Ismail tells of his grandfather Madjid, drowned crossing a river, his grandmother Aysha, who raised four children through hunger, and the uncles and father he lost or saw return.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Family", "Language", "Memory", "Hardship", "Identity"],
    storyType: ["Life Story", "Family History"],
    transcript: A_LANGUAGE_IS_A_PEOPLE,
    source: {
      credit: "Original recording and English translation by Dmitry Ganenkov; corpus by Ganenkov and Nils Norman Schiborr",
      publication: {
        title: "Multi-CAST Chirag, text mc_chirag_ismail (doi:10.48564/unibafd-gryr8-j8p15)",
        url: "https://doi.org/10.48564/unibafd-gryr8-j8p15",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "a-language-is-a-people",
      "An elderly man in front of a stone house in a mountain village",
      "A stone village on a steep mountainside",
    ),
    pullQuote: "If young people tell each other the stories that we told, the stories of our people, they will learn our language.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0044",
    slug: "the-reef-that-carried-him-home",
    title: "The Reef That Carried Him Home",
    storyteller: "Archive speaker VR06",
    storytellerBio:
      "A speaker of Vera'a from Vanua Lava, in the Banks Islands of Vanuatu. The archive identifies the storyteller only by the code VR06.",
    community: "Vera'a people of Vanua Lava",
    place: "Banks and Torres Islands",
    country: "Vanuatu",
    region: "Oceania",
    coordinates: [167.5, -13.8],
    language: L.vra,
    duration: 488,
    description:
      "A man from Lēmērig ventures out to a reef. Carried far from home by an extraordinary companion, he returns with a story that lives in the coastal landscape.",
    storyContext: [
      "A man from Lēmērig ventures out to a reef. Carried far from home by an extraordinary companion, he returns with a story that lives in the coastal landscape.",
      "This is a traditional story from Lēmērig. The reef carries the man to Hiw in the Torres Islands and back, and part of it remains offshore as the reef called Maltetrag.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Sea", "Reefs", "Journeys", "Spirits", "Homecoming"],
    storyType: ["Legend", "Traditional Story"],
    transcript: REEF_THAT_CARRIED_HIM_HOME,
    source: {
      credit: "Recorded and annotated in English by Stefan Schnell",
      publication: {
        title: "Multi-CAST Vera'a, text mc_veraa_isam (doi:10.48564/unibafd-es22h-1j872)",
        url: "https://doi.org/10.48564/unibafd-es22h-1j872",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "the-reef-that-carried-him-home",
      "An illustration of a man standing on a small reef in open sea",
      "An illustration of a rocky shore and palms in the Banks Islands",
    ),
    pullQuote: "Friend, climb onto my back. Then we can go.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0045",
    slug: "piipiiana-and-the-two-giants",
    title: "Piipiiana and the Two Giants",
    storyteller: "Archive speaker TP04",
    storytellerBio:
      "A speaker of Teop from Bougainville, in Papua New Guinea. The archive identifies the storyteller only by the code TP04.",
    community: "Teop speakers of Bougainville",
    place: "Bougainville Island",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [155.2, -5.6],
    language: L.tio,
    duration: 390,
    description:
      "A boy who bathes each morning in the river is discovered by two giants. His cleverness becomes his only way to survive.",
    storyContext: [
      "A boy who bathes each morning in the river is discovered by two giants. His cleverness becomes his only way to survive.",
      "Two giants, Rottennose and Blindeye, carry the boy off on a pole like a pig. It is a traditional Teop story, and its ending is violent.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Giants", "Cleverness", "Children", "Survival", "Rivers"],
    storyType: ["Folktale", "Traditional Story"],
    transcript: PIIPIIANA,
    source: {
      credit: "Recording project by Ulrike Mosel and Enoch Horai Magum; corpus by Mosel and Stefan Schnell",
      publication: {
        title: "Multi-CAST Teop, text mc_teop_viv (doi:10.48564/unibafd-03n2z-bm579)",
        url: "https://doi.org/10.48564/unibafd-03n2z-bm579",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "piipiiana-and-the-two-giants",
      "An illustration of a great tree with a small boy in its branches",
      "An illustration of a figure carrying a pole along a forest stream",
    ),
    pullQuote: "The poor boy wondered what to do.",
  },
  {
    ...ITOMAN,
    id: "lore-0046",
    slug: "prayers-before-the-boats",
    title: "Prayers Before the Boats",
    storyteller: "Hideo Miyagi",
    storytellerRole: "storyteller (archive recording)",
    storytellerBio:
      "Hideo Miyagi is an elder of Itoman, on Okinawa, who describes the prayers of the 2019 Yukkanuhii boat races. The account was recorded and translated into Japanese by the linguist Kanji Kato.",
    community: "Fishing families of Itoman",
    place: "Itoman, Okinawa",
    country: "Japan",
    region: "Asia",
    coordinates: [127.67, 26.12],
    language: L.ryu,
    duration: 897,
    description:
      "An elder recounts the prayers, races and rituals of Yukkanuhii in Itoman in 2019, a day rooted in the sea and the people who depend on it.",
    storyContext: [
      "An elder recounts the prayers, races and rituals of Yukkanuhii in Itoman in 2019, a day rooted in the sea and the people who depend on it.",
      "Yukkanuhii falls on the fourth day of the fifth lunar month, when Itoman’s three communities race their Hārē boats. The speaker refers to photographs that are not shown in the film.",
      ITOMAN_NOTE,
    ],
    themes: ["Sea", "Prayer", "Boat Races", "Fishing", "Community"],
    storyType: ["Customs and Knowledge", "Ritual"],
    transcript: PRAYERS_BEFORE_THE_BOATS,
    source: {
      credit: "Told by Hideo Miyagi; recorded and translated into Japanese by Kanji Kato, 2019",
      publication: {
        title: "Itoman Okinawan: Yukkanuhii ritual account (doi:10.5281/zenodo.12592977)",
        url: "https://doi.org/10.5281/zenodo.12592977",
      },
      license: BY_4,
      changes: ITOMAN_CHANGES,
    },
    ...images(
      "prayers-before-the-boats",
      "An illustration of rowers in Hārē boats with a red flag",
      "An illustration of boats racing in a harbour below green hills",
    ),
    pullQuote: "Yukkanuhii is said to begin with prayers and end with prayers.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0047",
    slug: "three-lessons-in-fortune",
    title: "Three Lessons in Fortune",
    storyteller: "Archive speaker NK01",
    storytellerBio:
      "A speaker of Northern Kurdish (Kurmanji) from the Erzurum and Muş oral tradition of eastern Anatolia. The archive identifies the storyteller only by the code NK01.",
    community: "Kurmanji-speaking Kurds of Erzurum and Muş",
    place: "Erzurum and Muş, eastern Anatolia",
    country: "Turkey",
    region: "Asia",
    coordinates: [41.8, 39.3],
    language: L.kmr,
    duration: 1236,
    description:
      "A king of the fairies, a blacksmith and a beggar appear in three traditional tales about fortune, human choices and the consequences of greed.",
    storyContext: [
      "A king of the fairies, a blacksmith and a beggar appear in three traditional tales about fortune, human choices and the consequences of greed.",
      "A pasha summons three strange men from the bazaar: a mullah who loved a fairy king’s daughter, a blacksmith haunted by ashes that were once gold, and a blind beggar who asks to be struck before he takes alms. Each tells his story.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Fortune", "Greed", "Fairies", "Love", "Regret"],
    storyType: ["Folktale", "Traditional Story"],
    transcript: THREE_LESSONS_IN_FORTUNE,
    source: {
      credit: "Recorded and translated by Geoffrey Haig, Maria Vollmer and Hanna Thiele",
      publication: {
        title: "Multi-CAST Northern Kurdish, text mc_nkurd_muserz03 (doi:10.48564/unibafd-6sbd4-r0868)",
        url: "https://doi.org/10.48564/unibafd-6sbd4-r0868",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "three-lessons-in-fortune",
      "An illustration of a blacksmith’s anvil with a cat beside it",
      "An illustration of a traveller on a mountain road",
    ),
    pullQuote: "I deserve a blow; that is my reward.",
  },
  {
    ...STORYBOOK,
    id: "lore-0048",
    slug: "anansi-and-wisdom",
    title: "Anansi and Wisdom",
    storyteller: "Lauwo George",
    storytellerRole: "reader",
    storytellerBio:
      "Lauwo George reads this Ghanaian folktale in Swahili for Storybooks Tanzania, part of the Global African Storybook Project.",
    community: "Swahili speakers of Tanzania",
    place: "Tanzania",
    country: "Tanzania",
    region: "Africa",
    coordinates: [35.7, -6.2],
    language: L.sw,
    duration: 184,
    description:
      "Anansi wishes to keep all the wisdom of the world inside a pot. But the simplest advice from his son reveals a truth no one can keep for themselves.",
    storyContext: [
      "Anansi wishes to keep all the wisdom of the world inside a pot. But the simplest advice from his son reveals a truth no one can keep for themselves.",
      "This is a Ghanaian folktale about Anansi the spider and Nyame, the god in the sky, from the African Storybook Project, translated into Swahili by Mutugi Kamundi.",
      STORYBOOK_NOTE,
    ],
    themes: ["Wisdom", "Greed", "Parents and Children", "Spiders", "Origins"],
    storyType: ["Folktale", "Storybook Reading"],
    transcript: ANANSI_AND_WISDOM,
    source: {
      credit: "Ghanaian folktale; Swahili translation by Mutugi Kamundi; read by Lauwo George",
      publication: {
        title: "African Storybook Project, Storybooks Tanzania 0006, Global African Storybook Project",
        url: "https://global-asp.github.io/storybooks-tanzania/stories/sw/0006/",
      },
      license: BY_3,
      changes: STORYBOOK_CHANGES,
    },
    ...images(
      "anansi-and-wisdom",
      "An illustration of a great tree in morning light",
      "An illustration of a clay pot beneath a tree near a village",
    ),
    pullQuote: "Wisdom was now free for anyone to take.",
  },
  {
    ...STORYBOOK,
    id: "lore-0049",
    slug: "the-honeyguides-revenge",
    title: "The Honeyguide’s Revenge",
    storyteller: "Lauwo George",
    storytellerRole: "reader",
    storytellerBio:
      "Lauwo George reads this Zulu folktale in Swahili for Storybooks Tanzania, part of the Global African Storybook Project.",
    community: "Swahili speakers of Tanzania",
    place: "Tanzania",
    country: "Tanzania",
    region: "Africa",
    coordinates: [35.7, -6.2],
    language: L.sw,
    duration: 434,
    description:
      "A honeyguide leads a hungry hunter to a hive. When the hunter refuses to share its reward, the bird teaches him a lesson in reciprocity.",
    storyContext: [
      "A honeyguide leads a hungry hunter to a hive. When the hunter refuses to share its reward, the bird teaches him a lesson in reciprocity.",
      "This is a Zulu folktale about Ngede the honeyguide and the young man Gingile, from the African Storybook Project, translated into Swahili by Brigid Simiyu.",
      STORYBOOK_NOTE,
    ],
    themes: ["Birds", "Honey", "Greed", "Reciprocity", "Revenge"],
    storyType: ["Folktale", "Storybook Reading"],
    transcript: HONEYGUIDES_REVENGE,
    source: {
      credit: "Zulu folktale; Swahili translation by Brigid Simiyu; read by Lauwo George",
      publication: {
        title: "African Storybook Project, Storybooks Tanzania 0072, Global African Storybook Project",
        url: "https://global-asp.github.io/storybooks-tanzania/stories/sw/0072/",
      },
      license: BY_3,
      changes: STORYBOOK_CHANGES,
    },
    ...images(
      "the-honeyguides-revenge",
      "An illustration of a honeycomb hanging in a tree",
      "An illustration of a bird on a branch above a hunter crossing dry grassland",
    ),
    pullQuote: "When they gather honey, they make sure to leave the honeyguide a large share!",
  },
  {
    ...MULTI_CAST,
    id: "lore-0050",
    slug: "why-the-crow-is-black",
    title: "Why the Crow Is Black",
    storyteller: "Archive speaker JG03",
    storytellerBio:
      "A speaker of Jinghpaw from the Kachin oral tradition of northern Myanmar. The archive identifies the storyteller only by the code JG03.",
    community: "Kachin (Jinghpaw) people",
    place: "Kachin State",
    country: "Myanmar",
    region: "Asia",
    coordinates: [97.4, 25.4],
    language: L.kac,
    duration: 192,
    description:
      "Long ago, the birds gathered for the Manau festival. They lent their finest feathers to a bird who then forgot the kindness that had made him beautiful.",
    storyContext: [
      "Long ago, the birds gathered for the Manau festival. They lent their finest feathers to a bird who then forgot the kindness that had made him beautiful.",
      "The Manau is the great Kachin dance festival. The proud bird is the Hkamhkam, which since that day calls only after dark.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Birds", "Pride", "Friendship", "Festivals", "Origins"],
    storyType: ["Folktale", "Origin Story"],
    transcript: WHY_THE_CROW_IS_BLACK,
    source: {
      credit: "Recorded, transcribed and annotated in English by Keita Kurabe",
      publication: {
        title: "Multi-CAST Jinghpaw, text mc_jinghpaw_manau (doi:10.48564/unibafd-jav5f-paa07)",
        url: "https://doi.org/10.48564/unibafd-jav5f-paa07",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "why-the-crow-is-black",
      "An illustration of a dark bird on a bare branch",
      "An illustration of a festival hall with Manau posts below misty hills",
    ),
    pullQuote: "Because he became proud, his friends took back their feathers.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0051",
    slug: "the-tree-tied-to-the-sky",
    title: "The Tree Tied to the Sky",
    storyteller: "Archive speaker BR02",
    storytellerBio:
      "A Bora grandmother from the Amazon of Colombia and Peru. The archive identifies the storyteller only by the code BR02.",
    community: "Bora people",
    place: "Colombian and Peruvian Amazon",
    country: "Peru",
    region: "South America",
    coordinates: [-72.0, -2.5],
    language: L.boa,
    duration: 770,
    description:
      "A grandmother recounts the origins of warfare, two heroes, and a mysterious war tree. The surviving recording ends before the tale is finished.",
    storyContext: [
      "A grandmother recounts the origins of warfare, two heroes, and a mysterious war tree. The surviving recording ends before the tale is finished.",
      "Two heroes, Páábɨhó lihyúné Tsíjcyátsotaáábe and Nómɨ́jtúcojééu, take on the war tree of the fishhook ants. The story includes people eating children who had been turned into animals, and the recording stops before the tale is finished.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Origins", "War", "Heroes", "Trees", "Grandparents"],
    storyType: ["Myth", "Traditional Story"],
    transcript: TREE_TIED_TO_THE_SKY,
    source: {
      credit: "Recorded by Frank Seifart and Tai Hong; original transcription and translation project by Clever Panduro",
      publication: {
        title: "Multi-CAST Bora, text mc_bora_meenujkatsi (doi:10.48564/unibafd-zcyz8-x7f04)",
        url: "https://doi.org/10.48564/unibafd-zcyz8-x7f04",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "the-tree-tied-to-the-sky",
      "An illustration of a forest path between great roots",
      "An illustration of misty rainforest seen from above",
    ),
    pullQuote: "That is why our ancestors played flutes when they went to war.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0052",
    slug: "the-mill-at-noon-summit",
    title: "The Mill at Noon Summit",
    storyteller: "Archive speaker, Sanzhi",
    storytellerBio:
      "A speaker of Sanzhi Dargwa from Dagestan, in the North Caucasus, telling a story of the Sanzhi people. The film does not give the archive’s code for the storyteller.",
    community: "Sanzhi Dargwa speakers",
    place: "Dagestan, North Caucasus",
    country: "Russia",
    region: "Europe",
    coordinates: [47.4, 42.3],
    language: L.dar,
    duration: 367,
    description:
      "A village builds a watermill, but the art of harnessing the river teaches its people unexpected lessons in ingenuity and listening.",
    storyContext: [
      "A village builds a watermill, but the art of harnessing the river teaches its people unexpected lessons in ingenuity and listening.",
      "The Noon Summit is the peak where the sun stands at midday, when the Sanzhi pray. The opening shot is a licensed photograph, “Faraway peak” by M. S. Gorbunova (CC BY-SA 4.0, Wikimedia Commons), framed and animated for the film.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Mills", "Water", "Ingenuity", "Village Life", "Humour"],
    storyType: ["Folktale", "Traditional Story"],
    transcript: MILL_AT_NOON_SUMMIT,
    source: {
      credit: "Multi-CAST Sanzhi Dargwa corpus by Diana Forker and Nils Norman Schiborr. Opening photograph “Faraway peak” by M. S. Gorbunova (CC BY-SA 4.0)",
      publication: {
        title: "Multi-CAST Sanzhi Dargwa (doi:10.48564/unibafd-fahwc-1ha62)",
        url: "https://doi.org/10.48564/unibafd-fahwc-1ha62",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "the-mill-at-noon-summit",
      "An illustration of a millstone beside a sack of grain",
      "An illustration of a wooden watermill on a mountain river",
    ),
    pullQuote: "You should know there can be no mill where there is no water.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0053",
    slug: "the-hot-springs-of-tuttaa",
    title: "The Hot Springs of Tuttaa",
    storyteller: "Archive speaker KM01",
    storytellerBio:
      "A speaker of Kamang from Alor Island, in eastern Indonesia. The archive identifies the storyteller only by the code KM01.",
    community: "Kamang people of Alor",
    place: "Alor Island, East Nusa Tenggara",
    country: "Indonesia",
    region: "Asia",
    coordinates: [124.8, -8.3],
    language: L.woi,
    duration: 422,
    description:
      "Old Aribei knows a secret path to the coast. When her neighbours discover it, the landscape is changed forever. An origin story of Tuttaa.",
    storyContext: [
      "Old Aribei knows a secret path to the coast. When her neighbours discover it, the landscape is changed forever. An origin story of Tuttaa.",
      "Aribei of Sutamaang Maremaang travels underground to the coastal market, until her neighbours block the holes. Her death, told plainly, gives the hot springs their name. A few passages are untranslated in the archive and are marked.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Origins", "Landscape", "Hot Springs", "Secrets", "Markets"],
    storyType: ["Origin Story", "Legend"],
    transcript: HOT_SPRINGS_OF_TUTTAA,
    source: {
      credit: "Recorded and translated by Katherine Walker, George Saad, Antoinette Schapper and Clemens Mayer",
      publication: {
        title: "Multi-CAST Kamang (2026), text mc_kamang_aribei (doi:10.48564/unibafd-ryx6m-gx868)",
        url: "https://doi.org/10.48564/unibafd-ryx6m-gx868",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "the-hot-springs-of-tuttaa",
      "An illustration of an old woman sitting on a beach with baskets",
      "An illustration of a path below a great tree above a bay",
    ),
    pullQuote: "To this day the hot water is still there. It is called Tuttaa.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0054",
    slug: "how-the-doe-lost-her-antlers",
    title: "How the Doe Lost Her Antlers",
    storyteller: "Archive speaker JG01",
    storytellerBio:
      "A speaker of Jinghpaw from the Kachin oral tradition of northern Myanmar. The archive identifies the storyteller only by the code JG01.",
    community: "Kachin (Jinghpaw) people",
    place: "Kachin State",
    country: "Myanmar",
    region: "Asia",
    coordinates: [97.4, 25.4],
    language: L.kac,
    duration: 198,
    description:
      "A young deer ignores her father’s warning and ventures into the forest. A Kachin tale about curiosity, danger and the shape of the world.",
    storyContext: [
      "A young deer ignores her father’s warning and ventures into the forest. A Kachin tale about curiosity, danger and the shape of the world.",
      "Long ago, the story says, female and male deer both had long antlers. A hunter’s bullet changed that.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Deer", "Disobedience", "Family", "Hunters", "Origins"],
    storyType: ["Folktale", "Origin Story"],
    transcript: DOE_LOST_HER_ANTLERS,
    source: {
      credit: "Recorded, transcribed and annotated in English by Keita Kurabe",
      publication: {
        title: "Multi-CAST Jinghpaw, text mc_jinghpaw_shanngayi (doi:10.48564/unibafd-jav5f-paa07)",
        url: "https://doi.org/10.48564/unibafd-jav5f-paa07",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "how-the-doe-lost-her-antlers",
      "An illustration of two young deer in a misty forest",
      "An illustration of a stag, a doe and a fawn among tall pines",
    ),
    pullQuote: "Now, the story goes, only male deer have long antlers.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0055",
    slug: "the-voice-of-the-conch",
    title: "The Voice of the Conch",
    storyteller: "Archive speaker TL03",
    storytellerBio:
      "A speaker of Tulil from East New Britain, in Papua New Guinea. The archive identifies the storyteller only by the code TL03.",
    community: "Tulil people of East New Britain",
    place: "East New Britain",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [151.9, -4.6],
    language: L.tlq,
    duration: 426,
    description:
      "A lizard and a turtle each claim a conch shell as a friend. The teller explains how it came to live in the sea, and demonstrates its calls.",
    storyContext: [
      "A lizard and a turtle each claim a conch shell as a friend. The teller explains how it came to live in the sea, and demonstrates its calls.",
      "After the story, the teller blows the conch as it is blown for church events, for arranging a marriage and to begin a dance. The opening seconds have no English in the archive.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Shells", "Sea", "Friendship", "Music", "Custom"],
    storyType: ["Origin Story", "Customs and Knowledge"],
    transcript: VOICE_OF_THE_CONCH,
    source: {
      credit: "Recorded, transcribed and translated by Chenxi Meng",
      publication: {
        title: "Multi-CAST Tulil (2019), text mc_tulil_lnsl (doi:10.48564/unibafd-h1wq5-wzh05)",
        url: "https://doi.org/10.48564/unibafd-h1wq5-wzh05",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "the-voice-of-the-conch",
      "An illustration of a conch shell on a woven mat by the sea",
      "An illustration of a turtle swimming beside a shell",
    ),
    pullQuote: "Today you’ll find her among the rocks under the sea, not on land, because of that struggle.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0056",
    slug: "the-strength-of-working-together",
    title: "The Strength of Working Together",
    storyteller: "Archive speaker, Tondano",
    storytellerBio:
      "A Tondano woman from Minahasa, in North Sulawesi, Indonesia, remembering her youth. The film does not give the archive’s code for the speaker.",
    community: "Tondano (Toulour) people of Minahasa",
    place: "Minahasa, North Sulawesi",
    country: "Indonesia",
    region: "Asia",
    coordinates: [124.9, 1.3],
    language: L.tdn,
    duration: 463,
    description:
      "An elder remembers mapalus, collective work, and how community sustained her through the uncertainty of the Permesta years.",
    storyContext: [
      "An elder remembers mapalus, collective work, and how community sustained her through the uncertainty of the Permesta years.",
      "She recalls the curfews and checkpoints when army troops came during the Permesta rebellion, an officer who pursued her though he was married, and the fields where thirty-seven people worked together. The rice-field scene is a licensed photograph, “Bagan di Danau Tondano” by Mardiansyah Nugraha (CC BY-SA 4.0, Wikimedia Commons).",
      MULTI_CAST_NOTE,
    ],
    themes: ["Community", "Work", "War", "Memory", "Youth"],
    storyType: ["Life Story", "Customs and Knowledge"],
    transcript: STRENGTH_OF_WORKING_TOGETHER,
    source: {
      credit: "Multi-CAST Tondano corpus by Timothy Brickell. Photograph “Bagan di Danau Tondano” by Mardiansyah Nugraha (CC BY-SA 4.0)",
      publication: {
        title: "Multi-CAST Tondano (doi:10.48564/unibafd-1nkkj-f9352)",
        url: "https://doi.org/10.48564/unibafd-1nkkj-f9352",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "the-strength-of-working-together",
      "An illustration of a ripe pineapple at the edge of a field",
      "An illustration of hands working the soil with a hoe",
    ),
    pullQuote: "We all worked together in the fields.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0057",
    slug: "until-we-grow-old",
    title: "Until We Grow Old",
    storyteller: "Archive speaker AR02",
    storytellerBio:
      "An Arta elder from Quirino Province, in the northern Philippines. The archive identifies the speaker only by the code AR02.",
    community: "Arta people of Quirino",
    place: "Quirino Province, Luzon",
    country: "Philippines",
    region: "Asia",
    coordinates: [121.6, 16.3],
    language: L.atz,
    duration: 254,
    description:
      "An Arta elder is invited to offer wedding advice. He passes on lessons about commitment, reconciliation and growing old together.",
    storyContext: [
      "An Arta elder is invited to offer wedding advice. He passes on lessons about commitment, reconciliation and growing old together.",
      "This is a wedding blessing given at an interviewer’s request, not a recording of a wedding. The interviewer’s pauses are noted in brackets.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Marriage", "Love", "Elders", "Advice", "Family"],
    storyType: ["Blessing", "Customs and Knowledge"],
    transcript: UNTIL_WE_GROW_OLD,
    source: {
      credit: "Recorded, transcribed and translated by Yukinori Kimoto",
      publication: {
        title: "Multi-CAST Arta, text mc_arta_marry (doi:10.48564/unibafd-c0jd0-7qt52)",
        url: "https://doi.org/10.48564/unibafd-c0jd0-7qt52",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "until-we-grow-old",
      "An illustration of a river village among forested hills",
      "An illustration of a thatched house beside a river in the forest",
    ),
    pullQuote: "Even when we are old men and women, she will love only you, until we die.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0058",
    slug: "the-riddle-of-the-rice-fields",
    title: "The Riddle of the Rice Fields",
    storyteller: "Archive speaker SB01",
    storytellerBio:
      "A speaker of Sumbawa (Samawa) from the island of Sumbawa, in Indonesia. The archive identifies the storyteller only by the code SB01.",
    community: "Sumbawa (Samawa) people",
    place: "Sumbawa Island, West Nusa Tenggara",
    country: "Indonesia",
    region: "Asia",
    coordinates: [117.4, -8.5],
    language: L.smw,
    duration: 406,
    description:
      "A poor family is held down by debt. A child’s riddle about his parents and the rice fields changes their fortune.",
    storyContext: [
      "A poor family is held down by debt. A child’s riddle about his parents and the rice fields changes their fortune.",
      "The story opens with the traditional rhyming formula of a Sumbawa storyteller. The boy’s riddle turns on pulling and planting rice seedlings, and on the river that floods between the fields and the village.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Riddles", "Debt", "Children", "Rice", "Cleverness"],
    storyType: ["Folktale", "Riddle Tale"],
    transcript: RIDDLE_OF_THE_RICE_FIELDS,
    source: {
      credit: "Recorded and translated by Asako Shiohara",
      publication: {
        title: "Multi-CAST Sumbawa, text mc_sumbawa_flood (doi:10.48564/unibafd-p63kx-vzd97)",
        url: "https://doi.org/10.48564/unibafd-p63kx-vzd97",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "the-riddle-of-the-rice-fields",
      "An illustration of hands planting rice seedlings",
      "An illustration of a village beside green rice fields",
    ),
    pullQuote: "My father went to kill someone alive. My mother went to bring a dead person back to life.",
  },
  {
    ...STORYBOOK,
    id: "lore-0059",
    slug: "why-hippos-have-no-hair",
    title: "Why Hippos Have No Hair",
    storyteller: "Mashael Muhanna",
    storytellerRole: "reader",
    storytellerBio:
      "Mashael Muhanna reads this African Storybook tale in Arabic for Storybooks Canada.",
    community: "Arabic reading of a Mozambican tale",
    place: "Mozambican tale, read in Arabic",
    country: "Mozambique",
    region: "Africa",
    coordinates: [35.5, -18.7],
    language: L.ar,
    duration: 158,
    description:
      "A hippo accidentally steps on a rabbit’s foot. The rabbit refuses her apology, and its revenge explains why hippos stay near the water.",
    storyContext: [
      "A hippo accidentally steps on a rabbit’s foot. The rabbit refuses her apology, and its revenge explains why hippos stay near the water.",
      "The story is by Basilio Gimo and David Ker for the African Storybook Project, translated into Arabic by Heba Tesheh and Maaouia Haj Mabrouk.",
      STORYBOOKS_CANADA_NOTE,
    ],
    themes: ["Animals", "Revenge", "Fire", "Forgiveness", "Origins"],
    storyType: ["Folktale", "Storybook Reading"],
    transcript: WHY_HIPPOS_HAVE_NO_HAIR,
    source: {
      credit: "Story by Basilio Gimo and David Ker; Arabic translation by Heba Tesheh and Maaouia Haj Mabrouk; read by Mashael Muhanna",
      publication: {
        title: "African Storybook Project, Storybooks Canada 0111 (Arabic)",
        url: "https://storybookscanada.ca/stories/ar/0111/",
      },
      license: BY_3,
      changes: STORYBOOK_CHANGES,
    },
    ...images(
      "why-hippos-have-no-hair",
      "An illustration of a hippo in the water at sunset",
      "An illustration of a hippo in tall grass by a river",
    ),
    pullQuote: "And to this day, for fear of fire, the hippo never goes far from the water.",
  },
  {
    ...STORYBOOK,
    id: "lore-0060",
    slug: "hen-and-eagle",
    title: "Hen and Eagle",
    storyteller: "Abenezer Chane",
    storytellerRole: "reader",
    storytellerBio:
      "Abenezer Chane reads this African Storybook tale in Amharic for Storybooks Canada.",
    community: "Amharic reading of a Kenyan tale",
    place: "Kenyan tale, read in Amharic",
    country: "Kenya",
    region: "Africa",
    coordinates: [37.9, 0.0],
    language: L.am,
    duration: 217,
    description:
      "The birds once walked everywhere. A clever plan gives them wings, but a borrowed sewing needle explains the rivalry between Hen and Eagle.",
    storyContext: [
      "The birds once walked everywhere. A clever plan gives them wings, but a borrowed sewing needle explains the rivalry between Hen and Eagle.",
      "The story is by Ann Nduku for the African Storybook Project, translated into Amharic by Dawit Girma.",
      STORYBOOKS_CANADA_NOTE,
    ],
    themes: ["Birds", "Friendship", "Debt", "Flight", "Origins"],
    storyType: ["Folktale", "Storybook Reading"],
    transcript: HEN_AND_EAGLE,
    source: {
      credit: "Story by Ann Nduku; Amharic translation by Dawit Girma; read by Abenezer Chane",
      publication: {
        title: "African Storybook Project, Storybooks Canada 0158 (Amharic)",
        url: "https://storybookscanada.ca/stories/am/0158/",
      },
      license: BY_3,
      changes: STORYBOOK_CHANGES,
    },
    ...images(
      "hen-and-eagle",
      "An illustration of an eagle flying over a village",
      "An illustration of feathers and a needle under a tree",
    ),
    pullQuote: "Forever after that, whenever Eagle appears, she finds Hen scratching in the sand for the needle.",
  },
  {
    ...STORYBOOK,
    id: "lore-0061",
    slug: "nozibele-and-the-three-hairs",
    title: "Nozibele and the Three Hairs",
    storyteller: "Ibrahim Ahmed",
    storytellerRole: "reader",
    storytellerBio:
      "Ibrahim Ahmed reads this African Storybook tale in Somali for Storybooks Canada.",
    community: "Somali reading of a South African tale",
    place: "South African tale, read in Somali",
    country: "South Africa",
    region: "Africa",
    coordinates: [27.9, -32.0],
    language: L.so,
    duration: 250,
    description:
      "Nozibele loses her way after visiting the river. A talking dog holds her in his home, but three magical hairs help her find her way back.",
    storyContext: [
      "Nozibele loses her way after visiting the river. A talking dog holds her in his home, but three magical hairs help her find her way back.",
      "The story is by Tessa Welch for the African Storybook Project, translated into Somali by Abdi Muse.",
      STORYBOOKS_CANADA_NOTE,
    ],
    themes: ["Cleverness", "Escape", "Dogs", "Girls", "Magic"],
    storyType: ["Folktale", "Storybook Reading"],
    transcript: NOZIBELE,
    source: {
      credit: "Story by Tessa Welch; Somali translation by Abdi Muse; read by Ibrahim Ahmed",
      publication: {
        title: "African Storybook Project, Storybooks Canada 0066 (Somali)",
        url: "https://storybookscanada.ca/stories/so/0066/",
      },
      license: BY_3,
      changes: STORYBOOK_CHANGES,
    },
    ...images(
      "nozibele-and-the-three-hairs",
      "An illustration of two girls walking toward a river valley",
      "An illustration of a child walking home along a road at sunrise",
    ),
    pullQuote: "“I’m here, under the bed,” said the first hair.",
  },
  {
    ...AMAZONIA,
    id: "lore-0062",
    slug: "the-monster-and-the-basket-of-stones",
    title: "The Monster and the Basket of Stones",
    storyteller: "Chief Kujussi Suyá",
    storytellerRole: "storyteller",
    storytellerBio:
      "Kujussi Suyá is a chief of the Kĩsêdjê people of the Xingu, in Mato Grosso, Brazil. This telling, in Kĩsêdjê, was recorded for the Voices from Amazonia collection, as Kujussi’s father used to tell it.",
    community: "Kĩsêdjê people of the Xingu",
    place: "Xingu, Mato Grosso",
    country: "Brazil",
    region: "South America",
    coordinates: [-52.4, -11.9],
    language: L.suy,
    duration: 583,
    description:
      "An ancestor goes into the forest and is captured by the monster Khátpy. His ingenuity offers him a way to escape, just as Kujussi’s father once told it.",
    storyContext: [
      "An ancestor goes into the forest and is captured by the monster Khátpy. His ingenuity offers him a way to escape, just as Kujussi’s father once told it.",
      "Knocked senseless while hunting monkeys, the forefather wakes inside the monster’s basket, waits for his moment and fills it with stones. The monster carries the rocks all the way home to his hungry children.",
      AMAZONIA_NOTE,
    ],
    themes: ["Monsters", "Cleverness", "Escape", "Hunting", "Forest"],
    storyType: ["Folktale", "Traditional Story"],
    transcript: MONSTER_AND_THE_BASKET_OF_STONES,
    source: {
      credit: "Told by Kujusi Suyá with Jamthô Suyá and Kawiri Suyá; recorded and translated by Rafael Nonato. On this and other worlds: Voices from Amazonia (2017), chapter 9",
      publication: {
        title: "Voices from Amazonia, Kĩsêdjê (doi:10.5281/zenodo.997437)",
        url: "https://doi.org/10.5281/zenodo.997437",
      },
      license: BY_4,
      changes: AMAZONIA_CHANGES,
    },
    ...images(
      "the-monster-and-the-basket-of-stones",
      "An illustration of a man walking alone down a forest path",
      "An illustration of tall trees in a misty forest",
    ),
    pullQuote: "“A big beast that is well dead is supposed to be light!”",
  },
  {
    ...AMAZONIA,
    id: "lore-0063",
    slug: "the-fox-who-came-before-dawn",
    title: "The Fox Who Came Before Dawn",
    storyteller: "Luiz Aikanã",
    storytellerRole: "storyteller",
    storytellerBio:
      "Luiz Aikanã is an Aikanã storyteller from Rondônia, in the southwestern Amazon of Brazil. This is the story Luiz’s grandmother Kwã’ĩ used to tell, recorded for the Voices from Amazonia collection.",
    community: "Aikanã people of Rondônia",
    place: "Rondônia, southwestern Amazon",
    country: "Brazil",
    region: "South America",
    coordinates: [-60.4, -12.7],
    language: L.tba,
    duration: 741,
    description:
      "Luiz tells a story from grandmother Kwã’ĩ: a fox impersonates a cousin and leads two girls away. Their return is a story of danger, compassion and healing.",
    storyContext: [
      "Luiz tells a story from grandmother Kwã’ĩ: a fox impersonates a cousin and leads two girls away. Their return is a story of danger, compassion and healing.",
      "Fox’s own mother takes pity on the hungry girls and leads them home, but they have begun to turn into foxes, and a shaman must cure them. The film shows the telling from 00:55 to 12:32 of the original recording.",
      AMAZONIA_NOTE,
    ],
    themes: ["Foxes", "Deception", "Family", "Healing", "Shamans"],
    storyType: ["Folktale", "Cautionary Tale"],
    transcript: FOX_WHO_CAME_BEFORE_DAWN,
    source: {
      credit: "Told by Luiz Aikanã with Cândida Aikanã; recorded and translated by Joshua Birchall and Hein van der Voort. On this and other worlds: Voices from Amazonia (2017), chapter 11. River footage “Rio Madeira Amazônia Brasil” by Brasil Silvaaa (CC BY 3.0)",
      publication: {
        title: "Voices from Amazonia, Aikanã (doi:10.5281/zenodo.885240)",
        url: "https://doi.org/10.5281/zenodo.885240",
      },
      license: BY_4,
      changes: AMAZONIA_CHANGES,
    },
    ...images(
      "the-fox-who-came-before-dawn",
      "An illustration of a fox on a forest path at dawn",
      "An illustration of sunlight through broad jungle leaves",
    ),
    pullQuote: "“You can’t talk like that with people,” my grandmother used to say.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0064",
    slug: "the-living-culture-of-asante",
    title: "The Living Culture of Asante",
    storyteller: "Kwadwo Brekyi (Raphael)",
    storytellerRole: "speaker",
    storytellerBio:
      "Kwadwo Brekyi, also known as Raphael, comes from Adanwomase in the Kwabre District of the Ashanti Region, Ghana. Kwadwo makes cheese from cow’s milk and contributes to Wikipedia.",
    community: "Asante (Ashanti) people",
    place: "Adanwomase, Ashanti Region",
    country: "Ghana",
    region: "Africa",
    coordinates: [-1.57, 6.82],
    language: L.tw,
    duration: 132,
    description:
      "Kwadwo Brekyi speaks in Twi about Asante culture: the Adowa dance, the Adae festival, Kente cloth, and the Asantehene, whose authority reaches beyond the Asante.",
    storyContext: [
      "Kwadwo Brekyi speaks in Twi about Asante culture: the Adowa dance, the Adae festival, Kente cloth, and the Asantehene, whose authority reaches beyond the Asante.",
      "Kwadwo explains why the Asantehene is called Otumfuo, “the Mighty”: even non-Asante peoples such as the Bono accept his rule, and village chiefs swear fealty to him.",
      WIKITONGUES_NOTE,
    ],
    themes: ["Kingship", "Festivals", "Dance", "Cloth", "Food", "Identity"],
    storyType: ["Customs and Knowledge", "Personal Account"],
    transcript: LIVING_CULTURE_OF_ASANTE,
    source: {
      credit: "Spoken by Kwadwo Brekyi (Raphael); recorded by Wikitongues. English from the translation published with the recording. Kente weaving footage by MohammedT10 (CC BY-SA 4.0)",
      publication: {
        title: "WIKITONGUES: Raphael speaking Twi (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Raphael_speaking_Twi.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_CHANGES,
    },
    ...images(
      "the-living-culture-of-asante",
      "Kwadwo Brekyi speaking in front of a stone wall",
      "Kwadwo Brekyi speaking to the camera",
    ),
    pullQuote: "There is so much beauty in our culture.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0065",
    slug: "the-voice-of-the-great-river",
    title: "The Voice of the Great River",
    storyteller: "Aydyn",
    storytellerRole: "speaker",
    storytellerBio:
      "Aydyn is a speaker of Tuvan from Tuva, in southern Siberia. Aydyn recorded this greeting on the eve of the day of the Tuvan language, from the bank of the Yenisey.",
    community: "Tuvan people",
    place: "Tuva, southern Siberia",
    country: "Russia",
    region: "Asia",
    coordinates: [94.45, 51.72],
    language: L.tyv,
    duration: 213,
    description:
      "On the eve of Tuvan Language Day, Aydyn speaks from the bank of the Yenisey, the great river, in praise of the Tuvan mother tongue.",
    storyContext: [
      "On the eve of Tuvan Language Day, Aydyn speaks from the bank of the Yenisey, the great river, in praise of the Tuvan mother tongue.",
      "Aydyn recalls the poet Anton Uyerzhaa, who heard Tuvan in the forest, the stream and the wind, and likens the language to the jaw harp and the shoor flute.",
      WIKITONGUES_NOTE,
    ],
    themes: ["Language", "Rivers", "Mountains", "Poetry", "Blessing", "Identity"],
    storyType: ["Blessing", "Personal Account"],
    transcript: VOICE_OF_THE_GREAT_RIVER,
    source: {
      credit: "Spoken by Aydyn; recorded by Wikitongues. English from the translation published with the recording",
      publication: {
        title: "WIKITONGUES: Aydyn speaking Tuvan (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Aydyn_speaking_Tuvan.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_CHANGES,
    },
    ...images(
      "the-voice-of-the-great-river",
      "Aydyn in a green Tuvan robe on a riverbank",
      "Aydyn speaking beside the river under a cloudy sky",
    ),
    pullQuote: "Like the boundless blue sky, my Tuvan language will endure forever.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0066",
    slug: "the-taste-of-home",
    title: "The Taste of Home",
    storyteller: "María",
    storytellerRole: "speaker",
    storytellerBio:
      "María is a Guarani speaker from the Paraguayan countryside who moved to Argentina to build a better life. María’s family still lives in Paraguay.",
    community: "Guarani speakers of Paraguay",
    place: "Paraguay, recorded in Argentina",
    country: "Paraguay",
    region: "South America",
    coordinates: [-57.3, -25.3],
    language: L.gn,
    duration: 199,
    description:
      "María left Paraguay for Argentina in search of a better life. In Guarani, María tells what is missed most: family, language and a mother’s cooking.",
    storyContext: [
      "María left Paraguay for Argentina in search of a better life. In Guarani, María tells what is missed most: family, language and a mother’s cooking.",
      "María longs for a mother’s sopa and chipa and fresh milk, finds Spanish hard, and keeps Guarani for the relatives who visit, who in turn find Argentina cold and cramped.",
      WIKITONGUES_NOTE,
    ],
    themes: ["Migration", "Home", "Food", "Family", "Language"],
    storyType: ["Life Story", "Personal Account"],
    transcript: TASTE_OF_HOME,
    source: {
      credit: "Spoken by María; recorded by Wikitongues. English from the translation published with the recording. Photograph “Chipa” by Cmasi (CC BY-SA 4.0)",
      publication: {
        title: "WIKITONGUES: María speaking Guarani (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_María_speaking_Guarani.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_CHANGES,
    },
    ...images(
      "the-taste-of-home",
      "María speaking in front of a pink wall with a hanging plant",
      "María talking to the camera at home",
    ),
    pullQuote: "What I really miss is my mother’s cooking.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0067",
    slug: "a-village-of-three-worlds",
    title: "A Village of Three Worlds",
    storyteller: "Raj Kamal",
    storytellerRole: "speaker",
    storytellerBio:
      "Raj Kamal is a Bagri speaker from a village in the Abohar area, on the border of Punjab, Rajasthan and Haryana. A former teacher, Raj Kamal was studying for an M.Phil. in Punjabi at Punjabi University, Patiala, when this was recorded.",
    community: "Bagri speakers",
    place: "Abohar, on the Punjab, Rajasthan and Haryana border",
    country: "India",
    region: "Asia",
    coordinates: [74.2, 30.1],
    language: L.bgq,
    duration: 186,
    description:
      "Raj Kamal’s village sits where Punjab, Rajasthan and Haryana meet, and it mixes all three cultures. In Bagri, Raj Kamal describes its clothes, food, festivals and pilgrimages.",
    storyContext: [
      "Raj Kamal’s village sits where Punjab, Rajasthan and Haryana meet, and it mixes all three cultures. In Bagri, Raj Kamal describes its clothes, food, festivals and pilgrimages.",
      "The family came from Jaisalmer by way of Hanumangarh some eighty or ninety years ago. Kadhi and seera are cooked when someone dies, and pilgrims go to Salasar, Runechha and Deshnok.",
      WIKITONGUES_NOTE,
    ],
    themes: ["Village Life", "Borders", "Food", "Clothing", "Festivals", "Family history"],
    storyType: ["Customs and Knowledge", "Life Story"],
    transcript: VILLAGE_OF_THREE_WORLDS,
    source: {
      credit: "Spoken by Raj Kamal; recorded by Wikitongues. English from the translation published with the recording. Footage from “A Punjab Village” (1925), British Instructional Films (public domain)",
      publication: {
        title: "WIKITONGUES: Raj speaking Bagri (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Raj_speaking_Bagri.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_CHANGES,
    },
    ...images(
      "a-village-of-three-worlds",
      "Raj Kamal standing outside a white university building",
      "Raj Kamal speaking to the camera outdoors",
    ),
    pullQuote: "My village has a mix of the cultures of these states.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0068",
    slug: "a-small-world-in-yiddish",
    title: "A Small World in Yiddish",
    storyteller: "Suri",
    storytellerRole: "speaker",
    storytellerBio:
      "Suri grew up speaking Yiddish in Williamsburg, Brooklyn, and still speaks it with family. Suri learned English only on starting school.",
    community: "Yiddish speakers of Williamsburg",
    place: "Williamsburg, Brooklyn",
    country: "United States",
    region: "North America",
    coordinates: [-73.96, 40.71],
    language: L.yi,
    duration: 413,
    description:
      "In Williamsburg, speak rich Satmar Yiddish and strangers will soon work out who your family is. Suri tells three stories of a very small world.",
    storyContext: [
      "In Williamsburg, speak rich Satmar Yiddish and strangers will soon work out who your family is. Suri tells three stories of a very small world.",
      "A shopkeeper was at camp with Suri’s father forty-five years ago; a teenage boy announces they are cousins; and a baker on Second Avenue turns out to be family, and calls before every holiday.",
      WIKITONGUES_NOTE,
    ],
    themes: ["Language", "Family", "Community", "Identity", "Humour"],
    storyType: ["Personal Account", "Anecdote"],
    transcript: SMALL_WORLD_IN_YIDDISH,
    source: {
      credit: "Spoken by Suri; recorded by Wikitongues. English from the translation published with the recording",
      publication: {
        title: "WIKITONGUES: Suri speaking Yiddish (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Suri_speaking_Yiddish.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_CHANGES,
    },
    ...images(
      "a-small-world-in-yiddish",
      "Suri talking at home, in a room with a white door",
      "Suri gesturing while speaking at home",
    ),
    pullQuote: "It is a small world when you walk through Williamsburg.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0069",
    slug: "finding-my-welsh-again",
    title: "Finding My Welsh Again",
    storyteller: "Sandra Wyn",
    storytellerRole: "speaker",
    storytellerBio:
      "Sandra Wyn was born in North Wales and lives in Ffynnongroyw. Sandra’s parents spoke Welsh but did not teach it to their children, so Sandra learned it as an adult.",
    community: "Welsh speakers of North Wales",
    place: "Ffynnongroyw, North Wales",
    country: "United Kingdom",
    region: "Europe",
    coordinates: [-3.3, 53.33],
    language: L.cy,
    duration: 130,
    description:
      "Sandra Wyn grew up hearing Welsh but not speaking it. After years working in England and Scotland, Sandra came home and learned it, to help it last.",
    storyContext: [
      "Sandra Wyn grew up hearing Welsh but not speaking it. After years working in England and Scotland, Sandra came home and learned it, to help it last.",
      "Sandra remembers poems learned for the Urdd Eisteddfod in the sixties, then night classes as an adult. The poem recited in the original recording is left out of this film.",
      WIKITONGUES_NOTE,
    ],
    themes: ["Language", "Learning", "Home", "Memory", "Identity"],
    storyType: ["Life Story", "Personal Account"],
    transcript: FINDING_MY_WELSH_AGAIN,
    source: {
      credit: "Spoken by Sandra Wyn; recorded by Wikitongues. English from the translation published with the recording. Footage of Rhaeadr Ewynnol, Betws-y-Coed, by Llywelyn2000 (CC BY-SA 4.0)",
      publication: {
        title: "WIKITONGUES: Sandra speaking Welsh (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Sandra_speaking_Welsh.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_CHANGES,
    },
    ...images(
      "finding-my-welsh-again",
      "Sandra Wyn smiling by a bright window",
      "Sandra Wyn speaking to the camera",
    ),
    pullQuote: "I want to do my part to make sure the Welsh language survives for years to come.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0070",
    slug: "the-humor-of-a-mother-tongue",
    title: "The Humor of a Mother Tongue",
    storyteller: "Ying Li",
    storytellerRole: "speaker",
    storytellerBio:
      "Ying Li comes from Tanghe County, Nanyang, in Henan Province, China, on the border with Hubei, and speaks the Tanghe variety of Henan Chinese.",
    community: "Henan Chinese speakers of Tanghe",
    place: "Tanghe County, Henan",
    country: "China",
    region: "Asia",
    coordinates: [112.81, 32.69],
    language: L.henan,
    duration: 246,
    description:
      "Ying Li shows how Henan Chinese differs from standard Mandarin: its own words for times of day, for animals, and a teacher’s unforgettable sayings.",
    storyContext: [
      "Ying Li shows how Henan Chinese differs from standard Mandarin: its own words for times of day, for animals, and a teacher’s unforgettable sayings.",
      "“Zhong” means okay; a snake is a “chang chong” and a cow is “ou”. Ying Li’s elementary maths teacher compared slow pupils to a turtle in a pot: the longer you stay, the worse you get.",
      WIKITONGUES_NOTE,
    ],
    themes: ["Language", "Humour", "Dialect", "School", "Animals"],
    storyType: ["Customs and Knowledge", "Personal Account"],
    transcript: HUMOR_OF_A_MOTHER_TONGUE,
    source: {
      credit: "Spoken by Ying Li; recorded by Wikitongues. English from the translation published with the recording",
      publication: {
        title: "WIKITONGUES: Ying speaking Henan Chinese (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Ying_speaking_Henan_Chinese.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_CHANGES,
    },
    ...images(
      "the-humor-of-a-mother-tongue",
      "Ying Li speaking in front of a guzheng",
      "Ying Li gesturing while explaining a word",
    ),
    pullQuote: "Very tough but very funny.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0071",
    slug: "so-that-our-script-may-live",
    title: "So That Our Script May Live",
    storyteller: "Varney Kamara and Omoru",
    storytellerRole: "speakers",
    storytellerBio:
      "Varney Kamara was born in Wonde, Liberia, where grandparents who came from Sierra Leone as warriors settled generations ago. Omoru speaks alongside, adding to what Varney has said.",
    community: "Vai people of Liberia",
    place: "Wonde, Grand Cape Mount",
    country: "Liberia",
    region: "Africa",
    coordinates: [-11.2, 7.0],
    language: L.vai,
    duration: 319,
    description:
      "Two Vai speakers hold up a book written entirely in the Vai script and ask the government and the wider world to help keep their language and its writing alive.",
    storyContext: [
      "Two Vai speakers hold up a book written entirely in the Vai script and ask the government and the wider world to help keep their language and its writing alive.",
      "Varney Kamara remembers Peace Corps volunteers who learned Vai and helped make books in the script, and schools that once taught it. Omoru appeals to leaders abroad: “please help us so that this book will not die down.”",
      WIKITONGUES_NOTE,
    ],
    themes: ["Language", "Writing", "Script", "Education", "Identity"],
    storyType: ["Appeal", "Customs and Knowledge"],
    transcript: SO_THAT_OUR_SCRIPT_MAY_LIVE,
    source: {
      credit: "Spoken by Varney Kamara and Omoru; recorded by Wikitongues. English from the translation published with the recording. Manuscript image “West Africa Vai Document”, British Library (CC0)",
      publication: {
        title: "WIKITONGUES: Varney and Omoru speaking Vai (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Varney_and_Omoru_speaking_Vai.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_CHANGES,
    },
    ...images(
      "so-that-our-script-may-live",
      "Varney Kamara speaking on a veranda, a schoolhouse behind",
      "Varney Kamara and Omoru seated together on a veranda",
    ),
    pullQuote: "Please help us so that this book will not die down.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0072",
    slug: "when-words-become-pictures",
    title: "When Words Become Pictures",
    storyteller: "Omar",
    storytellerRole: "speaker",
    storytellerBio:
      "Omar is from Jamaica and speaks Jamaican Patois with family and English, in a Jamaican accent, with almost everyone else.",
    community: "Jamaican Patois speakers",
    place: "Jamaica",
    country: "Jamaica",
    region: "North America",
    coordinates: [-77.3, 18.11],
    language: L.jam,
    duration: 269,
    description:
      "Omar talks about Jamaican Patois as a family heritage: a language spoken freely back home, kept for the people who understand it, and switched off and on everywhere else.",
    storyContext: [
      "Omar talks about Jamaican Patois as a family heritage: a language spoken freely back home, kept for the people who understand it, and switched off and on everywhere else.",
      "When Omar speaks deep Patois, even people from other islands tell Omar to “speak English”. With family, a few words are enough: “I’m showing them a picture, but I’m using words.”",
      WIKITONGUES_ANIMATED_NOTE,
    ],
    themes: ["Language", "Family", "Identity", "Home", "Code-switching"],
    storyType: ["Personal Account", "Reflection"],
    transcript: WHEN_WORDS_BECOME_PICTURES,
    source: {
      credit: "Spoken by Omar; recorded by Wikitongues. English from the translation published with the recording",
      publication: {
        title: "WIKITONGUES: Omar speaking English and Jamaican Patois (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Omar_Speaking_English_and_Jamaican_Patois.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_ANIMATED_CHANGES,
    },
    ...images(
      "when-words-become-pictures",
      "Omar in a grey knitted cap, smiling",
      "Omar speaking to the camera indoors",
    ),
    pullQuote: "I’m showing them a picture, but I’m using words.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0073",
    slug: "the-language-i-return-to",
    title: "The Language I Return To",
    storyteller: "Frederico (Freddie)",
    storytellerRole: "speaker",
    storytellerBio:
      "Frederico, known as Freddie, was born and raised in São Paulo and learned Portuguese and English at the same time. Freddie now lives in New York, while family and friends remain in São Paulo.",
    community: "Paulistas (people of São Paulo)",
    place: "São Paulo",
    country: "Brazil",
    region: "South America",
    coordinates: [-46.63, -23.55],
    language: L.pt,
    duration: 276,
    description:
      "Living in New York, Frederico speaks Portuguese only a few times a week, yet a week or two in São Paulo brings back the vocabulary, the accent and the logic of the language.",
    storyContext: [
      "Living in New York, Frederico speaks Portuguese only a few times a week, yet a week or two in São Paulo brings back the vocabulary, the accent and the logic of the language.",
      "Frederico describes how Portuguese holds a meaning that English does not: a clearer sense of roots, of Brazilian food and of a kind of human contact “unique in the world”.",
      WIKITONGUES_ANIMATED_NOTE,
    ],
    themes: ["Language", "Bilingualism", "Migration", "Identity", "Home"],
    storyType: ["Personal Account", "Reflection"],
    transcript: THE_LANGUAGE_I_RETURN_TO,
    source: {
      credit: "Spoken by Frederico; recorded by Wikitongues. English from the translation published with the recording",
      publication: {
        title: "WIKITONGUES: Freddie speaking Portuguese (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Freddie_speaking_Portuguese.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_ANIMATED_CHANGES,
    },
    ...images(
      "the-language-i-return-to",
      "Frederico speaking in a dimly lit room",
      "Frederico speaking, bookshelves behind",
    ),
    pullQuote: "Every place has its identity, Brazil has its own — ours.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0074",
    slug: "a-voice-for-madagascar",
    title: "A Voice for Madagascar",
    storyteller: "Candy",
    storytellerRole: "speaker",
    storytellerBio:
      "Candy is from Madagascar, studies multimedia and works as a translator for Global Voices. Candy recorded this at the Global Voices Summit in the Philippines.",
    community: "Malagasy speakers",
    place: "Madagascar",
    country: "Madagascar",
    region: "Africa",
    coordinates: [47.52, -18.91],
    language: L.mg,
    duration: 125,
    description:
      "Candy introduces the Malagasy language: its many dialects, from Betsileo to Antandroy, and the Merina variety that became the official language.",
    storyContext: [
      "Candy introduces the Malagasy language: its many dialects, from Betsileo to Antandroy, and the Merina variety that became the official language.",
      "Candy speaks Malagasy, French and English, and came to the Global Voices Summit to represent Malagasy people and promote their language.",
      WIKITONGUES_ILLUSTRATED_NOTE,
    ],
    themes: ["Language", "Dialects", "Youth", "Media", "Identity"],
    storyType: ["Personal Account"],
    transcript: A_VOICE_FOR_MADAGASCAR,
    source: {
      credit: "Spoken by Candy; recorded by Wikitongues. English from the translation published with the recording. Contextual photograph “Rice terraces, Madagascar” by Hardscarf (CC BY-SA 3.0)",
      publication: {
        title: "WIKITONGUES: Candy speaking Malagasy (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Candy_speaking_Malagasy.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_ILLUSTRATED_CHANGES,
    },
    ...images(
      "a-voice-for-madagascar",
      "Candy, wearing a red hair bow, speaking to the camera",
      "Candy speaking against a pale wall",
    ),
    pullQuote: "I am in the Philippines now to represent Malagasy people and to promote the Malagasy language.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0075",
    slug: "a-language-carried-through-snow",
    title: "A Language Carried Through Snow",
    storyteller: "Anass Sedrati",
    storytellerRole: "speaker",
    storytellerBio:
      "Anass Sedrati is a speaker of Moroccan Arabic (Darija) living in Sweden. Anass filmed this beside a frozen sea near Stockholm.",
    community: "Moroccan Arabic (Darija) speakers",
    place: "Morocco (recorded in Stockholm, Sweden)",
    country: "Morocco",
    region: "Africa",
    coordinates: [-6.84, 34.02],
    language: L.ary,
    duration: 304,
    description:
      "Standing in the snow beside a frozen sea, Anass explains Darija: a mix of Arabic, Tamazight, Spanish and French, spoken far beyond any border drawn on a map.",
    storyContext: [
      "Standing in the snow beside a frozen sea, Anass explains Darija: a mix of Arabic, Tamazight, Spanish and French, spoken far beyond any border drawn on a map.",
      "Anass describes the older town dialects and the countryside dialects brought by the Hilalian tribes, and asks every listener to take care of their language, “because it is part of your identity”.",
      WIKITONGUES_ANIMATED_NOTE,
    ],
    themes: ["Language", "Migration", "History", "Borders", "Identity"],
    storyType: ["Personal Account", "Customs and Knowledge"],
    transcript: A_LANGUAGE_CARRIED_THROUGH_SNOW,
    source: {
      credit: "Spoken by Anass Sedrati; recorded by Wikitongues and Anass Sedrati. English from the translation published with the recording",
      publication: {
        title: "WIKITONGUES: Anass speaking Moroccan Arabic (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Anass_speaking_Moroccan_Arabic.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_ANIMATED_CHANGES,
    },
    ...images(
      "a-language-carried-through-snow",
      "Anass in a winter coat in front of a snowy shore",
      "Anass beside a frozen sea under a cloudy sky",
    ),
    pullQuote: "I hope that you take care of your languages, because it is part of your identity, whether you like it or not!",
  },
  {
    ...WIKITONGUES,
    id: "lore-0076",
    slug: "two-words-for-water",
    title: "Two Words for Water",
    storyteller: "Aakriti Khaibri",
    storytellerRole: "speaker",
    storytellerBio:
      "Aakriti Khaibri was born into a Kashmiri family in Jammu and lives in Delhi. Kashmiri is Aakriti’s mother tongue.",
    community: "Kashmiri speakers",
    place: "Jammu and Kashmir",
    country: "India",
    region: "Asia",
    coordinates: [74.86, 32.73],
    language: L.ks,
    duration: 160,
    description:
      "Aakriti explains how one word can divide and connect: Kashmiri Muslims say “aab” for water, from Persian, while Kashmiri Hindus say “poen”.",
    storyContext: [
      "Aakriti explains how one word can divide and connect: Kashmiri Muslims say “aab” for water, from Persian, while Kashmiri Hindus say “poen”.",
      "Aakriti describes the Persian, Sanskrit and Dardic roots of Kashmiri, its scripts, Nastaliq, Sharada and now Devanagari, and asks for older languages and scripts to be passed on.",
      WIKITONGUES_ANIMATED_NOTE,
    ],
    themes: ["Language", "Writing", "Script", "Religion", "Heritage"],
    storyType: ["Personal Account", "Customs and Knowledge"],
    transcript: TWO_WORDS_FOR_WATER,
    source: {
      credit: "Spoken by Aakriti Khaibri; recorded by Wikitongues and Tushar Rakheja. English from the translation published with the recording. Contextual photograph “Dal Lake” by Beboo1710 (CC0)",
      publication: {
        title: "WIKITONGUES: Aakriti speaking Kashmiri (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Aakriti_speaking_Kashmiri.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_ANIMATED_CHANGES,
    },
    ...images(
      "two-words-for-water",
      "Aakriti speaking to the camera beside a doorway",
      "Aakriti speaking, a door and wall behind",
    ),
    pullQuote: "I feel we should work towards preserving our older languages, scripts, cultures.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0077",
    slug: "the-words-we-heard-at-home",
    title: "The Words We Heard at Home",
    storyteller: "Ivy",
    storytellerRole: "speaker",
    storytellerBio:
      "Ivy is a Shanghai native who grew up speaking Shanghainese at home and Putonghua (Mandarin) at school and at work.",
    community: "Shanghainese speakers",
    place: "Shanghai",
    country: "China",
    region: "Asia",
    coordinates: [121.47, 31.23],
    language: L.wuu,
    duration: 177,
    description:
      "Ivy remembers Shanghainese at home and Mandarin at school, and worries that many children in Shanghai, nieces and nephews among them, can no longer speak the language at all.",
    storyContext: [
      "Ivy remembers Shanghainese at home and Mandarin at school, and worries that many children in Shanghai, nieces and nephews among them, can no longer speak the language at all.",
      "In a city of immigrants, Ivy’s family also spoke the dialects of Ningbo and Suzhou. Shanghainese, Ivy says, is a pretty language “with a lot of music that you can sing”.",
      WIKITONGUES_ANIMATED_NOTE,
    ],
    themes: ["Language", "Family", "Schooling", "City Life", "Generations"],
    storyType: ["Personal Account", "Reflection"],
    transcript: THE_WORDS_WE_HEARD_AT_HOME,
    source: {
      credit: "Spoken by Ivy; recorded by Wikitongues. English from the translation published with the recording. Contextual photograph of Shanghai shikumen by Gerd Eichmann (CC BY-SA 4.0)",
      publication: {
        title: "WIKITONGUES: Ivy speaking Shanghainese (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Ivy_speaking_Shanghainese.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_ANIMATED_CHANGES,
    },
    ...images(
      "the-words-we-heard-at-home",
      "Ivy speaking in front of a red banner",
      "A shikumen lane in Shanghai",
    ),
    pullQuote: "Shanghainese is actually a very pretty language with a lot of music that you can sing.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0078",
    slug: "the-house-of-belonging",
    title: "The House of Belonging",
    storyteller: "Ona",
    storytellerRole: "speaker",
    storytellerBio:
      "Ona grew up in Alcúdia, on Mallorca, in a Catalan-speaking family, and has dreamed of New York since childhood.",
    community: "Catalan speakers of Mallorca",
    place: "Alcúdia, Mallorca",
    country: "Spain",
    region: "Europe",
    coordinates: [3.12, 39.85],
    language: L.ca,
    duration: 202,
    description:
      "Ona imagines home as a house that grows: the first floor is Mallorca and the lands where Catalan is spoken, and the floors above are still to be built.",
    storyContext: [
      "Ona imagines home as a house that grows: the first floor is Mallorca and the lands where Catalan is spoken, and the floors above are still to be built.",
      "For Ona, Catalan is more than a language. It carries history and values, and it is the language in which Ona learned to fight, to defend, to love and to hate.",
      WIKITONGUES_ANIMATED_NOTE,
    ],
    themes: ["Language", "Home", "Belonging", "Identity", "Youth"],
    storyType: ["Personal Account", "Reflection"],
    transcript: THE_HOUSE_OF_BELONGING,
    source: {
      credit: "Spoken by Ona; recorded by Wikitongues. English from the translation published with the recording. Contextual photograph of the old town of Alcúdia by Sergiy Galyonkin (CC BY-SA 2.0)",
      publication: {
        title: "WIKITONGUES: Ona speaking Catalan (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Ona_speaking_Catalan.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_ANIMATED_CHANGES,
    },
    ...images(
      "the-house-of-belonging",
      "Ona speaking beside a window",
      "The old town of Alcúdia, Mallorca",
    ),
    pullQuote: "My name is Ona and I’m still not sure where home is.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0079",
    slug: "giving-gaelic-a-future",
    title: "Giving Gaelic a Future",
    storyteller: "Rosemary",
    storytellerRole: "speaker",
    storytellerBio:
      "Rosemary grew up in Garrynamonie, South Uist, in a home where English was spoken, and learned Gaelic at school. Rosemary taught in Gaelic-medium education and now leads the Gaelic Book Council in Glasgow.",
    community: "Scottish Gaelic speakers",
    place: "South Uist, Outer Hebrides",
    country: "United Kingdom",
    region: "Europe",
    coordinates: [-7.39, 57.15],
    language: L.gd,
    duration: 97,
    description:
      "Rosemary’s father spoke Gaelic and Rosemary’s mother did not. Rosemary learned it at school and has spent a working life giving it a future.",
    storyContext: [
      "Rosemary’s father spoke Gaelic and Rosemary’s mother did not. Rosemary learned it at school and has spent a working life giving it a future.",
      "From Gaelic-medium classrooms to Gaelic centres across Scotland and now the Gaelic Book Council, Rosemary works to put more Gaelic books into the world and to help new writers live from their writing.",
      WIKITONGUES_ILLUSTRATED_NOTE,
    ],
    themes: ["Language", "Education", "Books", "Writing", "Revival"],
    storyType: ["Personal Account"],
    transcript: GIVING_GAELIC_A_FUTURE,
    source: {
      credit: "Spoken by Rosemary; recorded by Wikitongues. English from the translation published with the recording",
      publication: {
        title: "WIKITONGUES: Rosemary speaking Scottish Gaelic (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Rosemary_speaking_Scottish_Gaelic.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_ILLUSTRATED_CHANGES,
    },
    ...images(
      "giving-gaelic-a-future",
      "Rosemary speaking in front of bookshelves",
      "An illustrated croft on South Uist",
    ),
    pullQuote: "We are involved in supporting Gaelic writers and Gaelic publishers.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0080",
    slug: "seeing-home-from-far-away",
    title: "Seeing Home from Far Away",
    storyteller: "Eva",
    storytellerRole: "speaker",
    storytellerBio:
      "Eva is from the Netherlands and recorded this while spending a month in the United States.",
    community: "Dutch speakers",
    place: "Netherlands",
    country: "Netherlands",
    region: "Europe",
    coordinates: [4.9, 52.37],
    language: L.nl,
    duration: 125,
    description:
      "Eva never thought the Netherlands had much of a culture. A month in America changed that.",
    storyContext: [
      "Eva never thought the Netherlands had much of a culture. A month in America changed that.",
      "Far from home, Eva began to miss things and to hear how pretty Dutch is. Dutch people, Eva decides, are calm and “don’t long for much more than they have”.",
      WIKITONGUES_ANIMATED_NOTE,
    ],
    themes: ["Language", "Home", "Travel", "Identity", "Humour"],
    storyType: ["Personal Account", "Reflection"],
    transcript: SEEING_HOME_FROM_FAR_AWAY,
    source: {
      credit: "Spoken by Eva; recorded by Wikitongues. English from the translation published with the recording. Contextual images of Amsterdam by Oncewerecolours (CC BY-SA 4.0) and Quahadi (CC0)",
      publication: {
        title: "WIKITONGUES: Eva speaking Dutch (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Eva_speaking_Dutch.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_ANIMATED_CHANGES,
    },
    ...images(
      "seeing-home-from-far-away",
      "Eva smiling against a pale wall",
      "An Amsterdam canal under a blue sky",
    ),
    pullQuote: "I think it’s a pretty nice little country after all.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0081",
    slug: "a-life-in-the-cameron-highlands",
    title: "A Life in the Cameron Highlands",
    storyteller: "Marapun",
    storytellerRole: "speaker",
    storytellerBio:
      "Marapun (also written Marrappan) was born, raised and schooled in the Cameron Highlands of Malaysia. Marapun’s parents came from Namakkal in Tamil Nadu.",
    community: "Tamil Malaysians",
    place: "Cameron Highlands, Pahang",
    country: "Malaysia",
    region: "Asia",
    coordinates: [101.38, 4.47],
    language: L.ta,
    duration: 179,
    description:
      "Speaking in Tamil, Marapun invites the world to the Cameron Highlands, where Marapun has lived for all 57 years.",
    storyContext: [
      "Speaking in Tamil, Marapun invites the world to the Cameron Highlands, where Marapun has lived for all 57 years.",
      "Marapun names the family home at Guruvelli Thottam, the religions of Malaysia, the Subramaniam temple and the mossy forest that every visitor should see.",
      WIKITONGUES_ANIMATED_NOTE,
    ],
    themes: ["Home", "Migration", "Religion", "Place", "Hospitality"],
    storyType: ["Personal Account"],
    transcript: A_LIFE_IN_THE_CAMERON_HIGHLANDS,
    source: {
      credit: "Spoken by Marapun; recorded by Wikitongues and Kristen Tcherneshoff. English from the translation published with the recording. Contextual photograph of a Cameron Highlands tea plantation by Peter Gronemann (CC BY 2.0)",
      publication: {
        title: "WIKITONGUES: Marapun speaking Tamil (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Marapun_speaking_Tamil.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_ANIMATED_CHANGES,
    },
    ...images(
      "a-life-in-the-cameron-highlands",
      "Marapun in a patterned shirt in front of a stone wall",
      "A tea picker on a Cameron Highlands plantation",
    ),
    pullQuote: "Please come and visit Cameron Highlands.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0082",
    slug: "a-horsemans-childhood",
    title: "A Horseman’s Childhood",
    storyteller: "Alistair Crown",
    storytellerRole: "storyteller (archive recording)",
    storytellerBio:
      "Alistair Crown was born at Selling, Kent, in 1887 and was 88 when this was recorded. Alistair grew up in Molash, where the family kept the village shop and post office.",
    community: "Kent villagers",
    place: "Molash, Kent",
    country: "United Kingdom",
    region: "Europe",
    coordinates: [0.88, 51.23],
    language: L.kent,
    duration: 186,
    description:
      "Alistair Crown remembers a father who dealt in horses and earned a good name for genuine business, and the boys who rode every pony to see if it was safe.",
    storyContext: [
      "Alistair Crown remembers a father who dealt in horses and earned a good name for genuine business, and the boys who rode every pony to see if it was safe.",
      "Tradespeople came from Faversham and Canterbury for a pony to pull their carts. One that shied at a scrap of paper went to a man at Folkestone the boys called Slippery Joe.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Childhood", "Horses", "Trade", "Trust", "Village Life"],
    storyType: ["Personal Account", "Memoir"],
    transcript: A_HORSEMANS_CHILDHOOD,
    source: {
      credit: "Told by Alistair Crown, recorded in the 1970s. Multi-CAST English corpus, compiled by Nils Norman Schiborr",
      publication: {
        title: "Multi-CAST English, text mc_english_kent01 (doi:10.48564/unibafd-4nays-jwa80)",
        url: "https://doi.org/10.48564/unibafd-4nays-jwa80",
      },
      license: PUBLIC_DOMAIN,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "a-horsemans-childhood",
      "Illustration of two boys leading a horse down a country lane",
      "Illustration of a horse and cart in the Kent countryside",
    ),
    pullQuote: "He gradually got a good name for genuine business.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0083",
    slug: "mulan-in-the-storytellers-words",
    title: "Mulan, in the Storyteller’s Words",
    storyteller: "Archive speaker MD01",
    storytellerBio:
      "A Mandarin speaker from Xi’an, China. The archive identifies the storyteller only by the code MD01.",
    community: "Mandarin speakers of Xi’an",
    place: "Xi’an, Shaanxi",
    country: "China",
    region: "Asia",
    coordinates: [108.94, 34.34],
    language: L.cmn,
    duration: 638,
    description:
      "A storyteller in Xi’an retells the old legend of Hua Mulan, who took her father’s place in the army, and asks what it says about the equality of women and men.",
    storyContext: [
      "A storyteller in Xi’an retells the old legend of Hua Mulan, who took her father’s place in the army, and asks what it says about the equality of women and men.",
      "The telling follows Mulan through battles, a ruse in the night and the marshal who wished her to marry his daughter, until she returns home to her family. It is an oral retelling, distinct from modern screen versions.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Courage", "Women", "Duty", "Family", "War"],
    storyType: ["Legend", "Folktale"],
    transcript: MULAN_IN_THE_STORYTELLERS_WORDS,
    source: {
      credit: "Multi-CAST Mandarin corpus by Maria Vollmer",
      publication: {
        title: "Multi-CAST Mandarin, text mc_mandarin_hml (doi:10.48564/unibafd-bxcvm-m9e27)",
        url: "https://doi.org/10.48564/unibafd-bxcvm-m9e27",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "mulan-in-the-storytellers-words",
      "Illustration of a young woman in green beside her elderly father",
      "Illustration of riders setting out below misty mountains",
    ),
    pullQuote: "I took my father’s place for my country, not for fame.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0084",
    slug: "patima-and-the-fox",
    title: "Patima and the Fox",
    storyteller: "Archive speaker SD02",
    storytellerBio:
      "A speaker of Sanzhi Dargwa from Daghestan, in the Russian Caucasus. The archive identifies the storyteller only by the code SD02.",
    community: "Sanzhi Dargwa speakers",
    place: "Daghestan",
    country: "Russia",
    region: "Europe",
    coordinates: [47.8, 42.05],
    language: L.dar,
    duration: 346,
    description:
      "While Patima gathers walnuts in the forest, a wolf swallows her sisters. A passing fox has a plan.",
    storyContext: [
      "While Patima gathers walnuts in the forest, a wolf swallows her sisters. A passing fox has a plan.",
      "The fox lures the wolf onto the ice, freezes him fast and calls “Fork, spade, qixunaj!” for Patima to come running. The sisters are saved, and the fox, fed and given a bed of grass, grumbles that the family surely kept the cotton wool for themselves.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Sisters", "Cleverness", "Animals", "Rescue", "Humour"],
    storyType: ["Folktale", "Animal Tale"],
    transcript: PATIMA_AND_THE_FOX,
    source: {
      credit: "Multi-CAST Sanzhi Dargwa corpus by Diana Forker and Nils Norman Schiborr",
      publication: {
        title: "Multi-CAST Sanzhi Dargwa, text mc_sanzhi_patima (doi:10.48564/unibafd-fahwc-1ha62)",
        url: "https://doi.org/10.48564/unibafd-fahwc-1ha62",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "patima-and-the-fox",
      "Illustration of a girl with a sack walking into a forest",
      "Illustration of a fox crossing a frozen lake",
    ),
    pullQuote: "Fork, spade, qixunaj!",
  },
  {
    ...MULTI_CAST,
    id: "lore-0085",
    slug: "the-owl-who-flew-low",
    title: "The Owl Who Flew Low",
    storyteller: "Archive speaker NF03",
    storytellerBio:
      "A speaker of Nafsan from Efate, Vanuatu. The archive identifies the storyteller only by the code NF03.",
    community: "Nafsan speakers of South Efate",
    place: "Efate",
    country: "Vanuatu",
    region: "Oceania",
    coordinates: [168.4, -17.68],
    language: L.erk,
    duration: 222,
    description:
      "The hawk has an herb that lets a bird fly high. When the owl’s share is drunk by another bird, the mlapuas, the owl is left to fly low.",
    storyContext: [
      "The hawk has an herb that lets a bird fly high. When the owl’s share is drunk by another bird, the mlapuas, the owl is left to fly low.",
      "The mlapuas drinks the owl’s herbs and gives the owl plain water. When the birds fly, the mlapuas beats even the hawk, and the owl stays below. The film keeps the Nafsan bird name rather than guessing the species.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Birds", "Trickery", "Origins", "Nature"],
    storyType: ["Animal Tale", "Origin Story"],
    transcript: THE_OWL_WHO_FLEW_LOW,
    source: {
      credit: "Multi-CAST Nafsan corpus by Nick Thieberger and Timothy Brickell",
      publication: {
        title: "Multi-CAST Nafsan, text mc_nafsan_maal (doi:10.48564/unibafd-jq8x6-d8p78)",
        url: "https://doi.org/10.48564/unibafd-jq8x6-d8p78",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "the-owl-who-flew-low",
      "Illustration of an owl beside a bowl of herbs",
      "Illustration of a hawk over a Vanuatu coast",
    ),
    pullQuote: "The owl can’t fly high because it did not drink the herbs.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0086",
    slug: "the-garden-that-raised-us",
    title: "The Garden That Raised Us",
    storyteller: "Archive speaker MP03",
    storytellerBio:
      "A speaker of Matukar Panau from Madang Province, Papua New Guinea. The archive identifies the storyteller only by the code MP03.",
    community: "Matukar Panau speakers",
    place: "Madang Province",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [145.82, -4.95],
    language: L.mjk,
    duration: 162,
    description:
      "A woman tells her family’s story: a Matugar mother and a Kudag father, a marriage, a new village, and children raised on gardens, sago and fish.",
    storyContext: [
      "A woman tells her family’s story: a Matugar mother and a Kudag father, a marriage, a new village, and children raised on gardens, sago and fish.",
      "Her husband plants betel nut and cocoa, and the money buys the children’s clothes for school. The house is getting old and has no light, but the family has lived this way until today.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Family", "Gardens", "Food", "Children", "Hardship"],
    storyType: ["Personal Account", "Life Story"],
    transcript: THE_GARDEN_THAT_RAISED_US,
    source: {
      credit: "Multi-CAST Matukar Panau corpus by Danielle Barth, Kira Davey and Maria Matheas",
      publication: {
        title: "Multi-CAST Matukar Panau, text mc_matukar_kadagoi (doi:10.48564/unibafd-0sa31-g8r71)",
        url: "https://doi.org/10.48564/unibafd-0sa31-g8r71",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "the-garden-that-raised-us",
      "Illustration of a garden among palms",
      "Illustration of fish drying on a mat beside a canoe",
    ),
    pullQuote: "We made gardens, we made sago.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0087",
    slug: "why-the-wallaby-leaps",
    title: "Why the Wallaby Leaps",
    storyteller: "Archive speaker TL04",
    storytellerBio:
      "A speaker of Tulil from East New Britain, Papua New Guinea. The archive identifies the storyteller only by the code TL04.",
    community: "Tulil speakers",
    place: "East New Britain",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [151.95, -4.5],
    language: L.tlq,
    duration: 517,
    description:
      "Dog and Wallaby once walked on four legs and were good friends, until Dog invited Wallaby to swim across the sea.",
    storyContext: [
      "Dog and Wallaby once walked on four legs and were good friends, until Dog invited Wallaby to swim across the sea.",
      "Halfway across, Dog tells Wallaby to hold on by putting both hands in his mouth, and bites them short. Ever since, the wallaby leaps on long legs and tail, and the dog can never catch it.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Animals", "Friendship", "Betrayal", "Origins", "The Sea"],
    storyType: ["Animal Tale", "Origin Story"],
    transcript: WHY_THE_WALLABY_LEAPS,
    source: {
      credit: "Multi-CAST Tulil corpus by Chenxi Meng",
      publication: {
        title: "Multi-CAST Tulil, text mc_tulil_lrdw (doi:10.48564/unibafd-h1wq5-wzh05)",
        url: "https://doi.org/10.48564/unibafd-h1wq5-wzh05",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "why-the-wallaby-leaps",
      "Illustration of a wallaby holding greens",
      "Illustration of a dog and a wallaby swimming",
    ),
    pullQuote: "Until today, the dog cannot catch the wallaby.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0088",
    slug: "the-harvest-of-nutmeg",
    title: "The Harvest of Nutmeg",
    storyteller: "Archive speaker UR04",
    storytellerBio:
      "A speaker of Uruangnirin from the Karas Islands, West Papua, Indonesia. The archive identifies the speaker only by the code UR04.",
    community: "Uruangnirin speakers",
    place: "Karas Islands, West Papua",
    country: "Indonesia",
    region: "Asia",
    coordinates: [132.75, -3.45],
    language: L.urn,
    duration: 155,
    description:
      "Four sacks of nutmeg, peeled, dried over the fire and sold in Fakfak for six million rupiah, become the stock for a little shop.",
    storyContext: [
      "Four sacks of nutmeg, peeled, dried over the fire and sold in Fakfak for six million rupiah, become the stock for a little shop.",
      "Twice a year the nutmeg harvest comes in, and it is the main income in Papua: sugar, onions, noodles and shrimp paste bought with its yield.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Work", "Harvest", "Trade", "Family", "Livelihood"],
    storyType: ["Personal Account", "Customs and Knowledge"],
    transcript: THE_HARVEST_OF_NUTMEG,
    source: {
      credit: "Multi-CAST Uruangnirin corpus by Eline Visser. Contextual photograph “Nutmeg fruit with kernel and mace” by Slashme (CC BY-SA 4.0)",
      publication: {
        title: "Multi-CAST Uruangnirin, text mc_uruangnirin_nutmeg2 (doi:10.48564/unibafd-jyv7d-5hk35)",
        url: "https://doi.org/10.48564/unibafd-jyv7d-5hk35",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "the-harvest-of-nutmeg",
      "A hand holding an opened nutmeg fruit with red mace",
      "Illustration of nutmeg drying under a thatched shelter",
    ),
    pullQuote: "That’s our income, our main income in Papua.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0089",
    slug: "lanangmates-curious-bargains",
    title: "Lanangmate’s Curious Bargains",
    storyteller: "Archive speaker SB04",
    storytellerBio:
      "A speaker of Samawa (Sumbawa) from the island of Sumbawa, Indonesia. The archive identifies the storyteller only by the code SB04.",
    community: "Samawa people",
    place: "Sumbawa",
    country: "Indonesia",
    region: "Asia",
    coordinates: [117.5, -8.55],
    language: L.smw,
    duration: 320,
    description:
      "Lanangmate sets an eel trap in the middle of a field, and catches termites. Every loss after that becomes a bargain.",
    storyContext: [
      "Lanangmate sets an eel trap in the middle of a field, and catches termites. Every loss after that becomes a bargain.",
      "Termites for a fowl, a fowl for a pounding stick, the stick for a buffalo, the buffalo for jackfruit, the jackfruit for seven girls, and in the end, a stone that is no use at all.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Trickery", "Exchange", "Humour", "Journeys"],
    storyType: ["Folktale", "Trickster Tale"],
    transcript: LANANGMATES_CURIOUS_BARGAINS,
    source: {
      credit: "Multi-CAST Sumbawa corpus by Asako Shiohara",
      publication: {
        title: "Multi-CAST Sumbawa, text mc_sumbawa_nuntut (doi:10.48564/unibafd-p63kx-vzd97)",
        url: "https://doi.org/10.48564/unibafd-p63kx-vzd97",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "lanangmates-curious-bargains",
      "Illustration of a hen on a wooden beam",
      "Illustration of a buffalo resting under a jackfruit tree",
    ),
    pullQuote: "There was no use for the stone.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0090",
    slug: "when-the-elders-made-peace",
    title: "When the Elders Made Peace",
    storyteller: "Archive speaker AR02",
    storytellerBio:
      "An Arta speaker from Quirino Province, Luzon, in the Philippines, retelling a father’s account. The archive identifies the storyteller only by the code AR02.",
    community: "Arta people",
    place: "Quirino Province, Luzon",
    country: "Philippines",
    region: "Asia",
    coordinates: [121.55, 16.25],
    language: L.atz,
    duration: 188,
    description:
      "After the war, the Arta and the Bugkalot fought for years. Then their elders agreed to shake hands, and each carried the promise home.",
    storyContext: [
      "After the war, the Arta and the Bugkalot fought for years. Then their elders agreed to shake hands, and each carried the promise home.",
      "This film is a closing excerpt of a longer recording that also holds painful memories of wartime violence; it keeps only the account of reconciliation. It is one person’s inherited testimony, not a complete history.",
      MULTI_CAST_NOTE,
    ],
    themes: ["Peace", "Elders", "Conflict", "Memory", "Community"],
    storyType: ["Personal Account", "Oral History"],
    transcript: WHEN_THE_ELDERS_MADE_PEACE,
    source: {
      credit: "Multi-CAST Arta corpus by Yukinori Kimoto",
      publication: {
        title: "Multi-CAST Arta, text mc_arta_hapon (doi:10.48564/unibafd-c0jd0-7qt52)",
        url: "https://doi.org/10.48564/unibafd-c0jd0-7qt52",
      },
      license: BY_4,
      changes: MULTI_CAST_CHANGES,
    },
    ...images(
      "when-the-elders-made-peace",
      "Illustration of two hands clasped in a handshake",
      "Illustration of a river valley in the hills of Luzon",
    ),
    pullQuote: "You tell your Bugkalot friends; I will tell my Arta friends. We are no longer fighting.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0091",
    slug: "a-language-without-barriers",
    title: "A Language Without Barriers",
    storyteller: "Eetu",
    storytellerRole: "signer",
    storytellerBio:
      "Eetu is a Finnish Sign Language user who works at Viparo, an interpreting company in Finland.",
    community: "Finnish Deaf community",
    place: "Helsinki",
    country: "Finland",
    region: "Europe",
    coordinates: [24.94, 60.17],
    language: L.fse,
    duration: 166,
    description:
      "In Finnish Sign Language, Eetu tells how Viparo began: a deaf interpreter, Markus Aro, was told no company would hire him, so he founded his own.",
    storyContext: [
      "In Finnish Sign Language, Eetu tells how Viparo began: a deaf interpreter, Markus Aro, was told no company would hire him, so he founded his own.",
      "Viparo grew from Markus and four interpreters to about fifty people, eight of them deaf. Every meeting there is bilingual, in signed and spoken language. The recording is silent: the story is told in sign, with English subtitles.",
      WIKITONGUES_SIGNED_NOTE,
    ],
    themes: ["Sign Language", "Work", "Access", "Deaf Community", "Equality"],
    storyType: ["Personal Account"],
    transcript: A_LANGUAGE_WITHOUT_BARRIERS,
    source: {
      credit: "Signed by Eetu; recorded by Kristen Tcherneshoff for Wikitongues. English from the translation published with the recording. Contextual photograph of Helsinki harbour by Az90210 (CC BY-SA 4.0)",
      publication: {
        title: "WIKITONGUES: Eetu signing Finnish Sign Language (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Eetu_signing_Finnish_Sign_Language.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_SIGNED_CHANGES,
    },
    ...images(
      "a-language-without-barriers",
      "Eetu signing in a navy shirt",
      "Eetu signing against a pale wall",
    ),
    // Signed, with no soundtrack: no Listen mode.
    video: { src: film("a-language-without-barriers"), poster: "/stories/a-language-without-barriers/thumbnail.jpg", burnedInSubtitles: true },
    pullQuote: "Our strength is bilingualism.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0092",
    slug: "the-butter-in-the-middle",
    title: "The Butter in the Middle",
    storyteller: "Archive speaker CH02",
    storytellerBio:
      "A speaker of Chirag Dargwa from Dagestan, in the Russian Caucasus, recorded in 2014. The archive identifies the storyteller only by the code CH02.",
    community: "Chirag Dargwa speakers",
    place: "Chirag, Dagestan",
    country: "Russia",
    region: "Europe",
    coordinates: [47.5, 41.8],
    language: L.chirag,
    duration: 276,
    description:
      "Kujche and Harataj long for a taste of their neighbours’ bartishan, so they stage a noisy quarrel to get themselves invited in.",
    storyContext: [
      "Kujche and Harataj long for a taste of their neighbours’ bartishan, so they stage a noisy quarrel to get themselves invited in.",
      "Seated at the neighbours’ tray, the couple keep up their pretend fight while quietly turning the dish so the melted butter runs their way. Ever since, people say of a couple who work well together: “They live like Kujche and Harataj.”",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Food", "Marriage", "Trickery", "Humour", "Neighbours"],
    storyType: ["Folktale", "Trickster Tale"],
    transcript: THE_BUTTER_IN_THE_MIDDLE,
    source: {
      credit: "Multi-CAST Chirag Dargwa corpus by Dmitry Ganenkov and Nils Norman Schiborr. Contextual photograph of the village of Grah, Dagestan (CC0)",
      publication: {
        title: "Multi-CAST Chirag Dargwa, text mc_chirag_bartishan (doi:10.48564/unibafd-gryr8-j8p15)",
        url: "https://doi.org/10.48564/unibafd-gryr8-j8p15",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    ...images(
      "the-butter-in-the-middle",
      "Illustration of an old man in a stone kitchen",
      "Illustration of a couple serving bartishan in a stone kitchen",
    ),
    pullQuote: "One cuts, the other sews.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0093",
    slug: "a-mothers-love",
    title: "A Mother’s Love",
    storyteller: "Archive speaker JG02",
    storytellerBio:
      "A speaker of Jinghpaw from the Kachin region of Myanmar, recorded in 2017. The archive identifies the storyteller only by the code JG02.",
    community: "Jinghpaw (Kachin) people",
    place: "Kachin State",
    country: "Myanmar",
    region: "Asia",
    coordinates: [97.5, 25.3],
    language: L.kac,
    duration: 234,
    description:
      "At the village fish-pond festival, a poor widow’s son is ashamed of his mother’s torn basket, and gives his best fish to others.",
    storyContext: [
      "At the village fish-pond festival, a poor widow’s son is ashamed of his mother’s torn basket, and gives his best fish to others.",
      "When the day is over and the rich families turn him away, the young man finds that only his mother has kept food for him. He apologises, and the storyteller draws the lesson: “Mother is a mother with no substitute.”",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Mothers", "Love", "Gratitude", "Poverty", "Shame"],
    storyType: ["Folktale", "Moral Tale"],
    transcript: A_MOTHERS_LOVE,
    source: {
      credit: "Multi-CAST Jinghpaw corpus by Keita Kurabe",
      publication: {
        title: "Multi-CAST Jinghpaw, text mc_jinghpaw_ganu (doi:10.48564/unibafd-jav5f-paa07)",
        url: "https://doi.org/10.48564/unibafd-jav5f-paa07",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    ...images(
      "a-mothers-love",
      "Illustration of a mother and son outside a bamboo house",
      "Illustration of villagers catching fish in a drained pond",
    ),
    pullQuote: "Mother is a mother with no substitute.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0094",
    slug: "the-boy-who-collected-languages",
    title: "The Boy Who Collected Languages",
    storyteller: "Archive speaker KM02",
    storytellerBio:
      "A speaker of Kamang from Alor Island, Indonesia, recorded in 2020. The archive identifies the speaker only by the code KM02.",
    community: "Kamang speakers",
    place: "Alor Island, East Nusa Tenggara",
    country: "Indonesia",
    region: "Asia",
    coordinates: [124.85, -8.25],
    language: L.woi,
    duration: 305,
    description:
      "As a child on Alor, KM02 would sit wherever another village’s language was spoken, just to learn it, and went to school without asking permission.",
    storyContext: [
      "As a child on Alor, KM02 would sit wherever another village’s language was spoken, just to learn it, and went to school without asking permission.",
      "From school in Apui and Kalabahi to government work and years alongside linguists, the speaker tells a life led by curiosity, and ends by explaining Kamang’s paired words: “its words cannot stand alone.”",
      MULTI_CAST_VIDEO_NOTE,
    ],
    themes: ["Language", "Childhood", "Education", "Curiosity", "Life Story"],
    storyType: ["Personal Account", "Life Story"],
    transcript: THE_BOY_WHO_COLLECTED_LANGUAGES,
    source: {
      credit: "Multi-CAST Kamang corpus by Katherine Walker, George Saad, Antoinette Schapper and Clemens Mayer. Contextual photograph of the Bay of Kalabahi, Alor, by Herman Darnel Ibrahim (CC BY-SA 3.0)",
      publication: {
        title: "Multi-CAST Kamang, text mc_kamang_childhood (doi:10.48564/unibafd-ryx6m-gx868)",
        url: "https://doi.org/10.48564/unibafd-ryx6m-gx868",
      },
      license: BY_4,
      changes: MULTI_CAST_VIDEO_CHANGES,
    },
    ...images(
      "the-boy-who-collected-languages",
      "The Kamang speaker smiling, seated on a carved chair",
      "The Kamang speaker seated in a room with green curtains",
    ),
    pullQuote: "Kamang, its words cannot stand alone.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0095",
    slug: "the-man-who-built-with-his-hands",
    title: "The Man Who Built with His Hands",
    storyteller: "Archive speaker TS01",
    storytellerBio:
      "A speaker of Tabasaran from Dagestan, in the Russian Caucasus, recorded in 2010. The archive identifies the storyteller only by the code TS01.",
    community: "Tabasaran people",
    place: "Dagestan, North Caucasus",
    country: "Russia",
    region: "Europe",
    coordinates: [48.15, 41.9],
    language: L.tab,
    duration: 390,
    description:
      "Orphaned as a boy, Nuradin, born in 1887, had no land, no cattle and no home, so he taught himself to build.",
    storyContext: [
      "Orphaned as a boy, Nuradin, born in 1887, had no land, no cattle and no home, so he taught himself to build.",
      "Nuradin learned masonry and carpentry job by job, then worked out how to cut and sew clothes from an old pair of trousers, measuring only with his hands. The houses and sheepskin coats he made are still in the village.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Work", "Craft", "Orphans", "Ingenuity", "Memory"],
    storyType: ["Oral History", "Life Story"],
    transcript: THE_MAN_WHO_BUILT_WITH_HIS_HANDS,
    source: {
      credit: "Multi-CAST Tabasaran corpus by Natalia Bogomolova, Dmitry Ganenkov and Nils Norman Schiborr. Contextual photograph of Luchek, Dagestan, by Supercube (CC BY-SA 4.0)",
      publication: {
        title: "Multi-CAST Tabasaran, text mc_tabasaran_nuradin (doi:10.48564/unibafd-vqjky-k8g84)",
        url: "https://doi.org/10.48564/unibafd-vqjky-k8g84",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    ...images(
      "the-man-who-built-with-his-hands",
      "Illustration of hands shaping a stone wall",
      "Illustration of a mason at a window above a mountain village",
    ),
    pullQuote: "He built houses in our village with his own hands.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0096",
    slug: "the-joke-in-the-shop",
    title: "The Joke in the Shop",
    storyteller: "Archive speaker SD03",
    storytellerBio:
      "A speaker of Sanzhi Dargwa from Dagestan, in the Russian Caucasus, recorded in 2011. The archive identifies the speaker only by the code SD03.",
    community: "Sanzhi Dargwa speakers",
    place: "Dagestan",
    country: "Russia",
    region: "Europe",
    coordinates: [47.6, 42.25],
    language: L.dar,
    duration: 139,
    description:
      "Two friends trade jokes in Dargwa about a roll of sticky tape, sure the shop assistant cannot understand them.",
    storyContext: [
      "Two friends trade jokes in Dargwa about a roll of sticky tape, sure the shop assistant cannot understand them.",
      "One tells the other to tape his mouth shut when he is drunk; the other answers that he chatters only when drunk, but his friend chatters when sober. Then it turns out the woman behind the counter is Dargwa too, and she cannot stop laughing.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Humour", "Friendship", "Language", "Work", "Everyday Life"],
    storyType: ["Personal Account", "Anecdote"],
    transcript: THE_JOKE_IN_THE_SHOP,
    source: {
      credit: "Multi-CAST Sanzhi Dargwa corpus by Diana Forker and Nils Norman Schiborr. Contextual photograph of the mountains of Dagestan by Liudmila Abramova (CC BY 4.0)",
      publication: {
        title: "Multi-CAST Sanzhi Dargwa, text mc_sanzhi_tape (doi:10.48564/unibafd-fahwc-1ha62)",
        url: "https://doi.org/10.48564/unibafd-fahwc-1ha62",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    ...images(
      "the-joke-in-the-shop",
      "Illustration of a shop assistant laughing",
      "Illustration of rolls of coloured tape on a shop shelf",
    ),
    pullQuote: "By God, that woman laughed very much.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0097",
    slug: "the-mother-who-swam-away",
    title: "The Mother Who Swam Away",
    storyteller: "Archive speaker KL01",
    storytellerBio:
      "A speaker of Kalamang from the Karas Islands, West Papua, Indonesia, recorded in 2018. The archive identifies the storyteller only by the code KL01.",
    community: "Kalamang speakers",
    place: "Karas Islands, West Papua",
    country: "Indonesia",
    region: "Asia",
    coordinates: [132.8, -3.6],
    language: L.kgv,
    duration: 366,
    description:
      "A mother leaves one crab to be roasted and warns her children not to eat it. When the little one is given a single claw, she walks into the sea.",
    storyContext: [
      "A mother leaves one crab to be roasted and warns her children not to eat it. When the little one is given a single claw, she walks into the sea.",
      "The children paddle out after her, asking the fish of the deep where their mother has gone. They bring her up long enough to feed the baby, and then she jumps back into the sea and sinks.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Mothers", "Children", "The Sea", "Loss", "Food"],
    storyType: ["Folktale"],
    transcript: THE_MOTHER_WHO_SWAM_AWAY,
    source: {
      credit: "Multi-CAST Kalamang corpus by Eline Visser",
      publication: {
        title: "Multi-CAST Kalamang, text mc_kalamang_keluer (doi:10.48564/unibafd-z9wt8-jwd54)",
        url: "https://doi.org/10.48564/unibafd-z9wt8-jwd54",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    ...images(
      "the-mother-who-swam-away",
      "Illustration of a mother and two children with a basket",
      "Illustration of children on the shore watching their mother swim out to sea",
    ),
    pullQuote: "Bake that crab, but don’t you eat it, my crab!",
  },
  {
    ...MULTI_CAST,
    id: "lore-0098",
    slug: "the-butterfly-lovers",
    title: "The Butterfly Lovers",
    storyteller: "Archive speaker MD03",
    storytellerBio:
      "A Mandarin speaker from China, recorded in 2015. The archive identifies the storyteller only by the code MD03.",
    community: "Mandarin speakers",
    place: "China",
    country: "China",
    region: "Asia",
    coordinates: [110.5, 33.5],
    language: L.cmn,
    duration: 486,
    description:
      "Zhu Yingtai dresses as a boy to study, and comes to love her schoolmate Liang Shanbo. The storyteller calls it “our Chinese Romeo and Juliet.”",
    storyContext: [
      "Zhu Yingtai dresses as a boy to study, and comes to love her schoolmate Liang Shanbo. The storyteller calls it “our Chinese Romeo and Juliet.”",
      "Zhu’s father promises her to another man, and Liang dies of grief. On her wedding day, Zhu stops at his grave; it opens, she joins him, and two butterflies fly out into the sunlight.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Love", "Education", "Women", "Family", "Loss"],
    storyType: ["Legend"],
    transcript: THE_BUTTERFLY_LOVERS,
    source: {
      credit: "Multi-CAST Mandarin corpus by Maria Vollmer",
      publication: {
        title: "Multi-CAST Mandarin, text mc_mandarin_lzh (doi:10.48564/unibafd-bxcvm-m9e27)",
        url: "https://doi.org/10.48564/unibafd-bxcvm-m9e27",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    ...images(
      "the-butterfly-lovers",
      "Illustration of Zhu Yingtai and Liang Shanbo in a courtyard",
      "Illustration of two butterflies over a misty garden",
    ),
    pullQuote: "Two beautiful butterflies flew out of the grave mound.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0099",
    slug: "the-whale-around-efate",
    title: "The Whale Around Efate",
    storyteller: "Archive speaker NF03",
    storytellerBio:
      "A speaker of Nafsan from Efate, Vanuatu, recorded in 1997. The archive identifies the storyteller only by the code NF03.",
    community: "Nafsan speakers of South Efate",
    place: "Efate",
    country: "Vanuatu",
    region: "Oceania",
    coordinates: [168.25, -17.8],
    language: L.erk,
    duration: 292,
    description:
      "On a visit in 1956, an elder answers the guests with a riddle about small fish and a whale, and then explains it.",
    storyContext: [
      "On a visit in 1956, an elder answers the guests with a riddle about small fish and a whale, and then explains it.",
      "The small fish feed on the rising tide, but the greedy whale waits, thrashing at sea, and comes in when the tide is out. The rings of rock around Efate’s points, the storyteller says, are still called whale dung: “a story from the old people.”",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["The Sea", "Greed", "Elders", "Place", "Riddles"],
    storyType: ["Oral Tradition", "Origin Story"],
    transcript: THE_WHALE_AROUND_EFATE,
    source: {
      credit: "Multi-CAST Nafsan corpus by Nick Thieberger and Timothy Brickell. Contextual images: Efate beach by HutheMeow and whale footage by Hughesdarren (both CC BY-SA 4.0)",
      publication: {
        title: "Multi-CAST Nafsan, text mc_nafsan_tafra (doi:10.48564/unibafd-jq8x6-d8p78)",
        url: "https://doi.org/10.48564/unibafd-jq8x6-d8p78",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    ...images(
      "the-whale-around-efate",
      "Illustration of an elder’s hands gesturing by the shore",
      "Illustration of the coast of Efate",
    ),
    pullQuote: "A story from the old people.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0100",
    slug: "the-stone-that-grew-to-the-sky",
    title: "The Stone That Grew to the Sky",
    storyteller: "Archive speaker SB02",
    storytellerBio:
      "A speaker of Samawa (Sumbawa) from the island of Sumbawa, Indonesia, recorded in 1997. The archive identifies the storyteller only by the code SB02.",
    community: "Samawa people",
    place: "Sumbawa",
    country: "Indonesia",
    region: "Asia",
    coordinates: [117.35, -8.45],
    language: L.smw,
    duration: 472,
    description:
      "Two hungry children play on the Langléló stone while their mother pounds rice. “Mother, give us rice before the stone grows too high!”",
    storyContext: [
      "Two hungry children play on the Langléló stone while their mother pounds rice. “Mother, give us rice before the stone grows too high!”",
      "The mother keeps working, pounding, winnowing, cooking, while the stone carries the children up out of reach. She calls on the birds, from the crow and the parrot to two little quails, to bring them down.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Mothers", "Children", "Hunger", "Birds", "Wonder"],
    storyType: ["Folktale", "Wonder Tale"],
    transcript: THE_STONE_THAT_GREW_TO_THE_SKY,
    source: {
      credit: "Multi-CAST Sumbawa corpus by Asako Shiohara. Contextual photograph of Sumbawa paddy fields by Torbenbrinker (CC BY-SA 3.0)",
      publication: {
        title: "Multi-CAST Sumbawa, text mc_sumbawa_langlelo (doi:10.48564/unibafd-p63kx-vzd97)",
        url: "https://doi.org/10.48564/unibafd-p63kx-vzd97",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    ...images(
      "the-stone-that-grew-to-the-sky",
      "Illustration of two children on a flat stone in the rice fields",
      "Illustration of a mother and children below a towering stone, a parrot overhead",
    ),
    pullQuote: "Mother, Mother, please give us rice, before the Langléló stone grows too high.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0101",
    slug: "the-promise-to-help-my-children",
    title: "The Promise to Help My Children",
    storyteller: "Archive speaker AR01",
    storytellerBio:
      "An Arta speaker from Quirino Province, Luzon, in the Philippines, recorded in 2018. The archive identifies the speaker only by the code AR01.",
    community: "Arta people",
    place: "Quirino Province, Luzon",
    country: "Philippines",
    region: "Asia",
    coordinates: [121.65, 16.15],
    language: L.atz,
    duration: 200,
    description:
      "A woman remembers falling ill as a child after sitting on an anthill, and the long sickness that left her with a disability.",
    storyContext: [
      "A woman remembers falling ill as a child after sitting on an anthill, and the long sickness that left her with a disability.",
      "Doctors could not cure her; at home, the neighbours said a small spirit had slapped her back. She recovered, gives thanks for her life, and ends with a promise to help her children and other Arta people. The film does not present the belief as a medical explanation.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Illness", "Disability", "Family", "Belief", "Gratitude"],
    storyType: ["Personal Account", "Life Story"],
    transcript: THE_PROMISE_TO_HELP_MY_CHILDREN,
    source: {
      credit: "Multi-CAST Arta corpus by Yukinori Kimoto. Contextual images: a road in Aritao, Quirino, by Judgefloro (public domain) and rice harvest footage by Yawrei (CC BY-SA 4.0)",
      publication: {
        title: "Multi-CAST Arta, text mc_arta_alisiya (doi:10.48564/unibafd-c0jd0-7qt52)",
        url: "https://doi.org/10.48564/unibafd-c0jd0-7qt52",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    ...images(
      "the-promise-to-help-my-children",
      "Illustration of hands folding a cloth",
      "Illustration of rice fields in the hills of Luzon",
    ),
    pullQuote: "I promised to help my children and other Arta people.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0102",
    slug: "the-pigeon-the-rat-and-the-turtle",
    title: "The Pigeon, the Rat and the Turtle",
    storyteller: "Archive speaker VR04",
    storytellerBio:
      "A speaker of Vera’a from Vanua Lava, in Vanuatu’s Banks Islands, recorded in 2007. The archive identifies the storyteller only by the code VR04.",
    community: "Vera’a speakers",
    place: "Vanua Lava, Banks Islands",
    country: "Vanuatu",
    region: "Oceania",
    coordinates: [167.45, -13.85],
    language: L.vra,
    duration: 564,
    description:
      "A pigeon in a tree and a rat in a log become friends. That night a flood carries the rat’s log out to sea.",
    storyContext: [
      "A pigeon in a tree and a rat in a log become friends. That night a flood carries the rat’s log out to sea.",
      "A turtle brings the rat back to shore, but is then caught by people to be baked. The rat and the pigeon find a clever way to free their rescuer.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Friendship", "Animals", "Rescue", "Gratitude", "The Sea"],
    storyType: ["Animal Tale", "Folktale"],
    transcript: THE_PIGEON_THE_RAT_AND_THE_TURTLE,
    source: {
      credit: "Multi-CAST Vera’a corpus by Stefan Schnell. Contextual footage: clownfish off Vanuatu by Nickj (CC BY-SA 3.0) and a sea turtle by Lady01v (CC BY-SA 4.0)",
      publication: {
        title: "Multi-CAST Vera’a, text mc_veraa_gaqg (doi:10.48564/unibafd-es22h-1j872)",
        url: "https://doi.org/10.48564/unibafd-es22h-1j872",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    ...images(
      "the-pigeon-the-rat-and-the-turtle",
      "Illustration of a pigeon, a rat and a turtle in the forest",
      "Illustration of a rat on a log at sea beside a turtle",
    ),
    pullQuote: "Hey, friend, now we’ll become friends.",
  },
  {
    ...MULTI_CAST,
    id: "lore-0103",
    slug: "fatik-and-the-speaking-bones",
    title: "Fatik and the Speaking Bones",
    storyteller: "Archive speaker NK02",
    storytellerBio:
      "A speaker of Northern Kurdish (Kurmanji) from eastern Türkiye, recorded in 2002. The archive identifies the storyteller only by the code NK02.",
    community: "Kurmanji-speaking Kurds",
    place: "Eastern Anatolia",
    country: "Turkey",
    region: "Asia",
    coordinates: [41.6, 39.1],
    language: L.kmr,
    duration: 741,
    description:
      "The orphan Fatik is mistreated by her stepmother and stepsister, but the bones of her mother’s cow can speak, and they help her.",
    storyContext: [
      "The orphan Fatik is mistreated by her stepmother and stepsister, but the bones of her mother’s cow can speak, and they help her.",
      "A silver slipper, a wedding, a girl hidden in a bread oven, and a bride who becomes roses, a foal, a tree and a golden needle before she wins her place again. A tale akin to Cinderella with a life of its own; like many old folktales, it ends harshly for the stepmother.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Orphans", "Stepfamily", "Magic", "Transformation", "Justice"],
    storyType: ["Folktale", "Wonder Tale"],
    transcript: FATIK_AND_THE_SPEAKING_BONES,
    source: {
      credit: "Multi-CAST Northern Kurdish corpus by Geoffrey Haig, Maria Vollmer and Hanna Thiele",
      publication: {
        title: "Multi-CAST Northern Kurdish, text mc_nkurd_muserz02 (doi:10.48564/unibafd-6sbd4-r0868)",
        url: "https://doi.org/10.48564/unibafd-6sbd4-r0868",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    ...images(
      "fatik-and-the-speaking-bones",
      "Illustration of Fatik seated outside a stone house",
      "Illustration of the Pasha’s son fitting the slipper on Fatik",
    ),
    pullQuote: "Through the Creator of the World, the cow’s bones gained the power of speech.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0104",
    slug: "the-languages-that-open-doors",
    title: "The Languages That Open Doors",
    storyteller: "Maxime Rioux",
    storytellerRole: "speaker",
    storytellerBio:
      "Maxime Rioux is a Québécois French speaker who spent a year travelling in 2015. Maxime recorded this for Wikitongues in Ljubljana, Slovenia.",
    community: "Québécois French speakers",
    place: "Québec",
    country: "Canada",
    region: "North America",
    coordinates: [-71.21, 46.81],
    language: L.frca,
    duration: 387,
    description:
      "In a café in Estonia, Maxime overhears a student say she is from Georgia, the country Maxime most longs to visit, and finds a way in through a game of Scrabble.",
    storyContext: [
      "In a café in Estonia, Maxime overhears a student say she is from Georgia, the country Maxime most longs to visit, and finds a way in through a game of Scrabble.",
      "A few words of Georgian learned the night before start a friendship, and the student, Natalia, turns Maxime’s journey to Georgia into an unforgettable one.",
      WIKITONGUES_ILLUSTRATED_NOTE,
    ],
    themes: ["Language", "Travel", "Friendship", "Chance", "Curiosity"],
    storyType: ["Personal Account"],
    transcript: THE_LANGUAGES_THAT_OPEN_DOORS,
    source: {
      credit: "Spoken by Maxime Rioux; recorded by Wikitongues. English from the translation published with the recording. Contextual photographs of Ushguli, Georgia, by Alen Ištoković (CC BY 3.0) and Rkoster (CC BY-SA 4.0)",
      publication: {
        title: "WIKITONGUES: Maxime speaking Québécois French (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Maxime_speaking_Qu%C3%A9becois_French.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_ILLUSTRATED_CHANGES,
    },
    ...images(
      "the-languages-that-open-doors",
      "Maxime laughing, in a patterned sweater",
      "Illustration of hands playing Scrabble in a café",
    ),
    pullQuote: "It was a pleasure! I hope I successfully shared with you a passion for Georgia.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0105",
    slug: "ile-ife-where-memory-becomes-art",
    title: "Ile-Ife: Where Memory Becomes Art",
    storyteller: "Tunde Odunlade",
    storytellerBio:
      "Tunde Odunlade is a Nigerian artist and dancer from Ile-Ife. Tunde was recorded speaking the Ife dialect of Yoruba in a gallery in Ibadan in 2021.",
    community: "Ife Yoruba",
    place: "Ile-Ife, Osun State",
    country: "Nigeria",
    region: "Africa",
    coordinates: [4.56, 7.48],
    language: L.yoife,
    duration: 241,
    description:
      "Tunde Odunlade speaks of Ile-Ife as the place all Yoruba people come from, and as a town that sings about everything.",
    storyContext: [
      "Tunde Odunlade speaks of Ile-Ife as the place all Yoruba people come from, and as a town that sings about everything.",
      "Tunde names Ife’s bronze casting, wood carving and iron smelting, its festivals and its many shrines, and its own foods: jaloke pounded yam with worowo soup.",
      WIKIMEDIA_NIGERIA_ANIMATED_NOTE,
    ],
    themes: ["Origins", "Art", "Food", "Festivals", "Identity"],
    storyType: ["Personal Account", "Oral History"],
    transcript: ILE_IFE_WHERE_MEMORY_BECOMES_ART,
    source: {
      credit: "Spoken by Tunde Odunlade; recorded by Tunde Oladimeji for the Wikimedia Nigeria Foundation. Contextual photographs: Ile-Ife palace by BOGA101, an Ife bronze head by CloudyMyst and yams by Antoshananarivo (all CC BY-SA 4.0)",
      publication: {
        title: "Short oral history of Ile-Ife in Ile-Ife language by a native speaker (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:Short_oral_history_of_Ile_Ife_in_Ile-Ife_language_by_a_native_speaker.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_ANIMATED_CHANGES,
    },
    ...images(
      "ile-ife-where-memory-becomes-art",
      "Tunde Odunlade in a beaded cap, in a gallery",
      "Tunde Odunlade speaking in front of paintings",
    ),
    pullQuote: "There’s nothing happening in Ife that the people won’t sing about.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0106",
    slug: "finding-my-voice-again",
    title: "Finding My Voice Again",
    storyteller: "Castelline Tilus",
    storytellerRole: "speaker",
    storytellerBio:
      "Castelline Tilus grew up in Jean-Rabel, Haiti, where both parents taught at the high school, and was sent to live with relatives in Florida as a young child. Castelline now studies in California.",
    community: "Haitian Creole speakers",
    place: "Jean-Rabel",
    country: "Haiti",
    region: "North America",
    coordinates: [-73.19, 19.85],
    language: L.ht,
    duration: 270,
    description:
      "Castelline thought the trip to Miami was a two-week family visit. Then the door closed, and Castelline did not see their father again for ten years.",
    storyContext: [
      "Castelline thought the trip to Miami was a two-week family visit. Then the door closed, and Castelline did not see their father again for ten years.",
      "Back in Haiti years later, Castelline found Creole and French tangled together and English the easiest language of all, and resolved to master both and return to help the country.",
      WIKITONGUES_ILLUSTRATED_NOTE,
    ],
    themes: ["Language", "Migration", "Family", "Childhood", "Home"],
    storyType: ["Personal Account", "Life Story"],
    transcript: FINDING_MY_VOICE_AGAIN,
    source: {
      credit: "Spoken by Castelline Tilus; recorded by William Giller for Wikitongues. English adapted from the Haitian Creole and French captions published with the recording. Contextual photographs of Haiti by oaurelien (CC BY-SA 3.0), Michelle Walz Eriksson (CC BY 2.0) and Coolsarahs (public domain)",
      publication: {
        title: "WIKITONGUES: Castelline speaking Haitian Creole (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Castelline_speaking_Haitian_Creole.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_ILLUSTRATED_CHANGES,
    },
    ...images(
      "finding-my-voice-again",
      "Castelline Tilus smiling, a garden window behind",
      "Illustration of a Haitian coastal village",
    ),
    pullQuote: "I want to return to Haiti to help my people, to help my country.",
  },
  {
    ...YAMAKOSHI_BURYAT,
    id: "lore-0107",
    slug: "the-stories-sewn-into-a-gown",
    title: "The Stories Sewn into a Gown",
    storyteller: "Ts. Dugarmaa",
    storytellerBio:
      "A speaker of Shinekhen Buryat, recorded in Hailar, in the Hulunbuir region of Inner Mongolia, in March 2005 by the linguist Yasuhiro Yamakoshi.",
    community: "Shinekhen Buryat speakers",
    place: "Hailar, Hulunbuir",
    country: "China",
    region: "Asia",
    coordinates: [119.74, 49.21],
    language: L.bxrsh,
    duration: 131,
    description:
      "Why is a Buryat married woman’s gown cut the way it is? Ts. Dugarmaa gives three answers, from a queen’s memory to a bride who could not sew.",
    storyContext: [
      "Why is a Buryat married woman’s gown cut the way it is? Ts. Dugarmaa gives three answers, from a queen’s memory to a bride who could not sew.",
      "One story says the turned-back sleeves let a woman see her own palm. Another says the seams remember Queen Baljin, killed by the Manchu Qing army. In the third, a beautiful girl who could not sew spills boiled milk in surprise when her grandfather visits, and the shape of the spill becomes the pattern for the gown.",
      YAMAKOSHI_BURYAT_NOTE,
    ],
    themes: ["Clothing", "Women", "Marriage", "Memory", "Craft"],
    storyType: ["Origin Story", "Legend", "Customs and Knowledge"],
    transcript: THE_STORIES_SEWN_INTO_A_GOWN,
    source: {
      credit: "Told by Ts. Dugarmaa in Hailar, Hulunbuir, Inner Mongolia, 16 March 2005. Recorded and translated by Yasuhiro Yamakoshi, who also took the photographs of the gowns and the cutting of fabric; published in “Shinekhen Buryat Texts: Three Narratives Classified as Domog” (Asian and African Languages and Linguistics 19, 2025)",
      publication: {
        title: "Online Text of Mongolic Languages: On the Origin of Buryat Married Women’s Gowns (Yasuhiro Yamakoshi)",
        url: "https://mongolictxt.aa-ken.jp/detail/shibur_015buryat_womendegel",
      },
      license: BY_SA_4,
      changes: YAMAKOSHI_BURYAT_CHANGES,
    },
    ...images(
      "the-stories-sewn-into-a-gown",
      "Illustration of a young Buryat woman in a blue gown on the steppe",
      "Illustration of scissors cutting blue fabric along a line of spilled milk",
    ),
    pullQuote: "She cut along the shape of the spilled milk with her scissors.",
  },
  {
    ...YAMAKOSHI_BURYAT,
    id: "lore-0108",
    slug: "the-swan-who-returned-to-the-sky",
    title: "The Swan Who Returned to the Sky",
    storyteller: "Ts. Jamsu",
    storytellerBio:
      "A speaker of Shinekhen Buryat, recorded in Nantun, in the Hulunbuir region of Inner Mongolia, in August 2000 by the linguist Yasuhiro Yamakoshi.",
    community: "Shinekhen Buryat speakers",
    place: "Nantun, Hulunbuir",
    country: "China",
    region: "Asia",
    coordinates: [119.65, 49.13],
    language: L.bxrsh,
    duration: 280,
    description:
      "A hunter by Lake Baikal hides the robe of one of seven swan maidens and makes her his wife. Years later, she asks to see it just once.",
    storyContext: [
      "A hunter by Lake Baikal hides the robe of one of seven swan maidens and makes her his wife. Years later, she asks to see it just once.",
      "Bargadai Mergen and the swan woman raise eleven children. When he finally gives back her robe, she becomes a swan again and flies out through the skylight of the ger. Ts. Jamsu explains that this is why the Buryat say they descend from swans, and why Buryat and Barga people still offer milk when they see swans flying overhead.",
      YAMAKOSHI_BURYAT_NOTE,
    ],
    themes: ["Swans", "Marriage", "Ancestors", "Loss", "Lake Baikal"],
    storyType: ["Legend", "Origin Story"],
    transcript: THE_SWAN_WHO_RETURNED_TO_THE_SKY,
    source: {
      credit: "Told by Ts. Jamsu in Nantun, Hulunbuir, Inner Mongolia, 28 August 2000. Recorded and translated by Yasuhiro Yamakoshi, who also took the photographs of swans, Lake Baikal and the ger skylight; published in “Texts of Shinekhen Buryat” (Endangered Languages of the North Pacific Rim 8, 2002)",
      publication: {
        title: "Online Text of Mongolic Languages: A Swan and a Hunter (Yasuhiro Yamakoshi)",
        url: "https://mongolictxt.aa-ken.jp/detail/shibur_0021swan-2",
      },
      license: BY_SA_4,
      changes: YAMAKOSHI_BURYAT_CHANGES,
    },
    ...images(
      "the-swan-who-returned-to-the-sky",
      "Illustration of the hunter Bargadai Mergen with his bow beside Lake Baikal",
      "Illustration of swans flying over a lake at sunset",
    ),
    pullQuote: "As soon as she put on her robe, she became a swan.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0109",
    slug: "every-day-by-the-sea",
    title: "Every Day by the Sea",
    storyteller: "Elfie Goliat",
    storytellerBio:
      "Elfie Goliat grew up in Dobo, in the Aru Islands of Maluku, went to high school in Surabaya and later moved to the United States for university.",
    community: "Speakers of the Dobo dialect",
    place: "Dobo, Aru Islands",
    country: "Indonesia",
    region: "Asia",
    coordinates: [134.22, -5.76],
    language: L.abs,
    duration: 210,
    description:
      "Elfie Goliat remembers Dobo through afternoon games and canoe trips between islands. Away from home, Elfie still carries the language of those streets.",
    storyContext: [
      "Elfie Goliat remembers Dobo through afternoon games and canoe trips between islands. Away from home, Elfie still carries the language of those streets.",
      "In Aru, each small island has its own way of speaking. Elfie explains how “thank you” or “where are you going?” changes from Dobo to Ambon, and why people far away hear the Dobo dialect as Ambonese.",
      WIKITONGUES_ANIMATED_NOTE,
    ],
    themes: ["Language", "Islands", "Childhood", "Migration", "Home"],
    storyType: ["Personal Account"],
    transcript: EVERY_DAY_BY_THE_SEA,
    source: {
      credit: "Spoken by Elfie Goliat; recorded by Daniel Bögre Udell for Wikitongues. English adapted from the community captions. Contextual photographs: Yos Sudarso Seaport, Dobo (Kementerian Perhubungan Republik Indonesia, public domain) and Ambon, Maluku (Beril Huliselan, CC BY 2.0)",
      publication: {
        title: "WIKITONGUES: Elfie speaking Bahasa Aru (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/?curid=80042988",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_ANIMATED_CHANGES,
    },
    ...images(
      "every-day-by-the-sea",
      "Elfie Goliat speaking in a shop",
      "Illustration of an outrigger canoe on a beach",
    ),
    pullQuote: "Life was good in Dobo, because we spent every day by the sea.",
  },
  {
    ...LOC_INTERVIEW,
    id: "lore-0110",
    slug: "i-never-had-shoes-until-i-was-thirteen",
    title: "I Never Had Shoes Until I Was Thirteen",
    storyteller: "Fountain Hughes",
    storytellerBio:
      "Fountain Hughes was born into slavery in Charlottesville, Virginia, and was interviewed in Baltimore in 1949, when he was over a hundred years old.",
    community: "Voices Remembering Slavery",
    place: "Baltimore, Maryland",
    country: "United States",
    region: "North America",
    coordinates: [-76.61, 39.29],
    language: L.en,
    duration: 128,
    description:
      "In a 1949 interview in Baltimore, Fountain Hughes remembers the ground under his bare feet, the clothes he wore as a boy and the first shoes he ever owned.",
    storyContext: [
      "In a 1949 interview in Baltimore, Fountain Hughes remembers the ground under his bare feet, the clothes he wore as a boy and the first shoes he ever owned.",
      "The recollection is a short excerpt from a longer interview about his childhood under slavery. The film’s engraved illustrations follow the objects he remembers and do not depict Fountain Hughes himself.",
      LOC_INTERVIEW_NOTE,
    ],
    themes: ["Childhood", "Slavery", "Memory", "Clothing", "History"],
    storyType: ["Oral History", "Personal Account"],
    transcript: I_NEVER_HAD_SHOES,
    source: {
      credit: "Fountain Hughes, interviewed by Hermond Norwood, Baltimore, Maryland, 11 June 1949. Library of Congress, American Folklife Center, Voices Remembering Slavery (AFC 1950/037: AFS 09990A), excerpt 06:02–07:47. Street photograph of Baltimore, 1943, by John Vachon (FSA/OWI Collection, Library of Congress)",
      publication: {
        title: "Library of Congress: Interview with Fountain Hughes, Baltimore, Maryland, June 11, 1949",
        url: "https://www.loc.gov/item/afc1950037_afs09990a/",
      },
      license: LOC_NO_KNOWN,
      changes: LOC_INTERVIEW_CHANGES,
    },
    ...images(
      "i-never-had-shoes-until-i-was-thirteen",
      "Illustration of a sunlit window and a wooden chair in a bare room",
      "Illustration of a country road beside a split-rail fence",
    ),
    pullQuote: "I never had no shoes till I was thirteen years old.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0111",
    slug: "my-father-loves-me-in-spanish",
    title: "My Father Loves Me in Spanish",
    storyteller: "Regina Morgan Muñoz",
    storytellerBio:
      "Regina Morgan Muñoz grew up in Puerto Rico speaking Spanish first and learned English at six from television.",
    community: "Puerto Rican Spanish speakers",
    place: "San Juan",
    country: "Puerto Rico",
    region: "North America",
    coordinates: [-66.11, 18.47],
    language: L.es,
    duration: 136,
    description:
      "Regina Morgan Muñoz learned English from television. Regina describes how the two languages meet in everyday Puerto Rican speech, and why affection sounds different in Spanish.",
    storyContext: [
      "Regina Morgan Muñoz learned English from television. Regina describes how the two languages meet in everyday Puerto Rican speech, and why affection sounds different in Spanish.",
      "From “vamos a hangear” to “te quiero, te amo, te adoro,” Regina explains feeling between two cultures, and sums it up in one line: “My dad shouts at me in English and loves me in Spanish.”",
      WIKITONGUES_ANIMATED_NOTE,
    ],
    themes: ["Language", "Family", "Identity", "Love", "Home"],
    storyType: ["Personal Account"],
    transcript: MY_FATHER_LOVES_ME_IN_SPANISH,
    source: {
      credit: "Spoken by Regina Morgan Muñoz; recorded for Wikitongues. English adapted from the community captions. Contextual photographs: Old San Juan from San Juan Bay (JacksonvilleDistrict, CC BY 2.0) and Carol M. Highsmith (Library of Congress, no known restrictions)",
      publication: {
        title: "WIKITONGUES: Regina speaking Spanish (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/?curid=181437329",
      },
      license: BY_3,
      changes: WIKITONGUES_ANIMATED_CHANGES,
    },
    ...images(
      "my-father-loves-me-in-spanish",
      "Regina Morgan Muñoz smiling",
      "Illustration of an open turquoise door with ribbons of colour",
    ),
    pullQuote: "My dad shouts at me in English and loves me in Spanish.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0112",
    slug: "pass-me-the-salt-in-cornish",
    title: "Pass Me the Salt in Cornish",
    storyteller: "Elizabeth",
    storytellerBio:
      "Elizabeth grew up speaking Cornish at home in Cornwall, later worked as a Cornish language officer and now lives in Truro.",
    community: "Cornish speakers",
    place: "Truro, Cornwall",
    country: "United Kingdom",
    region: "Europe",
    coordinates: [-5.05, 50.26],
    language: L.kw,
    duration: 251,
    description:
      "Elizabeth’s mother brought Cornish home from evening classes. Asking for salt at the dinner table was one way a whole family learned to speak it.",
    storyContext: [
      "Elizabeth’s mother brought Cornish home from evening classes. Asking for salt at the dinner table was one way a whole family learned to speak it.",
      "Elizabeth describes the children who grew up at Cornish language weekends, the language’s recognition in 2002, and the conversation group and radio news programme that keep it spoken today.",
      WIKITONGUES_ANIMATED_NOTE,
    ],
    themes: ["Language", "Revival", "Family", "Community", "Home"],
    storyType: ["Personal Account"],
    transcript: PASS_ME_THE_SALT_IN_CORNISH,
    source: {
      credit: "Spoken by Elizabeth; recorded for Wikitongues. English adapted from the community captions. Contextual photographs: Cornish valleys (JackPeasePhotography, CC BY 2.0) and Truro Cathedral (Tim Green, CC BY 2.0)",
      publication: {
        title: "WIKITONGUES: Elizabeth speaking Cornish (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/?curid=150887038",
      },
      license: BY_3,
      changes: WIKITONGUES_ANIMATED_CHANGES,
    },
    ...images(
      "pass-me-the-salt-in-cornish",
      "Elizabeth smiling",
      "Illustration of the Cornish coast seen through a window",
    ),
    pullQuote: "The next generation is learning Cornish from childhood.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0113",
    slug: "the-antelope-who-crossed-the-lake",
    title: "The Antelope Who Crossed the Lake",
    storyteller: "Jackson Sluwor Glorloe (Glorloe Klah)",
    storytellerBio:
      "Jackson Sluwor Glorloe, also called Glorloe Klah, is a Konobo (Eastern Krahn) speaker from Liberia, recorded telling the journey of the Konobo people so that children could learn it at school.",
    community: "Konobo (Eastern Krahn) people",
    place: "Konobo District, Grand Gedeh",
    country: "Liberia",
    region: "Africa",
    coordinates: [-8.07, 5.98],
    language: L.kqo,
    duration: 232,
    description:
      "In Jackson Sluwor Glorloe’s account of a Konobo ancestral journey, an antelope sets foot on the surface of a lake and shows the travellers a way across.",
    storyContext: [
      "In Jackson Sluwor Glorloe’s account of a Konobo ancestral journey, an antelope sets foot on the surface of a lake and shows the travellers a way across.",
      "The journey runs through present-day Ghana and Côte d’Ivoire to a lake too wide to cross. After the antelope leads them over, the people never eat that antelope again. Glorloe Klah ends by asking that the recording be used in schools so children learn how their people came to Liberia.",
      WIKITONGUES_ANIMATED_NOTE,
    ],
    themes: ["Migration", "Ancestors", "Animals", "Taboo", "Journey"],
    storyType: ["Ancestral Story", "Origin Story"],
    transcript: THE_ANTELOPE_WHO_CROSSED_THE_LAKE,
    source: {
      credit: "Told by Jackson Sluwor Glorloe (Glorloe Klah); recorded by PCV Doorey for Wikitongues. English adapted from the community captions. Contextual photograph of Liberia by blk24ga (CC BY 3.0)",
      publication: {
        title: "WIKITONGUES: Jackson speaking Konobo (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/?curid=75742283",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_ANIMATED_CHANGES,
    },
    ...images(
      "the-antelope-who-crossed-the-lake",
      "Jackson Sluwor Glorloe speaking outdoors",
      "Illustration of a village of thatched houses in the forest",
    ),
    pullQuote: "We saw an antelope cross the lake from our side.",
  },
  {
    ...WIKITONGUES,
    id: "lore-0114",
    slug: "the-food-we-remember",
    title: "The Food We Remember",
    storyteller: "Hannah",
    storytellerBio:
      "Hannah was born in Ondangwa, grew up in Walvis Bay and now lives and works in Windhoek, Namibia.",
    community: "Oshiwambo speakers",
    place: "Walvis Bay and Windhoek",
    country: "Namibia",
    region: "Africa",
    coordinates: [17.08, -22.56],
    language: L.ng,
    duration: 90,
    description:
      "Hannah remembers Namibia through a handful of familiar foods, from leafy greens and mopane worms to chicken with pearl millet porridge.",
    storyContext: [
      "Hannah remembers Namibia through a handful of familiar foods, from leafy greens and mopane worms to chicken with pearl millet porridge.",
      WIKITONGUES_ANIMATED_NOTE,
    ],
    themes: ["Food", "Home", "Language"],
    storyType: ["Personal Account"],
    transcript: THE_FOOD_WE_REMEMBER,
    source: {
      credit: "Spoken by Hannah; recorded by Musuweu Theron Kolokwe for Wikitongues. English adapted from the community captions. Contextual photograph of mopane worms by Sonse (CC BY 2.0)",
      publication: {
        title: "WIKITONGUES: Hannah speaking Oshiwambo (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/?curid=75677542",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_ANIMATED_CHANGES,
    },
    ...images(
      "the-food-we-remember",
      "Hannah speaking at home",
      "Illustration of flamingos in a lagoon below desert dunes",
    ),
    pullQuote: "What I love most about my place of birth is the chicken and porridge made with pearl millet flour.",
  },
  {
    ...YAMAKOSHI_BURYAT,
    id: "lore-0115",
    slug: "the-meat-he-would-not-leave-behind",
    title: "The Meat He Would Not Leave Behind",
    storyteller: "Ts. Dugarmaa",
    storytellerBio:
      "A speaker of Shinekhen Buryat from the Hulunbuir region of Inner Mongolia, recorded in March 2006 by the linguist Yasuhiro Yamakoshi.",
    community: "Shinekhen Buryat speakers",
    place: "Hulunbuir",
    country: "China",
    region: "Asia",
    coordinates: [119.74, 49.21],
    language: L.bxrsh,
    duration: 101,
    description:
      "A traveller drops a morsel of meat in the dark and refuses to ride on until he finds it. Waiting for daybreak turns out to save him.",
    storyContext: [
      "A traveller drops a morsel of meat in the dark and refuses to ride on until he finds it. Waiting for daybreak turns out to save him.",
      "Had he ridden on through the night, he would have met a robber. Ts. Dugarmaa explains that this is why Buryat people always pick up meat they drop at night.",
      YAMAKOSHI_BURYAT_NOTE,
    ],
    themes: ["Travel", "Food", "Luck", "Custom"],
    storyType: ["Teaching Story", "Customs and Knowledge"],
    transcript: THE_MEAT_HE_WOULD_NOT_LEAVE_BEHIND,
    source: {
      credit: "Told by Ts. Dugarmaa, recorded 10 March 2006. Recorded and translated by Yasuhiro Yamakoshi, who also took the archive photographs; published in Yamakoshi (2014), hdl.handle.net/2115/55129. Contextual photograph of the Hulunbuir grasslands by Sergio Tittarini (CC BY 2.0)",
      publication: {
        title: "Online Text of Mongolic Languages: Pick Up Meat If You Drop It (Yasuhiro Yamakoshi)",
        url: "https://mongolictxt.aa-ken.jp/detail/shibur_005lostmeat",
      },
      license: BY_SA_4,
      changes: YAMAKOSHI_BURYAT_CHANGES,
    },
    ...images(
      "the-meat-he-would-not-leave-behind",
      "Illustration of a traveller searching the grass at night",
      "Photograph of horses grazing on the Hulunbuir grasslands",
    ),
    pullQuote: "That is why we have a custom of always picking up meat if we drop it at night.",
  },
  {
    ...YAMAKOSHI_BURYAT,
    id: "lore-0116",
    slug: "the-wisdom-of-an-old-father",
    title: "The Wisdom of an Old Father",
    storyteller: "Ts. Dugarmaa",
    storytellerBio:
      "A speaker of Shinekhen Buryat from the Hulunbuir region of Inner Mongolia, recorded in August 2002 by the linguist Yasuhiro Yamakoshi.",
    community: "Shinekhen Buryat speakers",
    place: "Hulunbuir",
    country: "China",
    region: "Asia",
    coordinates: [119.74, 49.21],
    language: L.bxrsh,
    duration: 209,
    description:
      "Long ago, people killed their elders at seventy. A young man hides his father instead, and the old man’s advice saves a kingdom’s granary.",
    storyContext: [
      "Long ago, people killed their elders at seventy. A young man hides his father instead, and the old man’s advice saves a kingdom’s granary.",
      "Every guard sent to the king’s storehouse is eaten by a mysterious creature. The son goes with a cat, as his father told him, and the creature turns out to be a giant rat. When he reveals where the advice came from, the people stop killing their elders.",
      YAMAKOSHI_BURYAT_NOTE,
    ],
    themes: ["Elders", "Wisdom", "Fathers and sons", "Courage", "Custom"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: THE_WISDOM_OF_AN_OLD_FATHER,
    source: {
      credit: "Told by Ts. Dugarmaa, recorded 28 August 2002. Recorded and translated by Yasuhiro Yamakoshi, who also took the archive photographs; published in Yamakoshi (2012), Three Folktales in Shinekhen Buryat (doi:10.15026/69376). Contextual photograph of the Hulunbuir grasslands by Sergio Tittarini (CC BY 2.0)",
      publication: {
        title: "Online Text of Mongolic Languages: Why Did People Stop Killing the Elderly? (Yasuhiro Yamakoshi)",
        url: "https://mongolictxt.aa-ken.jp/detail/shibur_008stopkillingelderly",
      },
      license: BY_SA_4,
      changes: YAMAKOSHI_BURYAT_CHANGES,
    },
    ...images(
      "the-wisdom-of-an-old-father",
      "Illustration of a young man in a teal robe on the grassland",
      "Illustration of a cat fighting a huge shadowy creature",
    ),
    pullQuote: "My father taught me how to do it. He said, ‘Take a cat.’",
  },
  {
    id: "lore-0117",
    slug: "tales-of-daming-lake",
    title: "Tales of Daming Lake",
    storyteller: "Guan Shuyuan",
    storytellerRole: "storyteller",
    storytellerBio:
      "Guan Shuyuan is from Jinan, in Shandong Province, and grew up hearing the legends of Daming Lake from a grandfather. Recorded for LORE at the edge of the lake.",
    community: "People of Jinan",
    place: "Daming Lake, Jinan",
    country: "China",
    region: "Asia",
    coordinates: [117.02, 36.68],
    language: L.cmn,
    subtitleLanguages: [L.en],
    duration: 287,
    description:
      "Daming Lake was once dry land with a great temple on it. Guan Shuyuan tells the grandfather’s legend of how a wicked abbot’s crime brought down the temple and filled the valley with water.",
    storyContext: [
      "Daming Lake was once dry land with a great temple on it. Guan Shuyuan tells the grandfather’s legend of how a wicked abbot’s crime brought down the temple and filled the valley with water.",
      "The abbot, Monk Ma, imprisons a young woman who came to pray for her sick mother. Her cry reaches the Jade Emperor, thunder destroys the temple and water rises where it stood. The legend explains the lake’s white lotuses, its big-bellied toads that cannot croak, and its other wonders.",
      "Content note: the legend includes sexual violence and a suicide. Both are told briefly, and the film’s illustrations show them only indirectly.",
    ],
    themes: ["Lakes", "Justice", "Transformation", "Grandparents", "Landmarks"],
    storyType: ["Legend", "Story of Place", "Origin Story"],
    transcript: TALES_OF_DAMING_LAKE,
    culturalProtocol: {
      level: "attribution",
      notes: [
        "Please credit Guan Shuyuan and LORE when you share or quote this story.",
        "This legend includes sexual violence and a suicide.",
      ],
      steward: "LORE",
    },
    publicationDate: "2026-12-28",
    ...images(
      "tales-of-daming-lake",
      "Guan Shuyuan speaking beside Daming Lake",
      "Illustration of water bursting up through a collapsed temple",
    ),
    pullQuote: "The dry ground where Daming Temple stood turned into a vast expanse of water.",
  },
];
