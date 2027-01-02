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
import { THE_CROW_WHO_WOULD_BE_QUEEN } from "./transcripts/the-crow-who-would-be-queen";
import { LISAU_OF_TASSIRIKI } from "./transcripts/lisau-of-tassiriki";
import { THE_WIND_AND_THE_SUN } from "./transcripts/the-wind-and-the-sun";
import { LEAVING_BOKARO } from "./transcripts/leaving-bokaro";
import { THE_NINETEENTH_OF_JUNE } from "./transcripts/the-nineteenth-of-june";
import { THE_HOUSE_INSIDE_A_PALM } from "./transcripts/the-house-inside-a-palm";
import { WHEN_OUR_FATHER_WENT_INTO_THE_EARTH } from "./transcripts/when-our-father-went-into-the-earth";
import { TEA_ON_THE_THAMES } from "./transcripts/tea-on-the-thames";
import { THE_LETTER_THAT_KEPT_ME_SINGING } from "./transcripts/the-letter-that-kept-me-singing";
import { THE_CAT_THAT_LAID_SWEETS } from "./transcripts/the-cat-that-laid-sweets";
import { WHEN_I_SPEAK_URDU } from "./transcripts/when-i-speak-urdu";
import { SO_OUR_WORDS_LIVE_ON } from "./transcripts/so-our-words-live-on";
import { GRAND_CESS_SURROUNDED_BY_WATER } from "./transcripts/grand-cess-surrounded-by-water";
import { BLAME_THE_HORSE } from "./transcripts/blame-the-horse";
import { A_HOOK_AMONG_THE_STONES } from "./transcripts/a-hook-among-the-stones";
import { THE_FRIEND_I_FOUND_IN_TAIWAN } from "./transcripts/the-friend-i-found-in-taiwan";
import { WHEN_THE_SMOKE_COULD_GIVE_US_AWAY } from "./transcripts/when-the-smoke-could-give-us-away";
import { BRING_IN_THE_SALTED_FISH } from "./transcripts/bring-in-the-salted-fish";
import { IN_HER_HUSBANDS_GARDEN } from "./transcripts/in-her-husbands-garden";
import { I_SPEAK_DIFFERENTLY } from "./transcripts/i-speak-differently";
import { A_LETTER_ANYWHERE_IN_THE_WORLD } from "./transcripts/a-letter-anywhere-in-the-world";
import { RIGHT_THERE_IN_THE_MIDDLE } from "./transcripts/right-there-in-the-middle";
import { WHO_WILL_PASS_IT_ON } from "./transcripts/who-will-pass-it-on";
import { AS_STRONG_AS_MANNAY_OMAR } from "./transcripts/as-strong-as-mannay-omar";
import { WHAT_MY_PATIENTS_TAUGHT_ME } from "./transcripts/what-my-patients-taught-me";
import { THE_BOOKS_WE_READ_AT_HOME } from "./transcripts/the-books-we-read-at-home";
import { COME_TO_MY_QUARTER } from "./transcripts/come-to-my-quarter";
import { NOTHING_IS_FAST_ENOUGH_TODAY } from "./transcripts/nothing-is-fast-enough-today";
import { EIGHT_HOURS_BY_BAMBOO_LIGHT } from "./transcripts/eight-hours-by-bamboo-light";
import { I_WAS_NURSED_ON_PULAR } from "./transcripts/i-was-nursed-on-pular";
import { THE_COW_THIEF } from "./transcripts/the-cow-thief";
import { LITOG_AND_THE_REEF } from "./transcripts/litog-and-the-reef";
import { A_CALENDAR_OF_COCONUT_LEAVES } from "./transcripts/a-calendar-of-coconut-leaves";
import { WHO_LEFT_THE_FISH } from "./transcripts/who-left-the-fish";
import { THE_WORDS_MY_GRANDPARENTS_STOPPED_USING } from "./transcripts/the-words-my-grandparents-stopped-using";
import { THE_FRENCH_MY_GRANDPA_WAS_DENIED } from "./transcripts/the-french-my-grandpa-was-denied";
import { WHY_DO_YOU_SPEAK_MAPUDUNGUN } from "./transcripts/why-do-you-speak-mapudungun";
import { STRAW_WILL_KEEP_ICE } from "./transcripts/straw-will-keep-ice";
import { GRANNY_NAZS_WINTER_STORES } from "./transcripts/granny-nazs-winter-stores";
import { ALL_THE_WAYS_TO_SAY_FJORD } from "./transcripts/all-the-ways-to-say-fjord";
import { SIX_YEARS_IN_THE_SHIPYARD } from "./transcripts/six-years-in-the-shipyard";
import { THE_HONEY_AT_BREAKFAST } from "./transcripts/the-honey-at-breakfast";
import { THE_BEAN_CAKES_OF_OSU } from "./transcripts/the-bean-cakes-of-osu";
import { HEY_SISTER } from "./transcripts/hey-sister";
import { GRANDFATHER_KONS_HOUSE } from "./transcripts/grandfather-kons-house";
import { WHOSE_ARROW_IS_THIS } from "./transcripts/whose-arrow-is-this";
import { CAT_RAT_AND_THE_RISING_TIDE } from "./transcripts/cat-rat-and-the-rising-tide";
import { STAY_ON_MY_BACK } from "./transcripts/stay-on-my-back";
import { HOW_DADDY_ROASTED_THE_CORN } from "./transcripts/how-daddy-roasted-the-corn";
import { THE_WINGS_OF_AYAR_CACHI } from "./transcripts/the-wings-of-ayar-cachi";
import { WHY_MY_UNCLE_KEPT_THE_DOLLS } from "./transcripts/why-my-uncle-kept-the-dolls";
import { THE_PHOTOGRAPH_THE_WATER_SPARED } from "./transcripts/the-photograph-the-water-spared";
import { TEN_SHEEP_FOR_A_WHITE_HORSE } from "./transcripts/ten-sheep-for-a-white-horse";
import { THE_LANGUAGE_OF_OUR_STREET } from "./transcripts/the-language-of-our-street";
import { THE_DOOR_THAT_WANTED_TO_TRAVEL } from "./transcripts/the-door-that-wanted-to-travel";
import { THE_SECOND_SEPETERI } from "./transcripts/the-second-sepeteri";
import { WHY_IGBO_ORA_HAS_SO_MANY_TWINS } from "./transcripts/why-igbo-ora-has-so-many-twins";
import { TWO_WELCOMES } from "./transcripts/two-welcomes";
import { THE_WOLFS_REWARD } from "./transcripts/the-wolfs-reward";
import { LIKE_A_MOTHERS_LULLABY } from "./transcripts/like-a-mothers-lullaby";
import { THE_TREE_WHERE_I_SLEPT } from "./transcripts/the-tree-where-i-slept";
import { WHO_WILL_INHERIT_OUR_WORDS } from "./transcripts/who-will-inherit-our-words";
import { THE_FLOWER_IN_KIABA } from "./transcripts/the-flower-in-kiaba";
import { I_WAS_BIG_ENOUGH_TO_CARRY_WATER } from "./transcripts/i-was-big-enough-to-carry-water";
import { THE_LANGUAGE_THAT_CROSSED_THE_SEA } from "./transcripts/the-language-that-crossed-the-sea";
import { FOURTEEN_HOURS_ALMOST_FOUR_YEARS } from "./transcripts/fourteen-hours-almost-four-years";
import { NOW_ITS_MY_TURN_TO_CARVE } from "./transcripts/now-its-my-turn-to-carve";
import { TWELVE_DAYS_ON_THE_ROOF } from "./transcripts/twelve-days-on-the-roof";
import { THE_JACKET_IN_THE_CUPBOARD } from "./transcripts/the-jacket-in-the-cupboard";
import { WHOS_GOT_WHAT_IVE_GOT } from "./transcripts/whos-got-what-ive-got";
import { PEARS_OR_GREEN_APPLES } from "./transcripts/pears-or-green-apples";
import { A_STONE_FOR_EVERY_CROP } from "./transcripts/a-stone-for-every-crop";
import { FIVE_DOORS_AGAINST_FATE } from "./transcripts/five-doors-against-fate";
import { SIX_OF_US } from "./transcripts/six-of-us";
import { AFTER_THE_LAST_CART } from "./transcripts/after-the-last-cart";
import { A_GARDEN_OF_LANGUAGES } from "./transcripts/a-garden-of-languages";
import { A_LITTLE_WILD_GROUND } from "./transcripts/a-little-wild-ground";
import { THE_YEAR_WE_RETURNED } from "./transcripts/the-year-we-returned";
import { FROM_THE_TERAI_TO_THE_PEAKS } from "./transcripts/from-the-terai-to-the-peaks";
import { TWO_LANGUAGES_AT_HOME } from "./transcripts/two-languages-at-home";
import { THE_SOUND_OF_TIZI_OUZOU } from "./transcripts/the-sound-of-tizi-ouzou";
import { WHERE_IS_PRISTINA } from "./transcripts/where-is-pristina";
import { JOHN_AND_YANNI } from "./transcripts/john-and-yanni";
import { WHERE_THE_ROAD_OPENS } from "./transcripts/where-the-road-opens";
import { HOW_TO_SAY_ENOUGH } from "./transcripts/how-to-say-enough";
import { OUR_FIRST_WORDS } from "./transcripts/our-first-words";
import { A_STREET_I_UNDERSTAND } from "./transcripts/a-street-i-understand";
import { BEYOND_BALI } from "./transcripts/beyond-bali";
import { SUNDANESE_ON_THE_PAGE } from "./transcripts/sundanese-on-the-page";
import { CALL_ME_JAMES } from "./transcripts/call-me-james";
import { THE_LETTERS_OF_BALTI } from "./transcripts/the-letters-of-balti";
import { THE_SCENT_OF_A_FESTIVAL } from "./transcripts/the-scent-of-a-festival";
import { WHEN_DAY_EMBRACED_NIGHT } from "./transcripts/when-day-embraced-night";
import { TEA_IN_THE_STABLE } from "./transcripts/tea-in-the-stable";
import { AND_THEY_LEFT_ME } from "./transcripts/and-they-left-me";
import { THE_BORROWED_SKIRT } from "./transcripts/the-borrowed-skirt";
import { RECIFE_AT_THE_TABLE } from "./transcripts/recife-at-the-table";
import { THE_YEARS_THE_DOG_GAVE_US } from "./transcripts/the-years-the-dog-gave-us";
import { THE_THIRD_TREE } from "./transcripts/the-third-tree";
import { LIGHT_AS_A_FEATHER } from "./transcripts/light-as-a-feather";
import { WHEN_DOGS_COULD_SPEAK } from "./transcripts/when-dogs-could-speak";
import { ONCE_AROUND_THE_BLOCK } from "./transcripts/once-around-the-block";
import { THE_ISLANDS_AT_THE_END_OF_THE_ROAD } from "./transcripts/the-islands-at-the-end-of-the-road";
import { WHEN_BEES_FLY_IN } from "./transcripts/when-bees-fly-in";
import { SAIKO_AND_THE_BIRDS_WHO_FED_HIM } from "./transcripts/saiko-and-the-birds-who-fed-him";
import { OLD_JOHN_AND_THE_BABY } from "./transcripts/old-john-and-the-baby";
import { THE_RABBIT_WHO_LEAPT_TO_THE_MOON } from "./transcripts/the-rabbit-who-leapt-to-the-moon";
import { EVERY_CHANCE_I_GET } from "./transcripts/every-chance-i-get";
import { A_FIELD_FOR_THE_GRASSHOPPERS } from "./transcripts/a-field-for-the-grasshoppers";
import { THE_GOAL_THAT_NEVER_HAPPENED } from "./transcripts/the-goal-that-never-happened";
import { TWO_BALLS_OF_THREAD } from "./transcripts/two-balls-of-thread";
import { THE_LAST_HEAD_IN_THE_SHOP } from "./transcripts/the-last-head-in-the-shop";
import { WE_WALKED_HOME_ACROSS_THE_SEA } from "./transcripts/we-walked-home-across-the-sea";
import { WHAT_THE_FISHERMAN_REELED_IN } from "./transcripts/what-the-fisherman-reeled-in";
import { THE_FIRST_DOORBELL } from "./transcripts/the-first-doorbell";
import { WHAT_CAME_DOWN_THE_CHIMNEY } from "./transcripts/what-came-down-the-chimney";
import { A_QUARTER_OF_A_FLATBREAD } from "./transcripts/a-quarter-of-a-flatbread";
import { ONE_LAP_AROUND_THE_UNIVERSITY } from "./transcripts/one-lap-around-the-university";
import { THE_BOY_WHO_SPOKE_WITHOUT_OPENING_HIS_MOUTH } from "./transcripts/the-boy-who-spoke-without-opening-his-mouth";
import { THE_PRISONERS_LAST_DOOR } from "./transcripts/the-prisoners-last-door";
import { THE_SEVEN_CHILDREN } from "./transcripts/the-seven-children";
import { THE_HELPERS_WHO_WOULDNT_STOP } from "./transcripts/the-helpers-who-wouldnt-stop";
import { HOW_FAR_A_LOAF_COULD_TRAVEL } from "./transcripts/how-far-a-loaf-could-travel";
import { THE_GIRL_AT_THE_WELL } from "./transcripts/the-girl-at-the-well";
import { THE_HAND_ON_THE_DOORKNOB } from "./transcripts/the-hand-on-the-doorknob";
import { WHERE_IS_GHAZZALE } from "./transcripts/where-is-ghazzale";
import { THE_FIRST_GREETING } from "./transcripts/the-first-greeting";
import { WHAT_SPOKE_IN_THE_BASKET } from "./transcripts/what-spoke-in-the-basket";
import { A_PRICE_FOR_EVERY_HAIR } from "./transcripts/a-price-for-every-hair";
import { THE_THIRD_CLIMB } from "./transcripts/the-third-climb";
import { THE_HOUSE_I_MADE } from "./transcripts/the-house-i-made";
import { PLAYING_THE_PIANO } from "./transcripts/playing-the-piano";
import { THE_FATHER_IN_THE_ANTHILL } from "./transcripts/the-father-in-the-anthill";
import { DINNER_CAME_TO_US } from "./transcripts/dinner-came-to-us";
import { NEVER_TAKE_A_BABY_TO_MARKET } from "./transcripts/never-take-a-baby-to-market";
import { THE_MISSING_EIGHT } from "./transcripts/the-missing-eight";
import { COME_LETS_COOK } from "./transcripts/come-lets-cook";
import { THE_FENCE_THAT_BROUGHT_HIM_HOME } from "./transcripts/the-fence-that-brought-him-home";
import { THE_VOICE_AT_THE_CORNER } from "./transcripts/the-voice-at-the-corner";
import { A_MONTH_WITHOUT_WASHING_OUR_HAIR } from "./transcripts/a-month-without-washing-our-hair";
import { WHO_PAID_FOR_THE_CHICKEN } from "./transcripts/who-paid-for-the-chicken";
import { THE_PLATES_BEGAN_TO_RATTLE } from "./transcripts/the-plates-began-to-rattle";
import { ONE_FOR_ONE } from "./transcripts/one-for-one";
import { WHAT_WE_TRADED } from "./transcripts/what-we-traded";
import { A_CAT_AND_YOU_CAN_TALK } from "./transcripts/a-cat-and-you-can-talk";
import { OVERNIGHT_AN_ENEMY } from "./transcripts/overnight-an-enemy";
import { DEAR_ADRIENNE } from "./transcripts/dear-adrienne";
import { TWO_BUCKETS_ON_THE_MOON } from "./transcripts/two-buckets-on-the-moon";
import { HOW_DO_YOU_WANT_IT_CUT } from "./transcripts/how-do-you-want-it-cut";
import { THE_MEN_WHO_FOUGHT_THE_SEA } from "./transcripts/the-men-who-fought-the-sea";
import { MY_FIRST_PUPILS_WERE_DOLLS } from "./transcripts/my-first-pupils-were-dolls";
import { TOMORROW_ILL_SAY_YES } from "./transcripts/tomorrow-ill-say-yes";
import { TWO_EYES_AND_A_MOUTH } from "./transcripts/two-eyes-and-a-mouth";
import { THE_ROAD_TO_KUMUKH } from "./transcripts/the-road-to-kumukh";
import { BRING_ME_WATER } from "./transcripts/bring-me-water";
import { COME_BACK_TOMORROW } from "./transcripts/come-back-tomorrow";
import { THE_FRIEND_WHO_NEVER_LEFT_ME } from "./transcripts/the-friend-who-never-left-me";
import { THE_IRON_NECKLACE } from "./transcripts/the-iron-necklace";
import { RIGHT_WAY_UP } from "./transcripts/right-way-up";
import { THE_RAIN_TRAY } from "./transcripts/the-rain-tray";
import { A_HAIR_FROM_ITS_TAIL } from "./transcripts/a-hair-from-its-tail";
import { WHAT_I_OWED } from "./transcripts/what-i-owed";
import { A_FEATHER_IN_A_DREAM } from "./transcripts/a-feather-in-a-dream";
import { NO_LOCK_ON_THE_DOOR } from "./transcripts/no-lock-on-the-door";
import { AT_THE_MOSQUE_DOOR } from "./transcripts/at-the-mosque-door";
import { THE_ELK_THAT_RAN_INTO_THE_SKY } from "./transcripts/the-elk-that-ran-into-the-sky";
import { THE_SECOND_FRUIT } from "./transcripts/the-second-fruit";
import { THEY_TIED_IT_UP_LIKE_A_REINDEER } from "./transcripts/they-tied-it-up-like-a-reindeer";
import { THE_SEVENTH_DAUGHTER } from "./transcripts/the-seventh-daughter";
import { I_NEVER_TOLD_THEM_I_SPOKE_PAHARI } from "./transcripts/i-never-told-them-i-spoke-pahari";
import { THREE_MEN_EIGHT_MEN } from "./transcripts/three-men-eight-men";
import { ITS_NOT_SCHEDULED } from "./transcripts/its-not-scheduled";
import { THE_WOMAN_WHO_SEWED_AT_NIGHT } from "./transcripts/the-woman-who-sewed-at-night";
import { MY_EYES_STAYED_ON_THE_PORRIDGE } from "./transcripts/my-eyes-stayed-on-the-porridge";
import { THE_MAN_WITH_THE_HOE } from "./transcripts/the-man-with-the-hoe";
import { ONE_GRAIN_OF_RICE } from "./transcripts/one-grain-of-rice";
import { THE_DRAGON_IN_THE_PAPER_WINDOW } from "./transcripts/the-dragon-in-the-paper-window";
import { DONT_BE_LIKE_ME } from "./transcripts/dont-be-like-me";
import { I_CAN_FEED_YOU_BETTER } from "./transcripts/i-can-feed-you-better";
import { THE_RED_LINES_ON_THE_PARKA } from "./transcripts/the-red-lines-on-the-parka";
import { THE_NET_ANSWERED } from "./transcripts/the-net-answered";
import { ILL_BE_A_PILOT } from "./transcripts/ill-be-a-pilot";
import { I_LAY_THERE_WITHOUT_CRYING } from "./transcripts/i-lay-there-without-crying";
import { IF_HE_HAD_EARS } from "./transcripts/if-he-had-ears";
import { ONLY_THE_JAR } from "./transcripts/only-the-jar";
import { EARTH_FROM_MY_GRAVE } from "./transcripts/earth-from-my-grave";
import { THE_BALCONY_WAS_ON_MY_SIDE } from "./transcripts/the-balcony-was-on-my-side";
import { WHEN_WE_MADE_THE_RAIN } from "./transcripts/when-we-made-the-rain";
import { YOUVE_BROKEN_IT } from "./transcripts/youve-broken-it";
import { GET_MY_REINDEER_OUT } from "./transcripts/get-my-reindeer-out";
import { TWO_OR_THREE_MILES } from "./transcripts/two-or-three-miles";
import { FIVE_ARROWS_AND_A_LITTLE_DOG } from "./transcripts/five-arrows-and-a-little-dog";
import { THE_LOUDEST_VOICE_ON_THE_LAKE } from "./transcripts/the-loudest-voice-on-the-lake";
import { THE_TRIMMINGS } from "./transcripts/the-trimmings";
import { NINE_DRAGONS_AND_A_DEAD_BATTERY } from "./transcripts/nine-dragons-and-a-dead-battery";
import { WATER_IN_A_FIST } from "./transcripts/water-in-a-fist";
import { PLEASE_KEEP_SINGING } from "./transcripts/please-keep-singing";
import { DONT_FOLLOW_THE_BIRD_WEST } from "./transcripts/dont-follow-the-bird-west";
import { HALF_FOR_EACH_OF_US } from "./transcripts/half-for-each-of-us";
import { THE_BEAR_WOKE_UP } from "./transcripts/the-bear-woke-up";
import { THATS_NOT_SWISS_CHEESE } from "./transcripts/thats-not-swiss-cheese";
import { THE_LIGHT_ACROSS_THE_VALLEY } from "./transcripts/the-light-across-the-valley";
import { WHAT_GOOD_IS_THIS_MAGIC } from "./transcripts/what-good-is-this-magic";
import { HE_SWAM_RIGHT_TO_ME } from "./transcripts/he-swam-right-to-me";
import { SAKIMAS_SONG } from "./transcripts/sakimas-song";
import { THE_POSTMASTERS_ASSISTANT } from "./transcripts/the-postmasters-assistant";
import { WAITING_FOR_LADUNE } from "./transcripts/waiting-for-ladune";
import { THE_COAT_WHITER_THAN_SNOW } from "./transcripts/the-coat-whiter-than-snow";
import { AND_YOU_WERE_ON_THE_WING } from "./transcripts/and-you-were-on-the-wing";
import { FIFTH_GRADE } from "./transcripts/fifth-grade";
import { THE_PROMISE_HE_TOOK_HOME } from "./transcripts/the-promise-he-took-home";
import { SPARKS_UNDER_THEIR_FEET } from "./transcripts/sparks-under-their-feet";
import { TEA_FOR_WHOM } from "./transcripts/tea-for-whom";
import { THE_LAST_SWEET_POTATO } from "./transcripts/the-last-sweet-potato";
import { DID_OUR_SON_FIND_YOU } from "./transcripts/did-our-son-find-you";
import { THE_SUN_THE_MOON_AND_THE_RAVEN } from "./transcripts/the-sun-the-moon-and-the-raven";
import { THE_I_MADE_IT_SMILE } from "./transcripts/the-i-made-it-smile";
import { THE_WIND_KNEW_THE_WAY } from "./transcripts/the-wind-knew-the-way";
import { THEN_THE_LIONS_CAME } from "./transcripts/then-the-lions-came";
import { WHERE_THE_HEADLIGHTS_STOPPED } from "./transcripts/where-the-headlights-stopped";
import { A_VISITOR_IN_A_SKIRT } from "./transcripts/a-visitor-in-a-skirt";
import { GO_QUIETLY_BEAR } from "./transcripts/go-quietly-bear";
import { THE_RIVER_SIDE_OF_CHURCH_STREET } from "./transcripts/the-river-side-of-church-street";
import { ONLY_SUMMER_CLOTHES } from "./transcripts/only-summer-clothes";
import { THE_WHISTLING_MAN } from "./transcripts/the-whistling-man";
import { A_PHOTO_WITH_THE_SNACK_BAG } from "./transcripts/a-photo-with-the-snack-bag";
import { THE_HEIGHT_OF_A_BOY } from "./transcripts/the-height-of-a-boy";
import { THE_SEVEN_DAYS_WITHOUT_SUN } from "./transcripts/the-seven-days-without-sun";
import { WE_CROSSED_ON_THE_WATER } from "./transcripts/we-crossed-on-the-water";
import { ONE_NIGHT_ON_LA_MALINCHE } from "./transcripts/one-night-on-la-malinche";
import { WHEN_MY_CHILDHOOD_STARTED } from "./transcripts/when-my-childhood-started";
import { MORE_GROUNDNUTS_DOCTOR } from "./transcripts/more-groundnuts-doctor";
import { IT_SAYS_A_MAMA } from "./transcripts/it-says-a-mama";
import { WHY_THE_BLACKSMITH_STOPPED_SINGING } from "./transcripts/why-the-blacksmith-stopped-singing";
import { THEY_COME_HOME_ONE_BY_ONE } from "./transcripts/they-come-home-one-by-one";
import { HE_DIPPED_HIS_WINGS } from "./transcripts/he-dipped-his-wings";
import { GRANDMA_AND_I_IN_THE_WILLOWS } from "./transcripts/grandma-and-i-in-the-willows";
import { TWO_ENORMOUS_GEESE } from "./transcripts/two-enormous-geese";
import { ARE_YOU_ANGRY } from "./transcripts/are-you-angry";
import { THE_BIRDS_IN_THE_MORNING } from "./transcripts/the-birds-in-the-morning";
import { THE_RACE_TO_THE_BIG_RIVER } from "./transcripts/the-race-to-the-big-river";
import { THREE_MILES_ON_A_METAL_ROAD } from "./transcripts/three-miles-on-a-metal-road";
import { ROOM_FOR_ONE_MORE } from "./transcripts/room-for-one-more";
import { THE_STONE_ACROSS_FROM_MUNKES } from "./transcripts/the-stone-across-from-munkes";
import { THREE_EUROS_A_DELIVERY } from "./transcripts/three-euros-a-delivery";
import { WHEN_THE_DANCING_ENDS } from "./transcripts/when-the-dancing-ends";
import { TAALS_LAST_QUESTION } from "./transcripts/taals-last-question";
import { THANK_YOU_BIRCHBARK_POT } from "./transcripts/thank-you-birchbark-pot";
import { THE_RING_ON_HER_HAND } from "./transcripts/the-ring-on-her-hand";
import { THE_ANIMAL_THAT_GUARDS_HER_HEART } from "./transcripts/the-animal-that-guards-her-heart";
import { WHICH_OF_THE_FOUR } from "./transcripts/which-of-the-four";
import { YOU_HAVE_YOUR_LUGGAGE_ALREADY } from "./transcripts/you-have-your-luggage-already";
import { A_CANOE_FOR_TWO } from "./transcripts/a-canoe-for-two";
import { SLEDGE_GO } from "./transcripts/sledge-go";
import { WHERE_GWADR_TURNED } from "./transcripts/where-gwadr-turned";
import { THE_PERFECT_LITTLE_HOSTESS } from "./transcripts/the-perfect-little-hostess";
import { AS_IF_SWATTING_MOSQUITOES } from "./transcripts/as-if-swatting-mosquitoes";
import { A_LADLE_AND_A_PIECE_OF_WOOD } from "./transcripts/a-ladle-and-a-piece-of-wood";
import { THE_YELLOW_AND_WHITE_DRESS } from "./transcripts/the-yellow-and-white-dress";
import { EYES_THAT_SAW_EVERYTHING } from "./transcripts/eyes-that-saw-everything";
import { THE_MONEY_FOR_LUNCH } from "./transcripts/the-money-for-lunch";
import { IF_IT_WASNT_FOR_THE_RAIN } from "./transcripts/if-it-wasnt-for-the-rain";
import { THE_BLACK_STONE_OF_AZRAQ } from "./transcripts/the-black-stone-of-azraq";
import { THE_WATER_CHOSE_LUPITA } from "./transcripts/the-water-chose-lupita";
import { THE_HORSE_KNEW_WHERE_TO_STOP } from "./transcripts/the-horse-knew-where-to-stop";
import { TEA_BEFORE_THE_BOAT_HOME } from "./transcripts/tea-before-the-boat-home";
import { THE_CHILDREN_SLEPT_IN_THE_MIDDLE } from "./transcripts/the-children-slept-in-the-middle";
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
/** The English narration (read over the storyteller's soundtrack), for "In English". See src/data/narration.ts. */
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
/** Added to the changes of films trimmed of recording chatter and slips. */
const TRIMMED = " Recording chatter, prompts and slips of the tongue trimmed.";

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
  "The recording comes from the Multi-CAST archive of spoken language. The English follows the archive's own translation, lightly copyedited, and the film's pictures are illustrations, not documentary images.";
const MULTI_CAST_CHANGES =
  "Adapted by LORE: archive English captions copyedited, titles and illustrations (not documentary images). Archive translation checked.";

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
  "The recording comes from the Voices from Amazonia collection. The English follows the collection’s own translation, lightly copyedited, and the film’s pictures are illustrations, not documentary images.";
const AMAZONIA_CHANGES =
  "Adapted by LORE: the collection's English translation copyedited, titles and illustrations (not documentary images).";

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
  "The reading comes from the Global African Storybook Project. The English subtitles are the storybook’s own parallel English text, aligned page by page with the reading: they follow the story, not the reader word for word. The film’s pictures are illustrations.";
const STORYBOOKS_CANADA_NOTE =
  "The reading comes from Storybooks Canada, which publishes African Storybook Project books in many languages. The English subtitles are the storybook’s own English text, aligned page by page with the reading: they follow the story, not the reader word for word. The film’s pictures are illustrations.";
const STORYBOOK_CHANGES =
  "Adapted by LORE: the storybook's parallel English used as subtitles, aligned page by page and lightly edited (not a word-for-word translation of the reading); titles and illustrations added.";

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
  "The English is LORE’s best interpretation, adapted from Kanji Kato’s time-aligned Japanese translation. If you speak Itoman Okinawan and spot something we got wrong, we’d be glad to hear from you. The speaker refers to photographs that are not shown, and the film’s pictures are illustrations, not documentary images.";
const ITOMAN_CHANGES =
  "Adapted by LORE: English subtitles adapted from the Japanese translation (LORE’s best interpretation; corrections welcome), titles and illustrations (not documentary images).";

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
  "Adapted by LORE: framing, English caption edits, titles, contextual cutaways and sound levelling. Original voice retained; no music added. The adapted film is shared under CC BY-SA 4.0.";

const WIKITONGUES_ANIMATED_NOTE =
  "The recording comes from Wikitongues and is shared on Wikimedia Commons. The English follows the translation published with it, lightly edited. The speaker’s own voice is kept, and the pictures are animated illustrations that interpret the account. They are not documentary images and do not show the speaker.";
const WIKITONGUES_ANIMATED_CHANGES =
  "Adapted by LORE: English caption edits, titles, and illustration and animation in place of the original video (not documentary images). Original voice retained. The adapted film is shared under CC BY-SA 4.0.";
const WIKIMEDIA_NIGERIA_ANIMATED_NOTE =
  "The recording was made for the Wikimedia Nigeria Foundation and is shared on Wikimedia Commons. The English follows the translation published with it, lightly edited, and has not yet been reviewed by an Ife Yoruba speaker. The speaker’s own voice is kept, and the pictures are animated illustrations, not documentary images.";
const WIKITONGUES_ILLUSTRATED_NOTE =
  "The recording comes from Wikitongues and is shared on Wikimedia Commons. The English follows the translation published with it, lightly edited. The speaker’s own video is kept; the film adds titles, credited contextual photographs and illustrations, which are not documentary images.";
const WIKITONGUES_ILLUSTRATED_CHANGES =
  "Adapted by LORE: framing, English caption edits, titles, credited contextual photographs, illustrations (not documentary images) and sound levelling. Original voice retained. The adapted film is shared under CC BY-SA 4.0.";
const WIKITONGUES_SIGNED_NOTE =
  "The recording comes from Wikitongues and is shared on Wikimedia Commons. The English follows the translation published with it, lightly edited. The signing stays on screen throughout, including beside the few credited contextual images and illustrations.";
const WIKITONGUES_SIGNED_CHANGES =
  "Adapted by LORE: framing, English subtitles, titles, credited contextual images and illustrations (not documentary images) shown beside the signing. Original signing retained in full. The adapted film is shared under CC BY-SA 4.0.";
const PUBLIC_DOMAIN = {
  name: "Public domain",
  url: "https://creativecommons.org/publicdomain/mark/1.0/",
};

const MULTI_CAST_FILM_NOTE =
  "The recording comes from the Multi-CAST archive of spoken language. The English follows the archive’s own translation, lightly copyedited. The film’s illustrations are an interpretation, not documentary images; any real photographs are credited contextual images, not pictures of the storyteller or the events told.";
const MULTI_CAST_FILM_CHANGES =
  "Adapted by LORE: archive English captions copyedited and timed, titles, illustrations and animation (not documentary images) and credited contextual photographs. Original voice retained; no music added.";
const MULTI_CAST_VIDEO_NOTE =
  "The recording comes from the Multi-CAST archive of spoken language. The English follows the archive’s own translation, lightly copyedited. The speaker’s own video is kept; the film adds titles, a credited contextual photograph and illustrations, which are not documentary images.";
const MULTI_CAST_VIDEO_CHANGES =
  "Adapted by LORE: archive English captions copyedited and timed, titles, illustrations (not documentary images) and a credited contextual photograph. Original video and voice retained; no music added. The adapted film is shared under CC BY-SA 4.0.";
const WIKIMEDIA_NIGERIA_NOTE =
  "The recording was made for the Wikimedia Nigeria Foundation and is shared on Wikimedia Commons. The English follows the translation published with it, lightly edited, and has not yet been reviewed by an Ife Yoruba speaker. The speaker’s own video is kept; the film adds titles, credited contextual photographs and illustrations.";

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
  "The recording was made by the linguist Yasuhiro Yamakoshi and is shared in the Online Text of Mongolic Languages. The English follows his translation, with light edits for reading. His photographs appear in the film; the other pictures are illustrations, not documentary images.";
const YAMAKOSHI_BURYAT_CHANGES =
  "Adapted by LORE: English caption typography, line breaks and some timings, titles, reframed source photographs, and illustration and animation (not documentary images). Original recording unchanged; no music added. The adapted film is shared under CC BY-SA 4.0.";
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
  "The recording is held by the Library of Congress American Folklife Center. The captions follow the archive’s own transcript. The pictures are engraved illustrations and a 1943 photograph of Baltimore; they do not show the speaker.";
const LOC_INTERVIEW_CHANGES =
  "Adapted by LORE: a 1 minute 45 second excerpt, English captions checked against the archive transcript, titles, a contextual photograph and illustration and animation (not documentary images). Original audio unchanged.";
const LOC_NO_KNOWN = {
  name: "No known restrictions (Library of Congress)",
  url: "https://www.loc.gov/collections/voices-remembering-slavery/about-this-collection/rights-and-access/",
};
// Collections 08 to 13 (added 29 December 2026)
const WIKITONGUES_INSERTS_NOTE =
  "The recording comes from Wikitongues and is shared on Wikimedia Commons. The English is adapted from the community captions published with it. The speaker’s own video is kept, with animated illustrations between passages that interpret the account; they are not documentary images.";
const WIKITONGUES_INSERTS_CHANGES =
  "Adapted by LORE: titles, condensed English captions and animated illustrations (not documentary images) between passages of the speaker’s own video. Original voice retained; no music added. The adapted film is shared under CC BY-SA 4.0.";
const WIKITONGUES_FILM_NOTE =
  "The recording comes from Wikitongues and is shared on Wikimedia Commons. The English is adapted from the captions published with it. The speaker’s own voice is kept. The pictures are mostly illustrations that interpret the account, not documentary images, with credited contextual photographs and, in some films, short excerpts of the original video.";
const WIKITONGUES_FILM_CHANGES =
  "Adapted by LORE: English caption edits, titles, illustration and animation (not documentary images) and credited contextual photographs. Original voice retained; no music added. The adapted film is shared under CC BY-SA 4.0.";
const FREIBURG_FILM_NOTE =
  "The recording comes from the Freiburg English Dialect Corpus, with the transcript published in the Multi-CAST archive. The captions follow that transcript, lightly condensed. The film’s illustrations are an interpretation, not documentary images; any real photographs are credited contextual images.";
const AMAZONIA_FILM_NOTE =
  "The recording comes from the Voices from Amazonia collection. The English is adapted from the collection’s own translation. The film’s illustrations are an interpretation, not documentary images; any real photographs are credited contextual images.";
const AMAZONIA_FILM_CHANGES =
  "Adapted by LORE: the collection's English translation adapted and timed, titles, illustrations and animation (not documentary images) and credited contextual photographs. Original voice retained; no music added.";
const LOC_FILM_NOTE =
  "The recording is held by the Library of Congress American Folklife Center. The captions follow the archive’s own transcript. The pictures are illustrations and credited contextual photographs; they do not show the speaker or the events told.";
const LOC_FILM_CHANGES =
  "Adapted by LORE: an excerpt, English captions checked against the archive transcript, titles, illustration and animation (not documentary images) and credited contextual photographs. Original audio unchanged; no music added.";
const WIKIMEDIA_NIGERIA_FILM_NOTE =
  "The recording was made for the Wikimedia Nigeria Foundation and is shared on Wikimedia Commons. The English follows the subtitles published with it, lightly edited. The speaker’s own voice is kept, and the pictures are illustrations and credited contextual photographs, not documentary images of the account.";
const COMMONS_FILM_NOTE =
  "The recording is shared on Wikimedia Commons. LORE adapted the English from the original Spanish. The speaker’s own voice is kept, and the pictures are illustrations and credited contextual photographs, not documentary images of the account.";
const COMMONS_FILM_CHANGES =
  "Adapted by LORE: an excerpt, English subtitles, titles, illustration and animation (not documentary images) and credited contextual photographs. Original voice retained; no music added. The adapted film is shared under CC BY-SA 4.0.";
// Collection 14 (added 30 December 2026)
const BY_NC_4 = {
  name: "Creative Commons Attribution-NonCommercial 4.0 International",
  url: "https://creativecommons.org/licenses/by-nc/4.0/",
};
const BY_NC_SA_4 = {
  name: "Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International",
  url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};
const BY_NC_2_5 = {
  name: "Creative Commons Attribution-NonCommercial 2.5",
  url: "https://creativecommons.org/licenses/by-nc/2.5/",
};
const NC_ONLY = {
  name: "Noncommercial use only (Pangloss Collection)",
  url: "https://hdl.handle.net/10670/1.kkrrz6",
};
const NONCOMMERCIAL = {
  storytellerRole: "storyteller (archive recording)",
  subtitleLanguages: [L.en],
  culturalProtocol: {
    level: "attribution" as const,
    summary:
      "This recording is shared under a noncommercial licence: you may watch, share and adapt it for noncommercial purposes, as long as you credit the storyteller and the researchers who recorded it. It may not be used commercially.",
    notes: [],
  },
  publicationDate: "2026-12-30",
};
const WITSI = {
  storytellerRole: "storyteller and reader",
  subtitleLanguages: [L.en],
  culturalProtocol: {
    level: "open" as const,
    summary:
      "This reading is shared under an open licence: you may watch, share and adapt it, as long as you credit the storyteller, the illustrator and Witsi.",
    notes: [],
  },
  publicationDate: "2026-12-30",
};
const RESEARCH_OPEN = {
  storytellerRole: "storyteller (archive recording)",
  subtitleLanguages: [L.en],
  culturalProtocol: {
    level: "open" as const,
    summary:
      "This recording is shared under an open licence: you may watch, share and adapt it, as long as you credit the storyteller and the researcher who recorded it.",
    notes: [],
  },
  publicationDate: "2026-12-30",
};
const C14_PICTURES = "The film’s pictures are illustrations and animation that interpret the story; they are not documentary images.";
const C14_CHANGES =
  "Adapted by LORE: English captions, titles, and illustration and animation (not documentary images). Original voice retained; no music added.";
const C14_WITSI_NOTE =
  "The reading comes from Witsi, which publishes stories in the Indigenous languages of Mexico. The storyteller wrote down this oral tradition and reads it in their own language. The English is adapted from the Spanish version published with it, and the film’s pictures are new illustrations, not the book’s own.";
const C14_WITSI_CHANGES =
  "Adapted by LORE: the page recordings joined in reading order, English captions adapted from the published Spanish, titles, and illustration and animation (not documentary images). Original voice retained; no music added.";
const C14_WIKITONGUES_NOTE =
  "The recording comes from Wikitongues and is shared on Wikimedia Commons. The English is adapted from the captions published with it. The speaker’s own voice is kept; the pictures are illustrations that interpret the account, with short passages of the original video.";
const C14_WIKITONGUES_CHANGES =
  "Adapted by LORE: English caption edits, titles, and illustration and animation (not documentary images) alongside passages of the original video. Original voice retained; no music added. The adapted film is shared under CC BY-SA 4.0.";
const C14_CASPER_NOTE =
  "The recording was made by students of the Faculdade Cásper Líbero for its Projeto Commons and is shared on Wikimedia Commons. LORE adapted the English from the original Portuguese. The speaker’s own voice is kept, and the pictures are illustrations, not documentary images.";
const C14_CASPER_CHANGES =
  "Adapted by LORE: an excerpt, English subtitles, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under CC BY-SA 4.0.";
const C14_LOC_NOTE =
  "The recording is held by the Library of Congress American Folklife Center. The captions follow the archive’s own transcript. The pictures are illustrations; they do not show the speaker or the events told.";
const C14_LOC_CHANGES =
  "Adapted by LORE: an excerpt, English captions checked against the archive transcript, titles, and illustration and animation (not documentary images). Original audio unchanged; no music added.";
const C14_PANGLOSS_NOTE =
  "The recording comes from the Pangloss Collection of CNRS-LACITO. The English is adapted from the archive’s own translation. " + C14_PICTURES;
const C14_KOMNZO_NOTE =
  "The recording comes from Christian Döhler’s Komnzo text corpus. The English is adapted from his translation. " + C14_PICTURES;
const C14_HEWRAMI_NOTE =
  "The recording comes from Masoud Mohammadirad’s corpus of Hewramî recordings, published with transcription and translation. The English is condensed from that translation. " + C14_PICTURES;

// Collection 15 (added 30 December 2026). These recordings are not openly licensed; LORE shares them with permission.
const PERMITTED = (holder: string, role = "storyteller") => ({
  storytellerRole: role,
  subtitleLanguages: [L.en],
  culturalProtocol: {
    level: "attribution" as const,
    summary: `Shared on LORE with permission. The rights in this recording stay with ${holder}; please ask them before you reuse or adapt it.`,
    notes: [],
  },
  publicationDate: "2026-12-30",
});
const permission = (holder: string, url: string) => ({ name: `Used with permission (rights held by ${holder})`, url });
const OPEN_FIELD = {
  storytellerRole: "storyteller",
  subtitleLanguages: [L.en],
  culturalProtocol: {
    level: "open" as const,
    summary:
      "This recording is shared under an open licence: you may watch, share and adapt it, as long as you credit the storyteller, the researchers who recorded it and the publisher.",
    notes: [],
  },
  publicationDate: "2026-12-30",
};
const C15_NOTE =
  "The English on screen is adapted from the source’s own transcript or translation, condensed for reading. The pictures are illustrations and animation that interpret the story; they are not documentary images.";
const C15_ARCHIVE_NOTE =
  "The English on screen is adapted from the source’s own captions or transcript. The film keeps passages of the original video; the other pictures are illustrations and animation that interpret the story, not documentary images.";
const C15_FRENCH_NOTE =
  "The English on screen is adapted from the French captions published with the recording, so it is a translation of a translation. The film keeps passages of the original video; the other pictures are illustrations, not documentary images.";
const C15_SYNOPSIS_NOTE =
  "The English on screen summarises the whole tale from the archive’s catalogue. It is not a translation of the words you hear, which come from one passage of the recording. The pictures are illustrations, not documentary images.";
const C15_CARDS_NOTE =
  "The storyteller’s own voice tells the first part. The rest is told in English cards drawn from the published account, with sound effects made for the film. The pictures are illustrations, not documentary images.";
const C15_CHANGES =
  "Adapted by LORE with permission: excerpts, English text, titles, and illustration and animation (not documentary images). Original voice retained.";

// Collection 16 (added 30 December 2026)
const LOC_ARCHIVE = {
  storytellerRole: "storyteller (archive recording)",
  subtitleLanguages: [L.en],
  culturalProtocol: {
    level: "open" as const,
    summary:
      "The Library of Congress knows of no copyright or other restrictions on this recording. Please credit the speaker, the people who recorded it and the Library of Congress.",
    notes: [],
  },
  publicationDate: "2026-12-30",
};
const LOC_WPA_FLORIDA = {
  name: "No known restrictions (Library of Congress)",
  url: "https://www.loc.gov/collections/florida-folklife-from-the-works-progress-administration/about-this-collection/rights-and-access/",
};
const SA_OPEN = {
  storytellerRole: "storytellers",
  subtitleLanguages: [L.en],
  culturalProtocol: { level: "open" as const, summary: SHARE_ALIKE_SUMMARY, notes: [] },
  publicationDate: "2026-12-30",
};
const AHOTSAK_SA = {
  name: "Creative Commons Attribution-ShareAlike (Euskal Herriko Ahotsak)",
  url: "https://ahotsak.eus/info/ohar-legala/",
};
const C16_PICTURES = "The film’s pictures are illustrations and animation that interpret the story; they are not documentary images.";
const C16_NOTE = "The English on screen is adapted from the source’s own transcript or translation, condensed for reading. " + C16_PICTURES;
const C16_CANCEL_NOTE =
  "The recording comes from Robert Cancel’s Storytelling in Northern Zambia, and the English follows his published translation. " + C16_PICTURES;
const C16_CANCEL_VIDEO_NOTE =
  "The recording comes from Robert Cancel’s Storytelling in Northern Zambia, and the English follows his published translation. The film keeps passages of the original video; the other pictures are illustrations, not documentary images.";
const C16_CANCEL_CHANGES =
  "Adapted by LORE: an excerpt, English captions condensed from the published translation, titles, and illustration and animation (not documentary images). Original voice retained; no music added. No endorsement by the author or publisher is implied.";
const C16_IBCC_NOTE =
  "The interview comes from the International Bomber Command Centre Digital Archive at the University of Lincoln. The captions follow the speaker’s own words. " + C16_PICTURES;
const C16_CHANGES =
  "Adapted by LORE: an excerpt, edited English captions, titles, and illustration and animation (not documentary images). Original voice retained; no music added.";
const C16_AHOTSAK_NOTE =
  "The recording comes from Euskal Herriko Ahotsak, the archive of Basque oral heritage. The English is a new rendering of the archive’s dialect transcript. The film keeps passages of the original video; the other pictures are illustrations, not documentary images.";
const C16_SA_CHANGES =
  "Adapted by LORE: an excerpt, English captions, titles, and illustration and animation (not documentary images) alongside passages of the original video. Original voice retained; no music added. The adapted film is shared under the same licence.";
const C16_PERMITTED_CHANGES =
  "Adapted by LORE with permission: an excerpt, English captions, titles, and illustration and animation (not documentary images). Original voice retained; no music added.";

// Collections 18 and 19 (added 31 December 2026)
const PD_OPEN = {
  storytellerRole: "speaker",
  subtitleLanguages: [L.en],
  culturalProtocol: {
    level: "open" as const,
    summary: "This recording is in the public domain in the United States. Please credit the speaker and the source, and note that no endorsement by the source agency is implied.",
    notes: [],
  },
  publicationDate: "2026-12-31",
};
const C18_PICTURES = "The film’s pictures are illustrations and animation that interpret the story; they are not documentary images.";
const C18_NOTE = "The English on screen is adapted from the source’s own translation or transcript, edited for reading speed. " + C18_PICTURES;
const C18_VIDEO_NOTE = "The English on screen is adapted from the source’s own translation or transcript, edited for reading speed. The film keeps the original video of the telling.";
const C18_MIX_NOTE = "The English on screen is adapted from the captions published with the recording. The film keeps the original video of the conversation, with illustrated scenes between passages that interpret the story; they are not documentary images.";
const C18_NASA_NOTE = "The sound is the crew’s own onboard recording. The pictures are NASA’s 2013 visual reconstruction of the view from Apollo 8 and the 1968 Earthrise photograph. NASA does not endorse LORE.";
const C18_DVIDS_NOTE = "The recording comes from DVIDS, the U.S. Defense Visual Information Distribution Service. The appearance of U.S. Department of Defense visual information does not imply or constitute DoD endorsement.";

const C20_MIX_NOTE = "The English on screen is adapted from the source’s own translation or captions. The film keeps passages of the original video of the telling, with illustrated scenes between them that interpret the story; they are not documentary images.";

const BY_NC_SA_3 = {
  name: "Creative Commons Attribution-NonCommercial-ShareAlike 3.0 Unported",
  url: "https://creativecommons.org/licenses/by-nc-sa/3.0/",
};
const C21_DVIDS_NOTE = "The interview and the footage of the flag’s return come from DVIDS, the U.S. Defense Visual Information Distribution Service. The appearance of U.S. Department of War (DoW) visual information does not imply or constitute DoW endorsement.";

const C23_DVIDS_NOTE = "The interview comes from DVIDS, the U.S. Defense Visual Information Distribution Service. The appearance of U.S. Department of Defense (DoD) visual information does not imply or constitute DoD endorsement. The appearance of U.S. Department of War (DoW) visual information does not imply or constitute DoW endorsement.";
const CC0 = { name: "CC0 1.0 Universal (public domain dedication)", url: "https://creativecommons.org/publicdomain/zero/1.0/" };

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
    duration: 437,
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
    duration: 420,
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
    duration: 469,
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
    duration: 345,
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
    duration: 208,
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
    duration: 260,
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
    duration: 163,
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
    duration: 186,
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
    duration: 110,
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
    duration: 264,
    description:
      "Three wives go looking for a hunter who has not come home. One can gather, one can join, and one can give life.",
    storyContext: [
      "Three wives go looking for a hunter who has not come home. One can gather, one can join, and one can give life. A Bemba song-story about what is lost when one of them is cast aside.",
      "The wives’ names carry their gifts: Ntoole means “pick up”, Nunde means “join”, and Mweo means “life”. Each one sings her part to bring their husband back.",
    ],
    themes: ["Marriage", "Jealousy", "Song", "Life and death", "Family"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: THREE_WIVES,
    source: { ...CANCEL_1989.source, changes: CANCEL_1989.source.changes + TRIMMED },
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
    duration: 403,
    description:
      "In a time of famine, Kalulu the Hare finds a tree he cannot climb and a friend he can cheat.",
    storyContext: [
      "In a time of famine, Kalulu the Hare finds a tree he cannot climb and a friend he can cheat. His trick works again and again, until his friend begins to watch him. A Bemba trickster tale, told in 1989.",
      "Kalulu the Hare is the great trickster of Bemba stories. Henry Chakobe calls the tale a mulumbe, the Bemba word for a told story, and opens with a proverb: “The roan antelope is clever, but its burden is on its back.”",
    ],
    themes: ["Trickery", "Friendship", "Famine", "Animals", "Consequences"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: HARE_WHO_TOOK_OFF_HIS_SKIN,
    source: { ...CANCEL_1989.source, changes: CANCEL_1989.source.changes + TRIMMED },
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
    duration: 567,
    description:
      "A jealous young wife goes to the graveyard to fight the wife who died before her. Then the dead decide to answer.",
    storyContext: [
      "A jealous young wife is so sure of her husband’s unfaithfulness that she goes to the graveyard to fight the wife who died before her. Then the dead decide to answer.",
      "Told in 1989. The camera missed the opening moments, so the film begins after the story has started.",
    ],
    themes: ["Jealousy", "Marriage", "Ancestors", "Song", "Community"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: WIFE_WHO_FOUGHT_A_GHOST,
    source: { ...CANCEL_1989.source, changes: CANCEL_1989.source.changes + TRIMMED },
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
    duration: 400,
    description:
      "A child is warned before his birth to stay silent, so that he may see how cruel the world is.",
    storyContext: [
      "A child is warned before his birth to stay silent, so that he may see how cruel the world is. He holds his tongue through theft and blame, until his mother’s life depends on a single word.",
      "Paolo Kaoma tells it to explain a saying: “We Bemba-speaking people often say, ‘The world is cruel.’ Many do not know what we mean when we say it.”",
    ],
    themes: ["Silence", "Injustice", "Childhood", "Proverbs", "Family"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: THE_WORLD_IS_CRUEL,
    source: { ...CANCEL_1989.source, changes: CANCEL_1989.source.changes + TRIMMED },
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
    duration: 378,
    description:
      "A stranger frightens the mighty lion into making him a fine bark cloth, and Kalulu the Hare needs someone else to be wearing it.",
    storyContext: [
      "A stranger frightens the mighty lion into making him a fine bark cloth. When the lion calls every animal together to find him, Kalulu the Hare needs someone else to be wearing it. A Tabwa trickster tale, told in 1989.",
    ],
    themes: ["Trickery", "Power", "Animals", "Pride", "Clothing"],
    storyType: ["Folktale"],
    transcript: LION_WHO_POUNDED_BARK_CLOTH,
    source: { ...CANCEL_1989.source, changes: CANCEL_1989.source.changes + TRIMMED },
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
    duration: 154,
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
    duration: 503,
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
        "Adapted by LORE: edited introduction, English subtitles, titles and sound levels. The English is LORE's best interpretation; corrections are welcome." + TRIMMED,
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
    duration: 908,
    description:
      "When Hayna is taken by a ghoul, her beloved sets out to find her. A tale of devotion, cunning, transformation and escape, told in the rich tradition of Moroccan folklore.",
    storyContext: [
      "When Hayna is taken by a ghoul, her beloved sets out to find her. A tale of devotion, cunning, transformation and escape, told in the rich tradition of Moroccan folklore.",
      "Before the story begins, Ibtissam El Jaouhari explains what such tales meant: until the 1960s and 1970s, families gathered at night to hear grandmothers and mothers tell them, and the tales kept words and proverbs that have vanished from everyday speech.",
      "The film's pictures are illustrations, not documentary images. The English subtitles are LORE's best interpretation of the Darija. If you speak it and spot something we got wrong, we'd be glad to hear from you.",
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
        "Adapted by LORE: English subtitles, illustrations and sound levels. The English is LORE's best interpretation; corrections are welcome.",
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
    duration: 564,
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
        "Adapted by LORE: shortened edit, English subtitles, titles and sound levels. The original film's background music was removed, leaving only the storyteller's voice. The English is LORE's best interpretation; corrections are welcome.",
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
    duration: 192,
    description:
      "In the Apuan Alps, shimmering stones and moonlit caves inspired tales of fairies. Antonia recalls the gifts of their enchanted cloth, and how human greed drove them away forever.",
    storyContext: [
      "In the Apuan Alps, shimmering stones and moonlit caves inspired tales of fairies. Antonia recalls the gifts of their enchanted cloth, and how human greed drove them away forever.",
      "In Forno's tradition, she explains, the fairies were not the usual sort: they were ordinary women who grew tired of men and went away to live in the onyx quarry.",
      "The English subtitles are LORE's best interpretation of the Italian. If you spot something we got wrong, we'd be glad to hear from you.",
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
        "Adapted by LORE: titles, English subtitles and sound levels; the interview is trimmed of a false start. The English is LORE's best interpretation; corrections are welcome.",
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
    duration: 261,
    description:
      "In the mangroves of Colombia's Pacific coast, a shapeshifting spirit guards the forest and lures the unruly away in a familiar form. Telmo recounts her legend in décima cimarrona verse.",
    storyContext: [
      "In the mangroves of Colombia's Pacific coast, a shapeshifting spirit guards the forest and lures the unruly away in a familiar form. Telmo recounts her legend in décima cimarrona verse.",
      "La Tunda punishes rude children and womanising men, but she is also a guardian of the forest. Telmo first speaks of oral literature on the Pacific coast, then gives his own version in verse.",
      "The film's pictures are illustrations. The English subtitles are LORE's best interpretation of the Spanish verse. If you spot something we got wrong, we'd be glad to hear from you.",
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
        "Adapted by LORE: English subtitles, titles and illustrations. The English is LORE's best interpretation; corrections are welcome.",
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
    duration: 269,
    description:
      "In Tumaco, a mysterious blonde woman appears by the roadside after dark, asking drivers for a ride. The men who stop for her discover that her destination is the local cemetery.",
    storyContext: [
      "In Tumaco, a mysterious blonde woman appears by the roadside after dark, asking drivers for a ride. The men who stop for her discover that her destination is the local cemetery. A legend from Colombia's Pacific coast.",
      "She was called La Mona because she was blonde, and del Tigre after El Tigre, the place at the entrance to Tumaco where she appeared most often.",
      "This is an excerpt: the programme's introduction and closing are left out. The film's pictures are illustrations. The English captions are LORE's best interpretation of the Spanish. If you spot something we got wrong, we'd be glad to hear from you.",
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
        "LORE excerpt: the programme introduction and closing funding credit are omitted. English captions checked against the Spanish recording; they are LORE's best interpretation, and corrections are welcome. Illustrations added.",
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
    duration: 386,
    description:
      "A man named Kukufia takes two children fishing. When he harms the boy, their father must find out what happened and confront him. A traditional story from Rouku village.",
    storyContext: [
      "A man named Kukufia takes two children fishing. When he harms the boy, their father must find out what happened and confront him. A traditional story from Rouku village.",
      "The places in the story, such as Masu, Mnzärfr and Zöfäthak, are named in Komnzo as the storyteller gives them.",
      "The film's pictures are illustrations. The English follows Christian Döhler's translation.",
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
      changes: "Adapted by LORE: English subtitles from the corpus translation, titles and illustrations. Noncommercial use only.",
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
    duration: 156,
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
    duration: 233,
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
    duration: 411,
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
    duration: 258,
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
      changes: MULTI_CAST_CHANGES + TRIMMED,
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
    duration: 285,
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
    duration: 351,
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
    duration: 441,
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
    duration: 380,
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
    duration: 374,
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
    duration: 277,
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
    duration: 276,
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
    duration: 262,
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
    duration: 364,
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
      changes: MULTI_CAST_CHANGES + TRIMMED,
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
    duration: 641,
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
    duration: 498,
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
      changes: MULTI_CAST_CHANGES + TRIMMED,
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
    duration: 347,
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
    duration: 310,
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
    duration: 480,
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
    duration: 121,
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
    duration: 331,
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
    duration: 729,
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
    duration: 470,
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
    duration: 372,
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
    duration: 879,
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
    duration: 1218,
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
    duration: 168,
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
    duration: 416,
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
    duration: 174,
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
    duration: 752,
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
    duration: 336,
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
    duration: 404,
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
    duration: 180,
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
    duration: 408,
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
    duration: 418,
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
      changes: MULTI_CAST_CHANGES + TRIMMED,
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
    duration: 214,
    description:
      "An Arta elder is invited to offer wedding advice. He passes on lessons about commitment, reconciliation and growing old together.",
    storyContext: [
      "An Arta elder is invited to offer wedding advice. He passes on lessons about commitment, reconciliation and growing old together.",
      "This is a wedding blessing given at an interviewer’s request, not a recording of a wedding.",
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
      changes: MULTI_CAST_CHANGES + TRIMMED,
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
    duration: 388,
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
    duration: 141,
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
    duration: 199,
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
    duration: 232,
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
    duration: 566,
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
    duration: 723,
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
    duration: 129,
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
    duration: 210,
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
    duration: 194,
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
      changes: WIKITONGUES_CHANGES + TRIMMED,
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
    duration: 184,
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
    duration: 401,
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
      changes: WIKITONGUES_CHANGES + TRIMMED,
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
    duration: 127,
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
    duration: 244,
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
    duration: 317,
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
    duration: 262,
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
    duration: 265,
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
    duration: 117,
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
    duration: 297,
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
    duration: 153,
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
    duration: 170,
    description:
      "Ivy remembers Shanghainese at home and Mandarin at school, and worries that many children in Shanghai, nieces and nephews among them, can no longer speak the language at all.",
    storyContext: [
      "Ivy remembers Shanghainese at home and Mandarin at school, and worries that many children in Shanghai, nieces and nephews among them, can no longer speak the language at all.",
      "In a city of immigrants, Ivy’s family also spoke the dialects of Ningbo and Suzhou. Shanghainese, Ivy says, is a pretty language “with a lot of music that you can sing”.",
      WIKITONGUES_INSERTS_NOTE,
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
      changes: WIKITONGUES_INSERTS_CHANGES,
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
    duration: 192,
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
    duration: 90,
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
    duration: 117,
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
    duration: 173,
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
    duration: 179,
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
    duration: 622,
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
      changes: MULTI_CAST_CHANGES + TRIMMED,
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
    duration: 340,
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
    duration: 215,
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
    duration: 155,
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
    duration: 498,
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
      changes: MULTI_CAST_CHANGES + TRIMMED,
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
    duration: 149,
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
    duration: 313,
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
    duration: 181,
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
    duration: 160,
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
    duration: 271,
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
    duration: 223,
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
      changes: MULTI_CAST_FILM_CHANGES + TRIMMED,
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
    duration: 299,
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
    duration: 384,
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
    duration: 134,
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
    duration: 360,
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
    duration: 474,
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
      changes: MULTI_CAST_FILM_CHANGES + TRIMMED,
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
    duration: 287,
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
    duration: 466,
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
    duration: 194,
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
    duration: 559,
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
    duration: 735,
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
    duration: 381,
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
    duration: 235,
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
    duration: 262,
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
      changes: WIKITONGUES_ILLUSTRATED_CHANGES + TRIMMED,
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
    duration: 134,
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
    duration: 283,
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
    duration: 213,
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
    duration: 131,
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
    duration: 138,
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
    duration: 248,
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
      changes: WIKITONGUES_ANIMATED_CHANGES + TRIMMED,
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
    duration: 235,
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
    duration: 93,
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
    duration: 104,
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
    duration: 212,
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
    duration: 291,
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
  {
    ...MULTI_CAST,
    id: "lore-0118",
    slug: "the-crow-who-would-be-queen",
    title: "The Crow Who Would Be Queen",
    storyteller: "Archive speaker JG01",
    storytellerBio:
      "A speaker of Jinghpaw from the Kachin oral tradition of northern Myanmar. The archive identifies the storyteller only by the code JG01.",
    community: "Kachin (Jinghpaw) people",
    place: "Kachin State",
    country: "Myanmar",
    region: "Asia",
    coordinates: [97.4, 25.4],
    language: L.kac,
    duration: 141,
    description:
      "The crow has found a piece of meat and a high branch where she can enjoy it. The wolf below has nothing but words. A compliment becomes an invitation to rule the birds. Then comes a small request.",
    storyContext: [
      "The crow has found a piece of meat and a high branch where she can enjoy it. The wolf below has nothing but words. A compliment becomes an invitation to rule the birds. Then comes a small request.",
      "In this Jinghpaw telling from 2017, the wolf gets the last word as well as a meal. Listen for the storyteller’s question to her audience at the instant the crow realizes what she has done.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Birds", "Flattery", "Cleverness", "Animals"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: THE_CROW_WHO_WOULD_BE_QUEEN,
    source: {
      credit: "Recorded and translated by Keita Kurabe; Multi-CAST Jinghpaw (2021), University of Bamberg",
      publication: {
        title: "Multi-CAST Jinghpaw, text mc_jinghpaw_hpaji (doi:10.48564/unibafd-jav5f-paa07)",
        url: "https://doi.org/10.48564/unibafd-jav5f-paa07",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-crow-who-would-be-queen",
      "An illustration from The Crow Who Would Be Queen",
      "A scene from the film The Crow Who Would Be Queen",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0119",
    slug: "lisau-of-tassiriki",
    title: "Lisau of Tassiriki",
    storyteller: "Archive speaker NF02",
    storytellerBio:
      "A speaker of Nafsan (South Efate) from Efate in Vanuatu, recorded in conversation in 1998. The archive identifies the storyteller only by the code NF02.",
    community: "South Efate people",
    place: "Tassiriki, Efate",
    country: "Vanuatu",
    region: "Oceania",
    coordinates: [168.32, -17.7],
    language: L.erk,
    duration: 184,
    description:
      "At Tassiriki there is a natopu named Lisau. She knows the people of the village and looks after them. In a conversation recorded in 1998, a listener asks what happens when someone takes her a present.",
    storyContext: [
      "At Tassiriki there is a natopu named Lisau. She knows the people of the village and looks after them. In a conversation recorded in 1998, a listener asks what happens when someone takes her a present.",
      "The storyteller follows a quarrel between friends through an illness, a visit to a healer and the promise of another gift. When the listener asks whether Lisau is good or bad, the answer comes almost before the question is finished.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Spirits", "Gifts", "Village Life", "Protection"],
    storyType: ["Legend", "Story of Place"],
    transcript: LISAU_OF_TASSIRIKI,
    source: {
      credit: "Recorded and translated by Nick Thieberger, Timothy Brickell; Multi-CAST Nafsan (2019), University of Bamberg",
      publication: {
        title: "Multi-CAST Nafsan, text mc_nafsan_lisau (doi:10.48564/unibafd-jq8x6-d8p78)",
        url: "https://doi.org/10.48564/unibafd-jq8x6-d8p78",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "lisau-of-tassiriki",
      "An illustration from Lisau of Tassiriki",
      "A scene from the film Lisau of Tassiriki",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0120",
    slug: "the-wind-and-the-sun",
    title: "The Wind and the Sun",
    storyteller: "Archive speaker KM01",
    storytellerBio:
      "A speaker of Kamang from Alor in eastern Indonesia. The archive identifies the storyteller only by the code KM01.",
    community: "Kamang people",
    place: "Alor",
    country: "Indonesia",
    region: "Asia",
    coordinates: [124.75, -8.25],
    language: L.woi,
    duration: 93,
    description:
      "The Wind and the Sun cannot agree on which of them is stronger. A traveler comes along wrapped in a cloth, and the two settle on a test. Which of them can get him to take it off?",
    storyContext: [
      "The Wind and the Sun cannot agree on which of them is stronger. A traveler comes along wrapped in a cloth, and the two settle on a test. Which of them can get him to take it off?",
      "In a Kamang telling recorded in 2010, the Wind spends all his strength on a man who simply holds on tighter. The pause before the Sun takes his turn leaves room to hear the sounds around the speaker.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Weather", "Strength", "Contests", "Nature"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: THE_WIND_AND_THE_SUN,
    source: {
      credit: "Recorded and translated by Katherine Walker, George Saad, Antoinette Schapper, Clemens Mayer; Multi-CAST Kamang (2026), University of Bamberg",
      publication: {
        title: "Multi-CAST Kamang, text mc_kamang_sun (doi:10.48564/unibafd-ryx6m-gx868)",
        url: "https://doi.org/10.48564/unibafd-ryx6m-gx868",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-wind-and-the-sun",
      "An illustration from The Wind and the Sun",
      "A scene from the film The Wind and the Sun",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0121",
    slug: "leaving-bokaro",
    title: "Leaving Bokaro",
    storyteller: "Pradeep Bhattacharjee",
    storytellerBio:
      "Pradeep Bhattacharjee is an engineer who spent almost four decades at the Bokaro Steel Plant in Jharkhand, recorded for Wikitongues speaking Bengali.",
    community: "Bengali speakers of Bokaro",
    place: "Bokaro, Jharkhand",
    country: "India",
    region: "Asia",
    coordinates: [86.15, 23.67],
    language: { code: "bn", name: "Bengali", endonym: "বাংলা" },
    duration: 100,
    description:
      "When Pradeep Bhattacharjee joined Bokaro Steel Plant, seventy or eighty young engineers started together. They were much the same age. Almost four decades later, he describes what it felt like to grow older in their company.",
    storyContext: [
      "When Pradeep Bhattacharjee joined Bokaro Steel Plant, seventy or eighty young engineers started together. They were much the same age. Almost four decades later, he describes what it felt like to grow older in their company.",
      "Speaking in Bengali after retirement, Pradeep is about to leave Bokaro for the town where his relatives live. He has a house waiting there. Here he has the people he spent a working life with, the family he made along the way.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Work", "Friendship", "Ageing", "Industry"],
    storyType: ["Personal Account"],
    transcript: LEAVING_BOKARO,
    source: {
      credit: "Spoken by Pradeep Bhattacharjee; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "Wikitongues recording (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/?curid=75746109",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "leaving-bokaro",
      "An illustration from Leaving Bokaro",
      "A scene from the film Leaving Bokaro",
    ),
  },
  {
    ...LOC_INTERVIEW,
    id: "lore-0122",
    slug: "the-nineteenth-of-june",
    title: "The Nineteenth of June",
    storyteller: "Laura Smalley",
    storytellerBio:
      "Laura Smalley was born into slavery near Hempstead, Texas. In 1941 she was interviewed by John Henry Faulk for the Library of Congress.",
    community: "African American families of Texas",
    place: "Hempstead, Texas",
    country: "United States",
    region: "North America",
    coordinates: [-96.08, 30.1],
    language: L.en,
    duration: 120,
    description:
      "“We didn’t know where to go.” In this 1941 interview, Laura Smalley remembers being a child in Texas at the end of slavery. She thought the man who enslaved her family had died. Then he came back from the war.",
    storyContext: [
      "“We didn’t know where to go.” In this 1941 interview, Laura Smalley remembers being a child in Texas at the end of slavery. She thought the man who enslaved her family had died. Then he came back from the war.",
      "Smalley recalls the gathering at the house and what he withheld from those who gathered there. She distinguishes her own memories from what she later heard about how long they were kept working, and explains why her community celebrates June 19. The archival recording contains a racial slur.",
      LOC_FILM_NOTE,
    ],
    themes: ["Freedom", "Slavery", "Childhood", "Memory"],
    storyType: ["Historical Memory", "Personal Account"],
    transcript: THE_NINETEENTH_OF_JUNE,
    source: {
      credit: "“Interview with Laura Smalley, Hempstead, Texas, 1941.” Laura Smalley with John Henry Faulk. American Folklife Center, Library of Congress, Voices Remembering Slavery",
      publication: {
        title: "Library of Congress, American Folklife Center (afc1941016_afs05496a)",
        url: "https://www.loc.gov/item/afc1941016_afs05496a/",
      },
      license: LOC_NO_KNOWN,
      changes: LOC_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-nineteenth-of-june",
      "An illustration from The Nineteenth of June",
      "A scene from the film The Nineteenth of June",
    ),
  },
  {
    ...AMAZONIA,
    id: "lore-0123",
    slug: "the-house-inside-a-palm",
    title: "The House Inside a Palm",
    storyteller: "Ageu Kalapalo",
    storytellerBio:
      "Ageu Kalapalo is a Kalapalo storyteller from the Upper Xingu in Brazil, recorded for the Voices from Amazonia collection.",
    community: "Kalapalo people",
    place: "Upper Xingu, Mato Grosso",
    country: "Brazil",
    region: "South America",
    coordinates: [-53.4, -12.2],
    language: { code: "kui", name: "Kalapalo" },
    duration: 230,
    description:
      "Kamagisa has been rejected. As he grieves, Kakakugu comes to find him. The great snake can take human form, and his house is a little palm that grows on a mound in the cerrado.",
    storyContext: [
      "Kamagisa has been rejected. As he grieves, Kakakugu comes to find him. The great snake can take human form, and his house is a little palm that grows on a mound in the cerrado.",
      "Ageu Kalapalo, recorded in 2010 at about seventy years old, pauses to tell us how his own father used to point out that house. This opening episode of a longer Upper Xingu account follows Kamagisa as he finds a new place to hang his hammock.",
      AMAZONIA_FILM_NOTE,
    ],
    themes: ["Snakes", "Grief", "Transformation", "Love"],
    storyType: ["Sacred Story", "Folktale"],
    transcript: THE_HOUSE_INSIDE_A_PALM,
    source: {
      credit: "“Kamagisa etsutühügü” (Kamagisa sang for the first time), Antonio Guerreiro, Ageu Kalapalo, Jeika Kalapalo and Ugise Kalapalo",
      publication: {
        title: "Voices from Amazonia recording (doi:10.5281/zenodo.997435)",
        url: "https://doi.org/10.5281/zenodo.997435",
      },
      license: BY_4,
      changes: AMAZONIA_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-house-inside-a-palm",
      "An illustration from The House Inside a Palm",
      "A scene from the film The House Inside a Palm",
    ),
  },
  {
    ...AMAZONIA,
    id: "lore-0124",
    slug: "when-our-father-went-into-the-earth",
    title: "When Our Father Went Into the Earth",
    storyteller: "Maria Teresinha Marques",
    storytellerBio:
      "Maria Teresinha Marques, Bu’sana Phoko of Matapí in Colombia, is a Kotiria elder. She told this story at a community workshop across the Vaupés River in Brazil.",
    community: "Kotiria (Wanano) people",
    place: "Vaupés River",
    country: "Colombia",
    region: "South America",
    coordinates: [-69.6, 0.9],
    language: { code: "gvc", name: "Kotiria (Wanano)" },
    duration: 175,
    description:
      "Kotiria elder Maria Teresinha Marques, Bu’sana Phoko of Matapí, Colombia, speaks at a community workshop across the Vaupés River in Brazil. She remembers a story her father passed on to her. A great ancestor goes into the earth alive. His children know the moment by the thunder.",
    storyContext: [
      "Kotiria elder Maria Teresinha Marques, Bu’sana Phoko of Matapí, Colombia, speaks at a community workshop across the Vaupés River in Brazil. She remembers a story her father passed on to her. A great ancestor goes into the earth alive. His children know the moment by the thunder.",
      "In this closing passage, Marques shows how far he sank and gives voice to the sound his children heard. Four burial places divide the families like a round flatbread cut in quarters. At the end she leaves a question of her own.",
      AMAZONIA_FILM_NOTE,
    ],
    themes: ["Ancestors", "Thunder", "Fathers", "Earth"],
    storyType: ["Ancestral Story", "Sacred Story"],
    transcript: WHEN_OUR_FATHER_WENT_INTO_THE_EARTH,
    source: {
      credit: "“Mahsa khõ’akho’topori” (Kotiria sacred cemeteries), Kristine Stenzel, Teresinha Marques, José Galvez Trindade and Miguel Wacho Cabral",
      publication: {
        title: "Voices from Amazonia recording (doi:10.5281/zenodo.997439)",
        url: "https://doi.org/10.5281/zenodo.997439",
      },
      license: BY_4,
      changes: AMAZONIA_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "when-our-father-went-into-the-earth",
      "An illustration from When Our Father Went Into the Earth",
      "A scene from the film When Our Father Went Into the Earth",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0125",
    slug: "tea-on-the-thames",
    title: "Tea on the Thames",
    storyteller: "Speaker EN04",
    storytellerBio:
      "A Londoner recorded in 1985 for the Freiburg English Dialect Corpus, remembering work on the river during the Blitz. The archive identifies him only by the code EN04.",
    community: "East Londoners",
    place: "Victoria Dock, East London",
    country: "United Kingdom",
    region: "Europe",
    coordinates: [0.03, 51.51],
    language: { code: "en", name: "English (London)" },
    duration: 199,
    description:
      "A young London waterman goes looking for water while bombs fall near the Victoria Dock. On his own boat, a father rocks his son in the dark. On the next boat the crew have the light on and a card game going. He stays a little longer than he meant to.",
    storyContext: [
      "A young London waterman goes looking for water while bombs fall near the Victoria Dock. On his own boat, a father rocks his son in the dark. On the next boat the crew have the light on and a card game going. He stays a little longer than he meant to.",
      "Recorded in 1985, his recollection carries us up the river the following morning and all the way to his own front door. He remembers a lorry, a flattened bakery and the sound of his family on the other side.",
      FREIBURG_FILM_NOTE,
    ],
    themes: ["War", "Rivers", "Work", "Courage"],
    storyType: ["Historical Memory", "Personal Account"],
    transcript: TEA_ON_THE_THAMES,
    source: {
      credit: "Recorded by the English Dialects Research Group for the Freiburg English Dialect Corpus (University of Freiburg); transcript by Nils N. Schiborr in Multi-CAST English",
      publication: {
        title: "Freiburg English Dialect Corpus",
        url: "https://doi.org/10.48564/unibafd-4nays-jwa80",
      },
      license: PUBLIC_DOMAIN,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "tea-on-the-thames",
      "An illustration from Tea on the Thames",
      "A scene from the film Tea on the Thames",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0126",
    slug: "the-letter-that-kept-me-singing",
    title: "The Letter That Kept Me Singing",
    storyteller: "Speaker EN02",
    storytellerBio:
      "A man from Devon recorded for the Freiburg English Dialect Corpus, remembering his boyhood as a church chorister. The archive identifies him only by the code EN02.",
    community: "Devon villagers",
    place: "Moreleigh, Devon",
    country: "United Kingdom",
    region: "Europe",
    coordinates: [-3.73, 50.36],
    language: { code: "en", name: "English (Devon)" },
    duration: 93,
    description:
      "When his family leaves Moreleigh, a nine-year-old chorister’s new parish knows nothing of his singing. His mother has one letter of introduction and no one to give it to. Then a curate cycles up to their house.",
    storyContext: [
      "When his family leaves Moreleigh, a nine-year-old chorister’s new parish knows nothing of his singing. His mother has one letter of introduction and no one to give it to. Then a curate cycles up to their house.",
      "In a Devon interview recorded in 1980, the singer remembers the year he joined the choir at Churston. Seventy years fit inside the pause before his last two words.",
      FREIBURG_FILM_NOTE,
    ],
    themes: ["Music", "Childhood", "Mothers", "Church"],
    storyType: ["Personal Account", "Family Story"],
    transcript: THE_LETTER_THAT_KEPT_ME_SINGING,
    source: {
      credit: "Recorded by the English Dialects Research Group for the Freiburg English Dialect Corpus (University of Freiburg); transcript by Nils N. Schiborr in Multi-CAST English",
      publication: {
        title: "Freiburg English Dialect Corpus",
        url: "https://doi.org/10.48564/unibafd-4nays-jwa80",
      },
      license: PUBLIC_DOMAIN,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-letter-that-kept-me-singing",
      "An illustration from The Letter That Kept Me Singing",
      "A scene from the film The Letter That Kept Me Singing",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0127",
    slug: "the-cat-that-laid-sweets",
    title: "The Cat That Laid Sweets",
    storyteller: "Speaker CH01",
    storytellerBio:
      "A speaker of Chirag Dargwa from the mountain village of Chirag in Dagestan. The archive identifies the storyteller only by the code CH01.",
    community: "Chirag Dargwa people",
    place: "Chirag, Dagestan",
    country: "Russia",
    region: "Europe",
    coordinates: [47.53, 41.83],
    language: L.chirag,
    duration: 213,
    description:
      "On a balcony in Chirag, two girls come up against Mohammed’s talent for asking impossible questions. Decades later, the teller can still slip into his voice and reel off the words that baffled her.",
    storyContext: [
      "On a balcony in Chirag, two girls come up against Mohammed’s talent for asking impossible questions. Decades later, the teller can still slip into his voice and reel off the words that baffled her.",
      "Then she shares the prank her sister told her about. It takes a cat, a handful of sweets and one small boy who wants to see the trick again. The last word belongs to the teller’s aunt.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Riddles", "Childhood", "Humour", "Wordplay"],
    storyType: ["Personal Account", "Folktale"],
    transcript: THE_CAT_THAT_LAID_SWEETS,
    source: {
      credit: "Recorded and translated by Dmitry Ganenkov and Nils N. Schiborr; Multi-CAST Chirag (2025), University of Bamberg",
      publication: {
        title: "Multi-CAST Chirag",
        url: "https://doi.org/10.48564/unibafd-gryr8-j8p15",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-cat-that-laid-sweets",
      "An illustration from The Cat That Laid Sweets",
      "A scene from the film The Cat That Laid Sweets",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0128",
    slug: "when-i-speak-urdu",
    title: "When I Speak Urdu",
    storyteller: "Seema",
    storytellerBio:
      "Seema grew up speaking Urdu in Pakistan and moved to the United States, where she speaks it with her family. She was recorded for Wikitongues in 2013.",
    community: "Urdu speakers",
    place: "Pakistan and the United States",
    country: "Pakistan",
    region: "Asia",
    coordinates: [73.05, 33.68],
    language: { code: "ur", name: "Urdu", endonym: "اردو" },
    duration: 140,
    description:
      "At twenty-two, Seema remembers just how quickly a new country caught her attention. She lives in the United States and speaks Urdu with her family. Back in Pakistan, she notices the distance in her own voice.",
    storyContext: [
      "At twenty-two, Seema remembers just how quickly a new country caught her attention. She lives in the United States and speaks Urdu with her family. Back in Pakistan, she notices the distance in her own voice.",
      "Near the end she pauses, trying to describe a feeling. The memories are always with her. Speaking Urdu is what brings them into view.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Language", "Migration", "Home", "Identity"],
    storyType: ["Personal Account"],
    transcript: WHEN_I_SPEAK_URDU,
    source: {
      credit: "Spoken by Seema; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "Wikitongues recording (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/?curid=58795327",
      },
      license: BY_3,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "when-i-speak-urdu",
      "An illustration from When I Speak Urdu",
      "A scene from the film When I Speak Urdu",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0129",
    slug: "so-our-words-live-on",
    title: "So Our Words Live On",
    storyteller: "José Benito Mateos Pascual",
    storytellerBio:
      "José Benito Mateos Pascual comes from Peñaparda in the El Rebollar district of Salamanca, where people speak the palra. He was recorded for Wikitongues by Ana Laguna in 2018.",
    community: "People of El Rebollar",
    place: "Peñaparda, Salamanca",
    country: "Spain",
    region: "Europe",
    coordinates: [-6.68, 40.33],
    language: { code: "ast", name: "Leonese (Palra d’El Rebollar)" },
    duration: 67,
    description:
      "In the hubbub of a language gathering in Salamanca, José Benito Mateos Pascual introduces himself through the village he comes from and the way people speak there. He calls it the palra of El Rebollar.",
    storyContext: [
      "In the hubbub of a language gathering in Salamanca, José Benito Mateos Pascual introduces himself through the village he comes from and the way people speak there. He calls it the palra of El Rebollar.",
      "He counts off what the crowd has done together, from telling stories to singing with a frame drum. In forty seconds, a report on the day becomes a small appeal to carry the language forward.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Language", "Villages", "Revival", "Identity"],
    storyType: ["Personal Account"],
    transcript: SO_OUR_WORDS_LIVE_ON,
    source: {
      credit: "Spoken by José Benito Mateos Pascual; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "Wikitongues recording (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/?curid=75677716",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "so-our-words-live-on",
      "An illustration from So Our Words Live On",
      "A scene from the film So Our Words Live On",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0130",
    slug: "grand-cess-surrounded-by-water",
    title: "Grand Cess, Surrounded by Water",
    storyteller: "John J. Sikloh",
    storytellerBio:
      "John J. Sikloh teaches at P. G. Wollor School in Grand Cess on the Liberian coast. He was recorded for Wikitongues in 2017.",
    community: "Klao (Kru) people",
    place: "Grand Cess, Grand Kru County",
    country: "Liberia",
    region: "Africa",
    coordinates: [-8.22, 4.6],
    language: { code: "klu", name: "Klao (Kru)" },
    duration: 150,
    description:
      "John J. Sikloh teaches at P. G. Wollor School in Grand Cess. Outside, with birds calling over his shoulder, he introduces the people who farm, fish, teach and build in his town. Then he turns to the water.",
    storyContext: [
      "John J. Sikloh teaches at P. G. Wollor School in Grand Cess. Outside, with birds calling over his shoulder, he introduces the people who farm, fish, teach and build in his town. Then he turns to the water.",
      "In this 2017 Klao recording for Wikitongues, the names of two waterways and the Atlantic Ocean give Grand Cess its shape. John ends with an invitation implicit in his directions. There is a way to reach this place, by canoe or by road.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Water", "Home", "Community", "Fishing"],
    storyType: ["Story of Place", "Personal Account"],
    transcript: GRAND_CESS_SURROUNDED_BY_WATER,
    source: {
      credit: "Spoken by John J. Sikloh; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: John speaking Klao (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_John_speaking_Klao.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_FILM_CHANGES + TRIMMED,
    },
    publicationDate: "2026-12-29",
    ...images(
      "grand-cess-surrounded-by-water",
      "An illustration from Grand Cess, Surrounded by Water",
      "A scene from the film Grand Cess, Surrounded by Water",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0131",
    slug: "blame-the-horse",
    title: "Blame the Horse",
    storyteller: "Archive speaker JG01",
    storytellerBio:
      "A speaker of Jinghpaw from the Kachin oral tradition of northern Myanmar. The archive identifies the storyteller only by the code JG01.",
    community: "Kachin (Jinghpaw) people",
    place: "Kachin State",
    country: "Myanmar",
    region: "Asia",
    coordinates: [97.4, 25.4],
    language: L.kac,
    duration: 168,
    description:
      "A farmer sends three servants to sow his rice. They take a horse, a supply of seed and, before long, a break in the shade. Nobody sees what the farmer does while they sleep.",
    storyContext: [
      "A farmer sends three servants to sow his rice. They take a horse, a supply of seed and, before long, a break in the shade. Nobody sees what the farmer does while they sleep.",
      "In this Jinghpaw telling from 2017, we learn the truth long before the three men come up with their excuse. The fun is in waiting for the farmer to ask a simple question about the work.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Farming", "Laziness", "Trickery", "Rice"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: BLAME_THE_HORSE,
    source: {
      credit: "Recorded and translated by Keita Kurabe; Multi-CAST Jinghpaw (2021), University of Bamberg",
      publication: {
        title: "Multi-CAST Jinghpaw, text mc_jinghpaw_nchyang (doi:10.48564/unibafd-jav5f-paa07)",
        url: "https://doi.org/10.48564/unibafd-jav5f-paa07",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "blame-the-horse",
      "An illustration from Blame the Horse",
      "A scene from the film Blame the Horse",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0132",
    slug: "a-hook-among-the-stones",
    title: "A Hook Among the Stones",
    storyteller: "Archive speaker MP02",
    storytellerBio:
      "A speaker of Matukar Panau from the coast of Madang Province in Papua New Guinea. The archive identifies the storyteller only by the code MP02.",
    community: "Matukar Panau people",
    place: "Matukar, Madang",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [145.78, -4.9],
    language: L.mjk,
    duration: 181,
    description:
      "A woman fishing with her in-law counts the catch, cooks it with bananas and goes back for more. By the next morning there are betel nuts to sell and a visitor up at Masikan who wants to hear a story.",
    storyContext: [
      "A woman fishing with her in-law counts the catch, cooks it with bananas and goes back for more. By the next morning there are betel nuts to sell and a visitor up at Masikan who wants to hear a story.",
      "The speaker, recorded in Matukar Panau in 2018, brings the listener right into the circle. The last event of her account is the conversation we are hearing.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Fishing", "Family", "Everyday Life", "Sea"],
    storyType: ["Personal Account"],
    transcript: A_HOOK_AMONG_THE_STONES,
    source: {
      credit: "Recorded and translated by Danielle Barth, Kira Davey and Maria Matheas; Multi-CAST Matukar Panau (2023), University of Bamberg",
      publication: {
        title: "Multi-CAST Matukar Panau, text mc_matukar_fishing (doi:10.48564/unibafd-0sa31-g8r71)",
        url: "https://doi.org/10.48564/unibafd-0sa31-g8r71",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "a-hook-among-the-stones",
      "An illustration from A Hook Among the Stones",
      "A scene from the film A Hook Among the Stones",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0133",
    slug: "the-friend-i-found-in-taiwan",
    title: "The Friend I Found in Taiwan",
    storyteller: "Krishna Ahuja",
    storytellerBio:
      "Krishna Ahuja grew up near New Delhi and came to Taiwan to study at Chang Gung University. He was recorded for Wikitongues in Taoyuan.",
    community: "Hindi speakers abroad",
    place: "Taoyuan",
    country: "Taiwan",
    region: "Asia",
    coordinates: [121.3, 24.99],
    language: { code: "hi", name: "Hindi", endonym: "हिन्दी" },
    duration: 126,
    description:
      "In Taoyuan, Krishna Ahuja introduces himself in Hindi. He grew up near New Delhi and came to Taiwan to study at Chang Gung University. When he tries to explain how he came by his research job, he pauses. There’s a friend he wants to thank.",
    storyContext: [
      "In Taoyuan, Krishna Ahuja introduces himself in Hindi. He grew up near New Delhi and came to Taiwan to study at Chang Gung University. When he tries to explain how he came by his research job, he pauses. There’s a friend he wants to thank.",
      "Recorded by Teddy Nee in 2019, Krishna takes us through the reasons he likes his new home, right down to how clean the streets are. He saves his biggest wish for the very end.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Friendship", "Migration", "Study", "Gratitude"],
    storyType: ["Personal Account"],
    transcript: THE_FRIEND_I_FOUND_IN_TAIWAN,
    source: {
      credit: "Spoken by Krishna Ahuja; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "Wikitongues recording (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/?curid=84767775",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-friend-i-found-in-taiwan",
      "An illustration from The Friend I Found in Taiwan",
      "A scene from the film The Friend I Found in Taiwan",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0134",
    slug: "when-the-smoke-could-give-us-away",
    title: "When the Smoke Could Give Us Away",
    storyteller: "Archive speaker AR02",
    storytellerBio:
      "A speaker of Arta, one of the smallest languages of the Philippines, from northern Luzon. The archive identifies the storyteller only by the code AR02.",
    community: "Arta people",
    place: "Quirino, Luzon",
    country: "Philippines",
    region: "Asia",
    coordinates: [121.5, 16.4],
    language: L.atz,
    duration: 162,
    description:
      "In this Arta account, a man recalls what his father told him about the Japanese occupation of the Philippines. Even if a hunt went well, nobody went out for firewood. A single thread of smoke could give away the family’s location.",
    storyContext: [
      "In this Arta account, a man recalls what his father told him about the Japanese occupation of the Philippines. Even if a hunt went well, nobody went out for firewood. A single thread of smoke could give away the family’s location.",
      "Speaking in 2018, he describes how they used the hours of darkness. They cooked all the food they could, down to the rice for the following night. By morning even the embers had to be out.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["War", "Survival", "Fathers", "Hunting"],
    storyType: ["Historical Memory", "Family Story"],
    transcript: WHEN_THE_SMOKE_COULD_GIVE_US_AWAY,
    source: {
      credit: "Recorded and translated by Yukinori Kimoto; Multi-CAST Arta (2019), University of Bamberg",
      publication: {
        title: "Multi-CAST Arta, text mc_arta_hapon (doi:10.48564/unibafd-c0jd0-7qt52)",
        url: "https://doi.org/10.48564/unibafd-c0jd0-7qt52",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "when-the-smoke-could-give-us-away",
      "An illustration from When the Smoke Could Give Us Away",
      "A scene from the film When the Smoke Could Give Us Away",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0135",
    slug: "bring-in-the-salted-fish",
    title: "Bring In the Salted Fish!",
    storyteller: "Archive speaker UR03",
    storytellerBio:
      "A speaker of Uruangnirin from the Karas Islands off West Papua. The archive identifies the storyteller only by the code UR03.",
    community: "Uruangnirin people",
    place: "Karas Islands, West Papua",
    country: "Indonesia",
    region: "Asia",
    coordinates: [133.0, -3.5],
    language: L.urn,
    duration: 184,
    description:
      "Each morning the children need money for school. In this Uruangnirin conversation from the Karas Islands in Indonesia, their mother walks her listener through the cost of a day’s work selling snacks. There’s the rice, the oil, the fish and even the petrol for the boat.",
    storyContext: [
      "Each morning the children need money for school. In this Uruangnirin conversation from the Karas Islands in Indonesia, their mother walks her listener through the cost of a day’s work selling snacks. There’s the rice, the oil, the fish and even the petrol for the boat.",
      "Then the rain starts. There’s salted fish on the roof and washing on the line. Listen for the laughter as the two women try to decide when to run.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Work", "Mothers", "Money", "Everyday Life"],
    storyType: ["Personal Account"],
    transcript: BRING_IN_THE_SALTED_FISH,
    source: {
      credit: "Recorded and translated by Eline Visser; Multi-CAST Uruangnirin (2025), University of Bamberg",
      publication: {
        title: "Multi-CAST Uruangnirin, text mc_uruangnirin_jualan (doi:10.48564/unibafd-jyv7d-5hk35)",
        url: "https://doi.org/10.48564/unibafd-jyv7d-5hk35",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES + TRIMMED,
    },
    publicationDate: "2026-12-29",
    ...images(
      "bring-in-the-salted-fish",
      "An illustration from Bring In the Salted Fish!",
      "A scene from the film Bring In the Salted Fish!",
    ),
  },
  {
    ...AMAZONIA,
    id: "lore-0136",
    slug: "in-her-husbands-garden",
    title: "In Her Husband’s Garden",
    storyteller: "Ájahi Kuikuro",
    storytellerBio:
      "Ájahi Kuikuro is a Kuikuro storyteller from the village of Ipatse in the Upper Xingu, recorded for the Voices from Amazonia collection.",
    community: "Kuikuro people",
    place: "Ipatse, Mato Grosso",
    country: "Brazil",
    region: "South America",
    coordinates: [-53.2, -12.2],
    language: { code: "kui", name: "Kuikuro" },
    duration: 180,
    description:
      "A widow grieves for a man who died before he could eat what he had planted. She leaves the children for a moment and walks around his old garden. Someone comes toward her and remembers the man as he was at a feast, always ready to dance.",
    storyContext: [
      "A widow grieves for a man who died before he could eat what he had planted. She leaves the children for a moment and walks around his old garden. Someone comes toward her and remembers the man as he was at a feast, always ready to dance.",
      "Ájahi Kuikuro told this story at Ipatse in 2004. In this episode of her longer account of a woman’s journey to the village of the dead, a conversation about one man’s habits takes a surprising turn.",
      AMAZONIA_FILM_NOTE,
    ],
    themes: ["Grief", "Gardens", "Spirits", "Dance"],
    storyType: ["Sacred Story", "Folktale"],
    transcript: IN_HER_HUSBANDS_GARDEN,
    source: {
      credit: "“Anha ituna tütenhüpe itaõ” (The woman who went to the village of the dead), Ájahi Kuikuro",
      publication: {
        title: "Voices from Amazonia recording (doi:10.5281/zenodo.997443)",
        url: "https://doi.org/10.5281/zenodo.997443",
      },
      license: BY_4,
      changes: AMAZONIA_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "in-her-husbands-garden",
      "An illustration from In Her Husband’s Garden",
      "A scene from the film In Her Husband’s Garden",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0137",
    slug: "i-speak-differently",
    title: "I Speak Differently",
    storyteller: "Christian",
    storytellerBio:
      "Christian grew up speaking French in Berlin, New Hampshire, where English and French share the same conversations. He was recorded for Wikitongues.",
    community: "Franco-Americans of New Hampshire",
    place: "Berlin, New Hampshire",
    country: "United States",
    region: "North America",
    coordinates: [-71.18, 44.47],
    language: { code: "fr", name: "New England French", endonym: "Français" },
    duration: 168,
    description:
      "Christian calls it Berlin Franglais. English and French take turns in the same conversation, and the French he grew up speaking in northern New Hampshire draws comments from people who learned it elsewhere.",
    storyContext: [
      "Christian calls it Berlin Franglais. English and French take turns in the same conversation, and the French he grew up speaking in northern New Hampshire draws comments from people who learned it elsewhere.",
      "At seventeen he can joke about those comments. What troubles him is how few people his own age still speak this way. He has a pointed answer for anyone who thinks he’s doing it wrong.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Language", "Identity", "Bilingualism", "Home"],
    storyType: ["Personal Account"],
    transcript: I_SPEAK_DIFFERENTLY,
    source: {
      credit: "Spoken by Christian; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: Christian speaking New England French (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Christian_speaking_New_England_French.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "i-speak-differently",
      "An illustration from I Speak Differently",
      "A scene from the film I Speak Differently",
    ),
  },
  {
    ...LOC_INTERVIEW,
    id: "lore-0138",
    slug: "a-letter-anywhere-in-the-world",
    title: "A Letter Anywhere in the World",
    storyteller: "Bob Ledbetter",
    storytellerBio:
      "Bob Ledbetter was born into slavery and was interviewed by John A. Lomax in Oil City, Louisiana, in 1940 for the Library of Congress.",
    community: "African American families of Louisiana",
    place: "Oil City, Louisiana",
    country: "United States",
    region: "North America",
    coordinates: [-93.97, 32.75],
    language: L.en,
    duration: 116,
    description:
      "At night Bob Ledbetter’s father would sit up and teach his children to spell and read. Bob copied the examples his father set until he could write on his own. In this 1940 interview from Oil City, Louisiana, he tells John Lomax what he could do with that skill.",
    storyContext: [
      "At night Bob Ledbetter’s father would sit up and teach his children to spell and read. Bob copied the examples his father set until he could write on his own. In this 1940 interview from Oil City, Louisiana, he tells John Lomax what he could do with that skill.",
      "After a pause, a conversation about learning turns into an exchange of jokes. Lomax introduces a judge and a witness. Ledbetter comes back with a preacher and someone with a very unusual name.",
      LOC_FILM_NOTE,
    ],
    themes: ["Literacy", "Fathers", "Humour", "Learning"],
    storyType: ["Historical Memory", "Personal Account"],
    transcript: A_LETTER_ANYWHERE_IN_THE_WORLD,
    source: {
      credit: "“Interview with Uncle Bob Ledbetter, Oil City, Louisiana, 1940.” Bob Ledbetter and interviewer John A. Lomax. American Folklife Center, Library of Congress, Voices Remembering Slavery",
      publication: {
        title: "Library of Congress, American Folklife Center (afc1940003_afs03992a)",
        url: "https://www.loc.gov/item/afc1940003_afs03992a/",
      },
      license: LOC_NO_KNOWN,
      changes: LOC_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "a-letter-anywhere-in-the-world",
      "An illustration from A Letter Anywhere in the World",
      "A scene from the film A Letter Anywhere in the World",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0139",
    slug: "right-there-in-the-middle",
    title: "Right There in the Middle",
    storyteller: "Azariah Amador",
    storytellerBio:
      "Azariah Amador is from Honduras and was recorded for Wikitongues in Tokyo, speaking Spanish.",
    community: "Hondurans",
    place: "Honduras and Tokyo",
    country: "Honduras",
    region: "North America",
    coordinates: [-87.2, 14.08],
    language: L.es,
    duration: 142,
    description:
      "Azariah Amador is in Tokyo when she reenacts a conversation she often has on her travels. Someone asks where she comes from and she replies, “Honduras.” When the name draws a blank, she brings both hands into the picture.",
    storyContext: [
      "Azariah Amador is in Tokyo when she reenacts a conversation she often has on her travels. Someone asks where she comes from and she replies, “Honduras.” When the name draws a blank, she brings both hands into the picture.",
      "Her answer grows to include the rest of Central America and what it means to her to be Latina. Listen to the affectionate way she tries out the sound of her Cuban and Argentine friends, and how quickly she laughs at her own attempts.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Home", "Travel", "Identity", "Humour"],
    storyType: ["Personal Account"],
    transcript: RIGHT_THERE_IN_THE_MIDDLE,
    source: {
      credit: "Spoken by Azariah Amador; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: Azariah speaking Spanish (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Azariah_speaking_Spanish.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "right-there-in-the-middle",
      "An illustration from Right There in the Middle",
      "A scene from the film Right There in the Middle",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0140",
    slug: "who-will-pass-it-on",
    title: "Who Will Pass It On?",
    storyteller: "David Hernández Palmar",
    storytellerBio:
      "David Hernández Palmar is a Wayuu filmmaker and photographer from the La Guajira peninsula, recorded for Wikitongues in New York City.",
    community: "Wayuu people",
    place: "La Guajira",
    country: "Venezuela",
    region: "South America",
    coordinates: [-72.0, 11.5],
    language: { code: "guc", name: "Wayuunaiki and Spanish", endonym: "Wayuunaiki" },
    duration: 102,
    description:
      "David Hernández Palmar greets us in Wayuunaiki and then gives his name again in Spanish. Speaking in New York City, he introduces the Wayuu people of Venezuela and Colombia and a language whose name means “the speech of the Wayuu.”",
    storyContext: [
      "David Hernández Palmar greets us in Wayuunaiki and then gives his name again in Spanish. Speaking in New York City, he introduces the Wayuu people of Venezuela and Colombia and a language whose name means “the speech of the Wayuu.”",
      "A language can sound vibrant all around you, David says, and still be hard to pass on. He has a request for grandparents and children alike. Keep sharing stories in the languages that give you your own way of seeing the world.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Language", "Heritage", "Elders", "Identity"],
    storyType: ["Personal Account"],
    transcript: WHO_WILL_PASS_IT_ON,
    source: {
      credit: "Spoken by David Hernández Palmar; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: David speaking Spanish (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_David_speaking_Spanish.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "who-will-pass-it-on",
      "An illustration from Who Will Pass It On?",
      "A scene from the film Who Will Pass It On?",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0141",
    slug: "as-strong-as-mannay-omar",
    title: "As Strong as Mannay Omar",
    storyteller: "Speaker CH02",
    storytellerBio:
      "A speaker of Chirag Dargwa from the mountain village of Chirag in Dagestan. The archive identifies the storyteller only by the code CH02.",
    community: "Chirag Dargwa people",
    place: "Chirag, Dagestan",
    country: "Russia",
    region: "Europe",
    coordinates: [47.53, 41.83],
    language: L.chirag,
    duration: 218,
    description:
      "The men have laid down their tools for a rest. A wrestler from Khosrekh walks up and down in front of them, bellowing like an ox. Who will take him on? When Mannay Omar volunteers, his own neighbours beg him to pretend he never heard the challenge.",
    storyContext: [
      "The men have laid down their tools for a rest. A wrestler from Khosrekh walks up and down in front of them, bellowing like an ox. Who will take him on? When Mannay Omar volunteers, his own neighbours beg him to pretend he never heard the challenge.",
      "In this 2014 telling in Chirag Dargwa, the speaker remembers a story the elders used to tell. Listen to how she makes a whole crowd speak at once, then gives Omar a few quiet words. By the time the two men let go of each other, the village has a new way of measuring strength.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Strength", "Wrestling", "Heroes", "Neighbours"],
    storyType: ["Legend", "Folktale"],
    transcript: AS_STRONG_AS_MANNAY_OMAR,
    source: {
      credit: "Recorded and translated by Dmitry Ganenkov and Nils N. Schiborr; Multi-CAST Chirag (2025), University of Bamberg",
      publication: {
        title: "Multi-CAST Chirag",
        url: "https://doi.org/10.48564/unibafd-gryr8-j8p15",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "as-strong-as-mannay-omar",
      "An illustration from As Strong as Mannay Omar",
      "A scene from the film As Strong as Mannay Omar",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0142",
    slug: "what-my-patients-taught-me",
    title: "What My Patients Taught Me",
    storyteller: "Dominique Lang",
    storytellerBio:
      "Dominique Lang was born in Mulhouse, grew up near Paris and came back to Alsace in 1974 to study medicine. He was recorded for Wikitongues in Molsheim.",
    community: "Alsatian speakers",
    place: "Molsheim, Alsace",
    country: "France",
    region: "Europe",
    coordinates: [7.49, 48.54],
    language: { code: "gsw", name: "Alsatian", endonym: "Elsässisch" },
    duration: 147,
    description:
      "Dominique Lang was born in Mulhouse and grew up near Paris. In 1974 he came back to Alsace to study medicine. At the hospital, most of the older people he cared for spoke Alsatian or German.",
    storyContext: [
      "Dominique Lang was born in Mulhouse and grew up near Paris. In 1974 he came back to Alsace to study medicine. At the hospital, most of the older people he cared for spoke Alsatian or German.",
      "In Molsheim, Lang tells the story in the language his work required him to learn. He pauses over the way he moved from German into Alsatian, trying out the words for that easy, almost imperceptible slide.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Language", "Medicine", "Elders", "Home"],
    storyType: ["Personal Account"],
    transcript: WHAT_MY_PATIENTS_TAUGHT_ME,
    source: {
      credit: "Spoken by Dominique Lang; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: Dominique speaking Alsatian (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Dominique_speaking_Alsatian.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "what-my-patients-taught-me",
      "An illustration from What My Patients Taught Me",
      "A scene from the film What My Patients Taught Me",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0143",
    slug: "the-books-we-read-at-home",
    title: "The Books We Read at Home",
    storyteller: "Golala",
    storytellerBio:
      "Golala comes from Iranian Kurdistan and was recorded for Wikitongues in Oslo in 2017.",
    community: "Kurds of Iran",
    place: "Iranian Kurdistan",
    country: "Iran",
    region: "Asia",
    coordinates: [46.99, 35.31],
    language: { code: "ckb", name: "Sorani Kurdish", endonym: "کوردی" },
    duration: 138,
    description:
      "Golala talks about learning to read and write Kurdish at home. Books, magazines and articles passed from one reader to another. In the part of Kurdistan she came from, she says, families took it upon themselves to teach what was missing at school.",
    storyContext: [
      "Golala talks about learning to read and write Kurdish at home. Books, magazines and articles passed from one reader to another. In the part of Kurdistan she came from, she says, families took it upon themselves to teach what was missing at school.",
      "Speaking in Oslo in 2017, she traces the passage of written works from Southern to Eastern Kurdistan. Her account begins with an education at home and ends with a question about how a people comes to see itself in print.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Literacy", "Language", "Family", "Books"],
    storyType: ["Personal Account"],
    transcript: THE_BOOKS_WE_READ_AT_HOME,
    source: {
      credit: "Spoken by Golala; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: Golala speaking Sorani Kurdish (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Golala_speaking_Sorani_Kurdish.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-books-we-read-at-home",
      "An illustration from The Books We Read at Home",
      "A scene from the film The Books We Read at Home",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0144",
    slug: "come-to-my-quarter",
    title: "Come to My Quarter",
    storyteller: "Foffo",
    storytellerBio:
      "Foffo lives in the Quartieri Spagnoli of Naples and was recorded for Wikitongues speaking Neapolitan.",
    community: "Neapolitans",
    place: "Quartieri Spagnoli, Naples",
    country: "Italy",
    region: "Europe",
    coordinates: [14.25, 40.84],
    language: { code: "nap", name: "Neapolitan", endonym: "Napulitano" },
    duration: 57,
    description:
      "Foffo launches straight into a portrait of the Quartieri Spagnoli. In a few breaths he takes in the people, the food, the view of Vesuvius and the weather, which he concedes is occasionally less than perfect.",
    storyContext: [
      "Foffo launches straight into a portrait of the Quartieri Spagnoli. In a few breaths he takes in the people, the food, the view of Vesuvius and the weather, which he concedes is occasionally less than perfect.",
      "Recorded in the neighbourhood in 2017, this little invitation in Neapolitan keeps the quick changes of direction in his speech. Painted tile scenes give way to photographs of the city before Foffo turns back to his friends.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Home", "Cities", "Food", "Humour"],
    storyType: ["Story of Place", "Personal Account"],
    transcript: COME_TO_MY_QUARTER,
    source: {
      credit: "Spoken by Foffo; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: Foffo speaking Neapolitan (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Foffo_speaking_Neapolitan.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_FILM_CHANGES + TRIMMED,
    },
    publicationDate: "2026-12-29",
    ...images(
      "come-to-my-quarter",
      "An illustration from Come to My Quarter",
      "A scene from the film Come to My Quarter",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0145",
    slug: "nothing-is-fast-enough-today",
    title: "Nothing Is Fast Enough Today",
    storyteller: "Speaker EN03",
    storytellerBio:
      "A Kent farm worker recorded for the Freiburg English Dialect Corpus, remembering working with horses and oxen. The archive identifies him only by the code EN03.",
    community: "Kent villagers",
    place: "Kent",
    country: "United Kingdom",
    region: "Europe",
    coordinates: [0.9, 51.2],
    language: L.kent,
    duration: 200,
    description:
      "Winch and Winder know how to get themselves into position at the cart. It takes the new farmhand a little longer. At the first gate he discovers that what works with a horse can leave a man with two oxen and a wheel up against a post.",
    storyContext: [
      "Winch and Winder know how to get themselves into position at the cart. It takes the new farmhand a little longer. At the first gate he discovers that what works with a horse can leave a man with two oxen and a wheel up against a post.",
      "Recorded in Kent in 1976, the 87-year-old speaker can still hear the stockman’s warning about a small wooden peg. He remembers the old horse Captain, too. At the end he weighs the pace of the animals he loved against the hurry of the world around him.",
      FREIBURG_FILM_NOTE,
    ],
    themes: ["Farming", "Animals", "Work", "Humour"],
    storyType: ["Personal Account"],
    transcript: NOTHING_IS_FAST_ENOUGH_TODAY,
    source: {
      credit: "Recorded by the English Dialects Research Group for the Freiburg English Dialect Corpus (University of Freiburg); transcript by Nils N. Schiborr in Multi-CAST English",
      publication: {
        title: "Freiburg English Dialect Corpus",
        url: "https://doi.org/10.48564/unibafd-4nays-jwa80",
      },
      license: PUBLIC_DOMAIN,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "nothing-is-fast-enough-today",
      "An illustration from Nothing Is Fast Enough Today",
      "A scene from the film Nothing Is Fast Enough Today",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0146",
    slug: "eight-hours-by-bamboo-light",
    title: "Eight Hours by Bamboo Light",
    storyteller: "Zubah Gaweh",
    storytellerBio:
      "Zubah Gaweh is a Loma speaker from Lofa County in northern Liberia, recorded for Wikitongues.",
    community: "Loma people",
    place: "Lofa County",
    country: "Liberia",
    region: "Africa",
    coordinates: [-9.75, 7.8],
    language: { code: "lom", name: "Loma" },
    duration: 152,
    description:
      "Which road? Someone within earshot of Zubah Gaweh wants him to be specific. The one from Borkeza to the junction, he replies. The question sets him remembering how people dug and packed earth by hand, and how passengers once travelled in a seat borne on the shoulders of others.",
    storyContext: [
      "Which road? Someone within earshot of Zubah Gaweh wants him to be specific. The one from Borkeza to the junction, he replies. The question sets him remembering how people dug and packed earth by hand, and how passengers once travelled in a seat borne on the shoulders of others.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Roads", "Work", "Travel", "Change"],
    storyType: ["Historical Memory", "Personal Account"],
    transcript: EIGHT_HOURS_BY_BAMBOO_LIGHT,
    source: {
      credit: "Spoken by Zubah Gaweh; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: Zubah speaking Loma (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Zubah_speaking_Loma.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "eight-hours-by-bamboo-light",
      "An illustration from Eight Hours by Bamboo Light",
      "A scene from the film Eight Hours by Bamboo Light",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0147",
    slug: "i-was-nursed-on-pular",
    title: "I Was Nursed on Pular",
    storyteller: "Dr. Ibrahima Kanté",
    storytellerBio:
      "Dr. Ibrahima Kanté works at a health post in Mamou, Guinea, and was recorded for Wikitongues speaking Pular.",
    community: "Fula (Pular) people",
    place: "Mamou",
    country: "Guinea",
    region: "Africa",
    coordinates: [-12.08, 10.38],
    language: { code: "fuf", name: "Pular", endonym: "Pulaar" },
    duration: 96,
    description:
      "Dr. Ibrahima Kanté introduces himself by naming the places that matter to him, the members of his family and the work he does at a health post. Then he turns to Pular, the language in which he has been speaking all along.",
    storyContext: [
      "Dr. Ibrahima Kanté introduces himself by naming the places that matter to him, the members of his family and the work he does at a health post. Then he turns to Pular, the language in which he has been speaking all along.",
      "In this recording from Guinea he reaches for a pair of proverbs. Fruit leaves its mark on your lips. The first heavy rain announces a change of season. By the time he returns to the names of places, he has drawn the people behind the camera into his greeting.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Language", "Family", "Medicine", "Home"],
    storyType: ["Personal Account"],
    transcript: I_WAS_NURSED_ON_PULAR,
    source: {
      credit: "Spoken by Dr. Ibrahima Kanté; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: Ibrahima speaking Pular (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Ibrahima_speaking_Pular.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "i-was-nursed-on-pular",
      "An illustration from I Was Nursed on Pular",
      "A scene from the film I Was Nursed on Pular",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0148",
    slug: "the-cow-thief",
    title: "The Cow Thief",
    storyteller: "Archive speaker JG01",
    storytellerBio:
      "A speaker of Jinghpaw from the Kachin oral tradition of northern Myanmar. The archive identifies the storyteller only by the code JG01.",
    community: "Kachin (Jinghpaw) people",
    place: "Kachin State",
    country: "Myanmar",
    region: "Asia",
    coordinates: [97.4, 25.4],
    language: L.kac,
    duration: 203,
    description:
      "A rice farmer lies down among the roots of a tree for a midday nap. By the time he wakes up, a stranger is leading his cow away. The farmer catches up with him, but the stranger has a perfectly reasonable explanation.",
    storyContext: [
      "A rice farmer lies down among the roots of a tree for a midday nap. By the time he wakes up, a stranger is leading his cow away. The farmer catches up with him, but the stranger has a perfectly reasonable explanation.",
      "In this Jinghpaw story recorded in 2017, a judge listens to both men, then takes them aside one at a time. The answer to his question is a lot easier to check than either man expects.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Trickery", "Farming", "Justice", "Cattle"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: THE_COW_THIEF,
    source: {
      credit: "Recorded and translated by Keita Kurabe; Multi-CAST Jinghpaw (2021), University of Bamberg",
      publication: {
        title: "Multi-CAST Jinghpaw, text mc_jinghpaw_nga (doi:10.48564/unibafd-jav5f-paa07)",
        url: "https://doi.org/10.48564/unibafd-jav5f-paa07",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-cow-thief",
      "An illustration from The Cow Thief",
      "A scene from the film The Cow Thief",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0149",
    slug: "litog-and-the-reef",
    title: "Litog and the Reef",
    storyteller: "Archive speaker NF02",
    storytellerBio:
      "A speaker of Nafsan (South Efate) from Efate in Vanuatu, recorded in conversation. The archive identifies the storyteller only by the code NF02.",
    community: "South Efate people",
    place: "Efate",
    country: "Vanuatu",
    region: "Oceania",
    coordinates: [168.32, -17.7],
    language: L.erk,
    duration: 206,
    description:
      "“Has anyone told you about him?” A woman on Efate asks her listener about the local natopu, a spirit whose messengers live in the shallows. They have come for a girl named Litog.",
    storyContext: [
      "“Has anyone told you about him?” A woman on Efate asks her listener about the local natopu, a spirit whose messengers live in the shallows. They have come for a girl named Litog.",
      "In this Nafsan telling recorded in 1998, a canoe carries the gifts out to the reef. The people leave Litog standing there among the mats and cloth. A single wave crosses the rock. What happened next, the storyteller says, is still happening today.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Spirits", "Sea", "Reefs", "Girls"],
    storyType: ["Legend", "Story of Place"],
    transcript: LITOG_AND_THE_REEF,
    source: {
      credit: "Recorded and translated by Nick Thieberger and Timothy Brickell; Multi-CAST Nafsan (2019), University of Bamberg",
      publication: {
        title: "Multi-CAST Nafsan, text mc_nafsan_litog (doi:10.48564/unibafd-jq8x6-d8p78)",
        url: "https://doi.org/10.48564/unibafd-jq8x6-d8p78",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "litog-and-the-reef",
      "An illustration from Litog and the Reef",
      "A scene from the film Litog and the Reef",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0150",
    slug: "a-calendar-of-coconut-leaves",
    title: "A Calendar of Coconut Leaves",
    storyteller: "Archive speaker KM01",
    storytellerBio:
      "A speaker of Kamang from Alor in eastern Indonesia. The archive identifies the storyteller only by the code KM01.",
    community: "Kamang people",
    place: "Alor",
    country: "Indonesia",
    region: "Asia",
    coordinates: [124.75, -8.25],
    language: L.woi,
    duration: 171,
    description:
      "Before people paid with money, the speaker recalls, they traded what they had. One person might bring dried venison and another cassava. But how could both people be sure to show up on the same day?",
    storyContext: [
      "Before people paid with money, the speaker recalls, they traded what they had. One person might bring dried venison and another cassava. But how could both people be sure to show up on the same day?",
      "In a Kamang conversation recorded in 2020, an elder on Alor explains how each trader could carry the date home. The trick lay in what they threw away each day.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Trade", "Time", "Ingenuity", "Markets"],
    storyType: ["Historical Memory", "Festival & Custom"],
    transcript: A_CALENDAR_OF_COCONUT_LEAVES,
    source: {
      credit: "Recorded and translated by Katherine Walker, George Saad, Antoinette Schapper and Clemens Mayer; Multi-CAST Kamang (2026), University of Bamberg",
      publication: {
        title: "Multi-CAST Kamang, text mc_kamang_barter (doi:10.48564/unibafd-ryx6m-gx868)",
        url: "https://doi.org/10.48564/unibafd-ryx6m-gx868",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "a-calendar-of-coconut-leaves",
      "An illustration from A Calendar of Coconut Leaves",
      "A scene from the film A Calendar of Coconut Leaves",
    ),
  },
  {
    ...AMAZONIA,
    id: "lore-0151",
    slug: "who-left-the-fish",
    title: "Who Left the Fish?",
    storyteller: "Isabel Salustiano",
    storytellerBio:
      "Isabel Salustiano is a Hup storyteller from the Tiquié River in the northwest Amazon of Brazil.",
    community: "Hup people",
    place: "Tiquié River, Amazonas",
    country: "Brazil",
    region: "South America",
    coordinates: [-69.2, 0.2],
    language: { code: "jup", name: "Hup" },
    duration: 106,
    description:
      "As the woman works her way up a forest stream, she keeps finding fish. Who takes such trouble over a stranger’s supper? In Isabel Salustiano’s telling, the answer shifts between a deer looking down from the bank and a man with shining red skin.",
    storyContext: [
      "As the woman works her way up a forest stream, she keeps finding fish. Who takes such trouble over a stranger’s supper? In Isabel Salustiano’s telling, the answer shifts between a deer looking down from the bank and a man with shining red skin.",
      "Salustiano told this story in Hup at Taracua Igarapé in Brazil’s northwest Amazon. The film follows the opening encounter through the children’s bedtime. In the longer story, the stranger keeps his promise to visit.",
      AMAZONIA_FILM_NOTE,
    ],
    themes: ["Spirits", "Fish", "Forests", "Deer"],
    storyType: ["Folktale", "Sacred Story"],
    transcript: WHO_LEFT_THE_FISH,
    source: {
      credit: "Isabel Salustiano, Hup, recorded in November 2001 at Taracua Igarapé",
      publication: {
        title: "Voices from Amazonia recording (doi:10.5281/zenodo.999238)",
        url: "https://doi.org/10.5281/zenodo.999238",
      },
      license: BY_4,
      changes: AMAZONIA_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "who-left-the-fish",
      "An illustration from Who Left the Fish?",
      "A scene from the film Who Left the Fish?",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0152",
    slug: "the-words-my-grandparents-stopped-using",
    title: "The Words My Grandparents Stopped Using",
    storyteller: "Andrea Ixchíu",
    storytellerBio:
      "Andrea Ixchíu is a K’iche’ journalist and filmmaker from Totonicapán, Guatemala, recorded for Wikitongues.",
    community: "K’iche’ Maya people",
    place: "Totonicapán",
    country: "Guatemala",
    region: "North America",
    coordinates: [-91.36, 14.91],
    language: { code: "quc", name: "Spanish and K’iche’", endonym: "K’iche’" },
    duration: 76,
    description:
      "Andrea Ixchíu records the stories of Indigenous communities as they happen. One story took her years to understand. Why had her grandparents stopped speaking K’iche’ to her family?",
    storyContext: [
      "Andrea Ixchíu records the stories of Indigenous communities as they happen. One story took her years to understand. Why had her grandparents stopped speaking K’iche’ to her family?",
      "In this recording from 2017, the K’iche’ Maya journalist from Totonicapán describes learning her own language again. Woven strands run through the film as she considers what a language can hold, from family history to the shape of a thought.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Language", "Grandparents", "Loss", "Identity"],
    storyType: ["Family Story", "Personal Account"],
    transcript: THE_WORDS_MY_GRANDPARENTS_STOPPED_USING,
    source: {
      credit: "Spoken by Andrea Ixchíu; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: Andrea speaking Spanish (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Andrea_speaking_Spanish.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-words-my-grandparents-stopped-using",
      "An illustration from The Words My Grandparents Stopped Using",
      "A scene from the film The Words My Grandparents Stopped Using",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0153",
    slug: "the-french-my-grandpa-was-denied",
    title: "The French My Grandpa Was Denied",
    storyteller: "Louis Michot",
    storytellerBio:
      "Louis Michot is a Cajun musician from Lafayette, Louisiana, recorded for Wikitongues speaking English and Louisiana French.",
    community: "Cajun families",
    place: "Lafayette, Louisiana",
    country: "United States",
    region: "North America",
    coordinates: [-92.02, 30.22],
    language: { code: "frc", name: "English and Louisiana French", endonym: "Français louisianais" },
    duration: 108,
    description:
      "Louis Michot locates a break in his family’s history in Freetown, a neighborhood of Lafayette. His grandfather grew up with two teachers as parents and an instruction about the language everyone before him had spoken.",
    storyContext: [
      "Louis Michot locates a break in his family’s history in Freetown, a neighborhood of Lafayette. His grandfather grew up with two teachers as parents and an instruction about the language everyone before him had spoken.",
      "The Cajun musician remembers the prejudice attached to speaking French and the work it took his father and him to learn it for themselves. Just as he gets to his own story, Michot changes languages.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Language", "Grandparents", "Schools", "Revival"],
    storyType: ["Family Story", "Personal Account"],
    transcript: THE_FRENCH_MY_GRANDPA_WAS_DENIED,
    source: {
      credit: "Spoken by Louis Michot; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: Louis speaking Louisiana French & English (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Louis_speaking_Louisiana_French_%26_English.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-french-my-grandpa-was-denied",
      "An illustration from The French My Grandpa Was Denied",
      "A scene from the film The French My Grandpa Was Denied",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0154",
    slug: "why-do-you-speak-mapudungun",
    title: "Why Do You Speak Mapudungun?",
    storyteller: "Hugo",
    storytellerBio:
      "Hugo is a Chilean from Copiapó who learned Mapudungun and Quechua. He was recorded for Wikitongues.",
    community: "Mapudungun learners",
    place: "Copiapó",
    country: "Chile",
    region: "South America",
    coordinates: [-70.33, -27.37],
    language: { code: "arn", name: "Mapudungun and Quechua", endonym: "Mapudungun" },
    duration: 163,
    description:
      "Hugo is a Chilean from Copiapó, and people are curious about his choice to learn Mapudungun. He remembers hearing the language called useless. Each time he answers that charge, he thinks of the people he has met and the stories they have shared.",
    storyContext: [
      "Hugo is a Chilean from Copiapó, and people are curious about his choice to learn Mapudungun. He remembers hearing the language called useless. Each time he answers that charge, he thinks of the people he has met and the stories they have shared.",
      "After a farewell in Mapudungun, Hugo starts again in Quechua. This time he tells us who his teachers are. They are his friends from Peru.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Language", "Learning", "Respect", "Friendship"],
    storyType: ["Personal Account"],
    transcript: WHY_DO_YOU_SPEAK_MAPUDUNGUN,
    source: {
      credit: "Spoken by Hugo; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: Hugo speaking Mapudungun and Quechua (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Hugo_speaking_Mapudungun_and_Quechua.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "why-do-you-speak-mapudungun",
      "An illustration from Why Do You Speak Mapudungun?",
      "A scene from the film Why Do You Speak Mapudungun?",
    ),
  },
  {
    ...LOC_INTERVIEW,
    id: "lore-0155",
    slug: "straw-will-keep-ice",
    title: "Straw Will Keep Ice",
    storyteller: "Susanna Rebecca Wright Thompson",
    storytellerBio:
      "Susanna Rebecca Wright Thompson was interviewed by Archibald Hill in Oldhams, Virginia, in 1935 for a recording now held by the Library of Congress.",
    community: "People of Virginia’s Northern Neck",
    place: "Oldhams, Virginia",
    country: "United States",
    region: "North America",
    coordinates: [-76.68, 38.05],
    language: L.en,
    duration: 88,
    description:
      "In Oldhams, Virginia, in 1935, Archibald Hill asked Susanna Rebecca Wright Thompson how people used to get their ice. Her answer takes us into an icehouse dug deep into the ground. She recalled great chunks of ice, the work of hauling them and the straw laid over them.",
    storyContext: [
      "In Oldhams, Virginia, in 1935, Archibald Hill asked Susanna Rebecca Wright Thompson how people used to get their ice. Her answer takes us into an icehouse dug deep into the ground. She recalled great chunks of ice, the work of hauling them and the straw laid over them.",
      "Thompson’s voice survives on a disc in the Library of Congress collection Voices Remembering Slavery. Some words have been lost in the surface noise. Her answer about the straw comes through twice, the second time with particular force.",
      LOC_FILM_NOTE,
    ],
    themes: ["Ice", "Work", "Seasons", "Ingenuity"],
    storyType: ["Historical Memory", "Personal Account"],
    transcript: STRAW_WILL_KEEP_ICE,
    culturalProtocol: { level: "open", summary: "This archive recording has no known restrictions on use. Please credit the speaker, the interviewer and the Library of Congress.", notes: [] },
    source: {
      credit: "Susanna Rebecca Wright Thompson, interviewed by Archibald A. Hill; recorded by Hill and Guy S. Lowman in Oldhams, Virginia, 1935. American Folklife Center, Library of Congress",
      publication: {
        title: "Library of Congress, American Folklife Center (afc1984011_afs25734a)",
        url: "https://www.loc.gov/item/afc1984011_afs25734a/",
      },
      license: LOC_NO_KNOWN,
      changes: LOC_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "straw-will-keep-ice",
      "An illustration from Straw Will Keep Ice",
      "A scene from the film Straw Will Keep Ice",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0156",
    slug: "granny-nazs-winter-stores",
    title: "Granny Naz’s Winter Stores",
    storyteller: "Speaker TS01",
    storytellerBio:
      "A speaker of Tabasaran from southern Dagestan. The archive identifies the storyteller only by the code TS01.",
    community: "Tabasaran people",
    place: "Southern Dagestan",
    country: "Russia",
    region: "Europe",
    coordinates: [47.9, 41.9],
    language: L.tab,
    duration: 169,
    description:
      "A house, cattle, a family. Old Urcmi can think of any number of things Gulali ought to want. Gulali would much rather go riding, sing with his friends and sit down to a glass of wine. One evening the friends persuade him to try a trick on Granny Naz.",
    storyContext: [
      "A house, cattle, a family. Old Urcmi can think of any number of things Gulali ought to want. Gulali would much rather go riding, sing with his friends and sit down to a glass of wine. One evening the friends persuade him to try a trick on Granny Naz.",
      "This episode from a longer Tabasaran tale turns on the small shifts in Naz’s voice as she goes from refusing Gulali a single bite to worrying that his guests might go hungry. Each item she remembers in the cellar raises the cost of the prank.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Trickery", "Friendship", "Elders", "Food"],
    storyType: ["Folktale"],
    transcript: GRANNY_NAZS_WINTER_STORES,
    source: {
      credit: "Recorded and translated by Natalia Bogomolova, Dmitry Ganenkov and Nils N. Schiborr; Multi-CAST Tabasaran (2021), University of Bamberg",
      publication: {
        title: "Multi-CAST Tabasaran",
        url: "https://doi.org/10.48564/unibafd-vqjky-k8g84",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "granny-nazs-winter-stores",
      "An illustration from Granny Naz’s Winter Stores",
      "A scene from the film Granny Naz’s Winter Stores",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0157",
    slug: "all-the-ways-to-say-fjord",
    title: "All the Ways to Say Fjord",
    storyteller: "Ljóni",
    storytellerBio:
      "Ljóni taught Icelandic and was recorded for Wikitongues.",
    community: "Icelanders",
    place: "Iceland",
    country: "Iceland",
    region: "Europe",
    coordinates: [-21.94, 64.15],
    language: { code: "is", name: "Icelandic", endonym: "Íslenska" },
    duration: 161,
    description:
      "Before Ljóni tells you he taught Icelandic, he offers a miniature lesson. Listen for the vowel changing in fjörður as he runs through the forms of a single word. He also sets a small test for anyone brave enough to say the word for gills.",
    storyContext: [
      "Before Ljóni tells you he taught Icelandic, he offers a miniature lesson. Listen for the vowel changing in fjörður as he runs through the forms of a single word. He also sets a small test for anyone brave enough to say the word for gills.",
      "Ljóni learned Icelandic himself. He remembers the delight of getting his students to understand a grammatical rule and the awkwardness of the next question. Sometimes the only explanation a teacher can offer is that this is how people say it.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Language", "Teaching", "Humour", "Wordplay"],
    storyType: ["Personal Account"],
    transcript: ALL_THE_WAYS_TO_SAY_FJORD,
    source: {
      credit: "Spoken by Ljóni; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: Ljóni speaking Icelandic (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Lj%C3%B3ni_speaking_Icelandic.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "all-the-ways-to-say-fjord",
      "An illustration from All the Ways to Say Fjord",
      "A scene from the film All the Ways to Say Fjord",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0158",
    slug: "six-years-in-the-shipyard",
    title: "Six Years in the Shipyard",
    storyteller: "Speaker EN02",
    storytellerBio:
      "A man from Devon recorded for the Freiburg English Dialect Corpus, remembering his years as a shipbuilding apprentice. The archive identifies him only by the code EN02.",
    community: "Devon shipbuilders",
    place: "Devon",
    country: "United Kingdom",
    region: "Europe",
    coordinates: [-3.53, 50.4],
    language: { code: "en", name: "English (Devon)" },
    duration: 202,
    description:
      "At fifteen he went into shipbuilding. He remembers how deep a steam saw could cut and how the apprentices dealt with an elm trunk that was deeper still. Two slices of that great tree would become the keel of a boat.",
    storyContext: [
      "At fifteen he went into shipbuilding. He remembers how deep a steam saw could cut and how the apprentices dealt with an elm trunk that was deeper still. Two slices of that great tree would become the keel of a boat.",
      "After an accident takes the sight of one eye, a question on a compensation claim sends him downriver. Could he earn as much as the man next door? The answer he gets is a job offer, and it turns on a single year.",
      FREIBURG_FILM_NOTE,
    ],
    themes: ["Work", "Boats", "Craft", "Trees"],
    storyType: ["Personal Account"],
    transcript: SIX_YEARS_IN_THE_SHIPYARD,
    source: {
      credit: "Recorded by the English Dialects Research Group for the Freiburg English Dialect Corpus (University of Freiburg); transcript by Nils N. Schiborr in Multi-CAST English",
      publication: {
        title: "Freiburg English Dialect Corpus",
        url: "https://doi.org/10.48564/unibafd-4nays-jwa80",
      },
      license: PUBLIC_DOMAIN,
      changes: MULTI_CAST_FILM_CHANGES + TRIMMED,
    },
    publicationDate: "2026-12-29",
    ...images(
      "six-years-in-the-shipyard",
      "An illustration from Six Years in the Shipyard",
      "A scene from the film Six Years in the Shipyard",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0159",
    slug: "the-honey-at-breakfast",
    title: "The Honey at Breakfast",
    storyteller: "Gereon Kalkuhl",
    storytellerBio:
      "Gereon Kalkuhl is from western Germany and was recorded for Wikitongues.",
    community: "Germans",
    place: "Germany and Romania",
    country: "Germany",
    region: "Europe",
    coordinates: [6.6, 50.9],
    language: { code: "de", name: "German", endonym: "Deutsch" },
    duration: 155,
    description:
      "When someone asks where in Germany he lives, Gereon has a way to help them picture it. He starts with the nearest border. In the middle of explaining this, he thinks of a holiday in Romania in 1974.",
    storyContext: [
      "When someone asks where in Germany he lives, Gereon has a way to help them picture it. He starts with the nearest border. In the middle of explaining this, he thinks of a holiday in Romania in 1974.",
      "He was six, the mountains were full of trees and there were two bears outside the hotel. The detail he carried home was something small enough to slip off the breakfast table. He recorded this memory in German at Wikimania in Cape Town in 2018.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Travel", "Food", "Memory", "Borders"],
    storyType: ["Personal Account"],
    transcript: THE_HONEY_AT_BREAKFAST,
    source: {
      credit: "Spoken by Gereon Kalkuhl; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: Gereon speaking German (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Gereon_speaking_German.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-honey-at-breakfast",
      "An illustration from The Honey at Breakfast",
      "A scene from the film The Honey at Breakfast",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0160",
    slug: "the-bean-cakes-of-osu",
    title: "The Bean Cakes of Osu",
    storyteller: "Taiwo Bukola Adejumo",
    storytellerBio:
      "Taiwo Bukola Adejumo comes from Osu in Osun State, Nigeria, and was recorded for the Wikimedia Nigeria Foundation.",
    community: "Yoruba people of Osu",
    place: "Osu, Osun State",
    country: "Nigeria",
    region: "Africa",
    coordinates: [4.6, 7.6],
    language: L.yo,
    duration: 108,
    description:
      "How far can you go before the familiar sight of a tray of fried bean cakes stops you in your tracks? In Taiwo Bukola Adejumo’s account, you could travel in any direction from Osu and still meet someone selling akara.",
    storyContext: [
      "How far can you go before the familiar sight of a tray of fried bean cakes stops you in your tracks? In Taiwo Bukola Adejumo’s account, you could travel in any direction from Osu and still meet someone selling akara.",
      "Speaking in Yoruba, Adejumo takes us from the farms to the people who carry the harvest to other towns. She saves a special mention for Osu Day, when there should be enough hot bean cakes for everyone.",
      WIKIMEDIA_NIGERIA_FILM_NOTE,
    ],
    themes: ["Food", "Home", "Markets", "Towns"],
    storyType: ["Story of Place", "Personal Account"],
    transcript: THE_BEAN_CAKES_OF_OSU,
    source: {
      credit: "Spoken by Taiwo Bukola Adejumo; recorded by the Wikimedia Nigeria Foundation for its Nigeria Language Oral History Documentation Project. English adapted from the subtitles published with the recording",
      publication: {
        title: "Short story of Osu in Yoruba language by a native speaker (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:Short_story_of_Osu_in_Yoruba_language_by_a_native_speaker.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-bean-cakes-of-osu",
      "An illustration from The Bean Cakes of Osu",
      "A scene from the film The Bean Cakes of Osu",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0161",
    slug: "hey-sister",
    title: "Hey, Sister!",
    storyteller: "Archive speaker JG03",
    storytellerBio:
      "A speaker of Jinghpaw from the Kachin oral tradition of northern Myanmar. The archive identifies the storyteller only by the code JG03.",
    community: "Kachin (Jinghpaw) people",
    place: "Kachin State",
    country: "Myanmar",
    region: "Asia",
    coordinates: [97.4, 25.4],
    language: L.kac,
    duration: 250,
    description:
      "Two neighbors make a promise as they clear their fields. Tonight they’ll sleep together in the field hut. But one woman feels ill and goes home without telling the other.",
    storyContext: [
      "Two neighbors make a promise as they clear their fields. Tonight they’ll sleep together in the field hut. But one woman feels ill and goes home without telling the other.",
      "In this Jinghpaw tale recorded in 2017, the woman left waiting calls down the path. The storyteller has already told us exactly how to greet a friend. Listen for the moment when the caller forgets.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Spirits", "Friendship", "Fields", "Promises"],
    storyType: ["Folktale"],
    transcript: HEY_SISTER,
    source: {
      credit: "Recorded and translated by Keita Kurabe; Multi-CAST Jinghpaw (2021), University of Bamberg",
      publication: {
        title: "Multi-CAST Jinghpaw, text mc_jinghpaw_natga (doi:10.48564/unibafd-jav5f-paa07)",
        url: "https://doi.org/10.48564/unibafd-jav5f-paa07",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "hey-sister",
      "An illustration from Hey, Sister!",
      "A scene from the film Hey, Sister!",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0162",
    slug: "grandfather-kons-house",
    title: "Grandfather Kon’s House",
    storyteller: "Archive speaker MP06",
    storytellerBio:
      "A speaker of Matukar Panau from the coast of Madang Province in Papua New Guinea. The archive identifies the storyteller only by the code MP06.",
    community: "Matukar Panau people",
    place: "Matukar, Madang",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [145.78, -4.9],
    language: L.mjk,
    duration: 124,
    description:
      "A woman speaking Matukar Panau remembers being in school when the Japanese came. She broke her hand jumping from a window. By the time the girls reached the bush, their mothers had gone ahead.",
    storyContext: [
      "A woman speaking Matukar Panau remembers being in school when the Japanese came. She broke her hand jumping from a window. By the time the girls reached the bush, their mothers had gone ahead.",
      "Recorded in 2019, this opening episode of a longer wartime account follows her search among the kutur trees and down to the Tibina River. There she names the man who made them a place to sleep.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["War", "Childhood", "Mothers", "School"],
    storyType: ["Historical Memory", "Personal Account"],
    transcript: GRANDFATHER_KONS_HOUSE,
    source: {
      credit: "Recorded and translated by Danielle Barth, Kira Davey and Maria Matheas; Multi-CAST Matukar Panau (2023), University of Bamberg",
      publication: {
        title: "Multi-CAST Matukar Panau, text mc_matukar_ww2 (doi:10.48564/unibafd-0sa31-g8r71)",
        url: "https://doi.org/10.48564/unibafd-0sa31-g8r71",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES + TRIMMED,
    },
    publicationDate: "2026-12-29",
    ...images(
      "grandfather-kons-house",
      "An illustration from Grandfather Kon’s House",
      "A scene from the film Grandfather Kon’s House",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0163",
    slug: "whose-arrow-is-this",
    title: "Whose Arrow Is This?",
    storyteller: "Archive speaker AR03",
    storytellerBio:
      "A speaker of Arta, one of the smallest languages of the Philippines, from northern Luzon. The archive identifies the storyteller only by the code AR03.",
    community: "Arta people",
    place: "Quirino, Luzon",
    country: "Philippines",
    region: "Asia",
    coordinates: [121.5, 16.4],
    language: L.atz,
    duration: 162,
    description:
      "Udulan shoots an arrow in Danak. It flies all the way to Sabing, where it reaches a young woman. Months later she has a baby. Udulan is still in Danak.",
    storyContext: [
      "Udulan shoots an arrow in Danak. It flies all the way to Sabing, where it reaches a young woman. Months later she has a baby. Udulan is still in Danak.",
      "In this Arta tale told in 2018, the young woman’s mother sets out with a question. The man who can claim the arrow has a family waiting for him.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Love", "Magic", "Fathers", "Arrows"],
    storyType: ["Folktale", "Legend"],
    transcript: WHOSE_ARROW_IS_THIS,
    source: {
      credit: "Recorded and translated by Yukinori Kimoto; Multi-CAST Arta (2019), University of Bamberg",
      publication: {
        title: "Multi-CAST Arta, text mc_arta_udulan (doi:10.48564/unibafd-c0jd0-7qt52)",
        url: "https://doi.org/10.48564/unibafd-c0jd0-7qt52",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "whose-arrow-is-this",
      "An illustration from Whose Arrow Is This?",
      "A scene from the film Whose Arrow Is This?",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0164",
    slug: "cat-rat-and-the-rising-tide",
    title: "Cat, Rat and the Rising Tide",
    storyteller: "Archive speaker VR03",
    storytellerBio:
      "A speaker of Vera’a from Vanua Lava in northern Vanuatu. The archive identifies the storyteller only by the code VR03.",
    community: "Vera’a people",
    place: "Vanua Lava",
    country: "Vanuatu",
    region: "Oceania",
    coordinates: [167.47, -13.8],
    language: L.vra,
    duration: 185,
    description:
      "It’s too hot to stay in the house. Cat suggests a walk to the sea, where the tide has left a whole reef exposed. Rat would love to go fishing, but there’s something a friend needs to know first.",
    storyContext: [
      "It’s too hot to stay in the house. Cat suggests a walk to the sea, where the tide has left a whole reef exposed. Rat would love to go fishing, but there’s something a friend needs to know first.",
      "In this fishing episode recorded in Vera’a in 2007, the teller pauses over who carried the rod and who brought a bow and arrow. While the friends fill a basket, the water is on its way back.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Animals", "Sea", "Friendship", "Trickery"],
    storyType: ["Folktale", "Origin Story"],
    transcript: CAT_RAT_AND_THE_RISING_TIDE,
    source: {
      credit: "Recorded and translated by Stefan Schnell; Multi-CAST Vera’a (2015), University of Bamberg",
      publication: {
        title: "Multi-CAST Vera’a, text mc_veraa_gabg (doi:10.48564/unibafd-es22h-1j872)",
        url: "https://doi.org/10.48564/unibafd-es22h-1j872",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "cat-rat-and-the-rising-tide",
      "An illustration from Cat, Rat and the Rising Tide",
      "A scene from the film Cat, Rat and the Rising Tide",
    ),
  },
  {
    ...LOC_INTERVIEW,
    id: "lore-0165",
    slug: "stay-on-my-back",
    title: "Stay on My Back",
    storyteller: "Susan A. Quall",
    storytellerBio:
      "Susan A. Quall remembered fleeing with her father during the Civil War. She was recorded on Johns Island, South Carolina, in 1932.",
    community: "Gullah Geechee people",
    place: "Johns Island, South Carolina",
    country: "United States",
    region: "North America",
    coordinates: [-80.03, 32.7],
    language: { code: "gul", name: "Gullah" },
    duration: 101,
    description:
      "In a recording made on Johns Island in 1932, Susan A. Quall remembers fleeing with her father during the Civil War. She was afraid of being caught. She called out to him to put her down, and he answered her without breaking stride.",
    storyContext: [
      "In a recording made on Johns Island in 1932, Susan A. Quall remembers fleeing with her father during the Civil War. She was afraid of being caught. She called out to him to put her down, and he answered her without breaking stride.",
      "Quall recalls the soldiers passing, the long wait by the roadside and the return in daylight. Her account in Gullah is preserved in the Library of Congress collection Voices Remembering Slavery.",
      LOC_FILM_NOTE,
    ],
    themes: ["War", "Fathers", "Fear", "Freedom"],
    storyType: ["Historical Memory", "Family Story"],
    transcript: STAY_ON_MY_BACK,
    source: {
      credit: "Susan A. Quall, Johns Island, South Carolina, 16 May 1932. American Folklife Center, Library of Congress",
      publication: {
        title: "Library of Congress, American Folklife Center (afc1984011_afs25659b)",
        url: "https://www.loc.gov/item/afc1984011_afs25659b/",
      },
      license: LOC_NO_KNOWN,
      changes: LOC_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "stay-on-my-back",
      "An illustration from Stay on My Back",
      "A scene from the film Stay on My Back",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0166",
    slug: "how-daddy-roasted-the-corn",
    title: "How Daddy Roasted the Corn",
    storyteller: "Bertha",
    storytellerBio:
      "Bertha grew up on her grandmother’s ranch in Nacimiento de los Negros, Coahuila, home of the Black Seminole (Mascogo) community. She was recorded for Wikitongues.",
    community: "Black Seminole (Mascogo) people",
    place: "Nacimiento, Coahuila",
    country: "Mexico",
    region: "North America",
    coordinates: [-101.92, 28.06],
    language: { code: "afs", name: "Afro-Seminole Creole" },
    duration: 118,
    description:
      "On her grandmother’s ranch in Nacimiento, Bertha remembers how quiet the afternoons could be. Then her father and brothers would get their hats, take the truck and disappear. They always came back with something to share.",
    storyContext: [
      "On her grandmother’s ranch in Nacimiento, Bertha remembers how quiet the afternoons could be. Then her father and brothers would get their hats, take the truck and disappear. They always came back with something to share.",
      "Speaking in Afro-Seminole Creole in Del Rio, Texas, Bertha takes us back to the fire where her father roasted ears of corn. She sat right beside him and watched, then helped. Listen to her repeat those two verbs and you can hear how she learned.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Food", "Fathers", "Family", "Childhood"],
    storyType: ["Family Story", "Personal Account"],
    transcript: HOW_DADDY_ROASTED_THE_CORN,
    source: {
      credit: "Spoken by Bertha; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: Bertha speaking Seminole Creole (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Bertha_speaking_Seminole_Creole.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "how-daddy-roasted-the-corn",
      "An illustration from How Daddy Roasted the Corn",
      "A scene from the film How Daddy Roasted the Corn",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0167",
    slug: "the-wings-of-ayar-cachi",
    title: "The Wings of Ayar Cachi",
    storyteller: "An uncredited narrator",
    storytellerBio:
      "The narrator of this recording is not named. It was made for the Audios PUCP collection of the Pontifical Catholic University of Peru.",
    community: "Quechua and Andean tradition",
    place: "Cusco",
    country: "Peru",
    region: "South America",
    coordinates: [-71.97, -13.53],
    language: L.es,
    duration: 143,
    description:
      "Eight travelers emerge from a mountain in search of a place to settle. One of them can carve a ravine with his sling. His brothers, frightened by his strength, send him back to the cave for golden cups and seeds.",
    storyContext: [
      "Eight travelers emerge from a mountain in search of a place to settle. One of them can carve a ravine with his sling. His brothers, frightened by his strength, send him back to the cave for golden cups and seeds.",
      "In this Spanish telling of the Ayar brothers’ journey, the shape of the land keeps changing the travelers’ fate. The voice preserved by the Pontificia Universidad Católica del Perú carries us as far as the foot of a hill, with the valley of Cusco just ahead.",
      COMMONS_FILM_NOTE,
    ],
    themes: ["Founding", "Brothers", "Mountains", "Jealousy"],
    storyType: ["Creation", "Legend"],
    transcript: THE_WINGS_OF_AYAR_CACHI,
    source: {
      credit: "“Leyenda de los hermanos ayar,” credited to mberrocal, 2009, Audios PUCP (Pontifical Catholic University of Peru)",
      publication: {
        title: "Leyenda de los hermanos ayar (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:Leyenda_de_los_hermanos_ayar.mp3",
      },
      license: { name: "Creative Commons Attribution 2.5", url: "https://creativecommons.org/licenses/by/2.5/" },
      changes: COMMONS_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-wings-of-ayar-cachi",
      "An illustration from The Wings of Ayar Cachi",
      "A scene from the film The Wings of Ayar Cachi",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0168",
    slug: "why-my-uncle-kept-the-dolls",
    title: "Why My Uncle Kept the Dolls",
    storyteller: "The island founder’s nephew",
    storytellerBio:
      "The nephew of Julián Santana Barrera, who founded the Island of the Dolls in Xochimilco, recorded speaking to visitors there.",
    community: "People of Xochimilco",
    place: "Island of the Dolls, Xochimilco",
    country: "Mexico",
    region: "North America",
    coordinates: [-99.1, 19.29],
    language: L.es,
    duration: 114,
    description:
      "On the Island of the Dolls in Xochimilco, the founder’s nephew points visitors toward a cross by the water. He tells them what his uncle used to say about the young woman who drowned there, and how a trip to fetch food became a search for dolls.",
    storyContext: [
      "On the Island of the Dolls in Xochimilco, the founder’s nephew points visitors toward a cross by the water. He tells them what his uncle used to say about the young woman who drowned there, and how a trip to fetch food became a search for dolls.",
      "In this Spanish recording by Emmanuel Eslava, the nephew draws a line between the stories his uncle told and the rumors people spread afterward. Surrounded by the collection, he explains what his uncle wanted the dolls to do for him.",
      COMMONS_FILM_NOTE,
    ],
    themes: ["Spirits", "Grief", "Water", "Dolls"],
    storyType: ["Legend", "Story of Place"],
    transcript: WHY_MY_UNCLE_KEPT_THE_DOLLS,
    source: {
      credit: "“Leyenda de ‘La isla de las muñecas’,” 23 September 2015, recorded by Emmanuel Eslava",
      publication: {
        title: "Leyenda de \"La isla de las muñecas\" (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:Leyenda_de_%22La_isla_de_las_mu%C3%B1ecas%22.webm",
      },
      license: BY_SA_4,
      changes: COMMONS_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "why-my-uncle-kept-the-dolls",
      "An illustration from Why My Uncle Kept the Dolls",
      "A scene from the film Why My Uncle Kept the Dolls",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0169",
    slug: "the-photograph-the-water-spared",
    title: "The Photograph the Water Spared",
    storyteller: "Gladys Barbatto",
    storytellerBio:
      "Gladys Barbatto lived in Barrio Roma in Santa Fe, Argentina, and spoke to the oral history team Memoria Urgente a few weeks after the 2003 flood.",
    community: "People of Santa Fe",
    place: "Barrio Roma, Santa Fe",
    country: "Argentina",
    region: "South America",
    coordinates: [-60.7, -31.63],
    language: L.es,
    duration: 99,
    description:
      "“What do you want me to tell you? What I lost?” In June 2003, a few weeks after the flood in Santa Fe, Argentina, Gladys Barbatto sat down with the oral history team Memoria Urgente. She lived in Barrio Roma, on the city’s west side.",
    storyContext: [
      "“What do you want me to tell you? What I lost?” In June 2003, a few weeks after the flood in Santa Fe, Argentina, Gladys Barbatto sat down with the oral history team Memoria Urgente. She lived in Barrio Roma, on the city’s west side.",
      "She remembers a little box of family photographs and one picture she kept apart, up on a curtain rod. The water had reached them all. In her account of what survived, Gladys can still tell you exactly where the image had faded, just a little, along one edge.",
      COMMONS_FILM_NOTE,
    ],
    themes: ["Floods", "Loss", "Photographs", "Memory"],
    storyType: ["Historical Memory", "Personal Account"],
    transcript: THE_PHOTOGRAPH_THE_WATER_SPARED,
    source: {
      credit: "Gladys Barbatto, “Entrevista a Gladys Barbatto de Barrio Roma,” Memoria Urgente, 28 June 2003, Movimiento Ecuménico por los Derechos Humanos (MEDH)",
      publication: {
        title: "Entrevista a Gladys Barbatto de Barrio Roma - Memoria Urgente - Archivo Inundación (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:Entrevista_a_Gladys_Barbatto_de_Barrio_Roma_-_Memoria_Urgente_-_Archivo_Inundaci%C3%B3n.mp3",
      },
      license: BY_SA_4,
      changes: COMMONS_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-photograph-the-water-spared",
      "An illustration from The Photograph the Water Spared",
      "A scene from the film The Photograph the Water Spared",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0170",
    slug: "ten-sheep-for-a-white-horse",
    title: "Ten Sheep for a White Horse",
    storyteller: "Speaker CH06",
    storytellerBio:
      "A speaker of Chirag Dargwa from the mountain village of Chirag in Dagestan. The archive identifies the storyteller only by the code CH06.",
    community: "Chirag Dargwa people",
    place: "Chirag, Dagestan",
    country: "Russia",
    region: "Europe",
    coordinates: [47.53, 41.83],
    language: L.chirag,
    duration: 347,
    description:
      "Back in the village for the fortieth day after his uncle’s death, the narrator runs into two men. One knows how much he likes a story. Has he heard about the brothers who stole Aglarkhan’s white horse?",
    storyContext: [
      "Back in the village for the fortieth day after his uncle’s death, the narrator runs into two men. One knows how much he likes a story. Has he heard about the brothers who stole Aglarkhan’s white horse?",
      "The wager is settled before the real trouble begins. In this 2015 telling, the price of a horse keeps changing, and the last glimpse of the brothers comes at dawn. The narrator leaves a question for anyone who knows the families of the village.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Horses", "Theft", "Brothers", "Cleverness"],
    storyType: ["Folktale", "Legend"],
    transcript: TEN_SHEEP_FOR_A_WHITE_HORSE,
    source: {
      credit: "Recorded and translated by Dmitry Ganenkov and Nils N. Schiborr; Multi-CAST Chirag (2025), University of Bamberg",
      publication: {
        title: "Multi-CAST Chirag",
        url: "https://doi.org/10.48564/unibafd-gryr8-j8p15",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "ten-sheep-for-a-white-horse",
      "An illustration from Ten Sheep for a White Horse",
      "A scene from the film Ten Sheep for a White Horse",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0171",
    slug: "the-language-of-our-street",
    title: "The Language of Our Street",
    storyteller: "Yorick Van Schandevijl",
    storytellerBio:
      "Yorick Van Schandevijl grew up in Haaltert, East Flanders, and was recorded for Wikitongues speaking his town’s dialect.",
    community: "People of Haaltert",
    place: "Haaltert, East Flanders",
    country: "Belgium",
    region: "Europe",
    coordinates: [4.0, 50.9],
    language: { code: "nl", name: "Haaltert dialect (East Flemish)", endonym: "Haalterts" },
    duration: 136,
    description:
      "Yorick has a few pages of notes in case he forgets anything. The words themselves come easily. At home, listening to his father and the neighbours, he learned a way of speaking that nobody had set out to teach him.",
    storyContext: [
      "Yorick has a few pages of notes in case he forgets anything. The words themselves come easily. At home, listening to his father and the neighbours, he learned a way of speaking that nobody had set out to teach him.",
      "Two books from the library help him put the sounds on paper. In this opening passage of his 2019 recording, Yorick remembers their author, wonders what a carnival might have done for Haalterts and finds two very different sounds to go with his own lyrics.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Language", "Fathers", "Home", "Neighbours"],
    storyType: ["Personal Account"],
    transcript: THE_LANGUAGE_OF_OUR_STREET,
    source: {
      credit: "Spoken by Yorick Van Schandevijl; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: Yorick speaking Oiltjers Dutch (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Yorick_speaking_Oiltjers_Dutch.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_FILM_CHANGES + TRIMMED,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-language-of-our-street",
      "An illustration from The Language of Our Street",
      "A scene from the film The Language of Our Street",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0172",
    slug: "the-door-that-wanted-to-travel",
    title: "The Door That Wanted to Travel",
    storyteller: "Speaker MD02",
    storytellerBio:
      "A speaker of Mandarin Chinese from Hangzhou. The archive identifies the storyteller only by the code MD02.",
    community: "Han Chinese",
    place: "Hangzhou, Zhejiang",
    country: "China",
    region: "Asia",
    coordinates: [120.16, 30.27],
    language: L.cmn,
    duration: 484,
    description:
      "Every night Guangliang opens a cupboard and admires the robe he plans to wear when he becomes abbot. One night he opens it and shouts the same words as always, for a very different reason.",
    storyContext: [
      "Every night Guangliang opens a cupboard and admires the robe he plans to wear when he becomes abbot. One night he opens it and shouts the same words as always, for a very different reason.",
      "In this episode from Ji Gong Zhuan, recorded in Xi’an in 2015, one storyteller plays a whole monastery. He gives the kitchen monks names you can practically eat, makes the entrance of the irreverent Ji Dian a guessing game and pauses just long enough for a door to speak its mind.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Monks", "Ambition", "Humour", "Temples"],
    storyType: ["Folktale"],
    transcript: THE_DOOR_THAT_WANTED_TO_TRAVEL,
    source: {
      credit: "Recorded and translated by Maria Vollmer; Multi-CAST Mandarin (2020), University of Bamberg",
      publication: {
        title: "Multi-CAST Mandarin",
        url: "https://doi.org/10.48564/unibafd-bxcvm-m9e27",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-door-that-wanted-to-travel",
      "An illustration from The Door That Wanted to Travel",
      "A scene from the film The Door That Wanted to Travel",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0173",
    slug: "the-second-sepeteri",
    title: "The Second Sepeteri",
    storyteller: "Adeleke Adewumi Ilori",
    storytellerBio:
      "Adeleke Adewumi Ilori comes from Sepeteri in Oyo State, Nigeria, and was recorded for the Wikimedia Nigeria Foundation.",
    community: "Onko Yoruba people of Sepeteri",
    place: "Sepeteri, Oyo State",
    country: "Nigeria",
    region: "Africa",
    coordinates: [3.62, 8.62],
    language: { code: "yo", name: "Onko (Yoruba)" },
    duration: 105,
    description:
      "Adeleke Adewumi Ilori calls the people of Sepeteri the firstborn children of Ifon. In her account, a dispute over who should wear the crown set her ancestors on the road to Oke-Ogun. Finding the right place to settle would take more than one try.",
    storyContext: [
      "Adeleke Adewumi Ilori calls the people of Sepeteri the firstborn children of Ifon. In her account, a dispute over who should wear the crown set her ancestors on the road to Oke-Ogun. Finding the right place to settle would take more than one try.",
      "Speaking in Onko, Ilori traces the paths taken by people driven from their first town by war. She names the towns where their descendants live and the king in whose day a second Sepeteri took shape.",
      WIKIMEDIA_NIGERIA_FILM_NOTE,
    ],
    themes: ["Founding", "Migration", "Kingship", "Ancestors"],
    storyType: ["Ancestral Story", "Story of Place"],
    transcript: THE_SECOND_SEPETERI,
    source: {
      credit: "Spoken by Adeleke Adewumi Ilori; recorded by the Wikimedia Nigeria Foundation for its Nigeria Language Oral History Documentation Project. English adapted from the subtitles published with the recording",
      publication: {
        title: "Short oral history of Sepeteri in Onko language by a native speaker (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:Short_oral_history_of_Sepeteri_in_Onko_language_by_a_native_speaker.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-second-sepeteri",
      "An illustration from The Second Sepeteri",
      "A scene from the film The Second Sepeteri",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0174",
    slug: "why-igbo-ora-has-so-many-twins",
    title: "Why Igbo-Ora Has So Many Twins",
    storyteller: "Awoniran Ifabamise Anifalage",
    storytellerBio:
      "Awoniran Ifabamise Anifalage comes from Igbo-Ora in Oyo State, Nigeria, a town known for its many twins. He was recorded for the Wikimedia Nigeria Foundation.",
    community: "Ibarapa Yoruba people",
    place: "Igbo-Ora, Oyo State",
    country: "Nigeria",
    region: "Africa",
    coordinates: [3.29, 7.43],
    language: { code: "yo", name: "Ibarapa Yoruba" },
    duration: 95,
    description:
      "What accounts for all the twins in Igbo-Ora? Awoniran Ifabamise Anifalage begins at the table with amala and ilasa. Some people, he says, put it down to the food.",
    storyContext: [
      "What accounts for all the twins in Igbo-Ora? Awoniran Ifabamise Anifalage begins at the table with amala and ilasa. Some people, he says, put it down to the food.",
      "Speaking in the Ibarapa variety of Yoruba, he also tells a story about the people who rebuilt the town after the Dahomey war. They asked an oracle what to do. Listen for the part played by three women, three men and a pair of small figures. This is a local account of what twins mean to the town.",
      WIKIMEDIA_NIGERIA_FILM_NOTE,
    ],
    themes: ["Twins", "Food", "Towns", "Blessings"],
    storyType: ["Story of Place", "Festival & Custom"],
    transcript: WHY_IGBO_ORA_HAS_SO_MANY_TWINS,
    source: {
      credit: "Spoken by Awoniran Ifabamise Anifalage; recorded by the Wikimedia Nigeria Foundation for its Nigeria Language Oral History Documentation Project. English adapted from the subtitles published with the recording",
      publication: {
        title: "Short oral history of Igbo-Ora by a native speaker (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:Short_oral_history_of_Igbo-Ora_by_a_native_speaker.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "why-igbo-ora-has-so-many-twins",
      "An illustration from Why Igbo-Ora Has So Many Twins",
      "A scene from the film Why Igbo-Ora Has So Many Twins",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0175",
    slug: "two-welcomes",
    title: "Two Welcomes",
    storyteller: "Opoka and Daisy",
    storytellerBio:
      "Opoka speaks Acholi, from northern Uganda, and Daisy speaks Kinyarwanda, from Rwanda. Both were recorded separately for Wikitongues.",
    community: "Acholi and Rwandan people",
    place: "Uganda and Rwanda",
    country: "Uganda",
    region: "Africa",
    coordinates: [32.29, 2.77],
    language: { code: "ach", name: "Acholi and Kinyarwanda" },
    duration: 67,
    description:
      "Opoka speaks about peace and the way people treat one another. In a separate recording Daisy introduces the hills of Rwanda, the people who live among them and the welcome that awaits a visitor.",
    storyContext: [
      "Opoka speaks about peace and the way people treat one another. In a separate recording Daisy introduces the hills of Rwanda, the people who live among them and the welcome that awaits a visitor.",
      "This short film pairs two voices from the Wikitongues archive. Opoka speaks Acholi. Daisy speaks Kinyarwanda. The transition between them takes us from one person’s reasons for loving home to another’s invitation to come in.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Peace", "Welcome", "Hills", "Community"],
    storyType: ["Personal Account"],
    transcript: TWO_WELCOMES,
    source: {
      credit: "Spoken by Opoka and Daisy; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: Opoka speaking Acholi (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Opoka_speaking_Acholi.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "two-welcomes",
      "An illustration from Two Welcomes",
      "A scene from the film Two Welcomes",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0176",
    slug: "the-wolfs-reward",
    title: "The Wolf’s Reward",
    storyteller: "Archive speaker JG01",
    storytellerBio:
      "A speaker of Jinghpaw from the Kachin oral tradition of northern Myanmar. The archive identifies the storyteller only by the code JG01.",
    community: "Kachin (Jinghpaw) people",
    place: "Kachin State",
    country: "Myanmar",
    region: "Asia",
    coordinates: [97.4, 25.4],
    language: L.kac,
    duration: 251,
    description:
      "A river full of fish, a hungry wolf and an otter happy to share. The wolf has worked out a way to get the whole catch for himself. Only a water bird can get him out of the trouble that follows.",
    storyContext: [
      "A river full of fish, a hungry wolf and an otter happy to share. The wolf has worked out a way to get the whole catch for himself. Only a water bird can get him out of the trouble that follows.",
      "Halfway through the rescue, this Jinghpaw storyteller stops. There’s something she’s forgotten to tell us. In this 2017 telling from Myanmar, that small interruption changes what we expect from the wolf.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Greed", "Animals", "Rivers", "Ingratitude"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: THE_WOLFS_REWARD,
    source: {
      credit: "Recorded and translated by Keita Kurabe; Multi-CAST Jinghpaw (2021), University of Bamberg",
      publication: {
        title: "Multi-CAST Jinghpaw, text mc_jinghpaw_chyeju (doi:10.48564/unibafd-jav5f-paa07)",
        url: "https://doi.org/10.48564/unibafd-jav5f-paa07",
      },
      license: BY_SA_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-wolfs-reward",
      "An illustration from The Wolf’s Reward",
      "A scene from the film The Wolf’s Reward",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0177",
    slug: "like-a-mothers-lullaby",
    title: "Like a Mother’s Lullaby",
    storyteller: "Nimita Pandey",
    storytellerBio:
      "Nimita Pandey was born in Patna, Bihar, and grew up speaking Bhojpuri with her parents. She was recorded for Wikitongues in Delhi.",
    community: "Bhojpuri speakers",
    place: "Patna, Bihar",
    country: "India",
    region: "Asia",
    coordinates: [85.14, 25.59],
    language: { code: "bho", name: "Bhojpuri", endonym: "भोजपुरी" },
    duration: 102,
    description:
      "Nimita Pandey was born in Patna, Bihar. As she puts it, she was born into Bhojpuri. It was the language she spoke with her parents and the one she heard wherever she went.",
    storyContext: [
      "Nimita Pandey was born in Patna, Bihar. As she puts it, she was born into Bhojpuri. It was the language she spoke with her parents and the one she heard wherever she went.",
      "Speaking in Delhi in 2018, Nimita has a reason for sitting in front of the camera. She hopes even this short recording might change how people hear Bhojpuri. She closes this excerpt with a memory of what the language sounds like to her.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Language", "Mothers", "Home", "Identity"],
    storyType: ["Personal Account"],
    transcript: LIKE_A_MOTHERS_LULLABY,
    source: {
      credit: "Spoken by Nimita Pandey; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "Wikitongues recording (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/?curid=75686297",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "like-a-mothers-lullaby",
      "An illustration from Like a Mother’s Lullaby",
      "A scene from the film Like a Mother’s Lullaby",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0178",
    slug: "the-tree-where-i-slept",
    title: "The Tree Where I Slept",
    storyteller: "Archive speaker MP01",
    storytellerBio:
      "A speaker of Matukar Panau from the coast of Madang Province in Papua New Guinea. The archive identifies the storyteller only by the code MP01.",
    community: "Matukar Panau people",
    place: "Matukar, Madang",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [145.78, -4.9],
    language: L.mjk,
    duration: 144,
    description:
      "Before the baby is born, a man who cared for his father has a request. If it’s a boy, give him my name. In this part of his life story, the speaker then tells how his family hid him inside a fallen tree.",
    storyContext: [
      "Before the baby is born, a man who cared for his father has a request. If it’s a boy, give him my name. In this part of his life story, the speaker then tells how his family hid him inside a fallen tree.",
      "Recorded in Matukar Panau in 2013, the account follows the family by canoe and into the forest. In a few spare words, the teller recalls the message that finally brought people out of hiding.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Names", "Trees", "Family", "War"],
    storyType: ["Family Story", "Personal Account"],
    transcript: THE_TREE_WHERE_I_SLEPT,
    source: {
      credit: "Recorded and translated by Danielle Barth, Kira Davey and Maria Matheas; Multi-CAST Matukar Panau (2023), University of Bamberg",
      publication: {
        title: "Multi-CAST Matukar Panau, text mc_matukar_bklife (doi:10.48564/unibafd-0sa31-g8r71)",
        url: "https://doi.org/10.48564/unibafd-0sa31-g8r71",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-tree-where-i-slept",
      "An illustration from The Tree Where I Slept",
      "A scene from the film The Tree Where I Slept",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0179",
    slug: "who-will-inherit-our-words",
    title: "Who Will Inherit Our Words?",
    storyteller: "Mereinur Tabuldin",
    storytellerBio:
      "Mereinur Tabuldin is a translator from Kazakhstan who teaches Kazakh online. He was recorded for Wikitongues at twenty-two.",
    community: "Kazakhs",
    place: "Kazakhstan",
    country: "Kazakhstan",
    region: "Asia",
    coordinates: [71.45, 51.17],
    language: { code: "kk", name: "Kazakh", endonym: "Қазақ тілі" },
    duration: 152,
    description:
      "At twenty-two, translator Mereinur Tabuldin is learning four languages and teaching his own online. He tells how it feels when people from far away ask him for lessons in Kazakh.",
    storyContext: [
      "At twenty-two, translator Mereinur Tabuldin is learning four languages and teaching his own online. He tells how it feels when people from far away ask him for lessons in Kazakh.",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Language", "Teaching", "Youth", "Heritage"],
    storyType: ["Personal Account"],
    transcript: WHO_WILL_INHERIT_OUR_WORDS,
    source: {
      credit: "Spoken by Mereinur Tabuldin; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "Wikitongues recording (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/?curid=75746120",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "who-will-inherit-our-words",
      "An illustration from Who Will Inherit Our Words?",
      "A scene from the film Who Will Inherit Our Words?",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0180",
    slug: "the-flower-in-kiaba",
    title: "The Flower in Kiaba",
    storyteller: "Archive speaker UR02",
    storytellerBio:
      "A speaker of Uruangnirin from the Karas Islands off West Papua. The archive identifies the storyteller only by the code UR02.",
    community: "Uruangnirin people",
    place: "Karas Islands, West Papua",
    country: "Indonesia",
    region: "Asia",
    coordinates: [133.0, -3.5],
    language: L.urn,
    duration: 159,
    description:
      "In this account of a marriage proposal, the guests bring money to “open the door.” People from four villages sit down together, and the village head from Mas begins to speak.",
    storyContext: [
      "In this account of a marriage proposal, the guests bring money to “open the door.” People from four villages sit down together, and the village head from Mas begins to speak.",
      "Recorded in Uruangnirin in 2022, the teller remembers how the elder described Arman’s search for a flower, all the way to Makassar and back to Kiaba. This excerpt ends with the answer to the proposal.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Marriage", "Villages", "Ceremony", "Family"],
    storyType: ["Festival & Custom"],
    transcript: THE_FLOWER_IN_KIABA,
    source: {
      credit: "Recorded and translated by Eline Visser; Multi-CAST Uruangnirin (2025), University of Bamberg",
      publication: {
        title: "Multi-CAST Uruangnirin, text mc_uruangnirin_minang (doi:10.48564/unibafd-jyv7d-5hk35)",
        url: "https://doi.org/10.48564/unibafd-jyv7d-5hk35",
      },
      license: BY_SA_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-flower-in-kiaba",
      "An illustration from The Flower in Kiaba",
      "A scene from the film The Flower in Kiaba",
    ),
  },
  {
    ...LOC_INTERVIEW,
    id: "lore-0181",
    slug: "i-was-big-enough-to-carry-water",
    title: "I Was Big Enough to Carry Water",
    storyteller: "Isom Moseley",
    storytellerBio:
      "Isom Moseley was born into slavery and was interviewed by Robert Sonkin in Gee’s Bend, Alabama, in 1941 for the Library of Congress.",
    community: "African American families of Gee’s Bend",
    place: "Gee’s Bend, Alabama",
    country: "United States",
    region: "North America",
    coordinates: [-87.24, 32.05],
    language: L.en,
    duration: 130,
    description:
      "In 1941 Robert Sonkin sat down with Isom Moseley in Gee’s Bend. When the interviewer asked about soap, Moseley had a ready answer. He had been the boy carrying water to the ash hopper.",
    storyContext: [
      "In 1941 Robert Sonkin sat down with Isom Moseley in Gee’s Bend. When the interviewer asked about soap, Moseley had a ready answer. He had been the boy carrying water to the ash hopper.",
      "Born into slavery in Dallas County, Alabama, Moseley remembers the sound of work in a place where even the sugar mill was wood. Listen for the way he talks his listener through the slant of a board, as if the two of them were building the hopper right there in the room.",
      LOC_FILM_NOTE,
    ],
    themes: ["Work", "Childhood", "Soap", "Slavery"],
    storyType: ["Historical Memory", "Personal Account"],
    transcript: I_WAS_BIG_ENOUGH_TO_CARRY_WATER,
    source: {
      credit: "Interview with Isom Moseley, Gee’s Bend, Alabama, 1941. Interviewer Robert Sonkin. American Folklife Center, Library of Congress, Voices Remembering Slavery",
      publication: {
        title: "Library of Congress, American Folklife Center (afc1941018_afs05091a)",
        url: "https://www.loc.gov/item/afc1941018_afs05091a/",
      },
      license: LOC_NO_KNOWN,
      changes: LOC_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "i-was-big-enough-to-carry-water",
      "An illustration from I Was Big Enough to Carry Water",
      "A scene from the film I Was Big Enough to Carry Water",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0182",
    slug: "the-language-that-crossed-the-sea",
    title: "The Language That Crossed the Sea",
    storyteller: "Nicholas Piloni",
    storytellerBio:
      "Nicholas Piloni comes from Chipilo, Puebla, a town founded by families from the Veneto in 1882. He was recorded for Wikitongues speaking Chipileño.",
    community: "People of Chipilo",
    place: "Chipilo, Puebla",
    country: "Mexico",
    region: "North America",
    coordinates: [-98.33, 18.98],
    language: { code: "vec", name: "Chipileño (Venetian)", endonym: "Chipileño" },
    duration: 140,
    description:
      "What could connect a river in northern Italy with a sign in a park in Mexico? In Chipileño, Nicholas Piloni tells how families from the Veneto left flooded homes and fields behind and made their way to Chipilo in 1882.",
    storyContext: [
      "What could connect a river in northern Italy with a sign in a park in Mexico? In Chipileño, Nicholas Piloni tells how families from the Veneto left flooded homes and fields behind and made their way to Chipilo in 1882.",
      "Piloni recorded this account while visiting Cambridge, Massachusetts. At the time, he had never been to Mexico. When he tries to explain what it means to speak this language so far from both places, he stops in the middle of a sentence and just says, “Wow!”",
      WIKITONGUES_FILM_NOTE,
    ],
    themes: ["Migration", "Language", "Floods", "Heritage"],
    storyType: ["Historical Memory", "Story of Place"],
    transcript: THE_LANGUAGE_THAT_CROSSED_THE_SEA,
    source: {
      credit: "Spoken by Nicholas Piloni; recorded for Wikitongues. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: Nicholas speaking Chipileño (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Nicholas_speaking_Chipile%C3%B1o.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-language-that-crossed-the-sea",
      "An illustration from The Language That Crossed the Sea",
      "A scene from the film The Language That Crossed the Sea",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0183",
    slug: "fourteen-hours-almost-four-years",
    title: "Fourteen Hours, Almost Four Years",
    storyteller: "Wilfredo Rodríguez’s mother",
    storytellerBio:
      "A Venezuelan woman filmed by her son, Wilfredo Rodríguez, in São Paulo in March 2017, just after she arrived for a holiday.",
    community: "Venezuelan families",
    place: "São Paulo",
    country: "Brazil",
    region: "South America",
    coordinates: [-46.63, -23.55],
    language: { code: "es", name: "Spanish and Portuguese" },
    duration: 104,
    description:
      "A Venezuelan woman tries out a greeting in Portuguese, then confesses that she doesn’t speak it. In March 2017 her son, Wilfredo Rodríguez, filmed her in São Paulo, where she had just arrived for a holiday.",
    storyContext: [
      "A Venezuelan woman tries out a greeting in Portuguese, then confesses that she doesn’t speak it. In March 2017 her son, Wilfredo Rodríguez, filmed her in São Paulo, where she had just arrived for a holiday.",
      "The flight that used to take her straight to Brazil now involved a trip north to Panama. She counts the hours out loud, staying on Venezuelan time. Then she tells us how long it had been since she’d seen the man holding the camera.",
      COMMONS_FILM_NOTE,
    ],
    themes: ["Mothers", "Migration", "Reunion", "Family"],
    storyType: ["Family Story", "Personal Account"],
    transcript: FOURTEEN_HOURS_ALMOST_FOUR_YEARS,
    source: {
      credit: "Wilfredo Rodríguez (Wilfredor), “Testimonio de una venezolana sobre sus primeros días en São Paulo (2017).”",
      publication: {
        title: "Testimonio de una venezolana sobre sus primeros días en São Paulo (2017) (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:Testimonio_de_una_venezolana_sobre_sus_primeros_d%C3%ADas_en_S%C3%A3o_Paulo_%282017%29.webm",
      },
      license: BY_SA_4,
      changes: COMMONS_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "fourteen-hours-almost-four-years",
      "An illustration from Fourteen Hours, Almost Four Years",
      "A scene from the film Fourteen Hours, Almost Four Years",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0184",
    slug: "now-its-my-turn-to-carve",
    title: "Now It’s My Turn to Carve",
    storyteller: "José Carlos Beriche",
    storytellerBio:
      "José Carlos Beriche is a wood carver from Mito in the Junín region of Peru, recorded at the Ruraq Maki fair in Lima.",
    community: "People of Mito",
    place: "Mito, Junín",
    country: "Peru",
    region: "South America",
    coordinates: [-75.33, -11.94],
    language: L.es,
    duration: 141,
    description:
      "A visitor to the Ruraq Maki fair in Lima might have walked right past the wooden figure on José Carlos Beriche’s table. The carver stops to show us a Huacón, one of the masked dancers who take on the role of authorities in his hometown of Mito.",
    storyContext: [
      "A visitor to the Ruraq Maki fair in Lima might have walked right past the wooden figure on José Carlos Beriche’s table. The carver stops to show us a Huacón, one of the masked dancers who take on the role of authorities in his hometown of Mito.",
      "When José speaks about keeping the Huaconada alive, he reaches for a mask of alder wood. His father and grandparents have died, and now it’s his turn. At the end he has an invitation for the students holding the microphone.",
      COMMONS_FILM_NOTE,
    ],
    themes: ["Craft", "Masks", "Dance", "Fathers"],
    storyType: ["Festival & Custom", "Personal Account"],
    transcript: NOW_ITS_MY_TURN_TO_CARVE,
    source: {
      credit: "José Carlos Beriche, interviewed at the Ministerio de Cultura, Lima, on 24 July 2022",
      publication: {
        title: "Entrevista a José Beriche, artesano de escultura en madera, en la Feria Ruraq Maki (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:Entrevista_a_Jos%C3%A9_Beriche%2C_artesano_de_escultura_en_madera%2C_en_la_Feria_Ruraq_Maki.webm",
      },
      license: BY_SA_4,
      changes: COMMONS_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "now-its-my-turn-to-carve",
      "An illustration from Now It’s My Turn to Carve",
      "A scene from the film Now It’s My Turn to Carve",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0185",
    slug: "twelve-days-on-the-roof",
    title: "Twelve Days on the Roof",
    storyteller: "Claudio Peralta",
    storytellerBio:
      "Claudio Peralta lived in Barranquitas, Santa Fe, during the 2003 flood. He spoke to the oral history team Memoria Urgente.",
    community: "People of Santa Fe",
    place: "Barranquitas, Santa Fe",
    country: "Argentina",
    region: "South America",
    coordinates: [-60.73, -31.62],
    language: L.es,
    duration: 120,
    description:
      "The little flag is in the window now. During the 2003 flood in Santa Fe, Claudio Peralta and his neighbors in Barranquitas tied it to a utility pole so that people bringing supplies knew where to stop.",
    storyContext: [
      "The little flag is in the window now. During the 2003 flood in Santa Fe, Claudio Peralta and his neighbors in Barranquitas tied it to a utility pole so that people bringing supplies knew where to stop.",
      "When helicopters flew overhead, the neighbors hung out every flag they had, even the colors of rival football clubs Colón and Unión. They staged a cacerolazo, banging pots to let the people in the air know they were hungry. Claudio still laughs at the friend they chose to make their case.",
      COMMONS_FILM_NOTE,
    ],
    themes: ["Floods", "Neighbours", "Survival", "Community"],
    storyType: ["Historical Memory", "Personal Account"],
    transcript: TWELVE_DAYS_ON_THE_ROOF,
    source: {
      credit: "Claudio Peralta, “Entrevista a Claudio Peralta y su madre de barrio Barranquitas,” part 1",
      publication: {
        title: "Entrevista a Claudio Peralta y su madre de barrio Barranquitas - Memoria Urgente - Archivo Inundación - Parte 01 (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:Entrevista_a_Claudio_Peralta_y_su_madre_de_barrio_Barranquitas_-_Memoria_Urgente_-_Archivo_Inundaci%C3%B3n_-_Parte_01.mp3",
      },
      license: BY_SA_4,
      changes: COMMONS_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "twelve-days-on-the-roof",
      "An illustration from Twelve Days on the Roof",
      "A scene from the film Twelve Days on the Roof",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0186",
    slug: "the-jacket-in-the-cupboard",
    title: "The Jacket in the Cupboard",
    storyteller: "Speaker EN04",
    storytellerBio:
      "A Londoner recorded in 1985 for the Freiburg English Dialect Corpus, remembering his family in Poplar. The archive identifies him only by the code EN04.",
    community: "East Londoners",
    place: "Poplar, East London",
    country: "United Kingdom",
    region: "Europe",
    coordinates: [-0.02, 51.51],
    language: { code: "en", name: "English (London)" },
    duration: 176,
    description:
      "Seven shillings a week paid for three rooms above a London street. Then a crane driver lowered a load of cargo onto a man working in a barge. His wife had two little children and now a husband who needed her help to dress.",
    storyContext: [
      "Seven shillings a week paid for three rooms above a London street. Then a crane driver lowered a load of cargo onto a man working in a barge. His wife had two little children and now a husband who needed her help to dress.",
      "In a 1985 interview, their son remembers the stiff fibre jacket his father wore and the sums his mother had to do. She paid a pound a week to the hospital. When someone asked her how the household managed, her answer was brief.",
      FREIBURG_FILM_NOTE,
    ],
    themes: ["Family", "Work", "Accidents", "Poverty"],
    storyType: ["Family Story", "Historical Memory"],
    transcript: THE_JACKET_IN_THE_CUPBOARD,
    source: {
      credit: "Recorded by the English Dialects Research Group for the Freiburg English Dialect Corpus (University of Freiburg); transcript by Nils N. Schiborr in Multi-CAST English",
      publication: {
        title: "Freiburg English Dialect Corpus",
        url: "https://doi.org/10.48564/unibafd-4nays-jwa80",
      },
      license: PUBLIC_DOMAIN,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-jacket-in-the-cupboard",
      "An illustration from The Jacket in the Cupboard",
      "A scene from the film The Jacket in the Cupboard",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0187",
    slug: "whos-got-what-ive-got",
    title: "Who’s Got What I’ve Got?",
    storyteller: "Speaker CH03",
    storytellerBio:
      "A speaker of Chirag Dargwa from the mountain village of Chirag in Dagestan. The archive identifies the storyteller only by the code CH03.",
    community: "Chirag Dargwa people",
    place: "Chirag, Dagestan",
    country: "Russia",
    region: "Europe",
    coordinates: [47.53, 41.83],
    language: L.chirag,
    duration: 294,
    description:
      "The reed burns up in a baker’s fire. Bisbisaj stamps his feet and demands his reed back, or a measure of grain. The baker has plenty of grain. Can you guess what he’ll demand when he gets to a field where a ploughman has run out of seed?",
    storyContext: [
      "The reed burns up in a baker’s fire. Bisbisaj stamps his feet and demands his reed back, or a measure of grain. The baker has plenty of grain. Can you guess what he’ll demand when he gets to a field where a ploughman has run out of seed?",
      "A listener interrupts the storyteller. Yes, a fairy tale is just what they want. In this recording from 2017, even the end of the story is up for discussion. A mountain, two very familiar yards and a little dance bring the teller back for one last line.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Trade", "Trickery", "Birds", "Cleverness"],
    storyType: ["Folktale"],
    transcript: WHOS_GOT_WHAT_IVE_GOT,
    source: {
      credit: "Recorded and translated by Dmitry Ganenkov and Nils N. Schiborr; Multi-CAST Chirag (2025), University of Bamberg",
      publication: {
        title: "Multi-CAST Chirag",
        url: "https://doi.org/10.48564/unibafd-gryr8-j8p15",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "whos-got-what-ive-got",
      "An illustration from Who’s Got What I’ve Got?",
      "A scene from the film Who’s Got What I’ve Got?",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0188",
    slug: "pears-or-green-apples",
    title: "Pears or Green Apples?",
    storyteller: "Speakers PS10 and PS08",
    storytellerBio:
      "Two speakers of Persian from Iran, retelling a wordless film for the archive. The archive identifies them only by the codes PS10 and PS08.",
    community: "Persian speakers",
    place: "Iran",
    country: "Iran",
    region: "Asia",
    coordinates: [51.39, 35.69],
    language: { code: "fa", name: "Persian", endonym: "فارسی" },
    duration: 205,
    description:
      "A gardener has lost a basket of fruit. Some boys come by, eating as they walk. If you were the gardener, what would you think? And what if someone told you the boys had just done a small kindness?",
    storyContext: [
      "A gardener has lost a basket of fruit. Some boys come by, eating as they walk. If you were the gardener, what would you think? And what if someone told you the boys had just done a small kindness?",
      "In 2015 Shirin Adibifar recorded Persian speakers retelling a silent film used in language research. First PS10 remembers a rooster and a goat. PS08 remembers a donkey whose owner does not even say hello. Then PS10 picks up the thread again. Listen for the moment each woman decides whether to call someone a thief.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Kindness", "Fruit", "Children", "Misunderstanding"],
    storyType: ["Teaching Story"],
    transcript: PEARS_OR_GREEN_APPLES,
    source: {
      credit: "Recorded and translated by Shirin Adibifar; Multi-CAST Persian (2016), University of Bamberg",
      publication: {
        title: "Multi-CAST Persian",
        url: "https://doi.org/10.48564/unibafd-37wvv-n0j98",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "pears-or-green-apples",
      "An illustration from Pears or Green Apples?",
      "A scene from the film Pears or Green Apples?",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0189",
    slug: "a-stone-for-every-crop",
    title: "A Stone for Every Crop",
    storyteller: "Archive speaker NF01",
    storytellerBio:
      "A speaker of Nafsan (South Efate) from Efate in Vanuatu. The archive identifies the storyteller only by the code NF01.",
    community: "South Efate people",
    place: "Efate",
    country: "Vanuatu",
    region: "Oceania",
    coordinates: [168.32, -17.7],
    language: L.erk,
    duration: 114,
    description:
      "The first stone has a name, Lelep. The next two came from the edge of a river on Aneityum. Then the storyteller remembers another kind of stone, one you stand up in a garden at planting time.",
    storyContext: [
      "The first stone has a name, Lelep. The next two came from the edge of a river on Aneityum. Then the storyteller remembers another kind of stone, one you stand up in a garden at planting time.",
      "In this conversation recorded in Nafsan in 1998, a listener asks about the island and the speaker pauses to lift a stone. Listen for the scrape and the effort in his voice. When the yams start to climb, he explains, it’s time to turn the stone over.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Stones", "Gardens", "Planting", "Magic"],
    storyType: ["Festival & Custom", "Sacred Story"],
    transcript: A_STONE_FOR_EVERY_CROP,
    source: {
      credit: "Recorded and translated by Nick Thieberger and Timothy Brickell; Multi-CAST Nafsan (2019), University of Bamberg",
      publication: {
        title: "Multi-CAST Nafsan, text mc_nafsan_lelep (doi:10.48564/unibafd-jq8x6-d8p78)",
        url: "https://doi.org/10.48564/unibafd-jq8x6-d8p78",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "a-stone-for-every-crop",
      "An illustration from A Stone for Every Crop",
      "A scene from the film A Stone for Every Crop",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0190",
    slug: "five-doors-against-fate",
    title: "Five Doors Against Fate",
    storyteller: "Speaker NK01",
    storytellerBio:
      "A speaker of Northern Kurdish (Kurmanji) from the Muş region of eastern Türkiye. The archive identifies the storyteller only by the code NK01.",
    community: "Kurds of Muş",
    place: "Muş",
    country: "Türkiye",
    region: "Asia",
    coordinates: [41.49, 38.74],
    language: L.kmr,
    duration: 194,
    description:
      "The palace must have five doors, one behind the next. The keyhole goes in a wall, away from the door it opens. The well goes inside. Mihemed wants to make sure that even a fly cannot find its way into his house.",
    storyContext: [
      "The palace must have five doors, one behind the next. The keyhole goes in a wall, away from the door it opens. The well goes inside. Mihemed wants to make sure that even a fly cannot find its way into his house.",
      "In the closing episode of this Kurdish tale, Mihemed goes hunting. His wife begins her midday prayer and looks up. The storyteller, who grew up near Muş, recorded this account in Germany in 2000. Listen for the blessing he offers his listeners’ parents and the laugh that follows.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Fate", "Kings", "Fear", "Death"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: FIVE_DOORS_AGAINST_FATE,
    source: {
      credit: "Recorded and translated by Geoffrey Haig, Maria Vollmer and Hanna Thiele; Multi-CAST Northern Kurdish (2019), University of Bamberg",
      publication: {
        title: "Multi-CAST Northern Kurdish, text mc_nkurd_muserz01 (doi:10.48564/unibafd-6sbd4-r0868)",
        url: "https://doi.org/10.48564/unibafd-6sbd4-r0868",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "five-doors-against-fate",
      "An illustration from Five Doors Against Fate",
      "A scene from the film Five Doors Against Fate",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0191",
    slug: "six-of-us",
    title: "Six of Us",
    storyteller: "Sandra",
    storytellerBio:
      "Sandra grew up in Guyana, one of six children raised by their grandparents, and now lives in New York. She was filmed for Wikitongues by Elise Lieberman.",
    community: "Guyanese families",
    place: "Guyana and New York",
    country: "Guyana",
    region: "South America",
    coordinates: [-58.16, 6.8],
    language: { code: "gyn", name: "English and Guyanese Creole", endonym: "Creolese" },
    duration: 69,
    description:
      "Sandra begins with her childhood dream of flying out of Guyana and ends with a memory of the grandparents who raised all six siblings.",
    storyContext: [
      "Sandra begins with her childhood dream of flying out of Guyana and ends with a memory of the grandparents who raised all six siblings.",
      WIKITONGUES_INSERTS_NOTE,
    ],
    themes: ["Childhood", "Grandparents", "Migration", "Dreams"],
    storyType: ["Family Story", "Personal Account"],
    transcript: SIX_OF_US,
    source: {
      credit: "Spoken by Sandra; recorded for Wikitongues by Elise Lieberman. English adapted from the community captions published with the recording",
      publication: {
        title: "WIKITONGUES: Sandra speaking English and Guyanese Creole (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Sandra_speaking_English_and_Guyanese_Creole.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_INSERTS_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "six-of-us",
      "An illustration from Six of Us",
      "A scene from the film Six of Us",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0192",
    slug: "after-the-last-cart",
    title: "After the Last Cart",
    storyteller: "Senful",
    storytellerBio:
      "Senful works the carts in Langkawi, Malaysia, and was recorded for Wikitongues by Kristen Tcherneshoff.",
    community: "Malays of Langkawi",
    place: "Langkawi, Kedah",
    country: "Malaysia",
    region: "Asia",
    coordinates: [99.8, 6.35],
    language: { code: "ms", name: "Malay", endonym: "Bahasa Melayu" },
    duration: 150,
    description:
      "A cart worker in Langkawi walks through the hours of his day, then the shape of his family and the person he still hopes to meet.",
    storyContext: [
      "A cart worker in Langkawi walks through the hours of his day, then the shape of his family and the person he still hopes to meet.",
      WIKITONGUES_INSERTS_NOTE,
    ],
    themes: ["Work", "Family", "Hope", "Everyday Life"],
    storyType: ["Personal Account"],
    transcript: AFTER_THE_LAST_CART,
    source: {
      credit: "Spoken by Senful; recorded for Wikitongues by Kristen Tcherneshoff. English adapted from the community captions published with the recording",
      publication: {
        title: "WIKITONGUES: Senful speaking Malay (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Senful_speaking_Malay.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_INSERTS_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "after-the-last-cart",
      "An illustration from After the Last Cart",
      "A scene from the film After the Last Cart",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0193",
    slug: "a-garden-of-languages",
    title: "A Garden of Languages",
    storyteller: "Sjoukje",
    storytellerBio:
      "Sjoukje speaks West Frisian and was recorded for Wikitongues in Leeuwarden by Guillem Belmar.",
    community: "West Frisians",
    place: "Leeuwarden, Friesland",
    country: "Netherlands",
    region: "Europe",
    coordinates: [5.8, 53.2],
    language: { code: "fy", name: "West Frisian", endonym: "Frysk" },
    duration: 121,
    description:
      "A bookshop in Leeuwarden leads to a garden where visitors can discover languages spoken across the city.",
    storyContext: [
      "A bookshop in Leeuwarden leads to a garden where visitors can discover languages spoken across the city.",
      WIKITONGUES_INSERTS_NOTE,
    ],
    themes: ["Language", "Learning", "Gardens", "Friendship"],
    storyType: ["Personal Account"],
    transcript: A_GARDEN_OF_LANGUAGES,
    source: {
      credit: "Spoken by Sjoukje; recorded for Wikitongues by Guillem Belmar. English adapted from the community captions published with the recording",
      publication: {
        title: "WIKITONGUES: Sjoukje speaking West Frisian (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Sjoukje_speaking_West_Frisian.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_INSERTS_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "a-garden-of-languages",
      "An illustration from A Garden of Languages",
      "A scene from the film A Garden of Languages",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0194",
    slug: "a-little-wild-ground",
    title: "A Little Wild Ground",
    storyteller: "Keith",
    storytellerBio:
      "Keith is from southern Malta and was recorded for Wikitongues by Irena Dahl.",
    community: "Maltese",
    place: "Southern Malta",
    country: "Malta",
    region: "Europe",
    coordinates: [14.53, 35.83],
    language: { code: "mt", name: "Maltese", endonym: "Malti" },
    duration: 56,
    description:
      "Keith leads us from the last wild stretches of southern Malta to the places he would show a visitor.",
    storyContext: [
      "Keith leads us from the last wild stretches of southern Malta to the places he would show a visitor.",
      WIKITONGUES_INSERTS_NOTE,
    ],
    themes: ["Land", "Nature", "Home", "Islands"],
    storyType: ["Story of Place", "Personal Account"],
    transcript: A_LITTLE_WILD_GROUND,
    source: {
      credit: "Spoken by Keith; recorded for Wikitongues by Irena Dahl. English adapted from the community captions published with the recording",
      publication: {
        title: "WIKITONGUES: Keith speaking Maltese (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Keith_speaking_Maltese.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_INSERTS_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "a-little-wild-ground",
      "An illustration from A Little Wild Ground",
      "A scene from the film A Little Wild Ground",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0195",
    slug: "the-year-we-returned",
    title: "The Year We Returned",
    storyteller: "Sanjoy",
    storytellerBio:
      "Sanjoy was born in Kolkata, grew up in Delhi, where his father worked, and came back to Kolkata as a boy. He was recorded for Wikitongues speaking Bengali.",
    community: "Bengali families",
    place: "Kolkata",
    country: "India",
    region: "Asia",
    coordinates: [88.36, 22.57],
    language: { code: "bn", name: "Bengali", endonym: "বাংলা" },
    duration: 147,
    description:
      "Sanjoy was an infant when his family left Kolkata. He remembers coming back in 1976 and the friends who grew up alongside him.",
    storyContext: [
      "Sanjoy was an infant when his family left Kolkata. He remembers coming back in 1976 and the friends who grew up alongside him.",
      WIKITONGUES_INSERTS_NOTE,
    ],
    themes: ["Friendship", "Childhood", "Cities", "Home"],
    storyType: ["Personal Account"],
    transcript: THE_YEAR_WE_RETURNED,
    source: {
      credit: "Spoken by Sanjoy; recorded for Wikitongues. English adapted from the community captions published with the recording",
      publication: {
        title: "WIKITONGUES: Sanjoy speaking Bengali (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Sanjoy_speaking_Bengali.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_INSERTS_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-year-we-returned",
      "An illustration from The Year We Returned",
      "A scene from the film The Year We Returned",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0196",
    slug: "from-the-terai-to-the-peaks",
    title: "From the Terai to the Peaks",
    storyteller: "Safal Aryal",
    storytellerBio:
      "Safal Aryal is from Nepal and recorded himself for Wikitongues.",
    community: "Nepalis",
    place: "Nepal",
    country: "Nepal",
    region: "Asia",
    coordinates: [85.32, 27.72],
    language: { code: "ne", name: "Nepali", endonym: "नेपाली" },
    duration: 86,
    description:
      "Safal begins with the many languages of Nepal and ends with a challenge to picture a greener country.",
    storyContext: [
      "Safal begins with the many languages of Nepal and ends with a challenge to picture a greener country.",
      WIKITONGUES_INSERTS_NOTE,
    ],
    themes: ["Language", "Mountains", "Nature", "Country"],
    storyType: ["Story of Place", "Personal Account"],
    transcript: FROM_THE_TERAI_TO_THE_PEAKS,
    source: {
      credit: "Spoken by Safal Aryal; recorded for Wikitongues (self-recorded). English adapted from the community captions published with the recording",
      publication: {
        title: "WIKITONGUES: Safal speaking Nepali (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:Wikitongues-_Safal_speaking_Nepali.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_INSERTS_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "from-the-terai-to-the-peaks",
      "An illustration from From the Terai to the Peaks",
      "A scene from the film From the Terai to the Peaks",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0197",
    slug: "two-languages-at-home",
    title: "Two Languages at Home",
    storyteller: "Clara",
    storytellerBio:
      "Clara grew up hearing French and Spanish at home and was recorded for Wikitongues in Neuchâtel, Switzerland.",
    community: "Bilingual families",
    place: "Neuchâtel",
    country: "Switzerland",
    region: "Europe",
    coordinates: [6.93, 46.99],
    language: { code: "fr", name: "French", endonym: "Français" },
    duration: 61,
    description:
      "Clara grew up hearing French and Spanish together at home. From Neuchâtel she describes what it feels like to belong to both.",
    storyContext: [
      "Clara grew up hearing French and Spanish together at home. From Neuchâtel she describes what it feels like to belong to both.",
      WIKITONGUES_INSERTS_NOTE,
    ],
    themes: ["Bilingualism", "Family", "Home", "Belonging"],
    storyType: ["Personal Account"],
    transcript: TWO_LANGUAGES_AT_HOME,
    source: {
      credit: "Spoken by Clara; recorded for Wikitongues. English adapted from the community captions published with the recording",
      publication: {
        title: "WIKITONGUES: Clara speaking French (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Clara_speaking_French.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_INSERTS_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "two-languages-at-home",
      "An illustration from Two Languages at Home",
      "A scene from the film Two Languages at Home",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0198",
    slug: "the-sound-of-tizi-ouzou",
    title: "The Sound of Tizi Ouzou",
    storyteller: "Ghilès Melahnouche",
    storytellerBio:
      "Ghilès Melahnouche lives near Tizi Ouzou in the Kabylie region of northern Algeria and was recorded for Wikitongues.",
    community: "Kabyle (Amazigh) people",
    place: "Tizi Ouzou, Kabylie",
    country: "Algeria",
    region: "Africa",
    coordinates: [4.05, 36.71],
    language: { code: "kab", name: "Kabyle", endonym: "Taqbaylit" },
    duration: 110,
    description:
      "Ghilès starts with his home near Tizi Ouzou and introduces Kabyle and other Berber languages spoken across North Africa.",
    storyContext: [
      "Ghilès starts with his home near Tizi Ouzou and introduces Kabyle and other Berber languages spoken across North Africa.",
      WIKITONGUES_INSERTS_NOTE,
    ],
    themes: ["Language", "Kinship", "Deserts", "Identity"],
    storyType: ["Personal Account"],
    transcript: THE_SOUND_OF_TIZI_OUZOU,
    source: {
      credit: "Spoken by Ghilès Melahnouche; recorded for Wikitongues (self-recorded). English adapted from the community captions published with the recording",
      publication: {
        title: "WIKITONGUES: Ghiles speaking Kabyle (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Ghiles_speaking_Kabyle.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_INSERTS_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-sound-of-tizi-ouzou",
      "An illustration from The Sound of Tizi Ouzou",
      "A scene from the film The Sound of Tizi Ouzou",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0199",
    slug: "where-is-pristina",
    title: "Where Is Pristina",
    storyteller: "Orsi (Orsolya)",
    storytellerBio:
      "Orsi is a Hungarian who moved to Pristina, Kosovo, for an internship at twenty-three. She was recorded for Wikitongues.",
    community: "Hungarians abroad",
    place: "Pristina",
    country: "Kosovo",
    region: "Europe",
    coordinates: [21.17, 42.66],
    language: { code: "hu", name: "Hungarian", endonym: "Magyar" },
    duration: 116,
    description:
      "When Orsi tells people where she lives, they worry about her. She hopes to stay long enough for them to see the city through her eyes.",
    storyContext: [
      "When Orsi tells people where she lives, they worry about her. She hopes to stay long enough for them to see the city through her eyes.",
      WIKITONGUES_INSERTS_NOTE,
    ],
    themes: ["Cities", "Home", "Belonging", "Travel"],
    storyType: ["Personal Account"],
    transcript: WHERE_IS_PRISTINA,
    source: {
      credit: "Spoken by Orsi (Orsolya); recorded for Wikitongues. English adapted from the community captions published with the recording",
      publication: {
        title: "WIKITONGUES: Orsolya speaking Hungarian (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Orsolya_speaking_Hungarian.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_INSERTS_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "where-is-pristina",
      "An illustration from Where Is Pristina",
      "A scene from the film Where Is Pristina",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0200",
    slug: "john-and-yanni",
    title: "John and Yanni",
    storyteller: "John Kazaklis",
    storytellerBio:
      "John Kazaklis grew up near Washington, D.C., with a Bolivian mother and a Greek family history. He was recorded for Wikitongues speaking English, Spanish and Greek.",
    community: "A Bolivian and Greek American family",
    place: "Washington, D.C., Totora and Greece",
    country: "United States",
    region: "North America",
    coordinates: [-77.04, 38.9],
    language: { code: "mul", name: "English, Spanish and Greek" },
    duration: 159,
    description:
      "One speaker introduces himself three ways. His family story moves from Washington to relatives in Bolivia and grandparents displaced from Thrace.",
    storyContext: [
      "One speaker introduces himself three ways. His family story moves from Washington to relatives in Bolivia and grandparents displaced from Thrace.",
      WIKITONGUES_INSERTS_NOTE,
    ],
    themes: ["Family", "Heritage", "Multilingualism", "Migration"],
    storyType: ["Family Story", "Personal Account"],
    transcript: JOHN_AND_YANNI,
    source: {
      credit: "Spoken by John Kazaklis; recorded for Wikitongues (self-recorded). English adapted from the community captions published with the recording",
      publication: {
        title: "WIKITONGUES: John speaking English, Spanish, and Greek (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_John_speaking_English%2C_Spanish%2C_and_Greek.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_INSERTS_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "john-and-yanni",
      "An illustration from John and Yanni",
      "A scene from the film John and Yanni",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0201",
    slug: "where-the-road-opens",
    title: "Where the Road Opens",
    storyteller: "Khulan",
    storytellerBio:
      "Khulan is from Mongolia and was recorded for Wikitongues while staying with a Japanese family to learn Japanese.",
    community: "Mongolians",
    place: "Mongolian countryside",
    country: "Mongolia",
    region: "Asia",
    coordinates: [106.9, 47.9],
    language: { code: "mn", name: "Mongolian", endonym: "Монгол хэл" },
    duration: 82,
    description:
      "During a homestay in Japan, Khulan thinks about the countryside she explores back in Mongolia and the histories attached to particular places.",
    storyContext: [
      "During a homestay in Japan, Khulan thinks about the countryside she explores back in Mongolia and the histories attached to particular places.",
      WIKITONGUES_INSERTS_NOTE,
    ],
    themes: ["Land", "Travel", "History", "Home"],
    storyType: ["Story of Place", "Personal Account"],
    transcript: WHERE_THE_ROAD_OPENS,
    source: {
      credit: "Spoken by Khulan; recorded for Wikitongues. English adapted from the community captions published with the recording",
      publication: {
        title: "WIKITONGUES: Khulan speaking Mongolian (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Khulan_speaking_Mongolian.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_INSERTS_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "where-the-road-opens",
      "An illustration from Where the Road Opens",
      "A scene from the film Where the Road Opens",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0202",
    slug: "how-to-say-enough",
    title: "How to Say Enough",
    storyteller: "Nawal",
    storytellerBio:
      "Nawal teaches Arabic, both Modern Standard and Moroccan Darija, to visitors from around the world. She spoke to Kristen Tcherneshoff for Wikitongues in 2017.",
    community: "Moroccan Arabic speakers",
    place: "Morocco",
    country: "Morocco",
    region: "Africa",
    coordinates: [-6.84, 34.02],
    language: L.ary,
    duration: 209,
    description:
      "A teacher takes Moroccan Arabic out of the classroom. She shows how one expression changes the warmth of a thank-you and another ends a conversation.",
    storyContext: [
      "A teacher takes Moroccan Arabic out of the classroom. She shows how one expression changes the warmth of a thank-you and another ends a conversation.",
      WIKITONGUES_INSERTS_NOTE,
    ],
    themes: ["Language", "Teaching", "Humour", "Everyday Life"],
    storyType: ["Personal Account"],
    transcript: HOW_TO_SAY_ENOUGH,
    source: {
      credit: "Spoken by Nawal; recorded for Wikitongues by Kristen Tcherneshoff. English adapted from the community captions published with the recording",
      publication: {
        title: "WIKITONGUES: Nawal speaking Moroccan Arabic (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Nawal_speaking_Moroccan_Arabic.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_INSERTS_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "how-to-say-enough",
      "An illustration from How to Say Enough",
      "A scene from the film How to Say Enough",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0203",
    slug: "our-first-words",
    title: "Our First Words",
    storyteller: "David",
    storytellerBio:
      "David is a software engineer in Texas who grew up speaking Syrian Arabic with his brother. He was recorded for Wikitongues by Tushar Rakheja.",
    community: "Syrian families",
    place: "Texas",
    country: "Syria",
    region: "Asia",
    coordinates: [36.29, 33.51],
    language: { code: "apc", name: "Syrian Arabic", endonym: "عربي شامي" },
    duration: 68,
    description:
      "A young software engineer in Texas reflects on the language he first spoke and still shares with his brother.",
    storyContext: [
      "A young software engineer in Texas reflects on the language he first spoke and still shares with his brother.",
      WIKITONGUES_INSERTS_NOTE,
    ],
    themes: ["Language", "Brothers", "Migration", "Home"],
    storyType: ["Personal Account"],
    transcript: OUR_FIRST_WORDS,
    source: {
      credit: "Spoken by David; recorded for Wikitongues by Tushar Rakheja. English adapted from the community captions published with the recording",
      publication: {
        title: "WIKITONGUES: David speaking Syrian Arabic (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_David_speaking_Syrian_Arabic.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_INSERTS_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "our-first-words",
      "An illustration from Our First Words",
      "A scene from the film Our First Words",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0204",
    slug: "a-street-i-understand",
    title: "A Street I Understand",
    storyteller: "Marta",
    storytellerBio:
      "Marta comes from Supraśl in northeastern Poland and was recorded for Wikitongues in Kaunas, Lithuania.",
    community: "Poles",
    place: "Supraśl",
    country: "Poland",
    region: "Europe",
    coordinates: [23.34, 53.21],
    language: { code: "pl", name: "Polish", endonym: "Polski" },
    duration: 167,
    description:
      "Marta describes what home means after years abroad. A familiar dinner matters, and so does being able to understand a stranger passing on the street.",
    storyContext: [
      "Marta describes what home means after years abroad. A familiar dinner matters, and so does being able to understand a stranger passing on the street.",
      WIKITONGUES_INSERTS_NOTE,
    ],
    themes: ["Home", "Belonging", "Towns", "Travel"],
    storyType: ["Personal Account"],
    transcript: A_STREET_I_UNDERSTAND,
    source: {
      credit: "Spoken by Marta; recorded for Wikitongues. English adapted from the community captions published with the recording",
      publication: {
        title: "WIKITONGUES: Marta Speaking Polish (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Marta_Speaking_Polish.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_INSERTS_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "a-street-i-understand",
      "An illustration from A Street I Understand",
      "A scene from the film A Street I Understand",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0205",
    slug: "beyond-bali",
    title: "Beyond Bali",
    storyteller: "Nila",
    storytellerBio:
      "Nila lives in Jakarta and was recorded for Wikitongues speaking Indonesian.",
    community: "Indonesians",
    place: "Jakarta",
    country: "Indonesia",
    region: "Asia",
    coordinates: [106.85, -6.21],
    language: { code: "id", name: "Indonesian", endonym: "Bahasa Indonesia" },
    duration: 140,
    description:
      "Nila starts in Jakarta traffic, travels in memory to forests and islands, and asks visitors to look beyond Bali.",
    storyContext: [
      "Nila starts in Jakarta traffic, travels in memory to forests and islands, and asks visitors to look beyond Bali.",
      WIKITONGUES_INSERTS_NOTE,
    ],
    themes: ["Islands", "Forests", "Travel", "Cities"],
    storyType: ["Story of Place", "Personal Account"],
    transcript: BEYOND_BALI,
    source: {
      credit: "Spoken by Nila; recorded for Wikitongues. English adapted from the community captions published with the recording",
      publication: {
        title: "WIKITONGUES: Nila speaking Indonesian (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Nila_speaking_Indonesian.webm",
      },
      license: BY_3,
      changes: WIKITONGUES_INSERTS_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "beyond-bali",
      "An illustration from Beyond Bali",
      "A scene from the film Beyond Bali",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0206",
    slug: "sundanese-on-the-page",
    title: "Sundanese on the Page",
    storyteller: "Yusuf Hidayat",
    storytellerBio:
      "Yusuf Hidayat is a Sundanese speaker from West Java and recorded himself for Wikitongues.",
    community: "Sundanese people",
    place: "West Java",
    country: "Indonesia",
    region: "Asia",
    coordinates: [107.6, -6.9],
    language: { code: "su", name: "Sundanese", endonym: "Basa Sunda" },
    duration: 185,
    description:
      "Yusuf traces regional differences in Sundanese, the history of its script and a shift in the language children learn first.",
    storyContext: [
      "Yusuf traces regional differences in Sundanese, the history of its script and a shift in the language children learn first.",
      WIKITONGUES_INSERTS_NOTE,
    ],
    themes: ["Language", "Writing", "Children", "Change"],
    storyType: ["Historical Memory", "Personal Account"],
    transcript: SUNDANESE_ON_THE_PAGE,
    source: {
      credit: "Spoken by Yusuf Hidayat; recorded for Wikitongues (self-recorded). English adapted from the community captions published with the recording",
      publication: {
        title: "WIKITONGUES: Yusuf speaking Sundanese (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Yusuf_speaking_Sundanese.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_INSERTS_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "sundanese-on-the-page",
      "An illustration from Sundanese on the Page",
      "A scene from the film Sundanese on the Page",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0207",
    slug: "call-me-james",
    title: "Call Me James",
    storyteller: "James Habitan",
    storytellerBio:
      "James Habitan is a video editor from Metro Manila and recorded himself for Wikitongues in Filipino, English and Spanish.",
    community: "Filipinos",
    place: "Metro Manila",
    country: "Philippines",
    region: "Asia",
    coordinates: [121.0, 14.6],
    language: { code: "fil", name: "Filipino, English and Spanish", endonym: "Filipino" },
    duration: 154,
    description:
      "A video editor from Metro Manila tells his own story three times. Listen for the small changes when he switches languages.",
    storyContext: [
      "A video editor from Metro Manila tells his own story three times. Listen for the small changes when he switches languages.",
      WIKITONGUES_INSERTS_NOTE,
    ],
    themes: ["Identity", "Multilingualism", "Work", "Family"],
    storyType: ["Personal Account"],
    transcript: CALL_ME_JAMES,
    source: {
      credit: "Spoken by James Habitan; recorded for Wikitongues (self-recorded). English adapted from the community captions published with the recording",
      publication: {
        title: "WIKITONGUES: James speaking Filipino, English, and Spanish (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_James_speaking_Filipino%2C_English%2C_and_Spanish.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_INSERTS_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "call-me-james",
      "An illustration from Call Me James",
      "A scene from the film Call Me James",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0208",
    slug: "the-letters-of-balti",
    title: "The Letters of Balti",
    storyteller: "Rizwan Hussain",
    storytellerBio:
      "Rizwan Hussain is from Baltistan in northern Pakistan and was recorded for Wikitongues speaking Balti.",
    community: "Balti people",
    place: "Gilgit-Baltistan",
    country: "Pakistan",
    region: "Asia",
    coordinates: [75.63, 35.3],
    language: { code: "bft", name: "Balti", endonym: "སྦལ་ཏི" },
    duration: 175,
    description:
      "Rizwan tells a history of Baltistan through the scripts people have used to write Balti and the script some hope to revive.",
    storyContext: [
      "Rizwan tells a history of Baltistan through the scripts people have used to write Balti and the script some hope to revive.",
      WIKITONGUES_INSERTS_NOTE,
    ],
    themes: ["Language", "Writing", "Mountains", "History"],
    storyType: ["Historical Memory", "Personal Account"],
    transcript: THE_LETTERS_OF_BALTI,
    source: {
      credit: "Spoken by Rizwan Hussain; recorded for Wikitongues (self-recorded). English adapted from the community captions published with the recording",
      publication: {
        title: "WIKITONGUES: Rizwan speaking Balti (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Rizwan_speaking_Balti.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_INSERTS_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-letters-of-balti",
      "An illustration from The Letters of Balti",
      "A scene from the film The Letters of Balti",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0209",
    slug: "the-scent-of-a-festival",
    title: "The Scent of a Festival",
    storyteller: "Huang Chaofen and Wang Changjiu",
    storytellerBio:
      "Huang Chaofen and Wang Changjiu are a couple from Guiyang, in Guizhou Province, recorded together for Wikitongues remembering the festivals of their childhood.",
    community: "People of Guiyang",
    place: "Guiyang, Guizhou",
    country: "China",
    region: "Asia",
    coordinates: [106.63, 26.65],
    language: { code: "cmn", name: "Guiyang dialect (Southwestern Mandarin)", endonym: "贵阳话" },
    duration: 314,
    description:
      "A couple remember a childhood festival hike, a scraped foot and the scent of embroidered sachets. The two have different ideas about where those customs live on.",
    storyContext: [
      "A couple remember a childhood festival hike, a scraped foot and the scent of embroidered sachets. The two have different ideas about where those customs live on.",
      WIKITONGUES_INSERTS_NOTE,
    ],
    themes: ["Festivals", "Childhood", "Food", "Mothers"],
    storyType: ["Festival & Custom", "Personal Account"],
    transcript: THE_SCENT_OF_A_FESTIVAL,
    source: {
      credit: "Spoken by Huang Chaofen and Wang Changjiu; recorded for Wikitongues by Brian Zhao. English adapted from the community captions published with the recording",
      publication: {
        title: "WIKITONGUES: Changjiu and Chaofen speaking Guiyangese (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Changjiu_and_Chaofen_speaking_Guiyangese.webm",
      },
      license: BY_SA_4,
      changes: WIKITONGUES_INSERTS_CHANGES,
    },
    publicationDate: "2026-12-29",
    ...images(
      "the-scent-of-a-festival",
      "An illustration from The Scent of a Festival",
      "A scene from the film The Scent of a Festival",
    ),
  },
  {
    ...WITSI,
    id: "lore-0210",
    slug: "when-day-embraced-night",
    title: "When Day Embraced Night",
    storyteller: "Hilario Chi Canul",
    storytellerBio:
      "Hilario Chi Canul is a Maya writer from the Yucatán Peninsula who wrote down this oral tradition, made its Spanish translation and reads it here in Maaya t’aan for Witsi.",
    community: "Yucatec Maya people",
    place: "Yucatán Peninsula",
    country: "Mexico",
    region: "North America",
    coordinates: [-88.9, 20.7],
    language: { code: "yua", name: "Yucatec Maya", endonym: "Maaya t’aan" },
    duration: 122,
    description:
      "A darkening reflection in a pail sends the children racing to make noise and overturn chairs. The storyteller offers a second way to see the eclipse.",
    storyContext: [
      "A darkening reflection in a pail sends the children racing to make noise and overturn chairs. The storyteller offers a second way to see the eclipse.",
      "Listen for the noise of the eclipse, from tins and gourds to a shotgun, and then for the gentle turn at the end, when the storyteller asks us to see the dark sky as an embrace.",
      C14_WITSI_NOTE,
    ],
    themes: ["Eclipse", "Sun and Moon", "Children", "Home", "Beliefs"],
    storyType: ["Folktale", "Customs and Knowledge"],
    transcript: WHEN_DAY_EMBRACED_NIGHT,
    source: {
      credit: "Written and read in Maaya t’aan by Hilario Chi Canul, who also made the Spanish translation; Witsi, 2024",
      publication: {
        title: "Witsi, Chi’ibal Uj (El eclipse), yua/0006",
        url: "https://witsi.net/stories/yua/0006/",
      },
      license: BY_4,
      changes: C14_WITSI_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "when-day-embraced-night",
      "An illustration from When Day Embraced Night",
      "A scene from the film When Day Embraced Night",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0211",
    slug: "tea-in-the-stable",
    title: "Tea in the Stable",
    storyteller: "Carolin Wunderlich",
    storytellerBio:
      "Carolin Wunderlich grew up in a village in the Sechsämterland of northern Bavaria, near the Czech border, and was studying in a nearby city when Wikitongues recorded this conversation in 2018.",
    community: "Bavarian speakers",
    place: "Sechsämterland, Bavaria",
    country: "Germany",
    region: "Europe",
    coordinates: [12.0, 50.05],
    language: { code: "bar", name: "Bavarian", endonym: "Boarisch" },
    duration: 132,
    description:
      "Carolin and a friend had a horse too old to ride. What they did with him on cold autumn afternoons still shapes the home she hopes to make.",
    storyContext: [
      "Carolin and a friend had a horse too old to ride. What they did with him on cold autumn afternoons still shapes the home she hopes to make.",
      "Carolin talks about skiing through the forest, the thinner snow of the last winter and the dream of one day living on a farm with sheep, horses, a cat and, whatever Mum says, a dog.",
      C14_WIKITONGUES_NOTE,
    ],
    themes: ["Home", "Animals", "Winter", "Friendship", "Village Life"],
    storyType: ["Story of Place", "Personal Account"],
    transcript: TEA_IN_THE_STABLE,
    source: {
      credit: "Spoken by Carolin Wunderlich; recorded for Wikitongues, 23 November 2018. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: Carolin speaking Bavarian (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Carolin_speaking_Bavarian.webm",
      },
      license: BY_SA_4,
      changes: C14_WIKITONGUES_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "tea-in-the-stable",
      "An illustration from Tea in the Stable",
      "A scene from the film Tea in the Stable",
    ),
  },
  {
    ...LOC_INTERVIEW,
    id: "lore-0212",
    slug: "and-they-left-me",
    title: "And They Left Me",
    storyteller: "Alice Gaston",
    storytellerBio:
      "Alice Gaston was born into slavery in Alabama. These memories were recorded by Robert Sonkin at Gee’s Bend in 1941 for the Library of Congress.",
    community: "African American community of Gee’s Bend",
    place: "Gee’s Bend, Alabama",
    country: "United States",
    region: "North America",
    coordinates: [-87.27, 32.18],
    language: L.en,
    duration: 88,
    description:
      "In a 1941 recording, Alice Gaston remembers the day Union soldiers came through. Her father left with three of her siblings. She remained behind with a secret to keep.",
    storyContext: [
      "In a 1941 recording, Alice Gaston remembers the day Union soldiers came through. Her father left with three of her siblings. She remained behind with a secret to keep.",
      "The account is short and keeps returning to the same few facts: who was taken, who was left behind, and what the children were told not to say. It is on the B side of the same disc as Isom Moseley’s recording.",
      C14_LOC_NOTE,
    ],
    themes: ["Slavery", "Civil War", "Family", "Separation", "Memory"],
    storyType: ["Historical Memory", "Personal Account"],
    transcript: AND_THEY_LEFT_ME,
    source: {
      credit: "Alice Gaston, Gee’s Bend, Alabama, 1941. Recorded by Robert Sonkin; Robert Sonkin Alabama and New Jersey collection (AFC 1941/018), American Folklife Center, Library of Congress",
      publication: {
        title: "Library of Congress, American Folklife Center (afc1941018_afs05091b)",
        url: "https://www.loc.gov/item/afc1941018_afs05091b/",
      },
      license: LOC_NO_KNOWN,
      changes: C14_LOC_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "and-they-left-me",
      "An illustration from And They Left Me",
      "A scene from the film And They Left Me",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0213",
    slug: "the-borrowed-skirt",
    title: "The Borrowed Skirt",
    storyteller: "Alice Abia",
    storytellerBio:
      "Alice Abia is from Rouku, a village in the Western Province of Papua New Guinea. This story from Wando was told in Komnzo to the linguist Christian Döhler in 2013.",
    community: "Komnzo speakers of Rouku",
    place: "Rouku, Western Province",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [141.6, -8.7],
    language: L.tci,
    duration: 201,
    description:
      "Brolga dives while Cassowary counts. When she surfaces, her friend has taken her grass skirt. Their chase explains why one bird keeps to open water and the other hides in the forest.",
    storyContext: [
      "Brolga dives while Cassowary counts. When she surfaces, her friend has taken her grass skirt. Their chase explains why one bird keeps to open water and the other hides in the forest.",
      "The chase runs past real places around Rouku, from Warbo Ŋari to the old village of Krbu and on to Yarnzth. The telling ends by giving the story back to the ancestors: the brolga has it now.",
      C14_KOMNZO_NOTE,
    ],
    themes: ["Birds", "Friendship", "Trickery", "Origins", "Rivers"],
    storyType: ["Animal Tale", "Origin Story"],
    transcript: THE_BORROWED_SKIRT,
    source: {
      credit: "Told by Alice Abia; recorded and translated by Christian Döhler, 23 September 2013",
      publication: {
        title: "Komnzo text corpus (2024), recording tci20130923a-01 (doi:10.5281/zenodo.5653678)",
        url: "https://doi.org/10.5281/zenodo.5653678",
      },
      license: BY_NC_4,
      changes: C14_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-borrowed-skirt",
      "An illustration from The Borrowed Skirt",
      "A scene from the film The Borrowed Skirt",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0214",
    slug: "recife-at-the-table",
    title: "Recife at the Table",
    storyteller: "Maria Clara",
    storytellerBio:
      "Maria Clara grew up in Recife and moved to São Paulo, and was interviewed in 2021 for O Hoje, a student project of the Faculdade Cásper Líbero.",
    community: "Brazilians from Recife",
    place: "Recife and São Paulo",
    country: "Brazil",
    region: "South America",
    coordinates: [-34.88, -8.05],
    language: L.pt,
    duration: 130,
    description:
      "What did Maria Clara bring with her when she moved south? Around the family table, one familiar dish takes everyone straight back to Grandma’s house and the beach in Recife.",
    storyContext: [
      "What did Maria Clara bring with her when she moved south? Around the family table, one familiar dish takes everyone straight back to Grandma’s house and the beach in Recife.",
      "The interview ends with the most important question, whether Maria Clara is happy in the new life, and the answer comes without hesitation.",
      C14_CASPER_NOTE,
    ],
    themes: ["Food", "Family", "Migration", "Home", "Memory"],
    storyType: ["Family Story", "Personal Account"],
    transcript: RECIFE_AT_THE_TABLE,
    source: {
      credit: "Maria Clara interviewed for O Hoje; recording by Bmdmrocha, 25 May 2021, Projeto Commons da Faculdade Cásper Líbero",
      publication: {
        title: "O Hoje (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:O_Hoje.ogg",
      },
      license: BY_SA_4,
      changes: C14_CASPER_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "recife-at-the-table",
      "An illustration from Recife at the Table",
      "A scene from the film Recife at the Table",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0215",
    slug: "the-years-the-dog-gave-us",
    title: "The Years the Dog Gave Us",
    storyteller: "Latami Dashilame",
    storytellerBio:
      "Latami Dashilame is a Na storyteller from Yongning in Yunnan, China. The linguist Alexis Michaud recorded this telling in 2011.",
    community: "Na (Mosuo) people",
    place: "Yongning, Yunnan",
    country: "China",
    region: "Asia",
    coordinates: [100.68, 27.8],
    language: { code: "nru", name: "Yongning Na", endonym: "Na" },
    duration: 170,
    description:
      "A dog agrees to exchange lifespans with a human. On New Year’s Eve, a full bowl recalls what the dog gave up.",
    storyContext: [
      "A dog agrees to exchange lifespans with a human. On New Year’s Eve, a full bowl recalls what the dog gave up.",
      "The story explains a custom still kept at Na New Year: the ancestors are fed first, then the dogs, and only then the family. It also explains why Na children come of age at thirteen.",
      C14_PANGLOSS_NOTE,
    ],
    themes: ["Dogs", "Lifespan", "New Year", "Ancestors", "Origins"],
    storyType: ["Folktale", "Origin Story"],
    transcript: THE_YEARS_THE_DOG_GAVE_US,
    source: {
      credit: "Told by Latami Dashilame; recorded by Alexis Michaud, 6 September 2011; Pangloss Collection, CNRS-LACITO",
      publication: {
        title: "Pangloss Collection, Yongning Na corpus (Dog)",
        url: "https://huggingface.co/datasets/Lacito/pangloss/tree/main/yong1288",
      },
      license: BY_NC_SA_4,
      changes: C14_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-years-the-dog-gave-us",
      "An illustration from The Years the Dog Gave Us",
      "A scene from the film The Years the Dog Gave Us",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0216",
    slug: "the-third-tree",
    title: "The Third Tree",
    storyteller: "Archive speaker SD02",
    storytellerBio:
      "A speaker of Sanzhi Dargwa from Daghestan, in the Russian Caucasus, recorded in 2013. The archive identifies the storyteller only by the code SD02.",
    community: "Sanzhi Dargwa speakers",
    place: "Daghestan",
    country: "Russia",
    region: "Europe",
    coordinates: [47.7, 42.15],
    language: L.dar,
    duration: 362,
    description:
      "The empty village should have been a warning. It takes a mouse to convince the traveller to run, and three trees to give the dogs time to hear him whistle.",
    storyContext: [
      "The empty village should have been a warning. It takes a mouse to convince the traveller to run, and three trees to give the dogs time to hear him whistle.",
      "SD02, who also told The Shepherd and Bazhuk, builds the escape around three trees and a whistle that has to reach the dogs in time.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Monsters", "Siblings", "Escape", "Dogs", "Warnings"],
    storyType: ["Folktale", "Wonder Tale"],
    transcript: THE_THIRD_TREE,
    source: {
      credit: "Recorded by Diana Forker and Nils Norman Schiborr, 2013; Multi-CAST Sanzhi Dargwa (2019), University of Bamberg",
      publication: {
        title: "Multi-CAST Sanzhi Dargwa, text mc_sanzhi_dragon (doi:10.48564/unibafd-fahwc-1ha62)",
        url: "https://doi.org/10.48564/unibafd-fahwc-1ha62",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-third-tree",
      "An illustration from The Third Tree",
      "A scene from the film The Third Tree",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0217",
    slug: "light-as-a-feather",
    title: "Light as a Feather",
    storyteller: "Motta",
    storytellerBio:
      "Motta was a Limbu storyteller from Libang in eastern Nepal, recorded by Martine Mazaudon and Boyd Michailovsky in 1977.",
    community: "Limbu (Yakthung) people",
    place: "Libang, Tamur Valley",
    country: "Nepal",
    region: "Asia",
    coordinates: [87.67, 27.35],
    language: { code: "lif", name: "Limbu", endonym: "Yakthung pan" },
    duration: 126,
    description:
      "Two men try everything to move a tree wedged between rocks. One look at the older man standing behind them explains why they tell this story on themselves.",
    storyContext: [
      "Two men try everything to move a tree wedged between rocks. One look at the older man standing behind them explains why they tell this story on themselves.",
      "It is a story Motta tells on Motta and a friend, Sakcyong. The last line says it all: back to work, not a word.",
      C14_PANGLOSS_NOTE,
    ],
    themes: ["Work", "Family", "Strength", "Humour", "Forests"],
    storyType: ["Personal Account", "Anecdote"],
    transcript: LIGHT_AS_A_FEATHER,
    source: {
      credit: "Told by Motta, Libang, July 1977; recorded by Martine Mazaudon and Boyd Michailovsky; Pangloss Collection, CNRS-LACITO",
      publication: {
        title: "Pangloss Collection, Limbu: Father-in-law (crdo-LIF_NUPPA)",
        url: "https://hdl.handle.net/10670/1.kkrrz6",
      },
      license: NC_ONLY,
      changes: C14_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "light-as-a-feather",
      "An illustration from Light as a Feather",
      "A scene from the film Light as a Feather",
    ),
  },
  {
    ...WITSI,
    id: "lore-0218",
    slug: "when-dogs-could-speak",
    title: "When Dogs Could Speak",
    storyteller: "Ángela Pérez López",
    storytellerBio:
      "Ángela Pérez López is a Tsotsil writer from Chiapas, Mexico, who wrote down this oral tradition, made its Spanish translation and reads it here in Tsotsil for Witsi.",
    community: "Tsotsil Maya people",
    place: "Chiapas highlands",
    country: "Mexico",
    region: "North America",
    coordinates: [-92.64, 16.74],
    language: { code: "tzo", name: "Tsotsil", endonym: "Bats’i k’op" },
    duration: 244,
    description:
      "A widower and his dog come home together each evening to a swept floor and fresh tortillas. He tries to find out who has been looking after him.",
    storyContext: [
      "A widower and his dog come home together each evening to a swept floor and fresh tortillas. He tries to find out who has been looking after him.",
      "The elders tell it to explain why dogs no longer talk. The answer lies in what the man does once he finds out who has been looking after him.",
      C14_WITSI_NOTE,
    ],
    themes: ["Dogs", "Loss", "Loyalty", "Home", "Origins"],
    storyType: ["Folktale", "Origin Story"],
    transcript: WHEN_DOGS_COULD_SPEAK,
    source: {
      credit: "Written and read in Tsotsil by Ángela Pérez López, who also made the Spanish translation; Witsi, 2024",
      publication: {
        title: "Witsi, Li ts’i’e chk’opoj to’ox la (Cuando el perro hablaba), tzo/0018",
        url: "https://witsi.net/stories/tzo/0018/",
      },
      license: BY_4,
      changes: C14_WITSI_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "when-dogs-could-speak",
      "An illustration from When Dogs Could Speak",
      "A scene from the film When Dogs Could Speak",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0219",
    slug: "once-around-the-block",
    title: "Once Around the Block",
    storyteller: "Silvia Lefèvre",
    storytellerBio:
      "Silvia Lefèvre spent early childhood in Vienna in the years after the Second World War. This memory was told in Portuguese to Julia Dias in 2021 for a student project of the Faculdade Cásper Líbero.",
    community: "Viennese families",
    place: "Vienna",
    country: "Austria",
    region: "Europe",
    coordinates: [16.37, 48.21],
    language: L.pt,
    duration: 132,
    description:
      "In occupied Vienna, a black car stops beside a grandmother and a little girl. For the child, a ride around the block is the thrill of a lifetime. Then the passenger tells Grandma what he has in mind.",
    storyContext: [
      "In occupied Vienna, a black car stops beside a grandmother and a little girl. For the child, a ride around the block is the thrill of a lifetime. Then the passenger tells Grandma what he has in mind.",
      "It is told as one of Silvia’s very first memories, and the telling enjoys how differently a three-year-old and Grandma saw the same afternoon.",
      C14_CASPER_NOTE,
    ],
    themes: ["Childhood", "Grandmothers", "Occupation", "Family", "Memory"],
    storyType: ["Family Story", "Personal Account"],
    transcript: ONCE_AROUND_THE_BLOCK,
    source: {
      credit: "Silvia Lefèvre in conversation with Julia Dias, 26 May 2021; recorded by Stingynator, Projeto Commons da Faculdade Cásper Líbero",
      publication: {
        title: "Entrevista com Silvia Lefèvre (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:Entrevista_com_Sivlia_Lef%C3%A8vre.ogg",
      },
      license: BY_SA_4,
      changes: C14_CASPER_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "once-around-the-block",
      "An illustration from Once Around the Block",
      "A scene from the film Once Around the Block",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0220",
    slug: "the-islands-at-the-end-of-the-road",
    title: "The Islands at the End of the Road",
    storyteller: "Iain Tormod MacDhòmhnaill",
    storytellerBio:
      "Iain Tormod MacDhòmhnaill grew up in the south of Harris, in the Outer Hebrides, and was working at the Gaelic Books Council in Glasgow when Wikitongues recorded this in 2014.",
    community: "Gaels of the Outer Hebrides",
    place: "Isle of Harris and Glasgow",
    country: "United Kingdom",
    region: "Europe",
    coordinates: [-6.95, 57.8],
    language: L.gd,
    duration: 150,
    description:
      "Iain leaves Harris at eighteen. In Glasgow he finds a piece of the Hebrides between the shelves of a bookshop, then hears the islands again in the pub down the road.",
    storyContext: [
      "Iain leaves Harris at eighteen. In Glasgow he finds a piece of the Hebrides between the shelves of a bookshop, then hears the islands again in the pub down the road.",
      "Seven years after leaving the islands, Iain speaks Gaelic all day at work and still hears it among the older men from Uist and Lewis in the pub down the road.",
      C14_WIKITONGUES_NOTE,
    ],
    themes: ["Language", "Islands", "Migration", "Books", "Community"],
    storyType: ["Story of Place", "Personal Account"],
    transcript: THE_ISLANDS_AT_THE_END_OF_THE_ROAD,
    source: {
      credit: "Spoken by Iain Tormod MacDhòmhnaill; recorded for Wikitongues, 18 September 2014. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: Iain speaking Scottish Gaelic (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Iain_speaking_Scottish_Gaelic.webm",
      },
      license: BY_3,
      changes: C14_WIKITONGUES_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-islands-at-the-end-of-the-road",
      "An illustration from The Islands at the End of the Road",
      "A scene from the film The Islands at the End of the Road",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0221",
    slug: "when-bees-fly-in",
    title: "When Bees Fly In",
    storyteller: "Nong Van Chom",
    storytellerBio:
      "Nong Van Chom is a Tai Dón speaker from Phong Thổ in Lai Châu Province, northern Vietnam. The linguist Michel Ferlus made this recording in 2014.",
    community: "Tai Dón (White Tai) people",
    place: "Phong Thổ, Lai Châu",
    country: "Vietnam",
    region: "Asia",
    coordinates: [103.35, 22.53],
    language: { code: "twh", name: "Tai Dón", endonym: "Tai Dón" },
    duration: 104,
    description:
      "A bee crosses a threshold. What happens next depends on the day. Nong Van Chom recites a sequence of traditional omens about visitors, disputes and unexpected gifts.",
    storyContext: [
      "A bee crosses a threshold. What happens next depends on the day. Nong Van Chom recites a sequence of traditional omens about visitors, disputes and unexpected gifts.",
      "Each omen is tied to a day of the twelve-animal calendar, so the same bee can bring an argument, a missing animal or a gift.",
      C14_PANGLOSS_NOTE,
    ],
    themes: ["Omens", "Bees", "Calendar", "Visitors", "Beliefs"],
    storyType: ["Customs and Knowledge"],
    transcript: WHEN_BEES_FLY_IN,
    source: {
      credit: "Spoken by Nong Van Chom; recorded by Michel Ferlus, 11 November 2014; Pangloss Collection, CNRS-LACITO",
      publication: {
        title: "Pangloss Collection, Tai Dón: Bees entering home (crdo-TWH_T19)",
        url: "https://github.com/CNRS-LACITO/Pangloss_website/blob/master/Pangloss_Website/eastling/documents/ferlus/crdo-TWH_T19_SOUND_rec.mp3",
      },
      license: BY_NC_2_5,
      changes: C14_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "when-bees-fly-in",
      "An illustration from When Bees Fly In",
      "A scene from the film When Bees Fly In",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0222",
    slug: "saiko-and-the-birds-who-fed-him",
    title: "Saiko and the Birds Who Fed Him",
    storyteller: "Archive speaker KM01",
    storytellerBio:
      "A speaker of Kamang from Alor in eastern Indonesia. The archive identifies the storyteller only by the code KM01.",
    community: "Kamang people",
    place: "Alor",
    country: "Indonesia",
    region: "Asia",
    coordinates: [124.75, -8.25],
    language: L.woi,
    duration: 363,
    description:
      "A hungry boy is sent to fetch water in a bucket that never fills. A pigeon high in the trees knows why. When Saiko’s mother comes looking for him, his answer comes from the canopy.",
    storyContext: [
      "A hungry boy is sent to fetch water in a bucket that never fills. A pigeon high in the trees knows why. When Saiko’s mother comes looking for him, his answer comes from the canopy.",
      "KM01, who also told The Wind and the Sun, lets the pigeon’s warning return again and again as the bucket stays empty.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Children", "Birds", "Abandonment", "Hunger", "Family"],
    storyType: ["Folktale", "Wonder Tale"],
    transcript: SAIKO_AND_THE_BIRDS_WHO_FED_HIM,
    source: {
      credit: "Recorded, transcribed and translated by Antoinette Schapper, 2010; Multi-CAST Kamang (2026), University of Bamberg",
      publication: {
        title: "Multi-CAST Kamang, text mc_kamang_saiko (doi:10.48564/unibafd-ryx6m-gx868)",
        url: "https://doi.org/10.48564/unibafd-ryx6m-gx868",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "saiko-and-the-birds-who-fed-him",
      "An illustration from Saiko and the Birds Who Fed Him",
      "A scene from the film Saiko and the Birds Who Fed Him",
    ),
  },
  {
    ...LOC_INTERVIEW,
    id: "lore-0223",
    slug: "old-john-and-the-baby",
    title: "Old John and the Baby",
    storyteller: "Joe McDonald",
    storytellerBio:
      "Joe McDonald was born into slavery in Alabama and was recorded in Livingston, Alabama, in 1940 by John A. and Ruby T. Lomax for the Library of Congress.",
    community: "African American community of Livingston",
    place: "Livingston, Alabama",
    country: "United States",
    region: "North America",
    coordinates: [-88.19, 32.58],
    language: L.en,
    duration: 80,
    description:
      "Asked whether he would rather look after the baby or plow with a horse called Old John, Joe knows just what to say. Then someone finds him under a very large oak.",
    storyContext: [
      "Asked whether he would rather look after the baby or plow with a horse called Old John, Joe knows just what to say. Then someone finds him under a very large oak.",
      "It is told as a joke against the teller, with laughter in the room, and it is also a memory of a child put to work in slavery.",
      C14_LOC_NOTE,
    ],
    themes: ["Slavery", "Childhood", "Work", "Humour", "Memory"],
    storyType: ["Historical Memory", "Personal Account"],
    transcript: OLD_JOHN_AND_THE_BABY,
    source: {
      credit: "Joe McDonald, Livingston, Alabama, 1940. Recorded by John A. and Ruby T. Lomax; John and Ruby Lomax 1940 southern states recordings collection (AFC 1940/003), American Folklife Center, Library of Congress",
      publication: {
        title: "Library of Congress, American Folklife Center (afc1940003_afs04034a)",
        url: "https://www.loc.gov/item/afc1940003_afs04034a/",
      },
      license: LOC_NO_KNOWN,
      changes: C14_LOC_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "old-john-and-the-baby",
      "An illustration from Old John and the Baby",
      "A scene from the film Old John and the Baby",
    ),
  },
  {
    ...WITSI,
    id: "lore-0224",
    slug: "the-rabbit-who-leapt-to-the-moon",
    title: "The Rabbit Who Leapt to the Moon",
    storyteller: "Moisés Bautista",
    storytellerBio:
      "Moisés Bautista Cruz is a Nahua writer from La Huasteca, Mexico, who retold this oral tradition and translated it into Spanish. The Huasteca Nahuatl reading is also credited to Moisés Bautista.",
    community: "Huasteca Nahua people",
    place: "La Huasteca",
    country: "Mexico",
    region: "North America",
    coordinates: [-98.4, 21.1],
    language: { code: "nhe", name: "Huasteca Nahuatl", endonym: "Nawatl" },
    duration: 235,
    description:
      "Every time a farmer clears his field, a rabbit calls the plants back to life. When the farmer catches him doing it, the rabbit explains why a canoe will soon be more useful than a crop.",
    storyContext: [
      "Every time a farmer clears his field, a rabbit calls the plants back to life. When the farmer catches him doing it, the rabbit explains why a canoe will soon be more useful than a crop.",
      "The film follows part of the book, from the night the farmer hides in his field to the rabbit’s warning of a flood, and the canoe that rises all the way to the sky.",
      C14_WITSI_NOTE,
    ],
    themes: ["Rabbits", "Moon", "Flood", "Farming", "Origins"],
    storyType: ["Folktale", "Origin Story"],
    transcript: THE_RABBIT_WHO_LEAPT_TO_THE_MOON,
    source: {
      credit: "Retold and translated into Spanish by Moisés Bautista Cruz, who reads it in Huasteca Nahuatl; Witsi, 2024",
      publication: {
        title: "Witsi, Kenijkatsa kuatochi asito pan meetstli (Cómo llegó el conejo a la luna), nhe/0001",
        url: "https://witsi.net/stories/nhe/0001/",
      },
      license: BY_4,
      changes: C14_WITSI_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-rabbit-who-leapt-to-the-moon",
      "An illustration from The Rabbit Who Leapt to the Moon",
      "A scene from the film The Rabbit Who Leapt to the Moon",
    ),
  },
  {
    ...WIKITONGUES,
    id: "lore-0225",
    slug: "every-chance-i-get",
    title: "Every Chance I Get",
    storyteller: "Pietro (Peder)",
    storytellerBio:
      "Pietro, known as Peder in Lombard, grew up speaking Italian in Milan and learned Lombard as an adult, and was recorded for Wikitongues in 2014.",
    community: "Lombard speakers",
    place: "Milan, Lombardy",
    country: "Italy",
    region: "Europe",
    coordinates: [9.19, 45.46],
    language: { code: "lmo", name: "Lombard", endonym: "Lombard" },
    duration: 132,
    description:
      "Pietro grew up speaking Italian. As an adult he decided to learn Lombard, and started speaking it every chance he got. A long silence lets us in on the joke.",
    storyContext: [
      "Pietro grew up speaking Italian. As an adult he decided to learn Lombard, and started speaking it every chance he got. A long silence lets us in on the joke.",
      "Pietro argues that Lombard is a language, not a dialect, and that the only way to keep it alive is to use it, even with a camera that cannot answer back.",
      C14_WIKITONGUES_NOTE,
    ],
    themes: ["Language", "Revival", "Identity", "Family", "Humour"],
    storyType: ["Personal Account", "Reflection"],
    transcript: EVERY_CHANCE_I_GET,
    source: {
      credit: "Spoken by Pietro (Peder); recorded for Wikitongues, 4 December 2014. English adapted from the captions published with the recording",
      publication: {
        title: "WIKITONGUES: Pietro speaking Lombard (Wikimedia Commons)",
        url: "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Pietro_speaking_Lombard.webm",
      },
      license: BY_3,
      changes: C14_WIKITONGUES_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "every-chance-i-get",
      "An illustration from Every Chance I Get",
      "A scene from the film Every Chance I Get",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0226",
    slug: "a-field-for-the-grasshoppers",
    title: "A Field for the Grasshoppers",
    storyteller: "Sey Muhammad",
    storytellerBio:
      "Sey Muhammad is a Hewramî storyteller from Saru Piri in Hewraman, in the borderlands of Iran and Iraq. The telling was recorded and translated by Masoud Mohammadirad in 2022.",
    community: "Hewramî (Gorani) speakers",
    place: "Saru Piri, Hewraman",
    country: "Iran",
    region: "Asia",
    coordinates: [46.2, 35.2],
    language: { code: "hac", name: "Hewramî", endonym: "Hewramî" },
    duration: 253,
    description:
      "The sheikh gives a swarm of grasshoppers his crop. His farmhand is horrified until the neighbours begin to arrive with baskets of produce.",
    storyContext: [
      "The sheikh gives a swarm of grasshoppers his crop. His farmhand is horrified until the neighbours begin to arrive with baskets of produce.",
      "The sheikh is Sheikh Aladin of Biyare, and the story turns on a bargain: give up one harvest so that the grasshoppers spare everyone else’s, and trust the neighbours to share.",
      C14_HEWRAMI_NOTE,
    ],
    themes: ["Generosity", "Farming", "Faith", "Community", "Grasshoppers"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: A_FIELD_FOR_THE_GRASSHOPPERS,
    source: {
      credit: "Told by Sey Muhammad, Saru Piri, August 2022; recorded and translated by Masoud Mohammadirad",
      publication: {
        title: "A corpus of Hewramî recordings, Text 4 (doi:10.5281/zenodo.15419952)",
        url: "https://doi.org/10.5281/zenodo.15419952",
      },
      license: BY_4,
      changes: C14_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "a-field-for-the-grasshoppers",
      "An illustration from A Field for the Grasshoppers",
      "A scene from the film A Field for the Grasshoppers",
    ),
  },
  {
    ...PERMITTED("Radio Ambulante Studios", "speaker"),
    id: "lore-0227",
    slug: "the-goal-that-never-happened",
    title: "The Goal That Never Happened",
    storyteller: "Renato Alarcón",
    storytellerBio:
      "Renato Alarcón grew up in Mollendo, on the southern coast of Peru. In 2014 Renato recreated a boyhood radio match for Radio Ambulante, in conversation with Daniel Alarcón, Renato’s son.",
    community: "People of Mollendo",
    place: "Mollendo, Arequipa",
    country: "Peru",
    region: "South America",
    coordinates: [-72.02, -17.03],
    language: L.es,
    duration: 157,
    description:
      "Renato is a boy on a bare stage in Mollendo, facing three hundred listeners and one microphone. He has to call a football match that nobody has ever played.",
    storyContext: [
      "Renato is a boy on a bare stage in Mollendo, facing three hundred listeners and one microphone. He has to call a football match that nobody has ever played.",
      "The play-by-play heard here is Renato’s recreation for the microphone decades later, not a recording from the 1950s. The crowd still answers every move.",
      C15_NOTE,
    ],
    themes: ["Football", "Radio", "Childhood", "Imagination", "Performance"],
    storyType: ["Personal Account", "Anecdote"],
    transcript: THE_GOAL_THAT_NEVER_HAPPENED,
    source: {
      credit: "Renato Alarcón with Daniel Alarcón; Fútbol imaginario, Radio Ambulante Studios, 9 July 2014. Produced and edited by Daniel Alarcón, sound design by Martina Castro",
      publication: {
        title: "Radio Ambulante, Fútbol imaginario (Imaginary Soccer)",
        url: "https://radioambulante.org/en/audio-en/imaginary-soccer",
      },
      license: permission("Radio Ambulante Studios", "https://radioambulante.org/en/audio-en/imaginary-soccer"),
      changes: C15_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-goal-that-never-happened",
      "An illustration from The Goal That Never Happened",
      "A scene from the film The Goal That Never Happened",
    ),
  },
  {
    ...PERMITTED("the National Institute for Japanese Language and Linguistics (NINJAL)", "storyteller"),
    id: "lore-0228",
    slug: "two-balls-of-thread",
    title: "Two Balls of Thread",
    storyteller: "Ito Oda",
    storytellerBio:
      "Ito Oda, a speaker of the Chitose dialect of Ainu in Hokkaido, Japan, told this story. Ito Oda’s tellings are preserved in the National Institute for Japanese Language and Linguistics corpus of Ainu folklore.",
    community: "Ainu people of Chitose",
    place: "Chitose, Hokkaido",
    country: "Japan",
    region: "Asia",
    coordinates: [141.65, 42.82],
    language: { code: "ain", name: "Ainu (Chitose)", endonym: "Aynu itak" },
    duration: 345,
    description:
      "The words her brother uses to offer her child work are the same ones he used the day her husband disappeared. A mother prepares two balls of thread.",
    storyContext: [
      "The words her brother uses to offer her child work are the same ones he used the day her husband disappeared. A mother prepares two balls of thread.",
      "The English follows the corpus’s own published translation, condensed for the screen. Voices in the background of the recording are outside the story.",
      C15_NOTE,
    ],
    themes: ["Family", "Loss", "Revenge", "Weaving", "Siblings"],
    storyType: ["Folktale", "Traditional Story"],
    transcript: TWO_BALLS_OF_THREAD,
    source: {
      credit: "Told by Ito Oda; A Glossed Audio Corpus of Ainu Folklore, National Institute for Japanese Language and Linguistics (NINJAL), recording OI980905UP",
      publication: {
        title: "A Glossed Audio Corpus of Ainu Folklore, White Clew and Black Clew (OI980905UP)",
        url: "https://ainu.ninjal.ac.jp/folklore/corpus/en/",
      },
      license: permission("NINJAL", "https://ainu.ninjal.ac.jp/folklore/corpus/en/"),
      changes: C15_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "two-balls-of-thread",
      "An illustration from Two Balls of Thread",
      "A scene from the film Two Balls of Thread",
    ),
  },
  {
    ...PERMITTED("Verba Africana", "storyteller"),
    id: "lore-0229",
    slug: "the-last-head-in-the-shop",
    title: "The Last Head in the Shop",
    storyteller: "Kwakuga Goka",
    storytellerBio:
      "Kwakuga Goka is an Ewe storyteller from Seva, in the Volta Region of Ghana, filmed telling stories to children in June 2005 for Verba Africana.",
    community: "Ewe people of Seva",
    place: "Seva, Volta Region",
    country: "Ghana",
    region: "Africa",
    coordinates: [0.95, 5.85],
    language: { code: "ee", name: "Ewe", endonym: "Eʋegbe" },
    duration: 246,
    description:
      "Grandfather makes heads for all the animals. Crab is an excellent shopkeeper until a friend wants the one thing he has put aside for himself.",
    storyContext: [
      "Grandfather makes heads for all the animals. Crab is an excellent shopkeeper until a friend wants the one thing he has put aside for himself.",
      "Listen for the children’s responses as the tale goes on. The film uses the first tale of the session, without the songs around it.",
      C15_ARCHIVE_NOTE,
    ],
    themes: ["Crabs", "Origins", "Greed", "Friendship", "Animals"],
    storyType: ["Animal Tale", "Origin Story"],
    transcript: THE_LAST_HEAD_IN_THE_SHOP,
    source: {
      credit: "Told by Kwakuga Goka, Seva, June 2005; Verba Africana 1, Ewe Stories and Storytellers from Ghana",
      publication: {
        title: "Verba Africana, Headless Crabs",
        url: "https://www.verbafricana.org/ewe/b-headless-crabs.htm",
      },
      license: permission("Verba Africana", "https://www.verbafricana.org/ewe/b-headless-crabs.htm"),
      changes: C15_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-last-head-in-the-shop",
      "An illustration from The Last Head in the Shop",
      "A scene from the film The Last Head in the Shop",
    ),
  },
  {
    ...PERMITTED("the Archivo Nacional de Chile", "interviewee"),
    id: "lore-0230",
    slug: "we-walked-home-across-the-sea",
    title: "We Walked Home Across the Sea",
    storyteller: "Natividad Soto Soto",
    storytellerBio:
      "Natividad Soto Soto lives in Chaicura, near Ancud on the island of Chiloé, Chile. In 2008 Natividad remembered the 1960 earthquake and tsunami for the national archive’s Memorias del Siglo XX project.",
    community: "People of Chaicura, Chiloé",
    place: "Chaicura, Ancud, Chiloé",
    country: "Chile",
    region: "South America",
    coordinates: [-73.83, -41.87],
    language: L.es,
    duration: 190,
    description:
      "The sea drains away under a fishing boat. To find out what has happened to the children at home, Natividad must walk across the sea floor.",
    storyContext: [
      "The sea drains away under a fishing boat. To find out what has happened to the children at home, Natividad must walk across the sea floor.",
      "The 1960 Valdivia earthquake was the strongest ever recorded. In Chiloé the sea pulled back before the waves came in, and this account starts at that moment.",
      C15_ARCHIVE_NOTE,
    ],
    themes: ["Earthquake", "Tsunami", "Family", "Sea", "Survival"],
    storyType: ["Historical Memory", "Personal Account"],
    transcript: WE_WALKED_HOME_ACROSS_THE_SEA,
    source: {
      credit: "Natividad Soto Soto with Norma Trujillo González and María Elena Ampuero Oyarzo, Chaicura, 2008; Memorias del Siglo XX, Archivo Nacional de Chile",
      publication: {
        title: "Memorias del Siglo XX, Vida en Chaicura y el terremoto de 1960 (3525)",
        url: "https://www.memoriasdelsigloxx.cl/601/w3-article-3525.html",
      },
      license: permission("Archivo Nacional de Chile", "https://www.memoriasdelsigloxx.cl/601/w3-article-3525.html"),
      changes: C15_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "we-walked-home-across-the-sea",
      "An illustration from We Walked Home Across the Sea",
      "A scene from the film We Walked Home Across the Sea",
    ),
  },
  {
    ...PERMITTED("the Raven Book project and the James family", "storyteller"),
    id: "lore-0231",
    slug: "what-the-fisherman-reeled-in",
    title: "What the Fisherman Reeled In",
    storyteller: "Kaasgéiy Susie James",
    storytellerBio:
      "Kaasgéiy Susie James, a Lingít (Tlingit) storyteller from Sitka, Alaska, was recorded by Ḵaatlʼéix̱ʼ Mary Pelayo in the late 1960s.",
    community: "Lingít (Tlingit) people",
    place: "Sitka, Alaska",
    country: "United States",
    region: "North America",
    coordinates: [-135.33, 57.05],
    language: { code: "tli", name: "Tlingit", endonym: "Lingít" },
    duration: 402,
    description:
      "Something has been stealing bait off the halibut lines. The fishermen need someone who can feel even the slightest touch.",
    storyContext: [
      "Something has been stealing bait off the halibut lines. The fishermen need someone who can feel even the slightest touch.",
      "This is one of the Raven stories, told with plenty of humour, including some coarse language. The English is condensed from the Raven Book’s bilingual text.",
      C15_NOTE,
    ],
    themes: ["Raven", "Trickery", "Fishing", "Humour", "Sea"],
    storyType: ["Folktale", "Trickster Tale"],
    transcript: WHAT_THE_FISHERMAN_REELED_IN,
    source: {
      credit: "Told by Kaasgéiy Susie James, Sitka, late 1960s; recorded by Ḵaatlʼéix̱ʼ Mary Pelayo, transcribed by Ḵeixwnéi Nora Marks Dauenhauer; Raven Book, 06-10 SJ",
      publication: {
        title: "Raven Book, Yéil du Lú Kei Wdusyeig̱í / Raven Loses His Nose (06-10 SJ)",
        url: "https://tlingitlanguage.com/raven/",
      },
      license: permission("the Raven Book project", "https://tlingitlanguage.com/raven/"),
      changes: C15_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "what-the-fisherman-reeled-in",
      "An illustration from What the Fisherman Reeled In",
      "A scene from the film What the Fisherman Reeled In",
    ),
  },
  {
    ...PERMITTED("The Moth", "speaker"),
    id: "lore-0232",
    slug: "the-first-doorbell",
    title: "The First Doorbell",
    storyteller: "Abeny Kucha",
    storytellerBio:
      "Abeny Kucha came to Maine from Sudan as a refugee with young children, and told this story live on stage for The Moth in June 2016.",
    community: "South Sudanese community in Maine",
    place: "Portland, Maine",
    country: "United States",
    region: "North America",
    coordinates: [-70.26, 43.66],
    language: L.en,
    duration: 317,
    description:
      "Abeny warms milk in her first apartment in Maine. When a sound sends her family running, each child already knows what to do.",
    storyContext: [
      "Abeny warms milk in her first apartment in Maine. When a sound sends her family running, each child already knows what to do.",
      "The film uses passages from the live recording, from the first apartment through the visit of a social worker. The full story is on The Moth’s site.",
      C15_NOTE,
    ],
    themes: ["Migration", "Motherhood", "War", "New Beginnings", "Home"],
    storyType: ["Personal Account", "Life Story"],
    transcript: THE_FIRST_DOORBELL,
    source: {
      credit: "Abeny Kucha, The First Cow, told live for The Moth, 4 June 2016",
      publication: {
        title: "The Moth, The First Cow",
        url: "https://www.themoth.org/stories/the-first-cow",
      },
      license: permission("The Moth", "https://www.themoth.org/stories/the-first-cow"),
      changes: C15_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-first-doorbell",
      "An illustration from The First Doorbell",
      "A scene from the film The First Doorbell",
    ),
  },
  {
    ...PERMITTED("Ahotsak (Badihardugu Euskara Elkartea)", "storyteller"),
    id: "lore-0233",
    slug: "what-came-down-the-chimney",
    title: "What Came Down the Chimney",
    storyteller: "Elvira Iturria Madariaga",
    storytellerBio:
      "Elvira Iturria Madariaga is from Igantzi in Navarre, Spain, and was interviewed in Basque by Maite Lakar in 2006 for the Ahotsak oral archive.",
    community: "Basque speakers of Igantzi",
    place: "Igantzi, Navarre",
    country: "Spain",
    region: "Europe",
    coordinates: [-1.7, 43.23],
    language: { code: "eu", name: "Basque", endonym: "Euskara" },
    duration: 66,
    description:
      "An errand, a stream, a farmhouse chimney. Elvira needs less than a minute to tell what happened at Argata.",
    storyContext: [
      "An errand, a stream, a farmhouse chimney. Elvira needs less than a minute to tell what happened at Argata.",
      "The whole clip lasts under a minute. Listen to the short exchange at the end, which changes how the story sounds.",
      C15_ARCHIVE_NOTE,
    ],
    themes: ["Witches", "Lamiak", "Night", "Farmhouses", "Belief"],
    storyType: ["Legend", "Story of Place"],
    transcript: WHAT_CAME_DOWN_THE_CHIMNEY,
    source: {
      credit: "Elvira Iturria Madariaga, interviewed by Maite Lakar, Igantzi, 6 December 2006; Euskal Herriko Ahotsak, contributed by Patri Arburua Etxeberria",
      publication: {
        title: "Ahotsak, Sorginak 12 (IGA-004/050)",
        url: "https://ahotsak.eus/igantzi/pasarteak/iga-004-050/",
      },
      license: permission("Ahotsak", "https://ahotsak.eus/info/ohar-legala/"),
      changes: C15_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "what-came-down-the-chimney",
      "An illustration from What Came Down the Chimney",
      "A scene from the film What Came Down the Chimney",
    ),
  },
  {
    ...PERMITTED("Verba Africana", "storyteller"),
    id: "lore-0234",
    slug: "a-quarter-of-a-flatbread",
    title: "A Quarter of a Flatbread",
    storyteller: "Makhlouf Tanssaout",
    storytellerBio:
      "Makhlouf Tanssaout is a Kabyle storyteller from Abizar, in Kabylia, Algeria, filmed in March 2013 for Verba Africana.",
    community: "Kabyle people of Abizar",
    place: "Abizar, Kabylia",
    country: "Algeria",
    region: "Africa",
    coordinates: [4.2, 36.78],
    language: { code: "kab", name: "Kabyle", endonym: "Taqbaylit" },
    duration: 399,
    description:
      "How much bread would you set aside for a man who could eat an enormous fish in one sitting? Noah has a ship to build and a giant to feed.",
    storyContext: [
      "How much bread would you set aside for a man who could eat an enormous fish in one sitting? Noah has a ship to build and a giant to feed.",
      "In the teller’s account, the story also explains the old engravings near Abizar.",
      C15_FRENCH_NOTE,
    ],
    themes: ["Giants", "Noah", "Flood", "Bread", "Origins"],
    storyType: ["Legend", "Origin Story"],
    transcript: A_QUARTER_OF_A_FLATBREAD,
    source: {
      credit: "Told by Makhlouf Tanssaout, Abizar, 24 March 2013; Verba Africana 7, Littérature orale kabyle",
      publication: {
        title: "Verba Africana, Amnay ubiẓaṛ / Le cavalier d’Abizar",
        url: "https://www.verbafricana.org/kabyle/b-video2.htm",
      },
      license: permission("Verba Africana", "https://www.verbafricana.org/kabyle/b-video2.htm"),
      changes: C15_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "a-quarter-of-a-flatbread",
      "An illustration from A Quarter of a Flatbread",
      "A scene from the film A Quarter of a Flatbread",
    ),
  },
  {
    ...PERMITTED("Radio Ambulante Studios", "speaker"),
    id: "lore-0235",
    slug: "one-lap-around-the-university",
    title: "One Lap Around the University",
    storyteller: "Karla Suárez",
    storytellerBio:
      "Karla Suárez is a Cuban writer who grew up in Havana. Karla told this memory to Daniel Alarcón for Radio Ambulante.",
    community: "Habaneros",
    place: "Havana",
    country: "Cuba",
    region: "North America",
    coordinates: [-82.38, 23.13],
    language: L.es,
    duration: 143,
    description:
      "Karla has waited years for a bicycle. At the university in Havana, the only thing between her and the handlebars is a lap around the building.",
    storyContext: [
      "Karla has waited years for a bicycle. At the university in Havana, the only thing between her and the handlebars is a lap around the building.",
      "Karla’s own voice tells the first minute. The rest of the story is told in English cards drawn from the published account of the episode.",
      C15_CARDS_NOTE,
    ],
    themes: ["Childhood", "Bicycles", "Freedom", "Family", "City Life"],
    storyType: ["Personal Account", "Anecdote"],
    transcript: ONE_LAP_AROUND_THE_UNIVERSITY,
    source: {
      credit: "Karla Suárez with Daniel Alarcón; Toy Story, Radio Ambulante Studios, 8 March 2022. Edited by Camila Segura",
      publication: {
        title: "Radio Ambulante, Toy Story",
        url: "https://radioambulante.org/en/audio-en/toy-story-repeat",
      },
      license: permission("Radio Ambulante Studios", "https://radioambulante.org/en/audio-en/toy-story-repeat"),
      changes: C15_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "one-lap-around-the-university",
      "An illustration from One Lap Around the University",
      "A scene from the film One Lap Around the University",
    ),
  },
  {
    ...PERMITTED("the Shejun Agency", "storyteller"),
    id: "lore-0236",
    slug: "the-boy-who-spoke-without-opening-his-mouth",
    title: "The Boy Who Spoke Without Opening His Mouth",
    storyteller: "Dorji",
    storytellerBio:
      "Dorji is a storyteller from Tsholingkhar, Bhutan, recorded in November 2014 for the Oral Cultures of Bhutan project.",
    community: "Tsangla (Sharchop) speakers",
    place: "Tsholingkhar, Tsirang",
    country: "Bhutan",
    region: "Asia",
    coordinates: [90.1, 27.0],
    language: { code: "tsj", name: "Tsangla", endonym: "Tshangla" },
    duration: 212,
    description:
      "A king is determined to make a young man fail. After a test at the top of a fortress, the next challenge is to speak a language he has three days to learn.",
    storyContext: [
      "A king is determined to make a young man fail. After a test at the top of a fortress, the next challenge is to speak a language he has three days to learn.",
      "The king’s last test is to speak Dzongkha, the language of the court, after only three days. The film tells the end of a longer story.",
      C15_NOTE,
    ],
    themes: ["Kings", "Tests", "Cleverness", "Language", "Spirits"],
    storyType: ["Folktale", "Wonder Tale"],
    transcript: THE_BOY_WHO_SPOKE_WITHOUT_OPENING_HIS_MOUTH,
    source: {
      credit: "Told by Dorji, Tsholingkhar, 17 November 2014; created by Sherig Dentshog, © Shejun Agency; Oral Cultures of Bhutan, Bhutan Cultural Library, Mandala Collections",
      publication: {
        title: "Mandala Collections, A Story about a Precious Legacy of Parents (24071)",
        url: "https://av.mandala.library.virginia.edu/video/story-about-precious-legacy-parents",
      },
      license: permission("Shejun Agency", "https://av.mandala.library.virginia.edu/video/story-about-precious-legacy-parents"),
      changes: C15_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-boy-who-spoke-without-opening-his-mouth",
      "An illustration from The Boy Who Spoke Without Opening His Mouth",
      "A scene from the film The Boy Who Spoke Without Opening His Mouth",
    ),
  },
  {
    ...PERMITTED("the University of New Mexico", "storyteller"),
    id: "lore-0237",
    slug: "the-prisoners-last-door",
    title: "The Prisoner’s Last Door",
    storyteller: "A K’iche’ storyteller",
    storytellerBio:
      "A K’iche’ Maya storyteller recorded in Nahualá, Guatemala, in 1968 for the University of New Mexico’s K’iche’ Maya Oral History Project. The archive does not name the individual teller.",
    community: "K’iche’ Maya people of Nahualá",
    place: "Nahualá, Sololá",
    country: "Guatemala",
    region: "North America",
    coordinates: [-91.32, 14.85],
    language: { code: "quc", name: "K’iche’", endonym: "K’iche’" },
    duration: 110,
    description:
      "A prisoner survives on scraps of hide. After his release he must face a monster and then a much quieter ordeal at home.",
    storyContext: [
      "A prisoner survives on scraps of hide. After his release he must face a monster and then a much quieter ordeal at home.",
      "The voice heard is a passage near the end of the 1968 recording.",
      C15_SYNOPSIS_NOTE,
    ],
    themes: ["Prisoners", "Monsters", "Homecoming", "Endurance", "Fate"],
    storyType: ["Folktale"],
    transcript: THE_PRISONERS_LAST_DOOR,
    source: {
      credit: "K’iche’ Maya Oral History Project, recording 010, Nahualá, 1968; Latin American and Iberian Institute, University of New Mexico",
      publication: {
        title: "K’iche’ Maya Oral History Project, El prisionero (010)",
        url: "https://digitalrepository.unm.edu/laii_kichemaya/148/",
      },
      license: permission("University of New Mexico", "https://digitalrepository.unm.edu/laii_kichemaya/148/"),
      changes: C15_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-prisoners-last-door",
      "An illustration from The Prisoner’s Last Door",
      "A scene from the film The Prisoner’s Last Door",
    ),
  },
  {
    ...OPEN_FIELD,
    id: "lore-0238",
    slug: "the-seven-children",
    title: "The Seven Children",
    storyteller: "Laudon Ndalazi",
    storytellerBio:
      "Laudon Ndalazi, a Bisa storyteller from Nabwalya, Zambia, was filmed by Robert Cancel and Stuart Marks in May 1989.",
    community: "Bisa people of Nabwalya",
    place: "Nabwalya, Luangwa Valley",
    country: "Zambia",
    region: "Africa",
    coordinates: [31.8, -11.9],
    language: { code: "leb", name: "Bisa", endonym: "Ichibisa" },
    duration: 224,
    description:
      "Two children serve as soldiers, four follow their father everywhere and the seventh cleans up. The interviewer needs help solving Laudon’s riddle.",
    storyContext: [
      "Two children serve as soldiers, four follow their father everywhere and the seventh cleans up. The interviewer needs help solving Laudon’s riddle.",
      "The riddle is called a mulumbe in Bisa. Laudon’s listener has to call in a second opinion before the answer comes.",
      C15_ARCHIVE_NOTE,
    ],
    themes: ["Riddles", "Family", "Wit", "Conversation"],
    storyType: ["Riddle", "Folktale"],
    transcript: THE_SEVEN_CHILDREN,
    source: {
      credit: "Laudon Ndalazi, with Robert Cancel and Stuart Marks, Nabwalya, 19 May 1989; Robert Cancel, Storytelling in Northern Zambia (Open Book Publishers, 2013)",
      publication: {
        title: "Open Book Publishers, Bisa Storytelling 2 (doi:10.11647/OBP.0033.04)",
        url: "https://doi.org/10.11647/OBP.0033.04",
      },
      license: BY_3,
      changes: C15_CHANGES + TRIMMED,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-seven-children",
      "An illustration from The Seven Children",
      "A scene from the film The Seven Children",
    ),
  },
  {
    ...PERMITTED("Alexandre François", "storyteller"),
    id: "lore-0239",
    slug: "the-helpers-who-wouldnt-stop",
    title: "The Helpers Who Wouldn’t Stop",
    storyteller: "John Star",
    storytellerBio:
      "John Star is a Dorig speaker from Qtevut on the island of Gaua, Vanuatu, recorded by the linguist Alexandre François in August 2003.",
    community: "Dorig speakers of Gaua",
    place: "Qtevut, Gaua",
    country: "Vanuatu",
    region: "Oceania",
    coordinates: [167.5, -14.27],
    language: { code: "wwo", name: "Dorig", endonym: "Dorig" },
    duration: 596,
    description:
      "Two tiny figures playing with flowers offer to lift a fisherman’s canoe. When they come to his aid again, he finds that protection has a terrible cost.",
    storyContext: [
      "Two tiny figures playing with flowers offer to lift a fisherman’s canoe. When they come to his aid again, he finds that protection has a terrible cost.",
      "The tiny helpers are the Watgōrgōr. Their help comes at a terrible price, and the story includes violence and deaths.",
      C15_NOTE,
    ],
    themes: ["Spirits", "Fishing", "Gratitude", "Danger", "Canoes"],
    storyType: ["Folktale", "Wonder Tale"],
    transcript: THE_HELPERS_WHO_WOULDNT_STOP,
    source: {
      credit: "Told by John Star, Qtevut, Gaua, 25 August 2003; recorded, transcribed and translated by Alexandre François",
      publication: {
        title: "Alexandre François, The Story of the Pixies (Dorig)",
        url: "https://marama.huma-num.fr/AFtxt_drg-pixies_e.htm",
      },
      license: permission("Alexandre François", "https://marama.huma-num.fr/AF-audio-access-e.htm"),
      changes: C15_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-helpers-who-wouldnt-stop",
      "An illustration from The Helpers Who Wouldn’t Stop",
      "A scene from the film The Helpers Who Wouldn’t Stop",
    ),
  },
  {
    ...PERMITTED("Oral History Kosovo", "interviewee"),
    id: "lore-0240",
    slug: "how-far-a-loaf-could-travel",
    title: "How Far a Loaf Could Travel",
    storyteller: "Albertina Ajeti-Binaku",
    storytellerBio:
      "Albertina Ajeti-Binaku lives in Pristina, Kosovo. Albertina was interviewed for Oral History Kosovo about the women’s bread march of March 1998.",
    community: "Kosovo Albanians of Pristina",
    place: "Pristina",
    country: "Kosovo",
    region: "Europe",
    coordinates: [21.17, 42.66],
    language: { code: "sq", name: "Albanian", endonym: "Shqip" },
    duration: 210,
    description:
      "In March 1998, women in Pristina set out for Drenica holding loaves of bread. Albertina remembers where the police stopped them.",
    storyContext: [
      "In March 1998, women in Pristina set out for Drenica holding loaves of bread. Albertina remembers where the police stopped them.",
      "In March 1998, thousands of women set out from Pristina carrying bread for Drenica, which was under siege. Only Albertina’s own recollections are used here.",
      C15_NOTE,
    ],
    themes: ["Protest", "Bread", "Women", "War", "Solidarity"],
    storyType: ["Historical Memory", "Personal Account"],
    transcript: HOW_FAR_A_LOAF_COULD_TRAVEL,
    source: {
      credit: "Albertina Ajeti-Binaku, interviewed for Oral History Kosovo; excerpts from the programme Bread for Drenica",
      publication: {
        title: "Oral History Kosovo, Albertina Ajeti-Binaku",
        url: "https://oralhistorykosovo.org/albertina-ajeti-binaku/",
      },
      license: permission("Oral History Kosovo", "https://oralhistorykosovo.org/albertina-ajeti-binaku/"),
      changes: C15_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "how-far-a-loaf-could-travel",
      "An illustration from How Far a Loaf Could Travel",
      "A scene from the film How Far a Loaf Could Travel",
    ),
  },
  {
    ...PERMITTED("the University of Cambridge", "storyteller"),
    id: "lore-0241",
    slug: "the-girl-at-the-well",
    title: "The Girl at the Well",
    storyteller: "Alexandr Tarancheev",
    storytellerBio:
      "Alexandr Tarancheev is a Kalmyk storyteller recorded in 2019 for the Kalmyk Cultural Heritage Documentation Project at the University of Cambridge.",
    community: "Kalmyk people",
    place: "Kalmykia",
    country: "Russia",
    region: "Europe",
    coordinates: [44.27, 46.31],
    language: { code: "xal", name: "Kalmyk", endonym: "Хальмг келн" },
    duration: 151,
    description:
      "Seryatir recognizes the girl beside a well. When he tries to ride on, his horse cannot move. A small detail about a whip takes on new meaning.",
    storyContext: [
      "Seryatir recognizes the girl beside a well. When he tries to ride on, his horse cannot move. A small detail about a whip takes on new meaning.",
      "The film runs from the opening of the telling through the episode at the well.",
      C15_SYNOPSIS_NOTE,
    ],
    themes: ["Spirits", "Horses", "Journeys", "Belief"],
    storyType: ["Folktale", "Legend"],
    transcript: THE_GIRL_AT_THE_WELL,
    source: {
      credit: "Alexandr Tarancheev, About Evil Spirits; Kalmyk Cultural Heritage Documentation Project, University of Cambridge, recorded by Baasanjav Terbish, 2019",
      publication: {
        title: "University of Cambridge, Alexandr Tarancheev, About Evil Spirits (doi:10.17863/CAM.44596)",
        url: "https://doi.org/10.17863/CAM.44596",
      },
      license: permission("University of Cambridge", "https://doi.org/10.17863/CAM.44596"),
      changes: C15_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-girl-at-the-well",
      "An illustration from The Girl at the Well",
      "A scene from the film The Girl at the Well",
    ),
  },
  {
    ...PERMITTED("The Moth", "speaker"),
    id: "lore-0242",
    slug: "the-hand-on-the-doorknob",
    title: "The Hand on the Doorknob",
    storyteller: "Primah Kwagala",
    storytellerBio:
      "Primah Kwagala is a Ugandan lawyer and women’s rights advocate. Primah told this story for The Moth.",
    community: "Ugandans",
    place: "Uganda",
    country: "Uganda",
    region: "Africa",
    coordinates: [32.58, 0.35],
    language: L.en,
    duration: 288,
    description:
      "Primah’s father taught her to look people in the eye. On Christmas Eve he calls through a window, asking her to open a door her mother has locked.",
    storyContext: [
      "Primah’s father taught her to look people in the eye. On Christmas Eve he calls through a window, asking her to open a door her mother has locked.",
      "The account includes family violence. Primah’s self-correction near the end is part of the telling and is kept.",
      C15_NOTE,
    ],
    themes: ["Fathers", "Family Violence", "Courage", "Love", "Childhood"],
    storyType: ["Personal Account", "Family Story"],
    transcript: THE_HAND_ON_THE_DOORKNOB,
    source: {
      credit: "Primah Kwagala, First Love, told for The Moth",
      publication: {
        title: "The Moth, First Love",
        url: "https://www.themoth.org/stories/first-love",
      },
      license: permission("The Moth", "https://www.themoth.org/stories/first-love"),
      changes: C15_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-hand-on-the-doorknob",
      "An illustration from The Hand on the Doorknob",
      "A scene from the film The Hand on the Doorknob",
    ),
  },
  {
    ...PERMITTED("Yaron Matras", "storyteller"),
    id: "lore-0243",
    slug: "where-is-ghazzale",
    title: "Where Is Ghazzale?",
    storyteller: "A Domari storyteller",
    storytellerBio:
      "A speaker of Jerusalem Domari recorded by the linguist Yaron Matras between 1996 and 2001. The published sample does not name the storyteller.",
    community: "Dom community of Jerusalem",
    place: "Jerusalem",
    country: "Jerusalem",
    region: "Asia",
    coordinates: [35.23, 31.78],
    language: { code: "rmt", name: "Domari", endonym: "Domari" },
    duration: 226,
    description:
      "A sheikh’s son follows Ghazzale’s community to Iraq. The cost of separating the two becomes clear to his father only when his own son falls ill.",
    storyContext: [
      "A sheikh’s son follows Ghazzale’s community to Iraq. The cost of separating the two becomes clear to his father only when his own son falls ill.",
      "The story is set between Aleppo and Iraq, and turns on a sheikh’s son and a Dom girl. Background voices from the field recording are kept.",
      C15_NOTE,
    ],
    themes: ["Love", "Separation", "Fathers", "Journeys", "Loss"],
    storyType: ["Folktale", "Love Story"],
    transcript: WHERE_IS_GHAZZALE,
    source: {
      credit: "Recorded by Yaron Matras in Jerusalem, 1996–2001; English adapted from Yaron Matras’s interlinear translation, Domari.org sample 3",
      publication: {
        title: "Domari.org, A Love Tale (sample 3)",
        url: "https://domari.org/resources/audio-with-transcriptions/",
      },
      license: permission("Yaron Matras / Domari.org", "https://domari.org/resources/audio-with-transcriptions/"),
      changes: C15_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "where-is-ghazzale",
      "An illustration from Where Is Ghazzale?",
      "A scene from the film Where Is Ghazzale?",
    ),
  },
  {
    ...PERMITTED("Radio Nacional Argentina", "speaker"),
    id: "lore-0244",
    slug: "the-first-greeting",
    title: "The First Greeting",
    storyteller: "Evangelina Jaime",
    storytellerBio:
      "Evangelina Jaime keeps the words and memories of the Chaná people in Paraná, Argentina. Evangelina was interviewed on Radio Nacional’s Chamuyo Litoral in June 2022.",
    community: "Chaná people",
    place: "Paraná, Entre Ríos",
    country: "Argentina",
    region: "South America",
    coordinates: [-60.52, -31.73],
    language: L.es,
    duration: 231,
    description:
      "Evangelina remembers what her father asked of her. As a keeper of Chaná words and memories, she opens the classes to people far beyond Paraná.",
    storyContext: [
      "Evangelina remembers what her father asked of her. As a keeper of Chaná words and memories, she opens the classes to people far beyond Paraná.",
      "Chaná was long thought to have no speakers left. Evangelina’s father, Blas, passed the words on, and the opening and closing cards draw on Radio Ambulante’s account of that inheritance.",
      C15_NOTE,
    ],
    themes: ["Language", "Fathers", "Memory", "Revival", "Identity"],
    storyType: ["Personal Account", "Reflection"],
    transcript: THE_FIRST_GREETING,
    source: {
      credit: "Evangelina Jaime, interviewed by Diego Martínez Garbino, Chamuyo Litoral, Radio Nacional Argentina, 8 June 2022. Context from Radio Ambulante, The Memory Keeper",
      publication: {
        title: "Radio Nacional Argentina, Chamuyo Litoral",
        url: "https://www.radionacional.com.ar/con-la-ensenanza-de-la-lengua-chana-transmitimos-el-amor-a-la-tierra/",
      },
      license: permission("Radio Nacional Argentina", "https://www.radionacional.com.ar/con-la-ensenanza-de-la-lengua-chana-transmitimos-el-amor-a-la-tierra/"),
      changes: C15_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-first-greeting",
      "An illustration from The First Greeting",
      "A scene from the film The First Greeting",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0245",
    slug: "what-spoke-in-the-basket",
    title: "What Spoke in the Basket",
    storyteller: "Archive speaker KL01",
    storytellerBio:
      "A speaker of Kalamang from the Karas Islands, West Papua, Indonesia, recorded in 2018. The archive identifies the storyteller only by the code KL01.",
    community: "Kalamang speakers",
    place: "Karas Islands, West Papua",
    country: "Indonesia",
    region: "Asia",
    coordinates: [132.8, -3.6],
    language: L.kgv,
    duration: 147,
    description:
      "A couple is carrying coconuts home along the beach. The husband hears a voice behind him. He is certain he knows what it means, until he hears it a second time.",
    storyContext: [
      "A couple is carrying coconuts home along the beach. The husband hears a voice behind him. He is certain he knows what it means, until he hears it a second time.",
      "The story explains the name of a stone on the Karas Islands, Yar Dakdak, glossed in the archive as “chop-chop stone”. The English follows Eline Visser’s translation. The film keeps the act of violence off screen.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Marriage", "The Sea", "Voices", "Places", "Violence"],
    storyType: ["Folktale", "Story of Place"],
    transcript: WHAT_SPOKE_IN_THE_BASKET,
    source: {
      credit: "KL01, recorded 2018. Eline Visser (2021), Multi-CAST Kalamang, mc_kalamang_yardakdak; Geoffrey Haig and Stefan Schnell (eds.), Multi-CAST, University of Bamberg",
      publication: {
        title: "Multi-CAST Kalamang, text mc_kalamang_yardakdak (doi:10.48564/unibafd-z9wt8-jwd54)",
        url: "https://doi.org/10.48564/unibafd-z9wt8-jwd54",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "what-spoke-in-the-basket",
      "An illustration from What Spoke in the Basket",
      "A scene from the film What Spoke in the Basket",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0246",
    slug: "a-price-for-every-hair",
    title: "A Price for Every Hair",
    storyteller: "Archive speaker JG01",
    storytellerBio:
      "A speaker of Jinghpaw from Kachin State, in Myanmar, recorded in 2017. The archive identifies the storyteller only by the code JG01.",
    community: "Jinghpaw (Kachin) people",
    place: "Kachin State",
    country: "Myanmar",
    region: "Asia",
    coordinates: [97.4, 25.38],
    language: L.kac,
    duration: 205,
    description:
      "A dog barks all day at a tree root. Beneath it an orphan finds something so bright that he hides it in a pumpkin. The king wants to pay for it, but how much can you ask for when you have never had anything?",
    storyContext: [
      "A dog barks all day at a tree root. Beneath it an orphan finds something so bright that he hides it in a pumpkin. The king wants to pay for it, but how much can you ask for when you have never had anything?",
      "In the archive the tale is called “The orphan and his grandmother.” The film keeps the discovery in the forest, the audience at the palace and the homecoming, and leaves out an earlier fishing episode, the traders and a village wager.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Orphans", "Kings", "Treasure", "Grandmothers", "Luck"],
    storyType: ["Folktale"],
    transcript: A_PRICE_FOR_EVERY_HAIR,
    source: {
      credit: "JG01, recorded 2017. Keita Kurabe (2021), Multi-CAST Jinghpaw, mc_jinghpaw_dwi; Geoffrey Haig and Stefan Schnell (eds.), Multi-CAST, University of Bamberg",
      publication: {
        title: "Multi-CAST Jinghpaw, text mc_jinghpaw_dwi (doi:10.48564/unibafd-jav5f-paa07)",
        url: "https://doi.org/10.48564/unibafd-jav5f-paa07",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "a-price-for-every-hair",
      "An illustration from A Price for Every Hair",
      "A scene from the film A Price for Every Hair",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0247",
    slug: "the-third-climb",
    title: "The Third Climb",
    storyteller: "Archive speaker TL02",
    storytellerBio:
      "A speaker of Tulil from East New Britain, Papua New Guinea, recorded in 2014. The archive identifies the storyteller only by the code TL02.",
    community: "Tulil people of East New Britain",
    place: "East New Britain",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [151.9, -4.6],
    language: L.tlq,
    duration: 207,
    description:
      "Afraid the monster will steal their voices, a party climbs without speaking. Thunder sends them running to the bright spot where two rivers meet. The man who led them wants to go back and test the same vine again.",
    storyContext: [
      "Afraid the monster will steal their voices, a party climbs without speaking. Thunder sends them running to the bright spot where two rivers meet. The man who led them wants to go back and test the same vine again.",
      "This is a personal account. The teller acts out the thunder, and the English is condensed from the archive’s translation of selected passages.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Mountains", "Thunder", "Silence", "Courage", "Rivers"],
    storyType: ["Personal Account", "Story of Place"],
    transcript: THE_THIRD_CLIMB,
    source: {
      credit: "TL02, recorded 2014. Chenxi Meng (2019), Multi-CAST Tulil, mc_tulil_jkpp; Geoffrey Haig and Stefan Schnell (eds.), Multi-CAST, University of Bamberg",
      publication: {
        title: "Multi-CAST Tulil, text mc_tulil_jkpp (doi:10.48564/unibafd-h1wq5-wzh05)",
        url: "https://doi.org/10.48564/unibafd-h1wq5-wzh05",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-third-climb",
      "An illustration from The Third Climb",
      "A scene from the film The Third Climb",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0248",
    slug: "the-house-i-made",
    title: "The House I Made",
    storyteller: "Archive speaker AR01",
    storytellerBio:
      "A speaker of Arta from Quirino Province on Luzon, in the Philippines, recorded in 2018. The archive identifies the storyteller only by the code AR01.",
    community: "Arta people of Quirino",
    place: "Nagtipunan, Quirino, Luzon",
    country: "Philippines",
    region: "Asia",
    coordinates: [121.6, 16.2],
    language: L.atz,
    duration: 107,
    description:
      "How tall was her late husband? About as tall as Mani is now. When Mani was little, the three slept on the road under a blanket, and in the morning his father carried him home.",
    storyContext: [
      "How tall was her late husband? About as tall as Mani is now. When Mani was little, the three slept on the road under a blanket, and in the morning his father carried him home.",
      "The interviewer repeats words and laughs along with the teller, and faint conversation in the background is part of the field recording. The English follows Yukinori Kimoto’s translation.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Family", "Marriage", "Memory", "Home", "Children"],
    storyType: ["Personal Account", "Family Story"],
    transcript: THE_HOUSE_I_MADE,
    source: {
      credit: "AR01, recorded 2018. Yukinori Kimoto (2019), Multi-CAST Arta, mc_arta_husband; Geoffrey Haig and Stefan Schnell (eds.), Multi-CAST, University of Bamberg",
      publication: {
        title: "Multi-CAST Arta, text mc_arta_husband (doi:10.48564/unibafd-c0jd0-7qt52)",
        url: "https://doi.org/10.48564/unibafd-c0jd0-7qt52",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-house-i-made",
      "An illustration from The House I Made",
      "A scene from the film The House I Made",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0249",
    slug: "playing-the-piano",
    title: "Playing the Piano",
    storyteller: "Archive speaker TD01",
    storytellerBio:
      "A speaker of Tondano (Toulour) from Minahasa, in North Sulawesi, Indonesia, recorded in 2011. The archive identifies the storyteller only by the code TD01.",
    community: "Tondano (Toulour) people of Minahasa",
    place: "Minahasa, North Sulawesi",
    country: "Indonesia",
    region: "Asia",
    coordinates: [124.9, 1.3],
    language: L.tdn,
    duration: 165,
    description:
      "A grandmother can spend all day in the shops in Brisbane and still think of the house she left in Tondano. Then her family takes her to the Gold Coast to “play the piano.”",
    storyContext: [
      "A grandmother can spend all day in the shops in Brisbane and still think of the house she left in Tondano. Then her family takes her to the Gold Coast to “play the piano.”",
      "The English follows Timothy Brickell’s translation. The collection’s records label the speaker TD01; one of its transcription files uses TN01.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Travel", "Home", "Grandparents", "Humour", "Family"],
    storyType: ["Personal Account", "Anecdote"],
    transcript: PLAYING_THE_PIANO,
    source: {
      credit: "TD01, recorded 2011. Timothy Brickell (2016), Multi-CAST Tondano, mc_tondano_holiday; Geoffrey Haig and Stefan Schnell (eds.), Multi-CAST, University of Bamberg",
      publication: {
        title: "Multi-CAST Tondano, text mc_tondano_holiday (doi:10.48564/unibafd-1nkkj-f9352)",
        url: "https://doi.org/10.48564/unibafd-1nkkj-f9352",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "playing-the-piano",
      "An illustration from Playing the Piano",
      "A scene from the film Playing the Piano",
    ),
  },
  {
    ...CANCEL_1989,
    id: "lore-0250",
    slug: "the-father-in-the-anthill",
    title: "The Father in the Anthill",
    storyteller: "Idon Pandwe",
    storytellerBio:
      "Idon Pandwe told this story at Mkomba, Kashiba, in Zambia, during a storytelling session recorded by Robert Cancel on 31 May 1989.",
    community: "Lunda storytellers of Kashiba",
    place: "Mkomba, Kashiba",
    country: "Zambia",
    region: "Africa",
    coordinates: [28.9, -10.7],
    language: L.bem,
    duration: 256,
    description:
      "A chief orders a village emptied of elders. When a snake coils around his neck, his only hope is a young man who has been sneaking food into an anthill.",
    storyContext: [
      "A chief orders a village emptied of elders. When a snake coils around his neck, his only hope is a young man who has been sneaking food into an anthill.",
      "The English follows Robert Cancel’s published translation. The film uses the sound of the recording only, and keeps the deaths in the story off screen.",
      C16_CANCEL_NOTE,
    ],
    themes: ["Elders", "Wisdom", "Chiefs", "Snakes", "Respect"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: THE_FATHER_IN_THE_ANTHILL,
    source: {
      credit: "Idon Pandwe, “Lunda Storytelling 4,” recorded by Robert Cancel, 31 May 1989, in Robert Cancel, Storytelling in Northern Zambia (Open Book Publishers, 2013), pp. 174–175",
      publication: {
        title: "Open Book Publishers, Lunda Storytelling 4 (doi:10.11647/OBP.0033.05)",
        url: "https://doi.org/10.11647/OBP.0033.05",
      },
      license: BY_3,
      changes: C16_CANCEL_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-father-in-the-anthill",
      "An illustration from The Father in the Anthill",
      "A scene from the film The Father in the Anthill",
    ),
  },
  {
    ...CANCEL_1989,
    id: "lore-0251",
    slug: "dinner-came-to-us",
    title: "Dinner Came to Us",
    storyteller: "George Mwampatisha",
    storytellerBio:
      "George Mwampatisha told this story at Chibale’s Village, Nabwalya, in Zambia, in 1989, in a session recorded by Robert Cancel.",
    community: "Bisa people of Nabwalya",
    place: "Nabwalya, Luangwa Valley",
    country: "Zambia",
    region: "Africa",
    coordinates: [31.8, -11.9],
    language: L.bem,
    duration: 183,
    description:
      "Two drenched hunters follow smoke to a fire. Their hosts are discussing what to eat when a voice in the bush changes who is afraid of whom.",
    storyContext: [
      "Two drenched hunters follow smoke to a fire. Their hosts are discussing what to eat when a voice in the bush changes who is afraid of whom.",
      "The film keeps the teller’s own introduction and the laughter and dancing at the end. The voice in the bush is left unexplained, as the teller leaves it.",
      C16_CANCEL_VIDEO_NOTE,
    ],
    themes: ["Hunting", "Fear", "Hospitality", "Animals", "Humour"],
    storyType: ["Folktale", "Animal Tale"],
    transcript: DINNER_CAME_TO_US,
    source: {
      credit: "George Mwampatisha, “Bisa Storytelling 3,” recorded by Robert Cancel at Chibale’s Village, 1989, in Robert Cancel, Storytelling in Northern Zambia (Open Book Publishers, 2013), pp. 140–141",
      publication: {
        title: "Open Book Publishers, Bisa Storytelling 3 (doi:10.11647/OBP.0033.04)",
        url: "https://doi.org/10.11647/OBP.0033.04",
      },
      license: BY_3,
      changes: C16_CANCEL_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "dinner-came-to-us",
      "An illustration from Dinner Came to Us",
      "A scene from the film Dinner Came to Us",
    ),
  },
  {
    ...PERMITTED("Yaron Matras and Kamal Kelzi", "storyteller"),
    id: "lore-0252",
    slug: "never-take-a-baby-to-market",
    title: "Never Take a Baby to Market",
    storyteller: "Speaker T016",
    storytellerBio:
      "A speaker of the Domari of Aleppo, recorded in western Europe between 2022 and 2024 for a description of the language. The publication identifies the speaker only by the code T016.",
    community: "Dom community of Aleppo",
    place: "Aleppo",
    country: "Syria",
    region: "Asia",
    coordinates: [37.16, 36.2],
    language: { code: "rmt", name: "Domari (Aleppo)", endonym: "Domari" },
    duration: 90,
    description:
      "A mother remembers the baby she could not cool down in Aleppo’s summer market. Twenty-four years later, she tells her daughter about the oath she took that day and the baby in their arms.",
    storyContext: [
      "A mother remembers the baby she could not cool down in Aleppo’s summer market. Twenty-four years later, she tells her daughter about the oath she took that day and the baby in their arms.",
      "Aleppo is where the memory takes place; the recording was made later, in western Europe. The English is condensed from the published interlinear transcript.",
      C16_NOTE,
    ],
    themes: ["Mothers", "Children", "Heat", "Markets", "Promises"],
    storyType: ["Personal Account", "Family Story"],
    transcript: NEVER_TAKE_A_BABY_TO_MARKET,
    source: {
      credit: "Speaker T016, “At the market with a child,” sample 4, in Yaron Matras and Kamal Kelzi, A Description of the Dom Language of Aleppo (Brill, 2026)",
      publication: {
        title: "Domari.org, audio with transcriptions: At the market with a child (sample 4)",
        url: "https://domari.org/resources/audio-with-transcriptions/",
      },
      license: permission("Yaron Matras and Kamal Kelzi", "https://domari.org/resources/audio-with-transcriptions/"),
      changes: C16_PERMITTED_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "never-take-a-baby-to-market",
      "An illustration from Never Take a Baby to Market",
      "A scene from the film Never Take a Baby to Market",
    ),
  },
  {
    ...PERMITTED("The Moth", "storyteller"),
    id: "lore-0253",
    slug: "the-missing-eight",
    title: "The Missing Eight",
    storyteller: "Esther Ngumbi",
    storytellerBio:
      "Esther Ngumbi grew up in Kenya and told this story on stage for The Moth on 10 November 2015.",
    community: "Kenyans",
    place: "Kenya",
    country: "Kenya",
    region: "Africa",
    coordinates: [37.9, 0.0],
    language: L.en,
    duration: 208,
    description:
      "An eraser takes a student from thirty-eighth to third. Then her mother asks to visit the headmistress. This time the surprise is on the girl.",
    storyContext: [
      "An eraser takes a student from thirty-eighth to third. Then her mother asks to visit the headmistress. This time the surprise is on the girl.",
      "The film is a condensed passage of a live performance, and the audience’s laughter is part of it.",
      C16_NOTE,
    ],
    themes: ["School", "Mothers", "Honesty", "Childhood", "Humour"],
    storyType: ["Personal Account", "Anecdote"],
    transcript: THE_MISSING_EIGHT,
    source: {
      credit: "Esther Ngumbi, “Number 38 to 3,” The Moth, recorded 10 November 2015",
      publication: {
        title: "The Moth, Number 38 to 3",
        url: "https://themoth.org/stories/number-38-to-3",
      },
      license: permission("The Moth", "https://themoth.org/stories/number-38-to-3"),
      changes: C16_PERMITTED_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-missing-eight",
      "An illustration from The Missing Eight",
      "A scene from the film The Missing Eight",
    ),
  },
  {
    ...PERMITTED("The Moth", "storyteller"),
    id: "lore-0254",
    slug: "come-lets-cook",
    title: "Come, Let’s Cook",
    storyteller: "Okeoma Erojikwe",
    storytellerBio:
      "Okeoma Erojikwe grew up in eastern Nigeria and told this story for The Moth on 10 September 2020.",
    community: "Igbo families of eastern Nigeria",
    place: "Eastern Nigeria",
    country: "Nigeria",
    region: "Africa",
    coordinates: [7.5, 6.45],
    language: L.en,
    duration: 199,
    description:
      "Okeoma learnt to tell the truth at her grandmother’s side. At sixteen, she has to keep her grandfather’s death from the very woman who taught her. An invitation to cook together gives her an answer she never thought she would get.",
    storyContext: [
      "Okeoma learnt to tell the truth at her grandmother’s side. At sixteen, she has to keep her grandfather’s death from the very woman who taught her. An invitation to cook together gives her an answer she never thought she would get.",
      "The film is abridged from the recording and keeps its pauses.",
      C16_NOTE,
    ],
    themes: ["Grandmothers", "Truth", "Grief", "Cooking", "Family"],
    storyType: ["Personal Account", "Family Story"],
    transcript: COME_LETS_COOK,
    source: {
      credit: "Okeoma Erojikwe, “Honest Colors,” The Moth, recorded 10 September 2020",
      publication: {
        title: "The Moth, Honest Colors",
        url: "https://themoth.org/stories/honest-colors",
      },
      license: permission("The Moth", "https://themoth.org/stories/honest-colors"),
      changes: C16_PERMITTED_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "come-lets-cook",
      "An illustration from Come, Let’s Cook",
      "A scene from the film Come, Let’s Cook",
    ),
  },
  {
    ...LOC_ARCHIVE,
    id: "lore-0255",
    slug: "the-fence-that-brought-him-home",
    title: "The Fence That Brought Him Home",
    storyteller: "Flora Robertson",
    storytellerBio:
      "Flora Robertson lived through the dust storms in Oklahoma and was interviewed by Charles L. Todd and Robert Sonkin in Shafter, California, on 5 August 1940.",
    community: "Dust Bowl migrants from Oklahoma",
    place: "Oklahoma",
    country: "United States",
    region: "North America",
    coordinates: [-97.5, 35.5],
    language: L.en,
    duration: 140,
    description:
      "A black cloud rolls over the house. Even with the lamp lit, Flora cannot see the person beside her. Her husband is still out with the cows.",
    storyContext: [
      "A black cloud rolls over the house. Even with the lamp lit, Flora cannot see the person beside her. Her husband is still out with the cows.",
      "Flora remembers the storm as happening in 1934; the interview was recorded six years later in a migrant camp in California. Children’s voices and surface noise are in the original recording.",
      C14_LOC_NOTE,
    ],
    themes: ["Dust Storms", "Marriage", "Farming", "Darkness", "Survival"],
    storyType: ["Historical Memory", "Personal Account"],
    transcript: THE_FENCE_THAT_BROUGHT_HIM_HOME,
    source: {
      credit: "Flora Robertson, interviewed by Charles L. Todd and Robert Sonkin, Shafter, California, 5 August 1940; Charles L. Todd and Robert Sonkin Migrant Workers Collection (AFC 1985/001), American Folklife Center, Library of Congress",
      publication: {
        title: "Library of Congress, American Folklife Center (toddbib000091)",
        url: "https://www.loc.gov/item/toddbib000091/",
      },
      license: { name: "No known restrictions (Library of Congress)", url: "https://www.loc.gov/item/toddbib000091/" },
      changes: C14_LOC_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-fence-that-brought-him-home",
      "An illustration from The Fence That Brought Him Home",
      "A scene from the film The Fence That Brought Him Home",
    ),
  },
  {
    ...LOC_ARCHIVE,
    id: "lore-0256",
    slug: "the-voice-at-the-corner",
    title: "The Voice at the Corner",
    storyteller: "Evelia Andux",
    storytellerBio:
      "Evelia Andux was eleven when this ghost story was recorded in Ybor City, Florida, on 23 August 1939, with prompting from Tony Lopez, also eleven.",
    community: "Ybor City community",
    place: "Ybor City, Tampa, Florida",
    country: "United States",
    region: "North America",
    coordinates: [-82.44, 27.96],
    language: L.es,
    duration: 153,
    description:
      "A stolen supper brings a voice to the corner, then up the steps, then inside the house. Listen to the boy who knows the words without having heard the story.",
    storyContext: [
      "A stolen supper brings a voice to the corner, then up the steps, then inside the house. Listen to the boy who knows the words without having heard the story.",
      "Evelia tells the story in Spanish, and then Tony joins in in English. The film keeps the frightening action out of the pictures.",
      C14_LOC_NOTE,
    ],
    themes: ["Ghosts", "Food", "Children", "Fear", "Family"],
    storyType: ["Ghost Story", "Folktale"],
    transcript: THE_VOICE_AT_THE_CORNER,
    source: {
      credit: "Evelia Andux with Tony Lopez, “A Ghost Story,” Ybor City, Florida, 23 August 1939. Recorded by Stetson Kennedy and Robert Harrison Cook; Florida Folklife from the WPA (AFC 1939/013), American Folklife Center, Library of Congress",
      publication: {
        title: "Library of Congress, Florida Folklife from the WPA (flwpa000196)",
        url: "https://www.loc.gov/item/flwpa000196/",
      },
      license: LOC_WPA_FLORIDA,
      changes: C14_LOC_CHANGES + TRIMMED,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-voice-at-the-corner",
      "An illustration from The Voice at the Corner",
      "A scene from the film The Voice at the Corner",
    ),
  },
  {
    ...PERMITTED("the Archivo Nacional de Chile (Memorias del Siglo XX)", "storytellers"),
    id: "lore-0257",
    slug: "a-month-without-washing-our-hair",
    title: "A Month Without Washing Our Hair",
    storyteller: "María Elena Naguil Nancucheo and María Regina Alarcón Nancucheo",
    storytellerBio:
      "María Elena Naguil Nancucheo and María Regina Alarcón Nancucheo of Caulín, on the island of Chiloé in Chile, recorded these memories together for Memorias del Siglo XX on 17 November 2008.",
    community: "People of Caulín, Chiloé",
    place: "Caulín, Chiloé",
    country: "Chile",
    region: "South America",
    coordinates: [-73.6, -41.83],
    language: L.es,
    duration: 163,
    description:
      "In Caulín two women remember the precautions they took after giving birth. A frightening family memory gives way to helpless laughter about a month without washing their hair.",
    storyContext: [
      "In Caulín two women remember the precautions they took after giving birth. A frightening family memory gives way to helpless laughter about a month without washing their hair.",
      "This is a memory of local beliefs about the weeks after giving birth. Sobreparto is the women’s own word for an illness after childbirth; the film does not present it as a diagnosis.",
      C16_NOTE,
    ],
    themes: ["Childbirth", "Beliefs", "Mothers", "Laughter", "Health"],
    storyType: ["Personal Account", "Historical Memory"],
    transcript: A_MONTH_WITHOUT_WASHING_OUR_HAIR,
    source: {
      credit: "María Elena Naguil Nancucheo and María Regina Alarcón Nancucheo, Los partos en Caulín, 17 November 2008; Memorias del Siglo XX, Archivo Nacional de Chile",
      publication: {
        title: "Memorias del Siglo XX, Los partos en Caulín",
        url: "https://www.memoriasdelsigloxx.cl/601/w3-article-3571.html",
      },
      license: permission("the Archivo Nacional de Chile", "https://www.memoriasdelsigloxx.cl/601/w3-article-3571.html"),
      changes: C16_PERMITTED_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "a-month-without-washing-our-hair",
      "An illustration from A Month Without Washing Our Hair",
      "A scene from the film A Month Without Washing Our Hair",
    ),
  },
  {
    ...LOC_ARCHIVE,
    id: "lore-0258",
    slug: "who-paid-for-the-chicken",
    title: "Who Paid for the Chicken?",
    storyteller: "Martin Noriega",
    storytellerBio:
      "Martin Noriega performed this comic story in Cuban Spanish in Ybor City, Florida, on 25 August 1939, for the WPA folklife recordings.",
    community: "Ybor City community",
    place: "Ybor City, Tampa, Florida",
    country: "United States",
    region: "North America",
    coordinates: [-82.44, 27.96],
    language: L.es,
    duration: 149,
    description:
      "A newlywed brings home no groceries and expects a feast. His wife finds someone to pay for the steak, the potatoes and the chicken. Then her husband comes home early.",
    storyContext: [
      "A newlywed brings home no groceries and expects a feast. His wife finds someone to pay for the steak, the potatoes and the chicken. Then her husband comes home early.",
      "The story is told very fast in Cuban Spanish, with a moment in English, and the English is lightly condensed. The closed door carries the joke.",
      C14_LOC_NOTE,
    ],
    themes: ["Marriage", "Food", "Humour", "Money", "Trickery"],
    storyType: ["Comic Tale", "Folktale"],
    transcript: WHO_PAID_FOR_THE_CHICKEN,
    source: {
      credit: "Martin Noriega, “Story of a Man of Ybor City,” 25 August 1939. Recorded by Stetson Kennedy and Robert Harrison Cook; Florida Folklife from the WPA (AFC 1939/013), American Folklife Center, Library of Congress",
      publication: {
        title: "Library of Congress, Florida Folklife from the WPA (flwpa000189)",
        url: "https://www.loc.gov/item/flwpa000189/",
      },
      license: LOC_WPA_FLORIDA,
      changes: C14_LOC_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "who-paid-for-the-chicken",
      "An illustration from Who Paid for the Chicken?",
      "A scene from the film Who Paid for the Chicken?",
    ),
  },
  {
    ...LOC_INTERVIEW,
    id: "lore-0259",
    slug: "the-plates-began-to-rattle",
    title: "The Plates Began to Rattle",
    storyteller: "Wallace Quarterman",
    storytellerBio:
      "Wallace Quarterman was born into slavery and was recorded on St. Simons Island, Georgia, in June 1935 by Alan Lomax, Zora Neale Hurston and Mary Elizabeth Barnicle.",
    community: "Gullah Geechee community of St. Simons Island",
    place: "St. Simons Island, Georgia",
    country: "United States",
    region: "North America",
    coordinates: [-81.39, 31.22],
    language: { code: "gul", name: "Gullah and English" },
    duration: 142,
    description:
      "Breakfast plates begin rattling. On St. Simons Island, Wallace Quarterman carries word of freedom to the fields. He remembers who received help afterward, and who went without.",
    storyContext: [
      "Breakfast plates begin rattling. On St. Simons Island, Wallace Quarterman carries word of freedom to the fields. He remembers who received help afterward, and who went without.",
      "Three passages are kept in the order they were recorded. The captions draw on the Library’s transcript and keep the Gullah phrasing. The account closes on who was helped after freedom, and who was not.",
      C14_LOC_NOTE,
    ],
    themes: ["Slavery", "Freedom", "Civil War", "Memory", "Justice"],
    storyType: ["Historical Memory", "Personal Account"],
    transcript: THE_PLATES_BEGAN_TO_RATTLE,
    source: {
      credit: "Wallace Quarterman, St. Simons Island, Georgia, June 1935. Alan Lomax, Zora Neale Hurston and Mary Elizabeth Barnicle expedition collection (AFC 1935/001), American Folklife Center, Library of Congress; Voices Remembering Slavery",
      publication: {
        title: "Library of Congress, Voices Remembering Slavery (afc1935001_afs00342a)",
        url: "https://www.loc.gov/item/afc1935001_afs00342a/",
      },
      license: LOC_NO_KNOWN,
      changes: C14_LOC_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "the-plates-began-to-rattle",
      "An illustration from The Plates Began to Rattle",
      "A scene from the film The Plates Began to Rattle",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0260",
    slug: "one-for-one",
    title: "One for One",
    storyteller: "Archive speaker CH02",
    storytellerBio:
      "A speaker of Chirag Dargwa from the village of Chirag, in Dagestan, in the North Caucasus. The archive identifies the storyteller only by the code CH02.",
    community: "Chirag village, Dagestan",
    place: "Chirag, Dagestan",
    country: "Russia",
    region: "Europe",
    coordinates: [47.55, 41.85],
    language: L.chirag,
    duration: 322,
    description:
      "Zahrat finds the family oxen in the dark. She has promised never to tell who helped her. Later, another woman crosses the graveyard on an errand of her own and hears a lullaby.",
    storyContext: [
      "Zahrat finds the family oxen in the dark. She has promised never to tell who helped her. Later, another woman crosses the graveyard on an errand of her own and hears a lullaby.",
      "The story is told as a family account and touches on death in pregnancy and bereavement. The English follows the archive’s aligned translation.",
      MULTI_CAST_FILM_NOTE,
    ],
    themes: ["Spirits", "Promises", "Graveyards", "Lullabies", "Loss"],
    storyType: ["Folktale", "Legend"],
    transcript: ONE_FOR_ONE,
    source: {
      credit: "CH02, chirag_zahrat. Dmitry Ganenkov and Nils N. Schiborr (2025), Multi-CAST Chirag, University of Bamberg",
      publication: {
        title: "Multi-CAST Chirag, text chirag_zahrat (doi:10.48564/unibafd-gryr8-j8p15)",
        url: "https://doi.org/10.48564/unibafd-gryr8-j8p15",
      },
      license: BY_4,
      changes: MULTI_CAST_FILM_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "one-for-one",
      "An illustration from One for One",
      "A scene from the film One for One",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0261",
    slug: "what-we-traded",
    title: "What We Traded",
    storyteller: "A survivor of the Berlin bombing",
    storytellerBio:
      "A survivor of the wartime bombing of Berlin, interviewed by Chris Brockbank on 17 July 2017 for the International Bomber Command Centre Digital Archive. The archive does not name the speaker.",
    community: "Berliners",
    place: "Berlin and Brandenburg",
    country: "Germany",
    region: "Europe",
    coordinates: [13.4, 52.52],
    language: L.en,
    duration: 250,
    description:
      "As children in Berlin they knew the going rate for a scrap of shrapnel. After the war, a family’s best silver could buy a few potatoes. Getting them home was another matter.",
    storyContext: [
      "As children in Berlin they knew the going rate for a scrap of shrapnel. After the war, a family’s best silver could buy a few potatoes. Getting them home was another matter.",
      "The exchange is continuous. The speaker is kept anonymous, as in the archive.",
      C16_IBCC_NOTE,
    ],
    themes: ["War", "Childhood", "Hunger", "Trade", "Survival"],
    storyType: ["Historical Memory", "Personal Account"],
    transcript: WHAT_WE_TRADED,
    source: {
      credit: "Interview with a survivor of the bombing of Berlin, by Chris Brockbank, 17 July 2017; IBCC Digital Archive, University of Lincoln. Contributors Julie Williams and Maureen Clarke",
      publication: {
        title: "IBCC Digital Archive, Interview with a survivor of the bombing of Berlin",
        url: "https://ibccdigitalarchive.lincoln.ac.uk/collections/document/3329",
      },
      license: BY_NC_4,
      changes: C16_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "what-we-traded",
      "An illustration from What We Traded",
      "A scene from the film What We Traded",
    ),
  },
  {
    ...SA_OPEN,
    id: "lore-0262",
    slug: "a-cat-and-you-can-talk",
    title: "A Cat, and You Can Talk?",
    storyteller: "Mari Karmen and Mercedes Lekerika Libano",
    storytellerBio:
      "The sisters Mari Karmen Lekerika Libano and Mercedes Lekerika Libano were recorded in Leioa, Bizkaia, on 21 October 1988 by Jokin Axpe and Isabel Lete.",
    community: "Basque speakers of Leioa",
    place: "Leioa, Bizkaia",
    country: "Spain",
    region: "Europe",
    coordinates: [-2.98, 43.33],
    language: { code: "eu", name: "Basque (Western dialect)", endonym: "Euskara" },
    duration: 115,
    description:
      "Start with a question about what their mother used to tell them. One sister offers flying pigs, then a cat that speaks. Her sister knows exactly who will turn up the next day with a broken arm.",
    storyContext: [
      "Start with a question about what their mother used to tell them. One sister offers flying pigs, then a cat that speaks. Her sister knows exactly who will turn up the next day with a broken arm.",
      "The English is a new rendering of the published dialect transcript. The archive’s own video of the sisters is kept for the exchange about the neighbour and their last laugh.",
      C16_AHOTSAK_NOTE,
    ],
    themes: ["Sisters", "Talking Animals", "Neighbours", "Humour", "Mothers"],
    storyType: ["Folktale", "Legend"],
    transcript: A_CAT_AND_YOU_CAN_TALK,
    source: {
      credit: "Mari Karmen Lekerika Libano and Mercedes Lekerika Libano, LOA-001-005, Leioa, 21 October 1988. Recorded by Jokin Axpe and Isabel Lete; IRALEren Bizkaiera Bilduma, Euskal Herriko Ahotsak, Badihardugu Euskara Elkartea",
      publication: {
        title: "Euskal Herriko Ahotsak, Leioa LOA-001-005",
        url: "https://ahotsak.eus/leioa/pasarteak/loa-001-005/",
      },
      license: AHOTSAK_SA,
      changes: C16_SA_CHANGES + TRIMMED,
    },
    publicationDate: "2026-12-30",
    ...images(
      "a-cat-and-you-can-talk",
      "An illustration from A Cat, and You Can Talk?",
      "A scene from the film A Cat, and You Can Talk?",
    ),
  },
  {
    ...PERMITTED("Imperial War Museums", "storyteller"),
    id: "lore-0263",
    slug: "overnight-an-enemy",
    title: "Overnight, an Enemy",
    storyteller: "Maria Beate “Bea” Green",
    storytellerBio:
      "Bea Green was born in Munich, came to Britain from Germany as a young person, and recorded this memory for Imperial War Museums in 1999.",
    community: "Jewish refugees in Wales",
    place: "Wales",
    country: "United Kingdom",
    region: "Europe",
    coordinates: [-3.8, 52.3],
    language: L.en,
    duration: 108,
    description:
      "Between the thirteenth and the fourteenth of March, Bea turns sixteen. At a police station in Wales she is given a little grey book. Decades later she remembers the cold in her fingers and the private promise she made.",
    storyContext: [
      "Between the thirteenth and the fourteenth of March, Bea turns sixteen. At a police station in Wales she is given a little grey book. Decades later she remembers the cold in her fingers and the private promise she made.",
      "The pictures evoke objects and places, including a booklet like the one in the story. They do not reconstruct any real document or photograph.",
      C16_NOTE,
    ],
    themes: ["Refugees", "War", "Identity", "Birthdays", "Promises"],
    storyType: ["Historical Memory", "Personal Account"],
    transcript: OVERNIGHT_AN_ENEMY,
    source: {
      credit: "Maria Beate Green, recorded by Imperial War Museums, 1999 (IWM 19796). Excerpt shared by the Jewish History Association of Wales on People’s Collection Wales",
      publication: {
        title: "Imperial War Museums, Green, Maria Beate (IWM 19796)",
        url: "https://www.iwm.org.uk/collections/item/object/80018250",
      },
      license: permission("Imperial War Museums", "https://www.iwm.org.uk/collections/item/object/80018250"),
      changes: C16_PERMITTED_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "overnight-an-enemy",
      "An illustration from Overnight, an Enemy",
      "A scene from the film Overnight, an Enemy",
    ),
  },
  {
    ...PERMITTED("Amarjit Kaur and the Centre for Stories", "storyteller"),
    id: "lore-0264",
    slug: "dear-adrienne",
    title: "Dear Adrienne",
    storyteller: "Amarjit Kaur",
    storytellerBio:
      "Amarjit Kaur told this story with Sukhjit Khalsa for Saga Sisterhood at the Centre for Stories, recorded on 14 August 2019.",
    community: "Sikh families in New Zealand and Australia",
    place: "Wellington",
    country: "New Zealand",
    region: "Oceania",
    coordinates: [174.78, -41.29],
    language: L.en,
    duration: 228,
    description:
      "A stranger at a Wellington bus stop runs an errand for Amarjit and becomes part of the family. Years later, the one letter with her new address is missing. It takes a daughter’s search and an email only two words long to find her again.",
    storyContext: [
      "A stranger at a Wellington bus stop runs an errand for Amarjit and becomes part of the family. Years later, the one letter with her new address is missing. It takes a daughter’s search and an email only two words long to find her again.",
      "The source’s heading spells the name Adrianne; the telling and the transcript use Adrienne, which the film keeps.",
      C16_NOTE,
    ],
    themes: ["Friendship", "Kindness", "Migration", "Letters", "Reunion"],
    storyType: ["Personal Account", "Family Story"],
    transcript: DEAR_ADRIENNE,
    source: {
      credit: "Amarjit Kaur with Sukhjit Khalsa, “Looking for Adrianne Smith,” Saga Sisterhood, Centre for Stories, recorded 14 August 2019. © 2019 Amarjit Kaur",
      publication: {
        title: "Centre for Stories, Looking for Adrianne Smith",
        url: "https://centreforstories.com/stories/saga-sisterhood/amarjit-kaur-looking-for-adrianne-smith/",
      },
      license: permission("Amarjit Kaur and the Centre for Stories", "https://centreforstories.com/stories/saga-sisterhood/amarjit-kaur-looking-for-adrianne-smith/"),
      changes: C16_PERMITTED_CHANGES,
    },
    publicationDate: "2026-12-30",
    ...images(
      "dear-adrienne",
      "An illustration from Dear Adrienne",
      "A scene from the film Dear Adrienne",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0265",
    slug: "two-buckets-on-the-moon",
    title: "Two Buckets on the Moon",
    storyteller: "Ogduo Aksyonova",
    storytellerBio:
      "Ogduo Aksyonova was recorded in 1990 speaking Dolgan. The recording is held in the INEL Dolgan Corpus 2.0, part of the INEL corpora at Universität Hamburg.",
    community: "Dudinka, Taymyr, Russia",
    place: "Dudinka, Taymyr",
    country: "Russia",
    region: "Europe",
    coordinates: [86.18, 69.4],
    language: { code: "dlg", name: "Dolgan" },
    subtitleLanguages: [L.en],
    duration: 180,
    description:
      "Anys hauls wood all winter, yet she is the only one in the house who cannot get warm. One night, looking down through a hole in the ice, she finds someone willing to listen. Ogduo Aksyonova tells us why the dogs still howl.",
    storyContext: [
      "Anys hauls wood all winter, yet she is the only one in the house who cannot get warm. One night, looking down through a hole in the ice, she finds someone willing to listen. Ogduo Aksyonova tells us why the dogs still howl.",
      "All winter the moon gives light without warmth. By the last line, even the dogs know what it has done for her.",
      C18_NOTE,
    ],
    themes: ["The Moon", "Orphans", "Winter", "Dogs", "Kindness"],
    storyType: ["Origin Story", "Folktale"],
    transcript: TWO_BUCKETS_ON_THE_MOON,
    source: {
      credit: "Ogduo Aksyonova (Evdokiya Egorovna Aksyonova, AkEE), 1990. English translation by Chris Lasse Däbritz, adapted for subtitles. Chris Lasse Däbritz, Nina Kudryakova and Eugénie Stapert (2022). INEL Dolgan Corpus, v2.0. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording AkEE_19900810_GirlAnys_flk",
      publication: {
        title: "INEL Dolgan Corpus 2.0 · The girl Anys",
        url: "https://hdl.handle.net/11022/0000-0007-F9A7-4",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "two-buckets-on-the-moon",
      "An illustration from Two Buckets on the Moon",
      "A scene from the film Two Buckets on the Moon",
    ),
  },
  {
    ...PD_OPEN,
    id: "lore-0266",
    slug: "how-do-you-want-it-cut",
    title: "How Do You Want It Cut?",
    storyteller: "Thomas H. Begay",
    storytellerBio:
      "Thomas H. Begay, a Diné veteran of the U.S. Marine Corps, served as a Navajo Code Talker in the Second World War. This interview was published by DVIDS in 2023.",
    community: "New Mexico and Arizona, USA",
    place: "Navajo Nation, New Mexico and Arizona",
    country: "United States",
    region: "North America",
    coordinates: [-109.0, 36.0],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 173,
    description:
      "In the summer of 1943, Thomas Begay went to Flagstaff looking for work. Nobody would hire Begay, so the Marines it was. The Diné veteran, later a Navajo Code Talker, remembers two small surprises from the first days as a recruit: one involves a mirror, the other the last thing left on a plate. Listen for the laugh that comes before the story of the barber.",
    storyContext: [
      "In the summer of 1943, Thomas Begay went to Flagstaff looking for work. Nobody would hire Begay, so the Marines it was. The Diné veteran, later a Navajo Code Talker, remembers two small surprises from the first days as a recruit: one involves a mirror, the other the last thing left on a plate. Listen for the laugh that comes before the story of the barber.",
      "The Diné veteran, who became a Navajo Code Talker, remembers two small surprises from the first days as a recruit. One involves a mirror. The other is the last thing left on the plate. Listen to the laugh that comes just before Begay tells us what the barber did.",
      C18_NOTE,
      C18_DVIDS_NOTE,
    ],
    themes: ["War", "Navajo Code Talkers", "Humour", "Youth", "Identity"],
    storyType: ["Personal Account", "Historical Memory"],
    transcript: HOW_DO_YOU_WANT_IT_CUT,
    source: {
      credit: "Thomas H. Begay, recorded in Albuquerque, New Mexico, November 2, 2023. U.S. Marine Corps video by Cpl. Joshua Munsen and Sgt. Oneg Plisner, Defense Media Activity, via DVIDS, 231102-M-WJ192-2915. Excerpt 01:56.05–04:23.25. No U.S. government endorsement implied",
      publication: {
        title: "Thomas Begay Navajo Code Talker Interview • DVIDS 941961",
        url: "https://www.dvidshub.net/video/941961/thomas-begay-navajo-code-talker-interview",
      },
      license: PUBLIC_DOMAIN,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "how-do-you-want-it-cut",
      "An illustration from How Do You Want It Cut?",
      "A scene from the film How Do You Want It Cut?",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0267",
    slug: "the-men-who-fought-the-sea",
    title: "The Men Who Fought the Sea",
    storyteller: "Archive speaker KL02",
    storytellerBio:
      "A speaker of Kalamang from Karas Islands, West Papua, Indonesia, recorded in 2018. The archive identifies the storyteller only by the code KL02.",
    community: "Karas Islands, Indonesia",
    place: "Karas Islands, West Papua",
    country: "Indonesia",
    region: "Asia",
    coordinates: [132.8, -3.6],
    language: L.kgv,
    subtitleLanguages: [L.en],
    duration: 228,
    description:
      "The sea has gone out so far that a woman sees the perfect place for a garden. No trees to fell. No brush to burn. By the time the villagers walk home, the first of their plantings have already reached the beach.",
    storyContext: [
      "The sea has gone out so far that a woman sees the perfect place for a garden. No trees to fell. No brush to burn. By the time the villagers walk home, the first of their plantings have already reached the beach.",
      "Listen for the moment a wave becomes a suspect. Soon the men are on the beach with axes and spears.",
      C18_NOTE,
    ],
    themes: ["The Sea", "Gardens", "Villages", "Humour", "Foolishness"],
    storyType: ["Comic Tale", "Folktale"],
    transcript: THE_MEN_WHO_FOUGHT_THE_SEA,
    source: {
      credit: "KL02, recorded 2018. Eline Visser (2021). Multi-CAST Kalamang, mc_kalamang_kuawi. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Kalamang · mc_kalamang_kuawi",
        url: "https://doi.org/10.48564/unibafd-z9wt8-jwd54",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "the-men-who-fought-the-sea",
      "An illustration from The Men Who Fought the Sea",
      "A scene from the film The Men Who Fought the Sea",
    ),
  },
  {
    ...SA_OPEN,
    id: "lore-0268",
    slug: "my-first-pupils-were-dolls",
    title: "My First Pupils Were Dolls",
    storyteller: "Lília Jonat Stein",
    storytellerBio:
      "Lília Jonat Stein speaks East Pomeranian in Domingos Martins, Espírito Santo, Brazil, and was recorded for Wikitongues on 23 July 2021.",
    community: "Domingos Martins, Espírito Santo, Brazil",
    place: "Domingos Martins, Espírito Santo",
    country: "Brazil",
    region: "South America",
    coordinates: [-40.66, -20.36],
    language: { code: "pom", name: "East Pomeranian", endonym: "Pomerisch" },
    subtitleLanguages: [L.en],
    duration: 213,
    description:
      "Lília lined up the dolls and wrote on a plank with charcoal. Then came the years of farm work instead of school. Later, the soot in Lília’s nose every morning gave away the studying done at night by kerosene light.",
    storyContext: [
      "Lília lined up the dolls and wrote on a plank with charcoal. Then came the years of farm work instead of school. Later, the soot in Lília’s nose every morning gave away the studying done at night by kerosene light.",
      "The plank is Lília’s first blackboard. By the end of the story, Lília is teaching other teachers how to write in the language of Lília’s childhood.",
      C18_VIDEO_NOTE,
    ],
    themes: ["School", "Childhood", "Farming", "Language", "Learning"],
    storyType: ["Personal Account", "Life Story"],
    transcript: MY_FIRST_PUPILS_WERE_DOLLS,
    source: {
      credit: "Lília Jonat Stein, recorded by Julio Bremenkamp in Domingos Martins, Brazil. Wikitongues, 2021. Original interview through 03:06.7, outro removed. English captions adapted and retimed from Wikitongues. This adaptation is available under CC BY-SA 4.0",
      publication: {
        title: "Wikitongues, The East Pomeranian language, casually spoken, 23 July 2021",
        url: "https://www.youtube.com/watch?v=fiOglXiVbjo",
      },
      license: BY_SA_4,
      changes: "Adapted by LORE: picture reframed, sound levelled, English captions edited for reading and timing, and titles. Original voice and video retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "my-first-pupils-were-dolls",
      "A still from My First Pupils Were Dolls",
      "A scene from the film My First Pupils Were Dolls",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0269",
    slug: "tomorrow-ill-say-yes",
    title: "Tomorrow I’ll Say Yes",
    storyteller: "Klavdiya Plotnikova",
    storytellerBio:
      "Klavdiya Plotnikova was recorded in 1964 speaking Kamas. The recording is held in the INEL Kamas Corpus 2.0, part of the INEL corpora at Universität Hamburg.",
    community: "Abalakovo, Krasnoyarsk Krai, Russia",
    place: "Abalakovo, Krasnoyarsk Krai",
    country: "Russia",
    region: "Europe",
    coordinates: [96.0, 55.5],
    language: { code: "xas", name: "Kamas" },
    subtitleLanguages: [L.en],
    duration: 73,
    description:
      "The crane crosses the marsh with a proposal. By the time the heron has made up her mind, he has changed his. Klavdiya Plotnikova needs less than a minute to tell a love story that has yet to end.",
    storyContext: [
      "The crane crosses the marsh with a proposal. By the time the heron has made up her mind, he has changed his. Klavdiya Plotnikova needs less than a minute to tell a love story that has yet to end.",
      "Leave room for Plotnikova’s last word. The teller can bring the story to an end even if the two birds can’t.",
      C18_NOTE,
    ],
    themes: ["Birds", "Love", "Indecision", "Marriage", "Humour"],
    storyType: ["Fable", "Animal Tale"],
    transcript: TOMORROW_ILL_SAY_YES,
    source: {
      credit: "Klavdiya Zakharovna Plotnikova (PKZ). Recorded by Ago Künnap, 1964–1969. English translation by Tiina Klooster, adapted for subtitles. Valentin Gusev, Tiina Klooster and Beáta Wagner-Nagy (2023). INEL Kamas Corpus, v2.0. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording PKZ_196X_CraneAndHeron_flk",
      publication: {
        title: "INEL Kamas Corpus 2.0 · Crane and heron",
        url: "https://hdl.handle.net/11022/0000-0007-FC25-4",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "tomorrow-ill-say-yes",
      "An illustration from Tomorrow I’ll Say Yes",
      "A scene from the film Tomorrow I’ll Say Yes",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0270",
    slug: "two-eyes-and-a-mouth",
    title: "Two Eyes and a Mouth",
    storyteller: "Archive speaker MP05",
    storytellerBio:
      "A speaker of Matukar Panau from Matukar, Madang, Papua New Guinea, recorded in 2018. The archive identifies the storyteller only by the code MP05.",
    community: "Madang, Papua New Guinea",
    place: "Matukar, Madang",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [145.8, -5.0],
    language: L.mjk,
    subtitleLanguages: [L.en],
    duration: 253,
    description:
      "A fisherman is sure his canoe is full. On shore he finds it empty. After a terrible quarrel, his little brother comes to him in a dream with instructions for tending a tree the village has never seen.",
    storyContext: [
      "A fisherman is sure his canoe is full. On shore he finds it empty. After a terrible quarrel, his little brother comes to him in a dream with instructions for tending a tree the village has never seen.",
      "The storyteller begins with something the village once lacked. The last question asks you to take a closer look at something familiar.",
      C18_NOTE,
    ],
    themes: ["Brothers", "Dreams", "Coconuts", "Fishing", "Grief"],
    storyType: ["Origin Story", "Folktale"],
    transcript: TWO_EYES_AND_A_MOUTH,
    source: {
      credit: "MP05, recorded 2018. Danielle Barth, Kira Davey & Maria Matheas (2023). Recording by Danielle Barth. The corpus credits community help with transcription and translation, especially Kadagoi Rawad Forepiso and Rudolf Raward. Multi-CAST Matukar Panau, mc_matukar_niu. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Matukar Panau · mc_matukar_niu",
        url: "https://doi.org/10.48564/unibafd-0sa31-g8r71",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "two-eyes-and-a-mouth",
      "An illustration from Two Eyes and a Mouth",
      "A scene from the film Two Eyes and a Mouth",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0271",
    slug: "the-road-to-kumukh",
    title: "The Road to Kumukh",
    storyteller: "Archive speaker CH04",
    storytellerBio:
      "A speaker of Chirag Dargwa from Chirag, Dagestan, Russia, recorded in 2014. The archive identifies the storyteller only by the code CH04.",
    community: "Dagestan, Russia",
    place: "Chirag, Dagestan",
    country: "Russia",
    region: "Europe",
    coordinates: [47.55, 41.85],
    language: L.chirag,
    subtitleLanguages: [L.en],
    duration: 204,
    description:
      "Two classmates want to visit family in Kumukh. Their chance comes when a group of older women sets out by donkey to sell wild leeks. The hard part is finding a ride for the last stretch. Uncle Sahdu is sure he knows how to stop a truck.",
    storyContext: [
      "Two classmates want to visit family in Kumukh. Their chance comes when a group of older women sets out by donkey to sell wild leeks. The hard part is finding a ride for the last stretch. Uncle Sahdu is sure he knows how to stop a truck.",
      "Uncle Sahdu’s shout is in Lak. The driver’s reply gives the whole traveling party something to remember.",
      C18_NOTE,
    ],
    themes: ["Childhood", "Travel", "Friendship", "Humour", "Villages"],
    storyType: ["Personal Account", "Childhood Memory"],
    transcript: THE_ROAD_TO_KUMUKH,
    source: {
      credit: "CH04, recorded 2014. Dmitry Ganenkov & Nils N. Schiborr (2025). Recording and translation by Dmitry Ganenkov. Multi-CAST Chirag, mc_chirag_sapsap. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Chirag · mc_chirag_sapsap",
        url: "https://doi.org/10.48564/unibafd-gryr8-j8p15",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "the-road-to-kumukh",
      "An illustration from The Road to Kumukh",
      "A scene from the film The Road to Kumukh",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0272",
    slug: "bring-me-water",
    title: "Bring Me Water",
    storyteller: "Nina Ashlyapkina",
    storytellerBio:
      "Nina Ashlyapkina was recorded in 1969 speaking Forest Enets. The recording is held in the INEL Enets Corpus 1.1, part of the INEL corpora at Universität Hamburg.",
    community: "Potapovo, Taymyr, Russia",
    place: "Potapovo, Taymyr",
    country: "Russia",
    region: "Europe",
    coordinates: [86.3, 68.7],
    language: { code: "enf", name: "Forest Enets" },
    subtitleLanguages: [L.en],
    duration: 129,
    description:
      "Four children each have a reason why they cannot fetch their mother a drink. She sits and thinks for a long time. Watch what becomes of her thimble.",
    storyContext: [
      "Four children each have a reason why they cannot fetch their mother a drink. She sits and thinks for a long time. Watch what becomes of her thimble.",
      "First the children take turns answering. After their mother’s decision they all want to speak at once.",
      C18_NOTE,
    ],
    themes: ["Mothers", "Children", "Birds", "Water", "Transformation"],
    storyType: ["Origin Story", "Folktale"],
    transcript: BRING_ME_WATER,
    source: {
      credit: "Nina Ilyinichna Ashlyapkina (ANI). Recorded by Irina Petrovna Sorokina, 1969. English translation by Andrey Shluinsky and Natalia Kim, adapted for subtitles. Andrey Shluinsky, Olesya Khanina and Beáta Wagner-Nagy (2025). INEL Enets Corpus, v1.1. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording ANI_1969_Cuckoo_flk",
      publication: {
        title: "INEL Enets Corpus 1.1 · The cuckoo",
        url: "https://hdl.handle.net/11022/0000-0008-005C-1",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "bring-me-water",
      "An illustration from Bring Me Water",
      "A scene from the film Bring Me Water",
    ),
  },
  {
    ...CANCEL_1989,
    id: "lore-0273",
    slug: "come-back-tomorrow",
    title: "Come Back Tomorrow",
    storyteller: "Chipioka Patrick",
    storytellerBio:
      "Chipioka Patrick told this riddle at Mukupa Katandula, in Zambia, in 1989, in a session recorded by Robert Cancel.",
    community: "Mukupa Katandula, Zambia",
    place: "Mukupa Katandula",
    country: "Zambia",
    region: "Africa",
    coordinates: [29.5, -8.6],
    language: { code: "bem", name: "Bemba (Tabwa tradition)", endonym: "Ichibemba" },
    subtitleLanguages: [L.en],
    duration: 116,
    description:
      "A bachelor takes a wife. His mother-in-law becomes pregnant. His own mother gives birth. When Robert Cancel asks Chipioka Patrick to explain, the people gathered round have an excellent suggestion about who should pay for the answer.",
    storyContext: [
      "A bachelor takes a wife. His mother-in-law becomes pregnant. His own mother gives birth. When Robert Cancel asks Chipioka Patrick to explain, the people gathered round have an excellent suggestion about who should pay for the answer.",
      "Stay with the exchange after Patrick offers to stop. That’s when the audience decides what an answer should cost.",
      C18_VIDEO_NOTE,
    ],
    themes: ["Family", "Riddles", "Marriage", "Humour", "Audience"],
    storyType: ["Riddle", "Folktale"],
    transcript: COME_BACK_TOMORROW,
    source: {
      credit: "Chipioka Patrick, with Robert Cancel and listeners, 16 January 1989. Field recording by Robert Cancel for Storytelling in Northern Zambia, Open Book Publishers. The English captions have been condensed and retimed. Source clip 00:08–01:44",
      publication: {
        title: "Robert Cancel, Tabwa Storytelling 4, Open Book Publishers, 2013",
        url: "https://commons.wikimedia.org/wiki/File:Chipioka_Patrick,_%22Tabwa_Storytelling_4%22.webm",
      },
      license: BY_3,
      changes: "Adapted by LORE: picture reframed, sound levelled, English captions edited for reading and timing, and titles. Original voice and video retained; no music added." + TRIMMED,
    },
    publicationDate: "2026-12-31",
    ...images(
      "come-back-tomorrow",
      "A still from Come Back Tomorrow",
      "A scene from the film Come Back Tomorrow",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0274",
    slug: "the-friend-who-never-left-me",
    title: "The Friend Who Never Left Me",
    storyteller: "Archive speaker AR02",
    storytellerBio:
      "A speaker of Arta from Nagtipunan, Quirino, Luzon, Philippines, recorded in 2018. The archive identifies the storyteller only by the code AR02.",
    community: "Luzon, Philippines",
    place: "Nagtipunan, Quirino, Luzon",
    country: "Philippines",
    region: "Asia",
    coordinates: [121.6, 16.2],
    language: L.atz,
    subtitleLanguages: [L.en],
    duration: 195,
    description:
      "Whatever the two friends brought down in the forest, they split right down the middle. The others in their hunting party had no such arrangement. One day, the boys walked away together and found a flooded river between them and home.",
    storyContext: [
      "Whatever the two friends brought down in the forest, they split right down the middle. The others in their hunting party had no such arrangement. One day, the boys walked away together and found a flooded river between them and home.",
      "The river crossing takes only a moment in the telling. It lasts much longer when the boys have to explain it to a mother.",
      C18_NOTE,
    ],
    themes: ["Friendship", "Hunting", "Rivers", "Sharing", "Childhood"],
    storyType: ["Personal Account", "Childhood Memory"],
    transcript: THE_FRIEND_WHO_NEVER_LEFT_ME,
    source: {
      credit: "AR02, recorded 2018. Yukinori Kimoto (2019). Multi-CAST Arta, mc_arta_arsenyo. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Arta · mc_arta_arsenyo",
        url: "https://doi.org/10.48564/unibafd-c0jd0-7qt52",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "the-friend-who-never-left-me",
      "An illustration from The Friend Who Never Left Me",
      "A scene from the film The Friend Who Never Left Me",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0275",
    slug: "the-iron-necklace",
    title: "The Iron Necklace",
    storyteller: "Tatyana Bolina",
    storytellerBio:
      "Tatyana Bolina was recorded in 2019 speaking Evenki. The recording is held in the INEL Evenki Corpus 2.1, part of the INEL corpora at Universität Hamburg.",
    community: "Khantayskoye Ozero, Taymyr, Russia",
    place: "Khantayskoye Ozero, Taymyr",
    country: "Russia",
    region: "Europe",
    coordinates: [91.2, 68.4],
    language: { code: "evn", name: "Evenki" },
    subtitleLanguages: [L.en],
    duration: 105,
    description:
      "A hunter spends years wondering what became of his daughter. Then one day the men at his camp glimpse a dark shape across the marsh. A small piece of iron tells him what he has been looking at.",
    storyContext: [
      "A hunter spends years wondering what became of his daughter. Then one day the men at his camp glimpse a dark shape across the marsh. A small piece of iron tells him what he has been looking at.",
      "Bolina tells us what the bear once was in the very first breath of the story. The suspense lies in how long it will take the hunter to know.",
      C18_NOTE,
    ],
    themes: ["Bears", "Daughters", "Hunting", "Transformation", "Loss"],
    storyType: ["Origin Story", "Folktale"],
    transcript: THE_IRON_NECKLACE,
    source: {
      credit: "Tatyana Vasilievna Bolina (BTV). Recorded by Alexandre Arkhipov in Moscow, 2019. English translation by Chris Lasse Däbritz, adapted for subtitles. Chris Lasse Däbritz, Valentin Gusev and Natalia Stoynova (2026). INEL Evenki Corpus, v2.1. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording BTV_20190815_BearWasGirl_flk",
      publication: {
        title: "INEL Evenki Corpus 2.1 · Bear who was a girl",
        url: "https://hdl.handle.net/11022/0000-0008-034C-0",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "the-iron-necklace",
      "An illustration from The Iron Necklace",
      "A scene from the film The Iron Necklace",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0276",
    slug: "right-way-up",
    title: "Right Way Up",
    storyteller: "Jill White",
    storytellerBio:
      "Jill White grew up travelling between Whakatāne and Te Teko, in New Zealand, and was interviewed by Leanne Hickman in 2021 for the Ian Matheson City Archives.",
    community: "Whakatāne and Te Teko, New Zealand",
    place: "Whakatāne and Te Teko",
    country: "New Zealand",
    region: "Oceania",
    coordinates: [176.99, -37.95],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 160,
    description:
      "Jill White’s father built a canopy over the back of the family’s little truck. The children had a mattress on the floor and a fine view of every motorist they could wave at all the way to Whakatāne. On the trip home from the grandparents’ place, a single nail changed the angle of that view. Nobody was hurt, and the story of what the neighbours did next brings Jill to helpless laughter.",
    storyContext: [
      "Jill White’s father built a canopy over the back of the family’s little truck. The children had a mattress on the floor and a fine view of every motorist they could wave at all the way to Whakatāne. On the trip home from the grandparents’ place, a single nail changed the angle of that view. Nobody was hurt, and the story of what the neighbours did next brings Jill to helpless laughter.",
      "On the trip home from the grandparents’ place, a single nail changed the angle of that view. Nobody was hurt. As White tells interviewer Leanne Hickman what the neighbours did next, the laughter takes over and the story has to pause.",
      C18_NOTE,
    ],
    themes: ["Family", "Travel", "Accidents", "Humour", "Neighbours"],
    storyType: ["Personal Account", "Childhood Memory"],
    transcript: RIGHT_WAY_UP,
    source: {
      credit: "Ian Matheson City Archives, “Oral interview - Jill White,” March 25, 2021, Manawatū Heritage, 2021Au_IMCA-DigitalArchive_034756. Interviewed by Leanne Hickman. CC BY 4.0, Two excerpts in their original order, level adjustment, English captions and illustrative visuals added by LORE",
      publication: {
        title: "Oral interview – Jill White • Ian Matheson City Archives",
        url: "https://manawatuheritage.pncc.govt.nz/item/4618c283-1a99-45a4-82e9-a8dba449baea",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "right-way-up",
      "An illustration from Right Way Up",
      "A scene from the film Right Way Up",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0277",
    slug: "the-rain-tray",
    title: "The Rain Tray",
    storyteller: "Marua Bai",
    storytellerBio:
      "Marua Bai, a Komnzo speaker from Rouku in Western Province, Papua New Guinea, was recorded in 2011 by Christian Döhler.",
    community: "Western Province, Papua New Guinea",
    place: "Rouku, Western Province",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [141.6, -8.9],
    language: L.tci,
    subtitleLanguages: [L.en],
    duration: 197,
    description:
      "Marua Bai remembers being taught by a father how to call down rain. A tray carved like a little canoe holds a stone and a row of bottles. But after the rain comes, who will know when it is time to stop?",
    storyContext: [
      "Marua Bai remembers being taught by a father how to call down rain. A tray carved like a little canoe holds a stone and a row of bottles. But after the rain comes, who will know when it is time to stop?",
      "Listen for the moment Marua Bai names the stone. It belonged to the family, and Marua Bai remembers just where it sat.",
      C18_NOTE,
    ],
    themes: ["Rain", "Fathers", "Knowledge", "Weather", "Tradition"],
    storyType: ["Personal Account", "Family Story"],
    transcript: THE_RAIN_TRAY,
    source: {
      credit: "Marua Bai, No kzi, 10 August 2011. Recorded and annotated by Christian Döhler. English adapted from the field translation in the original ELAN file",
      publication: {
        title: "tci20110810-01 - No kzi · Zenodo",
        url: "https://doi.org/10.5281/zenodo.1209855",
      },
      license: BY_NC_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "the-rain-tray",
      "An illustration from The Rain Tray",
      "A scene from the film The Rain Tray",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0278",
    slug: "a-hair-from-its-tail",
    title: "A Hair from Its Tail",
    storyteller: "Archive speaker TS02",
    storytellerBio:
      "A speaker of Tabasaran from Southern Dagestan, Russia, recorded in 2010. The archive identifies the storyteller only by the code TS02.",
    community: "Dagestan, Russia",
    place: "Southern Dagestan",
    country: "Russia",
    region: "Europe",
    coordinates: [47.9, 41.95],
    language: L.tab,
    subtitleLanguages: [L.en],
    duration: 251,
    description:
      "A father asks his three sons to guard his grave. What the first son sees in a storm frightens him into silence. Only the youngest stays on the horse long enough to ask why it keeps digging.",
    storyContext: [
      "A father asks his three sons to guard his grave. What the first son sees in a storm frightens him into silence. Only the youngest stays on the horse long enough to ask why it keeps digging.",
      "Two brothers give the same answer when they come home. By the second time, its meaning has changed.",
      C18_NOTE,
    ],
    themes: ["Brothers", "Horses", "Graves", "Courage", "Fathers"],
    storyType: ["Wonder Tale", "Folktale"],
    transcript: A_HAIR_FROM_ITS_TAIL,
    source: {
      credit: "TS02, recorded 2010. Natalia Bogomolova, Dmitry Ganenkov & Nils N. Schiborr (2021). Recorded by Natalia Bogomolova with Dmitry Ganenkov. Transcription and translation by Natalia Bogomolova. Multi-CAST Tabasaran, mc_tabasaran_horse. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Tabasaran · mc_tabasaran_horse",
        url: "https://doi.org/10.48564/unibafd-vqjky-k8g84",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "a-hair-from-its-tail",
      "An illustration from A Hair from Its Tail",
      "A scene from the film A Hair from Its Tail",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0279",
    slug: "what-i-owed",
    title: "What I Owed",
    storyteller: "Archive speaker KM03",
    storytellerBio:
      "A speaker of Kamang from Alor Island, Indonesia, recorded in 2020. The archive identifies the storyteller only by the code KM03.",
    community: "Alor Island, Indonesia",
    place: "Alor Island",
    country: "Indonesia",
    region: "Asia",
    coordinates: [124.8, -8.25],
    language: L.woi,
    subtitleLanguages: [L.en],
    duration: 144,
    description:
      "Water, vegetables, pigs, rice. A man remembers walking the main road to ask a mother’s relatives for what was needed. Long after repaying those gifts, the teller sits at home and wonders what the grandchildren will need tomorrow.",
    storyContext: [
      "Water, vegetables, pigs, rice. A man remembers walking the main road to ask a mother’s relatives for what was needed. Long after repaying those gifts, the teller sits at home and wonders what the grandchildren will need tomorrow.",
      "The list of things received in childhood is precise. The question of what to give the grandchildren is still open.",
      C18_NOTE,
    ],
    themes: ["Family", "Gifts", "Debt", "Grandchildren", "Farming"],
    storyType: ["Personal Account", "Family Story"],
    transcript: WHAT_I_OWED,
    source: {
      credit: "KM03, recorded 2020. Katherine Walker, George Saad, Antoinette Schapper & Clemens Mayer (2026). Recorded, transcribed and translated by George Saad. Multi-CAST Kamang, mc_kamang_feri. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Kamang · mc_kamang_feri",
        url: "https://doi.org/10.48564/unibafd-ryx6m-gx868",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "what-i-owed",
      "An illustration from What I Owed",
      "A scene from the film What I Owed",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0280",
    slug: "a-feather-in-a-dream",
    title: "A Feather in a Dream",
    storyteller: "Abia Bai",
    storytellerBio:
      "Abia Bai, a Komnzo speaker from Rouku in Western Province, Papua New Guinea, was recorded on the banks of the Morehead River in 2012 by Christian Döhler.",
    community: "Rouku, Papua New Guinea",
    place: "Rouku, Morehead River",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [141.6, -8.9],
    language: L.tci,
    subtitleLanguages: [L.en],
    duration: 115,
    description:
      "What does a dancer see when a feather breaks? On the banks of the Morehead River, Abia Bai explains what binds the bird-of-paradise to a sister, and why a dream might make someone tread carefully the next day.",
    storyContext: [
      "What does a dancer see when a feather breaks? On the banks of the Morehead River, Abia Bai explains what binds the bird-of-paradise to a sister, and why a dream might make someone tread carefully the next day.",
      "In Abia Bai’s telling, a feather worn for dancing can carry news about someone far away.",
      C18_NOTE,
    ],
    themes: ["Birds", "Dreams", "Dance", "Sisters", "Omens"],
    storyType: ["Belief", "Personal Account"],
    transcript: A_FEATHER_IN_A_DREAM,
    source: {
      credit: "Abia Bai, Ythama, 17 August 2012. Recorded and annotated by Christian Döhler. English adapted from the field translation in the original ELAN file",
      publication: {
        title: "tci20120817-02 - Ythama · Zenodo",
        url: "https://doi.org/10.5281/zenodo.1299697",
      },
      license: BY_NC_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "a-feather-in-a-dream",
      "An illustration from A Feather in a Dream",
      "A scene from the film A Feather in a Dream",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0281",
    slug: "no-lock-on-the-door",
    title: "No Lock on the Door",
    storyteller: "Archive speaker SD04",
    storytellerBio:
      "A speaker of Sanzhi Dargwa from Sanzhi, Dagestan, Russia, recorded in 2012. The archive identifies the storyteller only by the code SD04.",
    community: "Dagestan, Russia",
    place: "Sanzhi, Dagestan",
    country: "Russia",
    region: "Europe",
    coordinates: [47.6, 42.2],
    language: L.dar,
    subtitleLanguages: [L.en],
    duration: 138,
    description:
      "A truck driver remembers the sound of tyres on a Latvian road and arriving at a woman’s house long after midnight. By morning she is gone, her gold is on the dresser, and the driver cannot work out how to leave.",
    storyContext: [
      "A truck driver remembers the sound of tyres on a Latvian road and arriving at a woman’s house long after midnight. By morning she is gone, her gold is on the dresser, and the driver cannot work out how to leave.",
      "Listen for the sound the driver makes with closed lips. After all those years, the paving slabs can still be heard under the wheels.",
      C18_NOTE,
    ],
    themes: ["Travel", "Trust", "Strangers", "Night", "Humour"],
    storyType: ["Personal Account", "Anecdote"],
    transcript: NO_LOCK_ON_THE_DOOR,
    source: {
      credit: "SD04, recorded 2012. Diana Forker & Nils N. Schiborr (2019). Recording and translation by Diana Forker with Gadzhimurad Gadzhimuradov. Multi-CAST Sanzhi Dargwa, mc_sanzhi_ramazan. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Sanzhi Dargwa · mc_sanzhi_ramazan",
        url: "https://doi.org/10.48564/unibafd-fahwc-1ha62",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "no-lock-on-the-door",
      "An illustration from No Lock on the Door",
      "A scene from the film No Lock on the Door",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0282",
    slug: "at-the-mosque-door",
    title: "At the Mosque Door",
    storyteller: "Archive speaker UR02",
    storytellerBio:
      "A speaker of Uruangnirin from Karas Islands, West Papua, Indonesia, recorded in 2022. The archive identifies the storyteller only by the code UR02.",
    community: "Karas Islands, Indonesia",
    place: "Karas Islands, West Papua",
    country: "Indonesia",
    region: "Asia",
    coordinates: [132.75, -3.55],
    language: L.urn,
    subtitleLanguages: [L.en],
    duration: 238,
    description:
      "The preacher is climbing the steps when something happens at the door. A man remembers the Friday the village gathered twice, first for the usual prayers and later, over tea, to ask that trouble pass them by.",
    storyContext: [
      "The preacher is climbing the steps when something happens at the door. A man remembers the Friday the village gathered twice, first for the usual prayers and later, over tea, to ask that trouble pass them by.",
      "In the afternoon the villagers come together a second time. This time someone makes tea.",
      C18_NOTE,
    ],
    themes: ["Faith", "Villages", "Fear", "Community", "Prayer"],
    storyType: ["Personal Account", "Village Memory"],
    transcript: AT_THE_MOSQUE_DOOR,
    source: {
      credit: "UR02, recorded 2022. Eline Visser (2025). Multi-CAST Uruangnirin, mc_uruangnirin_iblismesjid2. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Uruangnirin · mc_uruangnirin_iblismesjid2",
        url: "https://doi.org/10.48564/unibafd-jyv7d-5hk35",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "at-the-mosque-door",
      "An illustration from At the Mosque Door",
      "A scene from the film At the Mosque Door",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0283",
    slug: "the-elk-that-ran-into-the-sky",
    title: "The Elk That Ran into the Sky",
    storyteller: "Fyodor Kilikejkin",
    storytellerBio:
      "Fyodor Kilikejkin was recorded in 1965 speaking Selkup. The recording is held in the INEL Selkup Corpus 2.0, part of the INEL corpora at Universität Hamburg.",
    community: "Napas, Tomsk Oblast, Russia",
    place: "Napas, Tomsk Oblast",
    country: "Russia",
    region: "Europe",
    coordinates: [81.9, 59.8],
    language: { code: "sel", name: "Selkup" },
    subtitleLanguages: [L.en],
    duration: 123,
    description:
      "Fish keep disappearing from a boat. Idje lays a trap for the thief, only to find himself on the menu. An unlikely bargain sends three figures racing out of the forest and into the night sky.",
    storyContext: [
      "Fish keep disappearing from a boat. Idje lays a trap for the thief, only to find himself on the menu. An unlikely bargain sends three figures racing out of the forest and into the night sky.",
      "Listen for the two fishermen’s suggestion for a tastier meal. Their escape explains a pattern in the stars.",
      C18_NOTE,
    ],
    themes: ["Stars", "Elk", "Fishing", "Tricksters", "The Sky"],
    storyType: ["Origin Story", "Folktale"],
    transcript: THE_ELK_THAT_RAN_INTO_THE_SKY,
    source: {
      credit: "Fyodor Nikolaevich Kilikejkin (KFN). Recorded by Angelina Kuzmina, 1965. English translation by Anna Fenyvesi and Maria Brykina, adapted for subtitles. Maria Brykina, Svetlana Orlova and Beáta Wagner-Nagy (2021). INEL Selkup Corpus, v2.0. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording KFN_1965_BigBear2_flk",
      publication: {
        title: "INEL Selkup Corpus 2.0 · The Great Bear",
        url: "https://hdl.handle.net/11022/0000-0007-F4D9-1",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "the-elk-that-ran-into-the-sky",
      "An illustration from The Elk That Ran into the Sky",
      "A scene from the film The Elk That Ran into the Sky",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0284",
    slug: "the-second-fruit",
    title: "The Second Fruit",
    storyteller: "Archive speaker JG01",
    storytellerBio:
      "A speaker of Jinghpaw from Kachin State, Myanmar, recorded in 2017. The archive identifies the storyteller only by the code JG01.",
    community: "Kachin State, Myanmar",
    place: "Kachin State",
    country: "Myanmar",
    region: "Asia",
    coordinates: [97.4, 25.38],
    language: L.kac,
    subtitleLanguages: [L.en],
    duration: 219,
    description:
      "A dying mother places three seeds in her elder son’s hand. When the tree bears gold, one fruit a day is enough for the brothers to live on. Then a question enters the household. What if the younger brother marries, too?",
    storyContext: [
      "A dying mother places three seeds in her elder son’s hand. When the tree bears gold, one fruit a day is enough for the brothers to live on. Then a question enters the household. What if the younger brother marries, too?",
      "For years the brothers obey a rule their mother never explained. One day someone finally asks why.",
      C18_NOTE,
    ],
    themes: ["Brothers", "Gold", "Greed", "Mothers", "Trees"],
    storyType: ["Wonder Tale", "Folktale"],
    transcript: THE_SECOND_FRUIT,
    source: {
      credit: "JG01, recorded 2017. Keita Kurabe (2021). Multi-CAST Jinghpaw, mc_jinghpaw_hkaili. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Jinghpaw · mc_jinghpaw_hkaili",
        url: "https://doi.org/10.48564/unibafd-jav5f-paa07",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "the-second-fruit",
      "An illustration from The Second Fruit",
      "A scene from the film The Second Fruit",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0285",
    slug: "they-tied-it-up-like-a-reindeer",
    title: "They Tied It Up Like a Reindeer",
    storyteller: "Nikolaj Popov",
    storytellerBio:
      "Nikolaj Popov was recorded in 1990 speaking Dolgan. The recording is held in the INEL Dolgan Corpus 2.0, part of the INEL corpora at Universität Hamburg.",
    community: "Volochanka, Taymyr, Russia",
    place: "Volochanka, Taymyr",
    country: "Russia",
    region: "Europe",
    coordinates: [94.5, 71.0],
    language: { code: "dlg", name: "Dolgan" },
    subtitleLanguages: [L.en],
    duration: 265,
    description:
      "Everyone in Volochanka is waiting for the mail. Toyoo has a more pressing question. What sort of bird is an airplane?",
    storyContext: [
      "Everyone in Volochanka is waiting for the mail. Toyoo has a more pressing question. What sort of bird is an airplane?",
      "Nikolaj Popov gives the plane a different shape at every turn. First a bird, then a boat, then something a boy from the tundra knows very well.",
      C18_NOTE,
    ],
    themes: ["Airplanes", "Childhood", "Wonder", "Reindeer", "Home"],
    storyType: ["Personal Account", "First Encounter"],
    transcript: THEY_TIED_IT_UP_LIKE_A_REINDEER,
    source: {
      credit: "Nikolaj Anisimovich Popov (PoNA), recorded in Dudinka, 1990. English translation by Chris Lasse Däbritz. Chris Lasse Däbritz, Nina Kudryakova and Eugénie Stapert (2022), INEL Dolgan Corpus v2.0. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording PoNA_19900810_TojooAirplane_nar. English translation adapted for subtitles",
      publication: {
        title: "INEL Dolgan Corpus 2.0 · Tojoo and the airplane",
        url: "https://hdl.handle.net/11022/0000-0007-F9A7-4",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "they-tied-it-up-like-a-reindeer",
      "An illustration from They Tied It Up Like a Reindeer",
      "A scene from the film They Tied It Up Like a Reindeer",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0286",
    slug: "the-seventh-daughter",
    title: "The Seventh Daughter",
    storyteller: "Archive speaker KM01",
    storytellerBio:
      "A speaker of Kamang from Alor Island, Indonesia, recorded in 2015. The archive identifies the storyteller only by the code KM01.",
    community: "Alor Island, Indonesia",
    place: "Alor Island",
    country: "Indonesia",
    region: "Asia",
    coordinates: [124.8, -8.25],
    language: L.woi,
    subtitleLanguages: [L.en],
    duration: 217,
    description:
      "A mother goes to the king to ask for a wife for her son. She cannot stop crying. Which of his seven daughters would agree to marry a crocodile?",
    storyContext: [
      "A mother goes to the king to ask for a wife for her son. She cannot stop crying. Which of his seven daughters would agree to marry a crocodile?",
      "The seventh daughter is curious enough to hide and watch. Her discovery will pay for a house. The teller has one more surprise in store for anyone who thinks they know the moral.",
      C18_NOTE,
    ],
    themes: ["Marriage", "Crocodiles", "Sisters", "Kings", "Transformation"],
    storyType: ["Wonder Tale", "Folktale"],
    transcript: THE_SEVENTH_DAUGHTER,
    source: {
      credit: "KM01, recorded 2015. Katherine Walker, George Saad, Antoinette Schapper & Clemens Mayer (2026). Multi-CAST Kamang, mc_kamang_piee. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Kamang · mc_kamang_piee",
        url: "https://doi.org/10.48564/unibafd-ryx6m-gx868",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "the-seventh-daughter",
      "An illustration from The Seventh Daughter",
      "A scene from the film The Seventh Daughter",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0287",
    slug: "i-never-told-them-i-spoke-pahari",
    title: "I Never Told Them I Spoke Pahari",
    storyteller: "Kirnesh Pundir",
    storytellerBio:
      "Kirnesh Pundir speaks Sirmauri (Giripari), a Pahari language of Himachal Pradesh, India, and was recorded for Wikitongues in 2021.",
    community: "Himachal Pradesh, India",
    place: "Sirmaur, Himachal Pradesh",
    country: "India",
    region: "Asia",
    coordinates: [77.3, 30.7],
    language: { code: "srx", name: "Sirmauri (Giripari)", endonym: "Pahari" },
    subtitleLanguages: [L.en],
    duration: 142,
    description:
      "Someone asked Kirnesh Pundir to make a little video in Pahari. There was a time when Kirnesh would not even admit to speaking it. Then came a meeting in the city with a few people from back home who spoke it in front of everyone.",
    storyContext: [
      "Someone asked Kirnesh Pundir to make a little video in Pahari. There was a time when Kirnesh would not even admit to speaking it. Then came a meeting in the city with a few people from back home who spoke it in front of everyone.",
      "Here is the speaker, using Giripari in front of a camera, doing in public the very thing that once took some trouble to avoid.",
      C18_VIDEO_NOTE,
    ],
    themes: ["Language", "Identity", "Shame", "Pride", "Cities"],
    storyType: ["Personal Account", "Reflection"],
    transcript: I_NEVER_TOLD_THEM_I_SPOKE_PAHARI,
    source: {
      credit: "Kirnesh Pundir, recorded by Aniket Chauhan in India. Wikitongues, “The Sirmauri language, casually spoken”, 18 June 2021. Video through 01:55.66. English adapted from the original Wikitongues captions. The video description specifies CC BY-NC 4.0",
      publication: {
        title: "Wikitongues · Kirnesh speaking Giripari",
        url: "https://www.youtube.com/watch?v=_oCwNGxY5Co",
      },
      license: BY_NC_4,
      changes: "Adapted by LORE: picture reframed, sound levelled, English captions edited for reading and timing, and titles. Original voice and video retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "i-never-told-them-i-spoke-pahari",
      "A still from I Never Told Them I Spoke Pahari",
      "A scene from the film I Never Told Them I Spoke Pahari",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0288",
    slug: "three-men-eight-men",
    title: "Three Men, Eight Men",
    storyteller: "Archive speaker NF04",
    storytellerBio:
      "A speaker of Nafsan from Efate, Vanuatu, recorded in 1996. The archive identifies the storyteller only by the code NF04.",
    community: "Efate, Vanuatu",
    place: "Efate",
    country: "Vanuatu",
    region: "Oceania",
    coordinates: [168.3, -17.7],
    language: L.erk,
    subtitleLanguages: [L.en],
    duration: 235,
    description:
      "Grandfather goes looking for a pig and finds a stranger in a cave. At midnight the two climb a fig tree to eat. The stranger has a question for his dinner companion. How many men has he eaten?",
    storyContext: [
      "Grandfather goes looking for a pig and finds a stranger in a cave. At midnight the two climb a fig tree to eat. The stranger has a question for his dinner companion. How many men has he eaten?",
      "Grandfather has no weapon to hand. He does have the great advantage of answering second.",
      C18_NOTE,
    ],
    themes: ["Ogres", "Cleverness", "Grandfathers", "Fear", "Night"],
    storyType: ["Trickster Tale", "Folktale"],
    transcript: THREE_MEN_EIGHT_MEN,
    source: {
      credit: "NF04, recorded 1996. Nick Thieberger & Timothy Brickell (2019). Multi-CAST Nafsan, mc_nafsan_ntwam. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Nafsan · mc_nafsan_ntwam",
        url: "https://doi.org/10.48564/unibafd-jq8x6-d8p78",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "three-men-eight-men",
      "An illustration from Three Men, Eight Men",
      "A scene from the film Three Men, Eight Men",
    ),
  },
  {
    ...PD_OPEN,
    id: "lore-0289",
    slug: "its-not-scheduled",
    title: "It’s Not Scheduled",
    storyteller: "William Anders, Frank Borman and Jim Lovell",
    storytellerBio:
      "William Anders, Frank Borman and Jim Lovell flew Apollo 8, the first crewed mission to orbit the Moon, in December 1968.",
    community: "Lunar orbit",
    place: "Lunar orbit (Apollo 8)",
    country: "United States",
    region: "North America",
    coordinates: [-95.09, 29.55],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 108,
    description:
      "On Christmas Eve 1968, Earth comes up over the Moon. The crew of Apollo 8 has a camera, the wrong film and a view slipping out of the window. Listen for the moment the crew thinks the chance is gone.",
    storyContext: [
      "On Christmas Eve 1968, Earth comes up over the Moon. The crew of Apollo 8 has a camera, the wrong film and a view slipping out of the window. Listen for the moment the crew thinks the chance is gone.",
      "Anders, Borman and Lovell have seconds to find the right roll. Their voices accompany NASA’s reconstruction, which gives way to the photograph William Anders took that day.",
      C18_NASA_NOTE,
    ],
    themes: ["Space", "Earth", "Photography", "Wonder", "Christmas"],
    storyType: ["Historical Memory", "Conversation"],
    transcript: ITS_NOT_SCHEDULED,
    source: {
      credit: "NASA Apollo 8 onboard audio, 24 December 1968. Earthrise photograph AS08-14-2383 by William Anders, NASA. Reconstruction by Ernie Wright, NASA Goddard Space Flight Center Scientific Visualization Studio, using Lunar Reconnaissance Orbiter data. Original NASA video editor Dan Gallagher. Audio excerpted, denoised, levelled and captioned. NASA visuals re-edited. No endorsement implied",
      publication: {
        title: "NASA Scientific Visualization Studio · Earthrise, The 45th Anniversary · SVS 4129",
        url: "https://svs.gsfc.nasa.gov/4129/",
      },
      license: { name: "Public domain (NASA)", url: "https://www.nasa.gov/nasa-brand-center/images-and-media/" },
      changes: "Adapted by LORE: an edited sequence of the onboard audio with NASA’s visual reconstruction and the Earthrise photograph, English captions and titles. No music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "its-not-scheduled",
      "An illustration from It’s Not Scheduled",
      "A scene from the film It’s Not Scheduled",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0290",
    slug: "the-woman-who-sewed-at-night",
    title: "The Woman Who Sewed at Night",
    storyteller: "Frosya Irikova",
    storytellerBio:
      "Frosya Irikova was recorded in 2021 speaking Northern Selkup. The recording is held in the INEL Selkup Corpus 2.0, part of the INEL corpora at Universität Hamburg.",
    community: "Tolka, Russia",
    place: "Tolka, Yamalo-Nenets",
    country: "Russia",
    region: "Europe",
    coordinates: [80.8, 64.0],
    language: { code: "sel", name: "Northern Selkup" },
    subtitleLanguages: [L.en],
    duration: 138,
    description:
      "Everyone in the house is asleep except the woman who likes to sew at night. When a witch comes looking for her, she has only a few moments to disappear. A little box of fish ointment might just save her.",
    storyContext: [
      "Everyone in the house is asleep except the woman who likes to sew at night. When a witch comes looking for her, she has only a few moments to disappear. A little box of fish ointment might just save her.",
      "It takes a long time to check a whole household, one pair of armpits at a time. Frosya Irikova lets us lie there with the seamstress and wait.",
      C18_NOTE,
    ],
    themes: ["Witches", "Night", "Sewing", "Cleverness", "Fear"],
    storyType: ["Folktale", "Night Tale"],
    transcript: THE_WOMAN_WHO_SEWED_AT_NIGHT,
    source: {
      credit: "Frosya Irikova (IF), recorded by Angelina Kuzmina in the 1960s at Tolka on the Pur. English translation by Maria Brykina. Maria Brykina, Svetlana Orlova and Beáta Wagner-Nagy (2021), INEL Selkup Corpus v2.0. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording IF_196X_WomanAndWitch_flk. English translation adapted for subtitles",
      publication: {
        title: "INEL Selkup Corpus 2.0 · A woman and a witch",
        url: "https://hdl.handle.net/11022/0000-0007-F4D9-1",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "the-woman-who-sewed-at-night",
      "An illustration from The Woman Who Sewed at Night",
      "A scene from the film The Woman Who Sewed at Night",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0291",
    slug: "my-eyes-stayed-on-the-porridge",
    title: "My Eyes Stayed on the Porridge",
    storyteller: "Archive speaker SD01",
    storytellerBio:
      "A speaker of Sanzhi Dargwa from Sanzhi, Dagestan, Russia, recorded in 2012. The archive identifies the storyteller only by the code SD01.",
    community: "Dagestan, Russia",
    place: "Sanzhi, Dagestan",
    country: "Russia",
    region: "Europe",
    coordinates: [47.6, 42.2],
    language: L.dar,
    subtitleLanguages: [L.en],
    duration: 193,
    description:
      "In 1955 a shepherd volunteers for the army. A week on a train, a captain calling out names, a barracks full of men speaking an unfamiliar language. And in the middle of all that, a bowl of porridge the teller still wishes could have been finished.",
    storyContext: [
      "In 1955 a shepherd volunteers for the army. A week on a train, a captain calling out names, a barracks full of men speaking an unfamiliar language. And in the middle of all that, a bowl of porridge the teller still wishes could have been finished.",
      "For all the distances travelled since, the recruit can still put us in that seat at the mess table. Only half the portion was gone when the captain gave the order to stand.",
      C18_NOTE,
    ],
    themes: ["Army", "Travel", "Language", "Food", "Youth"],
    storyType: ["Personal Account", "Historical Memory"],
    transcript: MY_EYES_STAYED_ON_THE_PORRIDGE,
    source: {
      credit: "SD01, recorded 2012. Diana Forker & Nils N. Schiborr (2019). Multi-CAST Sanzhi Dargwa, mc_sanzhi_asabali. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Sanzhi Dargwa · mc_sanzhi_asabali",
        url: "https://doi.org/10.48564/unibafd-fahwc-1ha62",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "my-eyes-stayed-on-the-porridge",
      "An illustration from My Eyes Stayed on the Porridge",
      "A scene from the film My Eyes Stayed on the Porridge",
    ),
  },
  {
    ...CANCEL_1989,
    id: "lore-0292",
    slug: "the-man-with-the-hoe",
    title: "The Man with the Hoe",
    storyteller: "Lenox Paimolo",
    storytellerBio:
      "Lenox Paimolo told this story at Nabwalya, in the Luangwa Valley of Zambia, in 1989, in a session recorded by Robert Cancel.",
    community: "Nabwalya, Zambia",
    place: "Nabwalya, Luangwa Valley",
    country: "Zambia",
    region: "Africa",
    coordinates: [31.8, -11.9],
    language: { code: "leb", name: "Bisa" },
    subtitleLanguages: [L.en],
    duration: 220,
    description:
      "Three men go looking for wives. One brings money, another can hunt, and the third keeps walking from village to village with a hoe on his shoulder.",
    storyContext: [
      "Three men go looking for wives. One brings money, another can hunt, and the third keeps walking from village to village with a hoe on his shoulder.",
      "Lenox Paimolo makes the case for a particular kind of man. By the end, everyone has had a chance to see how far money, skill and a hoe will take you when you are hungry.",
      C18_VIDEO_NOTE,
    ],
    themes: ["Marriage", "Work", "Farming", "Wisdom", "Choices"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: THE_MAN_WITH_THE_HOE,
    source: {
      credit: "Lenox Paimolo, 20 May 1989. Bisa Storytelling 4. Cancel, Robert. Storytelling in Northern Zambia: Theory, Method, Practice and Other Necessary Fictions. Cambridge, UK: Open Book Publishers, 2013. · Field video by Robert Cancel, published by Open Book Publishers. Recording excerpted and reframed. English subtitles adapted from the published translation and retimed",
      publication: {
        title: "Open Book Publishers · Bisa Storytelling 4",
        url: "https://commons.wikimedia.org/wiki/File:Lenox_Paimolo,_%22Bisa_Storytelling_4%22..webm",
      },
      license: BY_3,
      changes: "Adapted by LORE: picture reframed, sound levelled, English captions edited for reading and timing, and titles. Original voice and video retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "the-man-with-the-hoe",
      "A still from The Man with the Hoe",
      "A scene from the film The Man with the Hoe",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0293",
    slug: "one-grain-of-rice",
    title: "One Grain of Rice",
    storyteller: "Archive speaker SB02",
    storytellerBio:
      "A speaker of Sumbawa from Sumbawa, Indonesia, recorded in 1997. The archive identifies the storyteller only by the code SB02.",
    community: "Sumbawa, Indonesia",
    place: "Sumbawa",
    country: "Indonesia",
    region: "Asia",
    coordinates: [117.4, -8.5],
    language: L.smw,
    subtitleLanguages: [L.en],
    duration: 233,
    description:
      "One grain of rice is all the youngest fairy needs to feed a household. Her mother-in-law lifts the lid too soon. Before anyone thinks to look in the pot again, the fairy has found something hidden under the house.",
    storyContext: [
      "One grain of rice is all the youngest fairy needs to feed a household. Her mother-in-law lifts the lid too soon. Before anyone thinks to look in the pot again, the fairy has found something hidden under the house.",
      "The household has a perfectly good explanation for the rice. The one person who can explain has gone to gather firewood. By the time he gets home, the sky is full of color.",
      C18_NOTE,
    ],
    themes: ["Fairies", "Rice", "Marriage", "Secrets", "Mothers-in-law"],
    storyType: ["Wonder Tale", "Folktale"],
    transcript: ONE_GRAIN_OF_RICE,
    source: {
      credit: "SB02, recorded 1997. Asako Shiohara (2022). Multi-CAST Sumbawa, mc_sumbawa_kerekkure. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Sumbawa · mc_sumbawa_kerekkure",
        url: "https://doi.org/10.48564/unibafd-p63kx-vzd97",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "one-grain-of-rice",
      "An illustration from One Grain of Rice",
      "A scene from the film One Grain of Rice",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0294",
    slug: "the-dragon-in-the-paper-window",
    title: "The Dragon in the Paper Window",
    storyteller: "Shihuan, Ronglu and Shiyu",
    storytellerBio:
      "Shihuan, Ronglu and Shiyu were recorded together for Wikitongues in 2022, telling a Manchu story of the Heilong (Amur) River.",
    community: "Heilong River, China",
    place: "Heilong River (Amur)",
    country: "China",
    region: "Asia",
    coordinates: [127.5, 49.7],
    language: { code: "mnc", name: "Manchu and Mandarin" },
    subtitleLanguages: [L.en],
    duration: 163,
    description:
      "How did White Dragon River come to be called Black Dragon River? Shihuan’s answer starts with a newborn, a frightened father and a time when windows were made of paper. Two visitors keep interrupting, and the three tell the story together.",
    storyContext: [
      "How did White Dragon River come to be called Black Dragon River? Shihuan’s answer starts with a newborn, a frightened father and a time when windows were made of paper. Two visitors keep interrupting, and the three tell the story together.",
      "A knife, a window and two hungry dragons. When the visitors need to hear part of it again, the telling moves briefly into Mandarin, then back to Manchu.",
      C18_MIX_NOTE,
    ],
    themes: ["Dragons", "Rivers", "Names", "Family", "Humour"],
    storyType: ["Origin Story", "Shared Telling"],
    transcript: THE_DRAGON_IN_THE_PAPER_WINDOW,
    source: {
      credit: "Shihuan with Ronglu and Shiyu. Wikitongues, “The Manchu language, casually spoken”, 27 July 2022. Original video and English captions, story at 03:28–05:44. English condensed and retimed for LORE. The video description specifies CC BY-NC 4.0",
      publication: {
        title: "Wikitongues · Shihuan, Ronglu and Shiyu speaking Manchu",
        url: "https://www.youtube.com/watch?v=5Gc--eO0ok8",
      },
      license: BY_NC_4,
      changes: "Adapted by LORE: sound levelled, English captions edited, titles, and illustrated scenes (not documentary images) between passages of the original video. Original voices retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "the-dragon-in-the-paper-window",
      "An illustration from The Dragon in the Paper Window",
      "A scene from the film The Dragon in the Paper Window",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0295",
    slug: "dont-be-like-me",
    title: "Don’t Be Like Me",
    storyteller: "Archive speaker AR03",
    storytellerBio:
      "A speaker of Arta from Nagtipunan, Quirino, Luzon, Philippines, recorded in 2018. The archive identifies the storyteller only by the code AR03.",
    community: "Luzon, Philippines",
    place: "Nagtipunan, Quirino, Luzon",
    country: "Philippines",
    region: "Asia",
    coordinates: [121.6, 16.2],
    language: L.atz,
    subtitleLanguages: [L.en],
    duration: 218,
    description:
      "An Arta parent tells the children what drink did to the family’s peace and what it took to change. Then the eldest daughter, Carisa, speaks about the life ahead.",
    storyContext: [
      "An Arta parent tells the children what drink did to the family’s peace and what it took to change. Then the eldest daughter, Carisa, speaks about the life ahead.",
      "This story is told through the people the teller misses, the people the family came to live with and the children who, the teller hopes, will choose their own way.",
      C18_NOTE,
    ],
    themes: ["Fathers", "Daughters", "Drinking", "Change", "Hope"],
    storyType: ["Personal Account", "Family Story"],
    transcript: DONT_BE_LIKE_ME,
    source: {
      credit: "AR03, recorded 2018. Yukinori Kimoto (2019). Multi-CAST Arta, mc_arta_delia. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Arta · mc_arta_delia",
        url: "https://doi.org/10.48564/unibafd-c0jd0-7qt52",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "dont-be-like-me",
      "An illustration from Don’t Be Like Me",
      "A scene from the film Don’t Be Like Me",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0296",
    slug: "i-can-feed-you-better",
    title: "I Can Feed You Better",
    storyteller: "Jo Ihimaera",
    storytellerBio:
      "Jo Ihimaera was interviewed in 1994 about Pōrangahau, in Aotearoa New Zealand. The recording is held by Manawatū Heritage.",
    community: "Pōrangahau, Aotearoa New Zealand",
    place: "Pōrangahau, Hawke’s Bay",
    country: "New Zealand",
    region: "Oceania",
    coordinates: [176.6, -40.3],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 83,
    description:
      "Fresh vegetables and birds make a fine feast. But who could beat kaimoana? Jo Ihimaera tells how a challenge between two hosts came down to the weather off Pōrangahau.",
    storyContext: [
      "Fresh vegetables and birds make a fine feast. But who could beat kaimoana? Jo Ihimaera tells how a challenge between two hosts came down to the weather off Pōrangahau.",
      "Ihimaera remembers the rivalry between Rangitāne and Kahungunu through the food each could offer a guest. Everything depends on a single day at sea.",
      C18_NOTE,
    ],
    themes: ["Feasts", "Hospitality", "The Sea", "Weather", "Rivalry"],
    storyType: ["Oral Tradition", "Folktale"],
    transcript: I_CAN_FEED_YOU_BETTER,
    source: {
      credit: "Jo Ihimaera in conversation with Ian Matheson, 29 December 1994. Manawatū Heritage, Ian Matheson City Archives, Palmerston North. Transcript by Leanne Hickman. Recording excerpted, filtered, levelled and captioned",
      publication: {
        title: "Manawatū Heritage · Oral Interview - Jo Ihimaera · 2020Au_PNCC-S38_031829",
        url: "https://manawatuheritage.pncc.govt.nz/item/cd3981e9-6d57-48a0-a97a-71b0b4d63c82",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "i-can-feed-you-better",
      "An illustration from I Can Feed You Better",
      "A scene from the film I Can Feed You Better",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0297",
    slug: "the-red-lines-on-the-parka",
    title: "The Red Lines on the Parka",
    storyteller: "Svetlana Aksyonova",
    storytellerBio:
      "Svetlana Aksyonova was recorded in 2016 speaking Nganasan. The recording is held in the INEL Nganasan Corpus 1.0, part of the INEL corpora at Universität Hamburg.",
    community: "Taymyr, Russia",
    place: "Taymyr",
    country: "Russia",
    region: "Europe",
    coordinates: [94.0, 71.1],
    language: { code: "nio", name: "Nganasan" },
    subtitleLanguages: [L.en],
    duration: 149,
    description:
      "Once the Nganasan parka was plain. A shaman had a dream about a black goose, but it was his wife who knew how to cut the patterns. Svetlana Aksyonova tells us where to look for the red lines.",
    storyContext: [
      "Once the Nganasan parka was plain. A shaman had a dream about a black goose, but it was his wife who knew how to cut the patterns. Svetlana Aksyonova tells us where to look for the red lines.",
      "A bird, a line of reindeer, a sledge and a tent. Aksyonova names the things a woman had to find room for on a single coat.",
      C18_NOTE,
    ],
    themes: ["Clothing", "Dreams", "Shamans", "Craft", "Patterns"],
    storyType: ["Origin Story", "Folktale"],
    transcript: THE_RED_LINES_ON_THE_PARKA,
    source: {
      credit: "Svetlana Aksyonova (ASS), recorded by Josefina Budzisch in Moscow, 2016. English translation by Victoria Danilova and Florian Jark. Maria Brykina, Valentin Gusev, Sándor Szeverényi and Beáta Wagner-Nagy (2025), INEL Nganasan Corpus v1.0. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording ASS_161024_Parka_nar. English translation adapted for subtitles",
      publication: {
        title: "INEL Nganasan Corpus 1.0 · Parka",
        url: "https://hdl.handle.net/11022/0000-0007-FE63-C",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "the-red-lines-on-the-parka",
      "An illustration from The Red Lines on the Parka",
      "A scene from the film The Red Lines on the Parka",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0298",
    slug: "the-net-answered",
    title: "The Net Answered",
    storyteller: "Archive speaker TP03",
    storytellerBio:
      "A speaker of Teop from Teop, Bougainville, Papua New Guinea, recorded in 2004. The archive identifies the storyteller only by the code TP03.",
    community: "Bougainville, Papua New Guinea",
    place: "Teop, Bougainville",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [155.2, -5.6],
    language: L.tio,
    subtitleLanguages: [L.en],
    duration: 221,
    description:
      "Someone is crunching something in the back of the canoe. A fisherman takes stock of the catch, and then he takes another look at the man who has been paddling him around.",
    storyContext: [
      "Someone is crunching something in the back of the canoe. A fisherman takes stock of the catch, and then he takes another look at the man who has been paddling him around.",
      "The fisherman has a way out. The difficulty is finding someone to keep answering the giant once the fisherman is gone.",
      C18_NOTE,
    ],
    themes: ["Fishing", "Canoes", "Spirits", "The Sea", "Fear"],
    storyType: ["Folktale", "Sea Tale"],
    transcript: THE_NET_ANSWERED,
    source: {
      credit: "TP03, recorded 2004. Ulrike Mosel & Stefan Schnell (2015). Multi-CAST Teop, mc_teop_sii. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Teop · mc_teop_sii",
        url: "https://doi.org/10.48564/unibafd-03n2z-bm579",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "the-net-answered",
      "An illustration from The Net Answered",
      "A scene from the film The Net Answered",
    ),
  },
  {
    ...PD_OPEN,
    id: "lore-0299",
    slug: "ill-be-a-pilot",
    title: "I’ll Be a Pilot",
    storyteller: "Niloofar Rahmani",
    storytellerBio:
      "Niloofar Rahmani became Afghanistan’s first woman fixed-wing Air Force pilot. This interview was recorded by the U.S. Navy in 2015 and published by DVIDS.",
    community: "Afghanistan",
    place: "Afghanistan",
    country: "Afghanistan",
    region: "Asia",
    coordinates: [67.7, 34.5],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 87,
    description:
      "Asked what got Niloofar Rahmani through flight school, the answer starts with the risks the family took, and then a promise made in childhood, long before anyone explained what a pilot did.",
    storyContext: [
      "Asked what got Niloofar Rahmani through flight school, the answer starts with the risks the family took, and then a promise made in childhood, long before anyone explained what a pilot did.",
      "What would it take to be the first to try? Capt. Rahmani answers on an airfield, where the sounds of aircraft are never far away.",
      C18_VIDEO_NOTE,
      C18_DVIDS_NOTE,
    ],
    themes: ["Flight", "Courage", "Family", "Promises", "Women"],
    storyType: ["Personal Account", "Life Story"],
    transcript: ILL_BE_A_PILOT,
    source: {
      credit: "Capt. Niloofar Rahmani. Video by Ryan M Harper, U.S. Navy, via DVIDS. El Centro, California, 11 March 2015. Excerpted, filtered, levelled and captioned. The appearance of U.S. Department of Defense (DoD) visual information does not imply or constitute DoD endorsement",
      publication: {
        title: "U.S. Navy via DVIDS · Afghanistan’s First Female Air Force Pilot of a Fixed-Wing Aircraft Visits Blue Angels - 2 · VIRIN 150311-N-DZ075-002",
        url: "https://www.dvidshub.net/video/394413/afghanistans-first-female-air-force-pilot-fixed-wing-aircraft-visits-blue-angels-2",
      },
      license: PUBLIC_DOMAIN,
      changes: "Adapted by LORE: picture reframed, sound levelled, English captions edited for reading and timing, and titles. Original voice and video retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "ill-be-a-pilot",
      "A still from I’ll Be a Pilot",
      "A scene from the film I’ll Be a Pilot",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0300",
    slug: "i-lay-there-without-crying",
    title: "I Lay There Without Crying",
    storyteller: "Irina Koshkaryova",
    storytellerBio:
      "Irina Koshkaryova was recorded in 2008 speaking Tundra Enets. The recording is held in the INEL Enets Corpus 1.1, part of the INEL corpora at Universität Hamburg.",
    community: "Golchikha, Taymyr, Russia",
    place: "Golchikha, Taymyr",
    country: "Russia",
    region: "Europe",
    coordinates: [82.5, 71.7],
    language: { code: "enh", name: "Tundra Enets" },
    subtitleLanguages: [L.en],
    duration: 102,
    description:
      "The sun was already high that spring, but the snow was still cold. Irina Koshkaryova remembers falling off a father’s sledge and lying perfectly still, waiting to see when someone would come back.",
    storyContext: [
      "The sun was already high that spring, but the snow was still cold. Irina Koshkaryova remembers falling off a father’s sledge and lying perfectly still, waiting to see when someone would come back.",
      "There is a shop in the settlement. The sun is high. The voice of a grandfather calling out is still clear, although where they were going that day is lost.",
      C18_NOTE,
    ],
    themes: ["Childhood", "Snow", "Fathers", "Patience", "Travel"],
    storyType: ["Personal Account", "Childhood Memory"],
    transcript: I_LAY_THERE_WITHOUT_CRYING,
    source: {
      credit: "Irina Pajkovna Koshkaryova (KIP), recorded at Voroncovo by Olesya Khanina and Andrey Shluinsky on 14 July 2008. English translation by Olesya Khanina, Andrey Shluinsky and Aleksandr Riaposov. Andrey Shluinsky, Olesya Khanina and Beáta Wagner-Nagy (2025), INEL Enets Corpus v1.1. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording KIP_2008_HowIGotLostAndMyGrandfather_nar. English translation adapted for subtitles",
      publication: {
        title: "INEL Enets Corpus 1.1 · How I got lost and my grandfather",
        url: "https://hdl.handle.net/11022/0000-0008-005C-1",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "i-lay-there-without-crying",
      "An illustration from I Lay There Without Crying",
      "A scene from the film I Lay There Without Crying",
    ),
  },
  {
    ...CANCEL_1989,
    id: "lore-0301",
    slug: "if-he-had-ears",
    title: "If He Had Ears",
    storyteller: "Peter Mutale",
    storytellerBio:
      "Peter Mutale told this story at Malole, in northern Zambia, in 1989, in a session recorded by Robert Cancel.",
    community: "Malole, Zambia",
    place: "Malole, Northern Province",
    country: "Zambia",
    region: "Africa",
    coordinates: [31.0, -10.2],
    language: L.bem,
    subtitleLanguages: [L.en],
    duration: 250,
    description:
      "A young antelope and a lion cub make friends on the plain. At home that evening, the cub describes his new playmate to his father in a little too much detail.",
    storyContext: [
      "A young antelope and a lion cub make friends on the plain. At home that evening, the cub describes his new playmate to his father in a little too much detail.",
      "Peter Mutale puts a very ordinary warning in a father’s mouth. By the time those words come back down the mountain, they have acquired a terrible second meaning.",
      C18_VIDEO_NOTE,
    ],
    themes: ["Friendship", "Lions", "Antelope", "Fathers", "Danger"],
    storyType: ["Folktale", "Animal Tale"],
    transcript: IF_HE_HAD_EARS,
    source: {
      credit: "Peter Mutale, 25 April 1989. Bemba Storytelling 4. Cancel, Robert. Storytelling in Northern Zambia: Theory, Method, Practice and Other Necessary Fictions. Cambridge, UK: Open Book Publishers, 2013. · Field video by Robert Cancel, published by Open Book Publishers. Recording excerpted and reframed. English subtitles adapted from the published translation and retimed",
      publication: {
        title: "Open Book Publishers · Bemba Storytelling 4",
        url: "https://commons.wikimedia.org/wiki/File:Peter_Mutale,_%22Bemba_Storytelling_4%22..webm",
      },
      license: BY_3,
      changes: "Adapted by LORE: picture reframed, sound levelled, English captions edited for reading and timing, and titles. Original voice and video retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "if-he-had-ears",
      "A still from If He Had Ears",
      "A scene from the film If He Had Ears",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0302",
    slug: "only-the-jar",
    title: "Only the Jar",
    storyteller: "Archive speaker KL01",
    storytellerBio:
      "A speaker of Kalamang from Karas Islands, West Papua, Indonesia, recorded in 2018. The archive identifies the storyteller only by the code KL01.",
    community: "Karas Islands, Indonesia",
    place: "Karas Islands, West Papua",
    country: "Indonesia",
    region: "Asia",
    coordinates: [132.8, -3.6],
    language: L.kgv,
    subtitleLanguages: [L.en],
    duration: 186,
    description:
      "A queen bakes biscuits and fries bread. Her daughter sets out to sell them and comes home with an empty jar. Each time she offers an explanation, someone in the audience is keeping count.",
    storyContext: [
      "A queen bakes biscuits and fries bread. Her daughter sets out to sell them and comes home with an empty jar. Each time she offers an explanation, someone in the audience is keeping count.",
      "There is a lot of walking, a lot of playing and a little more eating on every trip. The best part may be hearing a good excuse wear out in real time.",
      C18_NOTE,
    ],
    themes: ["Queens", "Daughters", "Selling", "Excuses", "Humour"],
    storyType: ["Folktale", "Family Tale"],
    transcript: ONLY_THE_JAR,
    source: {
      credit: "KL01, recorded 2018. Eline Visser (2021). Multi-CAST Kalamang, mc_kalamang_pitiskiet. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Kalamang · mc_kalamang_pitiskiet",
        url: "https://doi.org/10.48564/unibafd-z9wt8-jwd54",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "only-the-jar",
      "An illustration from Only the Jar",
      "A scene from the film Only the Jar",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0303",
    slug: "earth-from-my-grave",
    title: "Earth from My Grave",
    storyteller: "Archive speaker CH02",
    storytellerBio:
      "A speaker of Chirag Dargwa from Chirag, Dagestan, Russia, recorded in 2014. The archive identifies the storyteller only by the code CH02.",
    community: "Dagestan, Russia",
    place: "Chirag, Dagestan",
    country: "Russia",
    region: "Europe",
    coordinates: [47.55, 41.85],
    language: L.chirag,
    subtitleLanguages: [L.en],
    duration: 206,
    description:
      "At harvest time, two women look up from their wheat and see horsemen on the edge of Gurgnav Canyon. Three years later, a bundle of earth makes the journey one of the women could not.",
    storyContext: [
      "At harvest time, two women look up from their wheat and see horsemen on the edge of Gurgnav Canyon. Three years later, a bundle of earth makes the journey one of the women could not.",
      "Qistaman has one request. In this account from Dagestan, the distance between a grave and a village can be measured in a handful of soil.",
      C18_NOTE,
    ],
    themes: ["War", "Home", "Graves", "Loss", "Harvest"],
    storyType: ["Historical Account", "Legend"],
    transcript: EARTH_FROM_MY_GRAVE,
    source: {
      credit: "CH02, recorded 2014. Dmitry Ganenkov & Nils N. Schiborr (2025). Multi-CAST Chirag, mc_chirag_shamil. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Chirag · mc_chirag_shamil",
        url: "https://doi.org/10.48564/unibafd-gryr8-j8p15",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "earth-from-my-grave",
      "An illustration from Earth from My Grave",
      "A scene from the film Earth from My Grave",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0304",
    slug: "the-balcony-was-on-my-side",
    title: "The Balcony Was on My Side",
    storyteller: "Bill Moore",
    storytellerBio:
      "Bill Moore was interviewed in 2016 for the International Bomber Command Centre Digital Archive at the University of Lincoln.",
    community: "Scotland",
    place: "Scotland",
    country: "United Kingdom",
    region: "Europe",
    coordinates: [-4.2, 56.5],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 138,
    description:
      "Bill Moore gets home in a fish truck, takes a much-needed bath and goes dancing. A sailor has an eye on the same girl. High above the dance floor, her family has already picked a favourite.",
    storyContext: [
      "Bill Moore gets home in a fish truck, takes a much-needed bath and goes dancing. A sailor has an eye on the same girl. High above the dance floor, her family has already picked a favourite.",
      "In Moore’s telling, the odds change with every step onto the floor. The reason has everything to do with a man in India who never came to the dance. The archive notes that the accuracy of this interview has been questioned; the film presents the dance as Bill Moore’s own recollection.",
      C18_NOTE,
    ],
    themes: ["War", "Dancing", "Romance", "Rivalry", "Home Leave"],
    storyType: ["Personal Account", "Wartime Memory"],
    transcript: THE_BALCONY_WAS_ON_MY_SIDE,
    source: {
      credit: "Bill Moore interviewed by Tom Ozel, July 2016. International Bomber Command Centre Digital Archive, University of Lincoln. Contributors Katie Gilbert and Maureen Clarke. Recording excerpted, shortened, levelled and captioned",
      publication: {
        title: "IBCC Digital Archive · Interview with Bill Moore. Three · AMooreWT160703",
        url: "https://ibccdigitalarchive.lincoln.ac.uk/collections/document/3464",
      },
      license: BY_NC_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added." + TRIMMED,
    },
    publicationDate: "2026-12-31",
    ...images(
      "the-balcony-was-on-my-side",
      "An illustration from The Balcony Was on My Side",
      "A scene from the film The Balcony Was on My Side",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0305",
    slug: "when-we-made-the-rain",
    title: "When We Made the Rain",
    storyteller: "Augustine Rickie",
    storytellerBio:
      "Augustine Rickie, a speaker of Tulil from Lambu, in Papua New Guinea, was recorded in 2014 for the Multi-CAST Tulil corpus.",
    community: "Lambu, New Ireland, Papua New Guinea",
    place: "Lambu, New Ireland",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [152.4, -4.0],
    language: L.tlq,
    subtitleLanguages: [L.en],
    duration: 220,
    description:
      "Even the betel palms are shrivelling. One day Fidelis sends a cousin to cut a length of bamboo. By the time the two men reach the waterfall, they have everything they need to make it rain.",
    storyContext: [
      "Even the betel palms are shrivelling. One day Fidelis sends a cousin to cut a length of bamboo. By the time the two men reach the waterfall, they have everything they need to make it rain.",
      "Augustine Rickie remembers visiting Lambu in 1994. In Rickie’s account, the two men are still walking down the dry riverbed when they feel the first drops.",
      C18_NOTE,
    ],
    themes: ["Rain", "Drought", "Cousins", "Secrets", "Knowledge"],
    storyType: ["Personal Account", "Ritual"],
    transcript: WHEN_WE_MADE_THE_RAIN,
    source: {
      credit: "Augustine Rickie (TL01), recorded 2014. Chenxi Meng (2019). Multi-CAST Tulil, mc_tulil_alrm. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Tulil · mc_tulil_alrm",
        url: "https://doi.org/10.48564/unibafd-h1wq5-wzh05",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "when-we-made-the-rain",
      "An illustration from When We Made the Rain",
      "A scene from the film When We Made the Rain",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0306",
    slug: "youve-broken-it",
    title: "You’ve Broken It!",
    storyteller: "Kevin Burrows with Rod Watt",
    storytellerBio:
      "Kevin Burrows grew up in post-war Palmerston North, in Aotearoa New Zealand, and recorded these memories with Rod Watt in 2019 for Manawatū Heritage.",
    community: "Palmerston North, Aotearoa New Zealand",
    place: "Palmerston North",
    country: "New Zealand",
    region: "Oceania",
    coordinates: [175.61, -40.35],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 198,
    description:
      "When you broke the glass on a fire alarm in Palmerston North, you were supposed to stand there and wait for the brigade. Kevin Burrows knew the rule, and also knew a shortcut home.",
    storyContext: [
      "When you broke the glass on a fire alarm in Palmerston North, you were supposed to stand there and wait for the brigade. Kevin Burrows knew the rule, and also knew a shortcut home.",
      "On Manawatū People’s Radio, Kevin Burrows and Rod Watt recall the streets of their childhood. Kevin’s father repaired boots, so there was always good leather to spare for a slingshot.",
      C18_NOTE,
    ],
    themes: ["Childhood", "Mischief", "Firefighters", "Rules", "Humour"],
    storyType: ["Personal Account", "Childhood Memory"],
    transcript: YOUVE_BROKEN_IT,
    source: {
      credit: "Kevin Burrows and Rod Watt in conversation with Stuart Birks. Manawatū Conversations, Manawatū People’s Radio, broadcast 6 August 2019. Manawatū Heritage, Ian Matheson City Archives, Palmerston North. Interview excerpted, filtered, levelled and captioned",
      publication: {
        title: "Manawatū Heritage · Kevin Burrows and Rod Watt, post-war Palmerston North childhood, Part 2 · COMM1565511051",
        url: "https://manawatuheritage.pncc.govt.nz/item/dd18669a-b11e-4fef-9348-4cb5d3168769",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "youve-broken-it",
      "An illustration from You’ve Broken It!",
      "A scene from the film You’ve Broken It!",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0307",
    slug: "get-my-reindeer-out",
    title: "Get My Reindeer Out",
    storyteller: "Leonid Bolin",
    storytellerBio:
      "Leonid Bolin was recorded in 2008 speaking Forest Enets. The recording is held in the INEL Enets Corpus 1.1, part of the INEL corpora at Universität Hamburg.",
    community: "Potapovo, Taymyr, Russia",
    place: "Potapovo, Taymyr",
    country: "Russia",
    region: "Europe",
    coordinates: [86.3, 68.7],
    language: { code: "enf", name: "Forest Enets" },
    subtitleLanguages: [L.en],
    duration: 176,
    description:
      "“I’m fine here,” Leonid Bolin calls to the friends on shore, still in boots and a fur coat, sitting on a sledge in a whirlpool. Then the lasso goes flying toward them.",
    storyContext: [
      "“I’m fine here,” Leonid Bolin calls to the friends on shore, still in boots and a fur coat, sitting on a sledge in a whirlpool. Then the lasso goes flying toward them.",
      "In this Forest Enets account, recorded in Potapovo, Bolin worries about one small reindeer slipping under the ice. It takes a while for Bolin to mention how cold those soaked legs were.",
      C18_NOTE,
    ],
    themes: ["Rivers", "Danger", "Reindeer", "Friendship", "Survival"],
    storyType: ["Personal Account", "Adventure"],
    transcript: GET_MY_REINDEER_OUT,
    source: {
      credit: "Leonid Dmitrievich Bolin (BLD), recorded by Andrey Shluinsky at Potapovo, 6 April 2008. English translation by Andrey Shluinsky and Natalia Kim. Andrey Shluinsky, Olesya Khanina and Beáta Wagner-Nagy (2025), INEL Enets Corpus v1.1. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording BLD_2008_Whirlpool_nar. English translation adapted for subtitles",
      publication: {
        title: "INEL Enets Corpus 1.1 · A whirlpool",
        url: "https://hdl.handle.net/11022/0000-0008-005C-1",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "get-my-reindeer-out",
      "An illustration from Get My Reindeer Out",
      "A scene from the film Get My Reindeer Out",
    ),
  },
  {
    ...SA_OPEN,
    id: "lore-0308",
    slug: "two-or-three-miles",
    title: "Two or Three Miles",
    storyteller: "Yousef Sasson Shummel",
    storytellerBio:
      "Yousef Sasson Shummel grew up in Baghdad and was recorded speaking Baghdadi Judeo-Arabic for Wikitongues.",
    community: "Baghdad, Iraq",
    place: "Baghdad",
    country: "Iraq",
    region: "Asia",
    coordinates: [44.36, 33.31],
    language: { code: "yhd", name: "Baghdadi Judeo-Arabic" },
    subtitleLanguages: [L.en],
    duration: 167,
    description:
      "How much of a city does a child need? Yousef Sasson Shummel could walk to an uncle’s house, the sweet shop, the baker and school. A whole life in Baghdad, by Yousef’s reckoning, fit inside two or three miles.",
    storyContext: [
      "How much of a city does a child need? Yousef Sasson Shummel could walk to an uncle’s house, the sweet shop, the baker and school. A whole life in Baghdad, by Yousef’s reckoning, fit inside two or three miles.",
      "In an interview in Santa Monica, Yousef speaks the Arabic of family life in Iraq. School brought another variety, for reading and writing.",
      C20_MIX_NOTE,
    ],
    themes: ["Childhood", "Cities", "Home", "Exile", "Memory"],
    storyType: ["Personal Account", "Life Story"],
    transcript: TWO_OR_THREE_MILES,
    source: {
      credit: "Yousef Sasson Shummel, also known as Joseph Samuels. Jacob Kodner recorded this interview for Wikitongues and the HUC-JIR Jewish Language Project. Transcription and translation by Eli Timan, Dr. Assaf Bar-Moshe and Andrew Kline, coordinated by Dr. Evgeniya Gutova. Wikitongues, “Joseph speaking Baghdadi Judeo-Arabic”. Three excerpts from the original interview, English captions adapted and retimed, with illustrated scenes added. Archive copy at (rsPCCsw7UsQ). Original interview published by Wikitongues under CC0 1.0 at ( Translation adapted from the English track accompanying item rsPCCsw7UsQ in the Wikitongues Archive, listed under CC BY-SA 4.0",
      publication: {
        title: "Wikitongues · Joseph speaking Baghdadi Judeo-Arabic",
        url: "https://www.youtube.com/watch?v=rsPCCsw7UsQ",
      },
      license: BY_SA_4,
      changes: "Adapted by LORE: sound levelled, English captions edited, titles, and illustrated scenes (not documentary images) between passages of the original video. Original voices retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "two-or-three-miles",
      "An illustration from Two or Three Miles",
      "A scene from the film Two or Three Miles",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0309",
    slug: "five-arrows-and-a-little-dog",
    title: "Five Arrows and a Little Dog",
    storyteller: "Archive speaker NF01",
    storytellerBio:
      "A speaker of Nafsan from Nguna, Vanuatu, recorded in 1998. The archive identifies the storyteller only by the code NF01.",
    community: "Nguna and Krikai, Vanuatu",
    place: "Nguna",
    country: "Vanuatu",
    region: "Oceania",
    coordinates: [168.35, -17.45],
    language: L.erk,
    subtitleLanguages: [L.en],
    duration: 217,
    description:
      "A boy grows up eating cold food. His mother waits till dark to cook because there’s a devil on Nguna who can spot smoke from across the water. One day her son tells her to light the fire.",
    storyContext: [
      "A boy grows up eating cold food. His mother waits till dark to cook because there’s a devil on Nguna who can spot smoke from across the water. One day her son tells her to light the fire.",
      "In this Nafsan telling from 1998, five arrows go by in quick succession. Keep an eye on the little dog who came all that way in the canoe.",
      C18_NOTE,
    ],
    themes: ["Mothers", "Sons", "Devils", "Fire", "Courage"],
    storyType: ["Folktale", "Traditional Tale"],
    transcript: FIVE_ARROWS_AND_A_LITTLE_DOG,
    source: {
      credit: "Archive speaker NF01, recorded 1998. Nick Thieberger & Timothy Brickell (2018, released 2019). Multi-CAST Nafsan, mc_nafsan_kori. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Nafsan · mc_nafsan_kori",
        url: "https://doi.org/10.48564/unibafd-jq8x6-d8p78",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "five-arrows-and-a-little-dog",
      "An illustration from Five Arrows and a Little Dog",
      "A scene from the film Five Arrows and a Little Dog",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0310",
    slug: "the-loudest-voice-on-the-lake",
    title: "The Loudest Voice on the Lake",
    storyteller: "Tatyana Bolina",
    storytellerBio:
      "Tatyana Bolina was recorded in 2019 speaking Northern Evenki. The recording is held in the INEL Evenki Corpus 2.1, part of the INEL corpora at Universität Hamburg.",
    community: "Khantayskoye Ozero, Taymyr, Russia",
    place: "Khantayskoye Ozero, Taymyr",
    country: "Russia",
    region: "Europe",
    coordinates: [91.2, 68.4],
    language: { code: "evn", name: "Northern Evenki" },
    subtitleLanguages: [L.en],
    duration: 145,
    description:
      "In the days when birds and people spoke the same language, the loon would climb a mountain to announce that he sang better than anyone. Even the eagle kept quiet. Then someone called a meeting.",
    storyContext: [
      "In the days when birds and people spoke the same language, the loon would climb a mountain to announce that he sang better than anyone. Even the eagle kept quiet. Then someone called a meeting.",
      "Tatyana Bolina’s Northern Evenki story explains why the loon’s feet sit so far back. To find out who gets the last word about his dinner, you have to look underwater.",
      C18_NOTE,
    ],
    themes: ["Birds", "Pride", "Singing", "Lakes", "Animals"],
    storyType: ["Origin Story", "Animal Tale"],
    transcript: THE_LOUDEST_VOICE_ON_THE_LAKE,
    source: {
      credit: "Tatyana Vasilievna Bolina (BTV), recorded by Valentin Gusev in Moscow, 21 August 2019. Transcription by Tatyana Bolina. English translation by Chris Lasse Däbritz. Chris Lasse Däbritz, Valentin Gusev and Natalia Stoynova (2026), INEL Evenki Corpus v2.1. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording BTV_20190821_LoonEarth_flk. English translation adapted for subtitles",
      publication: {
        title: "INEL Evenki Corpus 2.1 · Why the loon doesn’t walk on the earth",
        url: "https://hdl.handle.net/11022/0000-0008-034C-0",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "the-loudest-voice-on-the-lake",
      "An illustration from The Loudest Voice on the Lake",
      "A scene from the film The Loudest Voice on the Lake",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0311",
    slug: "the-trimmings",
    title: "The Trimmings",
    storyteller: "Margie Dennis",
    storytellerBio:
      "Margie Dennis lived for a time in Mazar-i-Sharif, Afghanistan, and was interviewed in 2023 for Manawatū Heritage in Palmerston North.",
    community: "Mazar-i-Sharif, Afghanistan",
    place: "Mazar-i-Sharif",
    country: "Afghanistan",
    region: "Asia",
    coordinates: [67.11, 36.71],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 128,
    description:
      "In Mazar-i-Sharif, Margie Dennis cooked on two gas burners. One day the meat was trimmed just as it would have been back in New Zealand, and the woman who cleaned the house asked to take the trimmings home.",
    storyContext: [
      "In Mazar-i-Sharif, Margie Dennis cooked on two gas burners. One day the meat was trimmed just as it would have been back in New Zealand, and the woman who cleaned the house asked to take the trimmings home.",
      "Dennis remembers the woman’s husband and four children. All these years later, Dennis can still say exactly which part of that meal is the one worth keeping.",
      C18_NOTE,
    ],
    themes: ["Food", "Kindness", "Poverty", "Kitchens", "Learning"],
    storyType: ["Personal Account", "Memory"],
    transcript: THE_TRIMMINGS,
    source: {
      credit: "Margie Dennis, Manawatū Conversations, created by Stuart Birks. Manawatū People’s Radio, broadcast 17 January 2023. Manawatū Heritage, Ian Matheson City Archives, Palmerston North. Recording excerpted, filtered, levelled and captioned",
      publication: {
        title: "Manawatū Heritage · Margie Dennis, Part 4, Afghanistan, refugees in PN · COMM1674002895",
        url: "https://manawatuheritage.pncc.govt.nz/item/b75df0a9-ef02-405f-b3c2-b6ece8203e11",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "the-trimmings",
      "An illustration from The Trimmings",
      "A scene from the film The Trimmings",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0312",
    slug: "nine-dragons-and-a-dead-battery",
    title: "Nine Dragons and a Dead Battery",
    storyteller: "Ivy",
    storytellerBio:
      "Ivy reads this story in Cantonese for HamBaangLaang, a collection of openly licensed storybooks from Global Storybooks.",
    community: "Kowloon, Hong Kong",
    place: "Kowloon",
    country: "Hong Kong",
    region: "Asia",
    coordinates: [114.18, 22.32],
    language: { code: "yue", name: "Cantonese", endonym: "廣東話" },
    subtitleLanguages: [L.en],
    duration: 206,
    description:
      "If you want the best mooncakes for your eight little dragons, it makes sense to go straight to the moon. And if you’re too tired to fly, there’s always Mr Lion’s brand-new electric spaceship.",
    storyContext: [
      "If you want the best mooncakes for your eight little dragons, it makes sense to go straight to the moon. And if you’re too tired to fly, there’s always Mr Lion’s brand-new electric spaceship.",
      "Ivy reads a Cantonese story by Viveik and KEIfr. In this telling, a family waiting on a mountaintop gives Kowloon and Lion Rock their names.",
      C18_NOTE,
    ],
    themes: ["Dragons", "Mooncakes", "The Moon", "Mothers", "Humour"],
    storyType: ["Storybook Reading", "Fable"],
    transcript: NINE_DRAGONS_AND_A_DEAD_BATTERY,
    source: {
      credit: "九龍 (Kowloon) by Viveik and KEIfr. Read in Cantonese by Ivy for HamBaangLaang. Original illustrations by Viveik and KEIfr, not used in this film. Audio LORE joined the complete story on pages 2–21, omitted the spoken title, trimmed pauses and added the English title, translated captions and new visuals",
      publication: {
        title: "HamBaangLaang · 九龍 (Kowloon), 00019",
        url: "https://global-asp.github.io/storybooks-hbl/stories/yue/00019/",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "nine-dragons-and-a-dead-battery",
      "An illustration from Nine Dragons and a Dead Battery",
      "A scene from the film Nine Dragons and a Dead Battery",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0313",
    slug: "water-in-a-fist",
    title: "Water in a Fist",
    storyteller: "Aryan Mehta",
    storytellerBio:
      "Aryan Mehta speaks the Rohruri dialect of Mahasuvi in Bhutta, Himachal Pradesh, India, and was recorded for Wikitongues in 2022.",
    community: "Bhutta, Himachal Pradesh, India",
    place: "Bhutta, Himachal Pradesh",
    country: "India",
    region: "Asia",
    coordinates: [77.75, 31.2],
    language: { code: "bfz", name: "Mahasuvi (Rohruri)" },
    subtitleLanguages: [L.en],
    duration: 159,
    description:
      "The apples leave Bhutta in boxes in July and August. Then the nieces and granddaughters come visiting. Aryan Mehta describes the dancing and names the dishes people make for the festivals.",
    storyContext: [
      "The apples leave Bhutta in boxes in July and August. Then the nieces and granddaughters come visiting. Aryan Mehta describes the dancing and names the dishes people make for the festivals.",
      "Speaking Rohruri for Wikitongues, Aryan has a request for people back home. It’s meant especially for anyone who thinks they know too little of the language to speak it.",
      C20_MIX_NOTE,
    ],
    themes: ["Apples", "Festivals", "Food", "Dance", "Family"],
    storyType: ["Personal Account", "Village Portrait"],
    transcript: WATER_IN_A_FIST,
    source: {
      credit: "Aryan Mehta, recorded by Aniket Chauhan in Shimla, Himachal Pradesh, India. Wikitongues, “The Mahasuvi language’s Rohruri dialect, casually spoken” (2022). · Original video excerpted and reframed. English subtitles adapted and retimed from the published English captions",
      publication: {
        title: "Wikitongues · The Mahasuvi language’s Rohruri dialect, casually spoken",
        url: "https://www.youtube.com/watch?v=NNep7NOeaVI",
      },
      license: BY_NC_4,
      changes: "Adapted by LORE: sound levelled, English captions edited, titles, and illustrated scenes (not documentary images) between passages of the original video. Original voices retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "water-in-a-fist",
      "An illustration from Water in a Fist",
      "A scene from the film Water in a Fist",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0314",
    slug: "please-keep-singing",
    title: "Please Keep Singing",
    storyteller: "Rita Chapman",
    storytellerBio:
      "Rita Chapman grew up in Camberwell, London, during the Second World War, and was interviewed in 2017 for the International Bomber Command Centre Digital Archive.",
    community: "Camberwell, London, England",
    place: "Camberwell, London",
    country: "United Kingdom",
    region: "Europe",
    coordinates: [-0.09, 51.47],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 139,
    description:
      "“Please keep, please keep singing.” Rita Chapman remembers hearing the men digging the family out of their garden shelter in Camberwell, at nearly six years old.",
    storyContext: [
      "“Please keep, please keep singing.” Rita Chapman remembers hearing the men digging the family out of their garden shelter in Camberwell, at nearly six years old.",
      "Chris Brockbank interviewed Chapman in 2017 about the London Blitz. Chapman can still picture a bedroom fireplace hanging above the rubble where the rest of a house used to be.",
      C18_NOTE,
    ],
    themes: ["War", "Childhood", "Rescue", "Singing", "Family"],
    storyType: ["Personal Account", "Wartime Memory"],
    transcript: PLEASE_KEEP_SINGING,
    source: {
      credit: "Rita Chapman, interviewed by Chris Brockbank, 15 February 2017. International Bomber Command Centre Digital Archive, University of Lincoln. Contributors Julie Williams and Maureen Clarke. Two excerpts joined in sequence, filtered, levelled and captioned",
      publication: {
        title: "IBCC Digital Archive · Interview with Rita Chapman · AChapmanR170215",
        url: "https://ibccdigitalarchive.lincoln.ac.uk/collections/document/10739",
      },
      license: BY_NC_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "please-keep-singing",
      "An illustration from Please Keep Singing",
      "A scene from the film Please Keep Singing",
    ),
  },
  {
    ...CANCEL_1989,
    id: "lore-0315",
    slug: "dont-follow-the-bird-west",
    title: "Don’t Follow the Bird West",
    storyteller: "Dismas Kampamba",
    storytellerBio:
      "Dismas Kampamba told this mulumbe at Malole, in northern Zambia, in 1989, in a session recorded by Robert Cancel.",
    community: "Malole, Zambia",
    place: "Malole, Northern Province",
    country: "Zambia",
    region: "Africa",
    coordinates: [31.0, -10.2],
    language: L.bem,
    subtitleLanguages: [L.en],
    duration: 263,
    description:
      "When the honeyguide flies east, four children follow it and bring home honey. When it flies west, their father has told them exactly what to do. They go anyway.",
    storyContext: [
      "When the honeyguide flies east, four children follow it and bring home honey. When it flies west, their father has told them exactly what to do. They go anyway.",
      "Dismas Kampamba told this mulumbe in Malole in 1989. The father’s name means “the one who changes things.” Even he has to ask a black ant for help.",
      C20_MIX_NOTE,
    ],
    themes: ["Honey", "Birds", "Children", "Disobedience", "Fathers"],
    storyType: ["Folktale", "Mulumbe"],
    transcript: DONT_FOLLOW_THE_BIRD_WEST,
    source: {
      credit: "Dismas Kampamba, Malole, 1989. Bemba Storytelling 1. Robert Cancel, Storytelling in Northern Zambia: Theory, Method, Practice and Other Necessary Fictions (Cambridge, UK, Open Book Publishers, 2013). · Field video by Robert Cancel, published by Open Book Publishers at Excerpted and reframed. English captions adapted and retimed from the published translation",
      publication: {
        title: "Open Book Publishers · Bemba Storytelling 1",
        url: "https://commons.wikimedia.org/wiki/File:Dismas_Kampamba,_%22Bemba_Storytelling_1%22..webm",
      },
      license: BY_3,
      changes: "Adapted by LORE: sound levelled, English captions edited, titles, and illustrated scenes (not documentary images) between passages of the original video. Original voices retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "dont-follow-the-bird-west",
      "An illustration from Don’t Follow the Bird West",
      "A scene from the film Don’t Follow the Bird West",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0316",
    slug: "half-for-each-of-us",
    title: "Half for Each of Us",
    storyteller: "Kadagoi",
    storytellerBio:
      "Kadagoi, a speaker of Matukar Panau from Madang Province, Papua New Guinea, was recorded in 2019 for the Multi-CAST Matukar Panau corpus.",
    community: "Madang Province, Papua New Guinea",
    place: "Matukar, Madang Province",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [145.8, -5.0],
    language: L.mjk,
    subtitleLanguages: [L.en],
    duration: 168,
    description:
      "A year into the marriage, Raward Marun threatens to send Kadagoi away unless a child is born. Kadagoi has a proposal: they will travel to the Rai Coast together.",
    storyContext: [
      "A year into the marriage, Raward Marun threatens to send Kadagoi away unless a child is born. Kadagoi has a proposal: they will travel to the Rai Coast together.",
      "Kadagoi tells in Matukar Panau how a single betel nut came to be shared in the marriage. Kadagoi remembers exactly who ran the errands once they knew a baby was on the way.",
      C18_NOTE,
    ],
    themes: ["Marriage", "Children", "Travel", "Beliefs", "Courage"],
    storyType: ["Personal Account", "Family Story"],
    transcript: HALF_FOR_EACH_OF_US,
    source: {
      credit: "Kadagoi (MP07), recorded 2019. Danielle Barth, Kira Davey & Maria Matheas (2023). Multi-CAST Matukar Panau, mc_matukar_yali. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Matukar Panau · mc_matukar_yali",
        url: "https://doi.org/10.48564/unibafd-0sa31-g8r71",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "half-for-each-of-us",
      "An illustration from Half for Each of Us",
      "A scene from the film Half for Each of Us",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0317",
    slug: "the-bear-woke-up",
    title: "The Bear Woke Up",
    storyteller: "Fyodor Kilikejkin",
    storytellerBio:
      "Fyodor Kilikejkin was recorded in 1965 speaking Central Selkup. The recording is held in the INEL Selkup Corpus 2.0, part of the INEL corpora at Universität Hamburg.",
    community: "Napas, Tomsk Oblast, Russia",
    place: "Napas, Tomsk Oblast",
    country: "Russia",
    region: "Europe",
    coordinates: [81.9, 59.8],
    language: { code: "sel", name: "Central Selkup" },
    subtitleLanguages: [L.en],
    duration: 103,
    description:
      "The beekeepers of Telpeka have a plan for the bear who keeps stealing their honey. They leave him enough vodka to put him to sleep. Now they have to get him home.",
    storyContext: [
      "The beekeepers of Telpeka have a plan for the bear who keeps stealing their honey. They leave him enough vodka to put him to sleep. Now they have to get him home.",
      "Fyodor Kilikejkin told this story in Central Selkup in 1965. For a while the whole business goes beautifully, right down to the two horses hitched to the cart.",
      C18_NOTE,
    ],
    themes: ["Bears", "Honey", "Beekeeping", "Tricks", "Humour"],
    storyType: ["Animal Tale", "Comic Tale"],
    transcript: THE_BEAR_WOKE_UP,
    source: {
      credit: "Fyodor Nikolaevich Kilikejkin (KFN), recorded by Angelina Kuzmina at Napas in 1965. English translation by Maria Brykina. Maria Brykina, Svetlana Orlova and Beáta Wagner-Nagy (2021), INEL Selkup Corpus v2.0. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording KFN_1965_DrunkBear2_nar. English translation adapted for subtitles",
      publication: {
        title: "INEL Selkup Corpus 2.0 · Drunk bear",
        url: "https://hdl.handle.net/11022/0000-0007-F4D9-1",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "the-bear-woke-up",
      "An illustration from The Bear Woke Up",
      "A scene from the film The Bear Woke Up",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0318",
    slug: "thats-not-swiss-cheese",
    title: "That’s Not Swiss Cheese!",
    storyteller: "Sarah-Maria Vischer-James",
    storytellerBio:
      "Sarah-Maria Vischer-James came to Kingston, New York, from Switzerland and was interviewed in 2022 for the Kingston Library’s immigrant oral history collection.",
    community: "Kingston, New York, USA",
    place: "Kingston, New York",
    country: "United States",
    region: "North America",
    coordinates: [-73.99, 41.93],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 86,
    description:
      "“What kind of Swiss cheese do you have?” It seems an easy enough question to ask at a cheese counter in Kingston. Then someone suggests Jarlsberg.",
    storyContext: [
      "“What kind of Swiss cheese do you have?” It seems an easy enough question to ask at a cheese counter in Kingston. Then someone suggests Jarlsberg.",
      "Asked for a favourite story about being an immigrant, Sarah-Maria Vischer-James remembers an embarrassing moment for the family, apologising to the owner and finding a better way to ask for the right cheese.",
      C18_NOTE,
    ],
    themes: ["Immigration", "Food", "Language", "Humour", "Home"],
    storyType: ["Personal Account", "Anecdote"],
    transcript: THATS_NOT_SWISS_CHEESE,
    source: {
      credit: "Sarah-Maria Vischer-James interviewed by Anna Likhanova, Kingston Library, New York, 26 March 2022. Kingston Immigrant Oral History Project. Recording excerpted, filtered, levelled and captioned. Adaptation under CC BY-NC-SA 3.0 Unported",
      publication: {
        title: "Kingston Library · Kingston Immigrant Oral History Collection · Vischer-James, Sarah-Maria",
        url: "https://www.kingstonlibrary.org/kingston-immigrant-oral-history-collection/oral-history-vischer-james-sarah-maria/",
      },
      license: BY_NC_SA_3,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence." + TRIMMED,
    },
    publicationDate: "2026-12-31",
    ...images(
      "thats-not-swiss-cheese",
      "An illustration from That’s Not Swiss Cheese!",
      "A scene from the film That’s Not Swiss Cheese!",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0319",
    slug: "the-light-across-the-valley",
    title: "The Light Across the Valley",
    storyteller: "Archive speaker VR07",
    storytellerBio:
      "A speaker of Vera’a from Vanua Lava, Vanuatu, recorded in 2007. The archive identifies the storyteller only by the code VR07.",
    community: "Vanua Lava, Vanuatu",
    place: "Vanua Lava",
    country: "Vanuatu",
    region: "Oceania",
    coordinates: [167.5, -13.8],
    language: L.vra,
    subtitleLanguages: [L.en],
    duration: 213,
    description:
      "The children come in from playing and ask about a light across the forest. It’s M̄eter at her weaving, working by the glow of burning almond sap. One moonlit night Wowōt sets out to find her.",
    storyContext: [
      "The children come in from playing and ask about a light across the forest. It’s M̄eter at her weaving, working by the glow of burning almond sap. One moonlit night Wowōt sets out to find her.",
      "This episode from a Vera’a tale recorded on Vanua Lava takes us as far as the first conversation. For all the trouble he’s taken to get there, Wowōt nearly slips away without a word.",
      C18_NOTE,
    ],
    themes: ["Love", "Weaving", "Light", "Journeys", "Night"],
    storyType: ["Folktale", "Courtship Tale"],
    transcript: THE_LIGHT_ACROSS_THE_VALLEY,
    source: {
      credit: "Archive speaker VR07, recorded 2007. Stefan Schnell (2015). Multi-CAST Vera’a, mc_veraa_iswm. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted. English condensed and retimed for LORE",
      publication: {
        title: "Multi-CAST Vera’a · mc_veraa_iswm",
        url: "https://doi.org/10.48564/unibafd-es22h-1j872",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "the-light-across-the-valley",
      "An illustration from The Light Across the Valley",
      "A scene from the film The Light Across the Valley",
    ),
  },
  {
    ...CANCEL_1989,
    id: "lore-0320",
    slug: "what-good-is-this-magic",
    title: "What Good Is This Magic?",
    storyteller: "Samson Kapongwe",
    storytellerBio:
      "Samson Kapongwe told this story at Chief Puta’s village, in Luapula, Zambia, in 1989, in a session recorded by Robert Cancel.",
    community: "Chief Puta’s village, Luapula, Zambia",
    place: "Chief Puta’s village, Luapula",
    country: "Zambia",
    region: "Africa",
    coordinates: [28.9, -8.95],
    language: { code: "bwc", name: "Bwile" },
    subtitleLanguages: [L.en],
    duration: 235,
    description:
      "The youngest son has finally got his father’s magic. Now he’s thirsty, and the people carrying water refuse him a drink. He knows just what to do about it. His father has other ideas.",
    storyContext: [
      "The youngest son has finally got his father’s magic. Now he’s thirsty, and the people carrying water refuse him a drink. He knows just what to do about it. His father has other ideas.",
      "Samson Kapongwe performed this Bwile tale in 1989. By sundown the two travellers have found two siblings arguing over who came first. The people listening already know the saying that comes next.",
      C20_MIX_NOTE,
    ],
    themes: ["Magic", "Fathers", "Sons", "Water", "Pride"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: WHAT_GOOD_IS_THIS_MAGIC,
    source: {
      credit: "Samson Kapongwe, Chief Puta’s village near Chiengi, 1989. Bwile Storytelling 6. Robert Cancel, Storytelling in Northern Zambia: Theory, Method, Practice and Other Necessary Fictions (Cambridge, UK, Open Book Publishers, 2013). · Field video by Robert Cancel, published by Open Book Publishers at Excerpted and reframed. English captions adapted and retimed from the published translation",
      publication: {
        title: "Open Book Publishers · Bwile Storytelling 6",
        url: "https://commons.wikimedia.org/wiki/File:Samson_Kapongwe,_%22Bwile_Storytelling_6%22..webm",
      },
      license: BY_3,
      changes: "Adapted by LORE: sound levelled, English captions edited, titles, and illustrated scenes (not documentary images) between passages of the original video. Original voices retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "what-good-is-this-magic",
      "An illustration from What Good Is This Magic?",
      "A scene from the film What Good Is This Magic?",
    ),
  },
  {
    ...PD_OPEN,
    id: "lore-0321",
    slug: "he-swam-right-to-me",
    title: "He Swam Right to Me",
    storyteller: "Todd Hudson",
    storytellerBio:
      "Todd Hudson, a U.S. Coast Guard rescue swimmer at Air Station Clearwater, helped rescue a man and a dog off Sanibel Island, Florida, during Hurricane Helene in September 2024. This interview was published by DVIDS.",
    community: "Off Sanibel Island, Florida, USA",
    place: "Off Sanibel Island, Florida",
    country: "United States",
    region: "North America",
    coordinates: [-82.1, 26.44],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 118,
    description:
      "A rescue swimmer comes down on a cable off Sanibel Island. To get a man and a dog off a sailboat taking on water, the swimmer needs them to jump into the sea. The dog takes some convincing.",
    storyContext: [
      "A rescue swimmer comes down on a cable off Sanibel Island. To get a man and a dog off a sailboat taking on water, the swimmer needs them to jump into the sea. The dog takes some convincing.",
      "Coast Guard rescue swimmer Todd Hudson recalls the rescue during Hurricane Helene. Footage from the helicopter crew shows the waves Hudson swam through.",
      C18_VIDEO_NOTE,
      C18_DVIDS_NOTE,
    ],
    themes: ["Hurricanes", "Dogs", "Rescue", "The Sea", "Courage"],
    storyType: ["Personal Account", "Rescue"],
    transcript: HE_SWAM_RIGHT_TO_ME,
    source: {
      credit: "Petty Officer 2nd Class Todd Hudson, Air Station Clearwater, filmed by Petty Officer 3rd Class Santiago Gomez, 28 September 2024. Rescue footage credited to Lt. Cmdr. Kellerman, 26 September 2024, VIRIN 240926-G-G0107-1001. U.S. Coast Guard Southeast, via DVIDS. Excerpted, intercut, reframed, filtered, levelled and captioned. The appearance of U.S. Department of Defense (DoD) visual information does not imply or constitute DoD endorsement",
      publication: {
        title: "U.S. Coast Guard Southeast via DVIDS · Interview: Coast Guard rescues man and dog during Hurricane Helene · VIRIN 240927-G-CX249-1001",
        url: "https://www.dvidshub.net/video/938271/interview-coast-guard-rescues-man-and-dog-during-hurricane-helene",
      },
      license: PUBLIC_DOMAIN,
      changes: "Adapted by LORE: an excerpt of the interview with U.S. Coast Guard footage of the rescue, English captions and titles. Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "he-swam-right-to-me",
      "An illustration from He Swam Right to Me",
      "A scene from the film He Swam Right to Me",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0322",
    slug: "sakimas-song",
    title: "Sakima’s Song",
    storyteller: "Nasim Peikazadi",
    storytellerBio:
      "Nasim Peikazadi reads this African Storybook story in Persian for Storybooks Canada.",
    community: "East Africa",
    place: "East Africa",
    country: "Kenya",
    region: "Africa",
    coordinates: [36.8, -1.3],
    language: { code: "fa", name: "Persian", endonym: "فارسی" },
    subtitleLanguages: [L.en],
    duration: 198,
    description:
      "When Sakima’s little sister is hungry, he sings to her. Then a boy goes missing, and Sakima wants to sing for the boy’s father. His parents can’t see how that would help.",
    storyContext: [
      "When Sakima’s little sister is hungry, he sings to her. Then a boy goes missing, and Sakima wants to sing for the boy’s father. His parents can’t see how that would help.",
      "Nasim Peikazadi reads Ursula Nafula’s story in Persian, translated by Marzieh Mohammadian Haghighi. At a window high above Sakima, a face slowly comes into view.",
      C18_NOTE,
    ],
    themes: ["Singing", "Siblings", "Loss", "Hope", "Community"],
    storyType: ["Storybook Reading", "Folktale"],
    transcript: SAKIMAS_SONG,
    source: {
      credit: "Sakima’s Song, written by Ursula Nafula for African Storybook. Original illustrations by Peris Wachuka, not used in this film. Persian translation by Marzieh Mohammadian Haghighi, read by Nasim Peikazadi. Recorded at UBC Studios. Audio mixed and edited by Craig Carpenter, Carpenter Sound Services. Storybooks Canada, Original story Complete audio LORE joined pages 2–3, 6–8, 10–15 and 17–19, trimmed pauses and adapted the parallel text for English captions. New visuals",
      publication: {
        title: "Storybooks Canada · African Storybook 0315",
        url: "https://storybookscanada.ca/stories/fa/0315/",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "sakimas-song",
      "An illustration from Sakima’s Song",
      "A scene from the film Sakima’s Song",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0323",
    slug: "the-postmasters-assistant",
    title: "The Postmaster’s Assistant",
    storyteller: "Sir Fitzroy Augier",
    storytellerBio:
      "Sir Fitzroy Augier grew up in Castries, Saint Lucia, and was interviewed in 2017 for the International Bomber Command Centre Digital Archive.",
    community: "Castries, Saint Lucia",
    place: "Castries",
    country: "Saint Lucia",
    region: "North America",
    coordinates: [-60.99, 14.01],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 158,
    description:
      "At the post office in Saint Lucia, you signed the book when you came in. Roy Augier wrote down the time in Roman numerals. Every time the postmaster crossed them out, Roy had a little more reason to do it again.",
    storyContext: [
      "At the post office in Saint Lucia, you signed the book when you came in. Roy Augier wrote down the time in Roman numerals. Every time the postmaster crossed them out, Roy had a little more reason to do it again.",
      "Augier spent about a year in the post office. The other great pleasure there was keeping up with the war through a magazine addressed to somebody else.",
      C18_NOTE,
    ],
    themes: ["Work", "Mischief", "War", "Youth", "Humour"],
    storyType: ["Personal Account", "Wartime Memory"],
    transcript: THE_POSTMASTERS_ASSISTANT,
    source: {
      credit: "Sir Fitzroy ‘Roy’ Augier, interviewed by Alan Cobley, 2 November 2017. International Bomber Command Centre Digital Archive, University of Lincoln. Contributors Julie Williams and Maureen Clarke. Interview excerpted, filtered, levelled and captioned",
      publication: {
        title: "IBCC Digital Archive · Interview with Sir Fitzroy Augier · AAugierF171102",
        url: "https://ibccdigitalarchive.lincoln.ac.uk/collections/document/3333",
      },
      license: BY_NC_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "the-postmasters-assistant",
      "An illustration from The Postmaster’s Assistant",
      "A scene from the film The Postmaster’s Assistant",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0324",
    slug: "waiting-for-ladune",
    title: "Waiting for Ladune",
    storyteller: "Lodun Turdagina",
    storytellerBio:
      "Lodun Turdagina was recorded in 2006 speaking Nganasan. The recording is held in the INEL Nganasan Corpus 1.0, part of the INEL corpora at Universität Hamburg.",
    community: "Dudinka, Taymyr, Russia",
    place: "Dudinka, Taymyr",
    country: "Russia",
    region: "Europe",
    coordinates: [86.18, 69.4],
    language: { code: "nio", name: "Nganasan" },
    subtitleLanguages: [L.en],
    duration: 101,
    description:
      "Four friends are expecting babies. Three have given birth. October is almost over, and the woman helping the fourth mother has a name in mind if the baby is a girl.",
    storyContext: [
      "Four friends are expecting babies. Three have given birth. October is almost over, and the woman helping the fourth mother has a name in mind if the baby is a girl.",
      "Lodun Turdagina recorded this family story in Dudinka in 2006. In Turdagina’s telling, a group of friends goes back to a time before any of them were born.",
      C18_NOTE,
    ],
    themes: ["Names", "Birth", "Friendship", "Mothers", "Waiting"],
    storyType: ["Personal Account", "Naming Story"],
    transcript: WAITING_FOR_LADUNE,
    source: {
      credit: "Lodun Nadeevna Turdagina (TLN), recorded by Michael Daniel at Dudinka, 21 October 2006. English translation by Sándor Szeverényi and Gerrit Jawinsky. Maria Brykina, Valentin Gusev, Sándor Szeverényi and Beáta Wagner-Nagy (2025), INEL Nganasan Corpus v1.0. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording TLN_061021_MyName_nar. English translation adapted for subtitles",
      publication: {
        title: "INEL Nganasan Corpus 1.0 · My name",
        url: "https://hdl.handle.net/11022/0000-0007-FE63-C",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2026-12-31",
    ...images(
      "waiting-for-ladune",
      "An illustration from Waiting for Ladune",
      "A scene from the film Waiting for Ladune",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0325",
    slug: "the-coat-whiter-than-snow",
    title: "The Coat Whiter Than Snow",
    storyteller: "Nikolaj Popov",
    storytellerBio:
      "Nikolaj Popov was recorded in 2004 speaking Dolgan. The recording is held in the INEL Dolgan Corpus 2.0, part of the INEL corpora at Universität Hamburg.",
    community: "Dudinka, Taymyr, Russia",
    place: "Dudinka, Taymyr",
    country: "Russia",
    region: "Europe",
    coordinates: [86.18, 69.4],
    language: { code: "dlg", name: "Dolgan" },
    subtitleLanguages: [L.en],
    duration: 228,
    description:
      "Winter comes to the tundra for the first time. A goose knows where the birds can go to stay warm. Then the snowy owl asks to come along.",
    storyContext: [
      "Winter comes to the tundra for the first time. A goose knows where the birds can go to stay warm. Then the snowy owl asks to come along.",
      "The goose insists that the birds give the owl their answer to his face. In Nikolaj Popov’s Dolgan tale, the owl goes home and asks his wife to sew him a coat.",
      C18_NOTE,
    ],
    themes: ["Birds", "Winter", "Migration", "Owls", "Humour"],
    storyType: ["Origin Story", "Animal Tale"],
    transcript: THE_COAT_WHITER_THAN_SNOW,
    source: {
      credit: "Nikolaj Anisimovich Popov (PoNA), recorded by Nina Kudryakova, Dudinka, 2004. English translation by Chris Lasse Däbritz. Chris Lasse Däbritz, Nina Kudryakova and Eugénie Stapert (2022), INEL Dolgan Corpus v2.0. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording PoNA_2004_SnowOwl_flk. English translation adapted for subtitles",
      publication: {
        title: "INEL Dolgan Corpus 2.0 · The snow owl",
        url: "https://hdl.handle.net/11022/0000-0007-F9A7-4",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-coat-whiter-than-snow",
      "An illustration from The Coat Whiter Than Snow",
      "A scene from the film The Coat Whiter Than Snow",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0326",
    slug: "and-you-were-on-the-wing",
    title: "And You Were on the Wing?",
    storyteller: "Freda Fairweather",
    storytellerBio:
      "Freda Fairweather worked in a village bakery before the Second World War and later on bombers in Lincolnshire. Helen Durham interviewed Freda in 2017 for the International Bomber Command Centre Digital Archive.",
    community: "Lincolnshire, England",
    place: "Lincolnshire",
    country: "United Kingdom",
    region: "Europe",
    coordinates: [-0.35, 53.1],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 144,
    description:
      "Freda Fairweather used to make bread and cakes in a village bakery. During the war the work changed to bombers, cleaning the Perspex the pilots looked through.",
    storyContext: [
      "Freda Fairweather used to make bread and cakes in a village bakery. During the war the work changed to bombers, cleaning the Perspex the pilots looked through.",
      "Asked about training at Avro’s, Freda remembers a moment when the crew of a plane had one more person to account for than they realised.",
      C18_NOTE,
    ],
    themes: ["War", "Aircraft", "Work", "Danger", "Humour"],
    storyType: ["Personal Account", "Wartime Memory"],
    transcript: AND_YOU_WERE_ON_THE_WING,
    source: {
      credit: "Freda Fairweather interviewed by Helen Durham, 30 January 2017. International Bomber Command Centre Digital Archive, University of Lincoln. Contributors Tilly Foster and Maureen Clarke. Two excerpts joined in order, filtered, levelled and captioned",
      publication: {
        title: "IBCC Digital Archive · Interview with Freda Fairweather · AFairweatherF170130",
        url: "https://ibccdigitalarchive.lincoln.ac.uk/collections/document/10796",
      },
      license: BY_NC_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "and-you-were-on-the-wing",
      "An illustration from And You Were on the Wing?",
      "A scene from the film And You Were on the Wing?",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0327",
    slug: "fifth-grade",
    title: "Fifth Grade",
    storyteller: "Archive speaker AR03",
    storytellerBio:
      "A speaker of Arta from Quirino, Luzon, Philippines, recorded in 2018. The archive identifies the storyteller only by the code AR03.",
    community: "Quirino, Luzon, Philippines",
    place: "Quirino, Luzon",
    country: "Philippines",
    region: "Asia",
    coordinates: [121.6, 16.3],
    language: L.atz,
    subtitleLanguages: [L.en],
    duration: 206,
    description:
      "An Arta father remembers the rice the family grew to feed three children. The daughters never went to school. The son, Bulleo, got as far as fifth grade.",
    storyContext: [
      "An Arta father remembers the rice the family grew to feed three children. The daughters never went to school. The son, Bulleo, got as far as fifth grade.",
      "Then the story turns to Juli’s daughter, the eldest grandchild. The name of that same grade comes up again. This time you can hear the hope in it.",
      C18_NOTE,
    ],
    themes: ["Schooling", "Rice", "Family", "Hope", "Grandchildren"],
    storyType: ["Personal Account", "Family Memory"],
    transcript: FIFTH_GRADE,
    source: {
      credit: "Archive speaker AR03, recorded 2018. Yukinori Kimoto (2019). Multi-CAST Arta, mc_arta_child. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted in sequence, English adapted and retimed for LORE",
      publication: {
        title: "Multi-CAST Arta · mc_arta_child",
        url: "https://doi.org/10.48564/unibafd-c0jd0-7qt52",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "fifth-grade",
      "An illustration from Fifth Grade",
      "A scene from the film Fifth Grade",
    ),
  },
  {
    ...PD_OPEN,
    id: "lore-0328",
    slug: "the-promise-he-took-home",
    title: "The Promise He Took Home",
    storyteller: "Marvin Strombo",
    storytellerBio:
      "Marvin Strombo, a U.S. Marine veteran of the Second World War, was interviewed in Gifu, Japan, in August 2017 by AFN Iwakuni. The interview was published by DVIDS.",
    community: "Gifu, Japan",
    place: "Gifu",
    country: "Japan",
    region: "Asia",
    coordinates: [136.76, 35.42],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 161,
    description:
      "Alone beyond the American lines on Saipan, Marvin Strombo came upon a fallen Japanese soldier. Reaching for the flag the soldier carried, Strombo made a private promise.",
    storyContext: [
      "Alone beyond the American lines on Saipan, Marvin Strombo came upon a fallen Japanese soldier. Reaching for the flag the soldier carried, Strombo made a private promise.",
      "In August 2017, Strombo travelled to the Yasue family’s village in Gifu. When Strombo describes the soldier’s sister holding the flag, the film cuts to the moment itself.",
      C18_VIDEO_NOTE,
      C21_DVIDS_NOTE,
    ],
    themes: ["War", "Promises", "Flags", "Reconciliation", "Family"],
    storyType: ["Personal Account", "Wartime Memory"],
    transcript: THE_PROMISE_HE_TOOK_HOME,
    source: {
      credit: "Marvin Strombo, interviewed in Gifu, Japan, August 2017. Interview and ceremony filmed by Cpl. Kate Kuebler, AFN Iwakuni. DVIDS 543985 (170816-M-DC020-0003) and 543996 (170816-M-DC020-0002). Both records marked public domain. Ceremony footage:\nThe appearance of U.S. Department of War (DoW) visual information does not imply or constitute DoW endorsement",
      publication: {
        title: "AFN Iwakuni · DVIDS · Interview 543985 and ceremony 543996",
        url: "https://www.dvidshub.net/video/543985/wwii-marine-veteran-returns-ancestral-flag-japanese-family-interview-strombo",
      },
      license: PUBLIC_DOMAIN,
      changes: "Adapted by LORE: excerpts of the interview reordered in story order and intercut with footage of the flag’s return, framing and sound adjusted, English captions and titles. Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-promise-he-took-home",
      "An illustration from The Promise He Took Home",
      "A scene from the film The Promise He Took Home",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0329",
    slug: "sparks-under-their-feet",
    title: "Sparks Under Their Feet",
    storyteller: "Moisés Bautista",
    storytellerBio:
      "Moisés Bautista reads this Wixárika story in a Huasteca Nahuatl translation for Witsi, a library of openly licensed stories in Mexican languages.",
    community: "Mexico",
    place: "Huasteca",
    country: "Mexico",
    region: "North America",
    coordinates: [-98.4, 21.1],
    language: { code: "nhe", name: "Huasteca Nahuatl", endonym: "Nawatl" },
    subtitleLanguages: [L.en],
    duration: 210,
    description:
      "Wind and Water are already here. Where is Great-Grandfather Fire? The gods follow his tracks in the dark until a great cat leaps out ahead of them.",
    storyContext: [
      "Wind and Water are already here. Where is Great-Grandfather Fire? The gods follow his tracks in the dark until a great cat leaps out ahead of them.",
      "Moisés Bautista reads this Wixárika story in Huasteca Nahuatl. When the gods find the old man, they brush the earth off him and offer him a seat. They offer him pirul wood first. It won’t catch.",
      C18_NOTE,
    ],
    themes: ["Fire", "Gods", "Journeys", "Animals", "Origins"],
    storyType: ["Origin Story", "Reading"],
    transcript: SPARKS_UNDER_THEIR_FEET,
    source: {
      credit: "Nelueyitata tlitl (Bisabuelo fuego), Witsi, 2024. From the Wixárika oral tradition, by Casimiro Bautista Parra. Huasteca Nahuatl translation by Moisés Bautista Cruz and reading credited to Moisés Bautista. The Spanish text used for the English captions also appears in Tatewarí, Witsi’s Wixárika edition, which credits the translation to Hermenegildo Rivera Eleoterio. Original illustrations by Isabel Gómez, not used here. Recording LORE joined pages 2–9, trimmed pauses, omitted the spoken title, added illustrations and adapted the accompanying Spanish text into English captions",
      publication: {
        title: "Witsi · Nelueyitata tlitl · 0010",
        url: "https://witsi.net/stories/nhe/0010/",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "sparks-under-their-feet",
      "An illustration from Sparks Under Their Feet",
      "A scene from the film Sparks Under Their Feet",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0330",
    slug: "tea-for-whom",
    title: "Tea for Whom?",
    storyteller: "Lin Pratt",
    storytellerBio:
      "Lin Pratt grew up on farms in the Manawatū and spoke to Stuart Birks in 2023 for Manawatū Conversations, held by Manawatū Heritage.",
    community: "Manawatū, Aotearoa New Zealand",
    place: "Manawatū",
    country: "New Zealand",
    region: "Oceania",
    coordinates: [175.6, -40.3],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 154,
    description:
      "Lin Pratt was about three when the children decided to make tea. Their mother took one look and carried the pot away. Many decades later, a question about who was going to drink it sets the room laughing.",
    storyContext: [
      "Lin Pratt was about three when the children decided to make tea. Their mother took one look and carried the pot away. Many decades later, a question about who was going to drink it sets the room laughing.",
      "On the next farm the children walked a mile and a half to school in bare feet. They knew exactly where to stop on the way back to warm their toes.",
      C18_NOTE,
    ],
    themes: ["Childhood", "Mischief", "Mothers", "Farms", "Humour"],
    storyType: ["Personal Account", "Childhood Memory"],
    transcript: TEA_FOR_WHOM,
    source: {
      credit: "Lin Pratt, Manawatū Conversations, created by Stuart Birks. Manawatū People’s Radio, broadcast 6 June 2023. Manawatū Heritage, Ian Matheson City Archives, Palmerston North. Three excerpts in sequence, filtered, levelled and captioned",
      publication: {
        title: "Manawatū Heritage · Lin Pratt Part 1, Early years and CMT · COMM1692779136",
        url: "https://manawatuheritage.pncc.govt.nz/item/e282097c-5088-4fe2-9449-2d690366eca3",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "tea-for-whom",
      "An illustration from Tea for Whom?",
      "A scene from the film Tea for Whom?",
    ),
  },
  {
    ...CANCEL_1989,
    id: "lore-0331",
    slug: "the-last-sweet-potato",
    title: "The Last Sweet Potato",
    storyteller: "Emeliya Muleya",
    storytellerBio:
      "Emeliya Muleya performed this story at Mbereshi, Zambia, in June 1989, in a session filmed by Robert Cancel.",
    community: "Mbereshi, Zambia",
    place: "Mbereshi, Luapula",
    country: "Zambia",
    region: "Africa",
    coordinates: [28.75, -9.75],
    language: L.bem,
    subtitleLanguages: [L.en],
    duration: 213,
    description:
      "Someone has eaten all but one of a farmer’s sweet potatoes. He hides in a bush to catch the thief. When that fails, he carries the last one to the village meeting place.",
    storyContext: [
      "Someone has eaten all but one of a farmer’s sweet potatoes. He hides in a bush to catch the thief. When that fails, he carries the last one to the village meeting place.",
      "Emeliya Muleya has a small audience outdoors in Mbereshi. One listener wants the story louder. Another wants an explanation. Muleya obliges them both, in good time.",
      C20_MIX_NOTE,
    ],
    themes: ["Food", "Theft", "Farmers", "Community", "Justice"],
    storyType: ["Folktale", "Filmed Performance"],
    transcript: THE_LAST_SWEET_POTATO,
    source: {
      credit: "Emeliya Muleya, Mbereshi, Zambia, 2 June 1989. Lunda Storytelling 9. Robert Cancel, Storytelling in Northern Zambia: Theory, Method, Practice and Other Necessary Fictions (Cambridge, UK, Open Book Publishers, 2013). · Field video by Robert Cancel, published by Open Book Publishers at Excerpted and reframed. English captions adapted and retimed from the published translation",
      publication: {
        title: "Open Book Publishers · Lunda Storytelling 9",
        url: "https://commons.wikimedia.org/wiki/File:Emeliya_Muleya,_%22Lunda_Storytelling_9%22..webm",
      },
      license: BY_3,
      changes: "Adapted by LORE: sound levelled, English captions edited, titles, and illustrated scenes (not documentary images) between passages of the original video. Original voices retained; no music added." + TRIMMED,
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-last-sweet-potato",
      "An illustration from The Last Sweet Potato",
      "A scene from the film The Last Sweet Potato",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0332",
    slug: "did-our-son-find-you",
    title: "Did Our Son Find You?",
    storyteller: "Ángela Pérez López",
    storytellerBio:
      "Ángela Pérez López wrote down and reads this Tsotsil tale for Witsi, a library of openly licensed stories in Mexican languages.",
    community: "Chiapas, Mexico",
    place: "Chiapas",
    country: "Mexico",
    region: "North America",
    coordinates: [-92.6, 16.7],
    language: { code: "tzo", name: "Tsotsil", endonym: "Bats’i k’op" },
    subtitleLanguages: [L.en],
    duration: 158,
    description:
      "In a Tsotsil tale, a woman dresses a strange little creature as tenderly as she would a baby. One morning, while her husband is tending the coffee plants, she sends Pepench’uch’ out on an errand.",
    storyContext: [
      "In a Tsotsil tale, a woman dresses a strange little creature as tenderly as she would a baby. One morning, while her husband is tending the coffee plants, she sends Pepench’uch’ out on an errand.",
      "The bean tamales need leaves to wrap them. Ángela Pérez López reads this telling of the story, saving the hardest question for the moment the husband comes home.",
      C18_NOTE,
    ],
    themes: ["Mothers", "Longing", "Errands", "Loss", "Family"],
    storyType: ["Traditional Tale", "Author Reading"],
    transcript: DID_OUR_SON_FIND_YOU,
    source: {
      credit: "Pepench’uch’, Witsi, 2024. A Tsotsil oral tradition written and read by Ángela Pérez López, who also provided the Spanish translation. Original illustrations by Andrea Díaz Méndez, not used here. Recording LORE joined pages 2–10, trimmed pauses, omitted the spoken title and adapted the parallel text into English captions with new illustrations",
      publication: {
        title: "Witsi · Pepench’uch’ · 0017",
        url: "https://witsi.net/stories/tzo/0017/",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "did-our-son-find-you",
      "An illustration from Did Our Son Find You?",
      "A scene from the film Did Our Son Find You?",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0333",
    slug: "the-sun-the-moon-and-the-raven",
    title: "The Sun, the Moon and the Raven",
    storyteller: "Klavdiya Plotnikova",
    storytellerBio:
      "Klavdiya Plotnikova was the last known speaker of Kamas. These recordings were made by Ago Künnap between 1964 and 1969 and are held in the INEL Kamas Corpus at Universität Hamburg.",
    community: "Abalakovo, Krasnoyarsk Krai, Russia",
    place: "Abalakovo, Krasnoyarsk Krai",
    country: "Russia",
    region: "Europe",
    coordinates: [95.2, 55.4],
    language: { code: "xas", name: "Kamas" },
    subtitleLanguages: [L.en],
    duration: 236,
    description:
      "A man comes home with an empty sack. The second time he goes for grain, he asks the sun, the moon and a raven for help. In return he promises them his daughters in marriage.",
    storyContext: [
      "A man comes home with an empty sack. The second time he goes for grain, he asks the sun, the moon and a raven for help. In return he promises them his daughters in marriage.",
      "Klavdiya Plotnikova, the last speaker of Kamas, gives the father a wonderful habit. Whatever he sees on a visit, he wants to try at home. It starts with the pancakes.",
      C18_NOTE,
    ],
    themes: ["The Sun", "The Moon", "Ravens", "Fathers", "Daughters"],
    storyType: ["Folktale", "Traditional Tale"],
    transcript: THE_SUN_THE_MOON_AND_THE_RAVEN,
    source: {
      credit: "Klavdiya Zakharovna Plotnikova (PKZ). Recorded by Ago Künnap, 1964–1969. English translation by Tiina Klooster. Valentin Gusev, Tiina Klooster and Beáta Wagner-Nagy (2023), INEL Kamas Corpus v2.0. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording PKZ_196X_SunMoonAndRaven_flk. English translation adapted for subtitles",
      publication: {
        title: "INEL Kamas Corpus 2.0 · Sun, moon and raven",
        url: "https://hdl.handle.net/11022/0000-0007-FC25-4",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-sun-the-moon-and-the-raven",
      "An illustration from The Sun, the Moon and the Raven",
      "A scene from the film The Sun, the Moon and the Raven",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0334",
    slug: "the-i-made-it-smile",
    title: "The “I Made It” Smile",
    storyteller: "Marianna Crans",
    storytellerBio:
      "Marianna Crans was born in England to Ukrainian parents and grew up in Kingston, New York. Quang Pham interviewed Marianna in 2022 for the Kingston Library’s immigrant oral history collection.",
    community: "Kingston, New York, USA",
    place: "Kingston, New York",
    country: "United States",
    region: "North America",
    coordinates: [-73.99, 41.93],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 152,
    description:
      "In a courthouse hallway a judge asks seven-year-old Marianna what it means to become a citizen. The answer takes just a moment. The judge looks over at Marianna’s mother, who just smiles.",
    storyContext: [
      "In a courthouse hallway a judge asks seven-year-old Marianna what it means to become a citizen. The answer takes just a moment. The judge looks over at Marianna’s mother, who just smiles.",
      "Marianna’s parents met as forced labourers during the Second World War. The family reached the United States in 1956. Marianna remembers two photographs of Dad, one taken for the official papers and another Marianna made.",
      C18_NOTE,
    ],
    themes: ["Citizenship", "Immigration", "Mothers", "Childhood", "Pride"],
    storyType: ["Personal Account", "Childhood Memory"],
    transcript: THE_I_MADE_IT_SMILE,
    source: {
      credit: "Marianna Crans interviewed by Quang Pham at Kingston Library, New York, 26 March 2022. Kingston Immigrant Oral History Project. Two excerpts joined in sequence, filtered, levelled and captioned",
      publication: {
        title: "Kingston Immigrant Oral History Project · Marianna Crans",
        url: "https://www.kingstonlibrary.org/kingston-immigrant-oral-history-collection/oral-history-crans-marianna/",
      },
      license: BY_NC_SA_3,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-i-made-it-smile",
      "An illustration from The “I Made It” Smile",
      "A scene from the film The “I Made It” Smile",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0335",
    slug: "the-wind-knew-the-way",
    title: "The Wind Knew the Way",
    storyteller: "Archive speaker VR09",
    storytellerBio:
      "A speaker of Vera’a from Vanua Lava, Vanuatu, recorded in 2007. The archive identifies the storyteller only by the code VR09.",
    community: "Vanua Lava, Vanuatu",
    place: "Vanua Lava",
    country: "Vanuatu",
    region: "Oceania",
    coordinates: [167.5, -13.8],
    language: L.vra,
    subtitleLanguages: [L.en],
    duration: 225,
    description:
      "Two hungry brothers go looking for their mother in the land of the dead. The older boy climbs to the top of a tree and sings. The wind knows where to take his voice.",
    storyContext: [
      "Two hungry brothers go looking for their mother in the land of the dead. The older boy climbs to the top of a tree and sings. The wind knows where to take his voice.",
      "In this episode from a tale told on Vanua Lava, everyone around the boys’ mother tries to tell her it’s only a bird. She keeps listening.",
      C18_NOTE,
    ],
    themes: ["Brothers", "Mothers", "The Dead", "Wind", "Singing"],
    storyType: ["Folktale", "Traditional Tale"],
    transcript: THE_WIND_KNEW_THE_WAY,
    source: {
      credit: "Archive speaker VR09, recorded 2007. Stefan Schnell (2015). Multi-CAST Vera’a, mc_veraa_mvbw. In Geoffrey Haig & Stefan Schnell (eds.), Multi-CAST, University of Bamberg. English from the v2608 archive annotations, Original speech excerpted in sequence, English adapted and retimed for LORE",
      publication: {
        title: "Multi-CAST Vera’a · mc_veraa_mvbw",
        url: "https://doi.org/10.48564/unibafd-es22h-1j872",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-wind-knew-the-way",
      "An illustration from The Wind Knew the Way",
      "A scene from the film The Wind Knew the Way",
    ),
  },
  {
    ...CANCEL_1989,
    id: "lore-0336",
    slug: "then-the-lions-came",
    title: "Then the Lions Came",
    storyteller: "Chief Puta",
    storytellerBio:
      "Chief Puta, identified by the archive as Chief Puta Kasoma, spoke in a classroom near Chiengi, in Luapula, Zambia, in June 1989, in a session filmed by Robert Cancel.",
    community: "Puta, Luapula, Zambia",
    place: "Puta, Luapula",
    country: "Zambia",
    region: "Africa",
    coordinates: [29.2, -8.65],
    language: L.bem,
    subtitleLanguages: [L.en],
    duration: 142,
    description:
      "Men set their nets on Lake Mweru and take the catch to the Copperbelt. Chief Puta remembers a time when the crocodiles were so bold that even going down to bathe meant risking your life.",
    storyContext: [
      "Men set their nets on Lake Mweru and take the catch to the Copperbelt. Chief Puta remembers a time when the crocodiles were so bold that even going down to bathe meant risking your life.",
      "In 1989 Robert Cancel filmed Chief Puta in a classroom near the lakeshore. Watch the chief’s hands while the story moves from the dangers on the water to those on dry land.",
      C20_MIX_NOTE,
    ],
    themes: ["Lakes", "Fishing", "Crocodiles", "Lions", "Danger"],
    storyType: ["Personal Account", "Filmed Recollection"],
    transcript: THEN_THE_LIONS_CAME,
    source: {
      credit: "Chief Puta, Puta, Luapula, Zambia, 3 June 1989. Bwile Storytelling 2. Robert Cancel, Storytelling in Northern Zambia: Theory, Method, Practice and Other Necessary Fictions (Cambridge, UK, Open Book Publishers, 2013). · Field video by Robert Cancel, published by Open Book Publishers at Excerpted and reframed. English captions adapted and retimed from the published translation",
      publication: {
        title: "Open Book Publishers · Bwile Storytelling 2",
        url: "https://commons.wikimedia.org/wiki/File:Chief_Puta,_%22Bwile_Storytelling_2%22..webm",
      },
      license: BY_3,
      changes: "Adapted by LORE: sound levelled, English captions edited, titles, and illustrated scenes (not documentary images) between passages of the original video. Original voices retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "then-the-lions-came",
      "An illustration from Then the Lions Came",
      "A scene from the film Then the Lions Came",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0337",
    slug: "where-the-headlights-stopped",
    title: "Where the Headlights Stopped",
    storyteller: "Essi Zahedi",
    storytellerBio:
      "Essi Zahedi left Iran after the revolution and was interviewed in 2022 by Anna Likhanova for the Kingston Library’s immigrant oral history collection.",
    community: "Iran–Pakistan border",
    place: "Iran–Pakistan border",
    country: "Iran",
    region: "Asia",
    coordinates: [61.5, 28.5],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 202,
    description:
      "On a night crossing from Iran into Pakistan, Essi Zahedi and a friend hear gunfire in a dry riverbed. Their guide disappears. Essi finds a hollow in the ground and hears the friend shout a surrender.",
    storyContext: [
      "On a night crossing from Iran into Pakistan, Essi Zahedi and a friend hear gunfire in a dry riverbed. Their guide disappears. Essi finds a hollow in the ground and hears the friend shout a surrender.",
      "At first Essi is angry. Then comes the understanding of what the friend is trying to do. In a Kingston Library interview, Essi recalls how far the light from three cars reached that night.",
      C18_NOTE,
    ],
    themes: ["Escape", "Friendship", "Borders", "Danger", "Night"],
    storyType: ["Personal Account", "Journey"],
    transcript: WHERE_THE_HEADLIGHTS_STOPPED,
    source: {
      credit: "Essi Zahedi interviewed by Anna Likhanova at Kingston Library, New York, 26 March 2022. Kingston Immigrant Oral History Project. Passages excerpted in sequence, filtered, levelled and captioned",
      publication: {
        title: "Kingston Immigrant Oral History Project · Essi Zahedi",
        url: "https://www.kingstonlibrary.org/kingston-immigrant-oral-history-collection/oral-history-zahedi-essi/",
      },
      license: BY_NC_SA_3,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "where-the-headlights-stopped",
      "An illustration from Where the Headlights Stopped",
      "A scene from the film Where the Headlights Stopped",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0338",
    slug: "a-visitor-in-a-skirt",
    title: "A Visitor in a Skirt",
    storyteller: "Hilario Chi Canul",
    storytellerBio:
      "Hilario Chi Canul wrote down and reads this Maaya t’aan oral tradition for Witsi, a library of openly licensed stories in Mexican languages.",
    community: "Yucatán Peninsula, Mexico",
    place: "Yucatán Peninsula",
    country: "Mexico",
    region: "North America",
    coordinates: [-89.1, 20.6],
    language: { code: "yua", name: "Yucatec Maya", endonym: "Maaya t’aan" },
    subtitleLanguages: [L.en],
    duration: 92,
    description:
      "A butterfly comes in at the door, explores a corner and settles on the tip of a toe. A cat is busy washing. Grandmother already knows who’s coming to visit.",
    storyContext: [
      "A butterfly comes in at the door, explores a corner and settles on the tip of a toe. A cat is busy washing. Grandmother already knows who’s coming to visit.",
      "Hilario Chi Canul reads this telling in Maaya t’aan. Grandmother has noticed something about the butterfly’s clothes and something else about the cat’s shoulder.",
      C18_NOTE,
    ],
    themes: ["Butterflies", "Grandmothers", "Signs", "Visitors", "Cats"],
    storyType: ["Oral Tradition", "Author Reading"],
    transcript: A_VISITOR_IN_A_SKIRT,
    source: {
      credit: "Xt’ut’uch péepem (La mariposa posadora), Witsi, 2024. A Maaya t’aan oral tradition written and read by Hilario Chi Canul, who also provided the Spanish translation. Original illustrations by Karla Moo, not used here. Recording LORE joined pages 2–4, trimmed pauses, omitted the spoken title, added illustrations and adapted the parallel text into English captions",
      publication: {
        title: "Witsi · Xt’ut’uch péepem · 0007",
        url: "https://witsi.net/stories/yua/0007/",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "a-visitor-in-a-skirt",
      "An illustration from A Visitor in a Skirt",
      "A scene from the film A Visitor in a Skirt",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0339",
    slug: "go-quietly-bear",
    title: "Go Quietly, Bear",
    storyteller: "Aleksandr Bolin",
    storytellerBio:
      "Aleksandr Bolin, a speaker of Forest Enets, was recorded at Potapovo in 2008. The recording is held in the INEL Enets Corpus at Universität Hamburg.",
    community: "Potapovo, Taymyr, Russia",
    place: "Potapovo, Taymyr",
    country: "Russia",
    region: "Europe",
    coordinates: [86.3, 68.7],
    language: { code: "enf", name: "Forest Enets" },
    subtitleLanguages: [L.en],
    duration: 221,
    description:
      "Two bear cubs follow Aleksandr Bolin’s grandfather everywhere. When the neighbours finally ask for the surviving bear to be taken far away, the old man takes down the tent.",
    storyContext: [
      "Two bear cubs follow Aleksandr Bolin’s grandfather everywhere. When the neighbours finally ask for the surviving bear to be taken far away, the old man takes down the tent.",
      "At the end of the story, Bolin explains what the bear means to the Mogadi. Then the voice softens, speaking to the bear itself.",
      C18_NOTE,
    ],
    themes: ["Bears", "Grandparents", "Loss", "Neighbours", "Respect"],
    storyType: ["Family Legend", "Animal Tale"],
    transcript: GO_QUIETLY_BEAR,
    source: {
      credit: "Aleksandr Spiridonovich Bolin (BAS). Recorded by Olesya Khanina and Andrey Shluinsky at Potapovo, 24 March 2008. English translation by Andrey Shluinsky and Natalia Kim. Andrey Shluinsky, Olesya Khanina and Beáta Wagner-Nagy (2025), INEL Enets Corpus v1.1. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording BAS_2008_LegendOfBear_flk. English translation adapted for subtitles",
      publication: {
        title: "INEL Enets Corpus 1.1 · The legend about a bear",
        url: "https://hdl.handle.net/11022/0000-0008-005C-1",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "go-quietly-bear",
      "An illustration from Go Quietly, Bear",
      "A scene from the film Go Quietly, Bear",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0340",
    slug: "the-river-side-of-church-street",
    title: "The River Side of Church Street",
    storyteller: "Jenny Olsson",
    storytellerBio:
      "Jenny Olsson grew up in Palmerston North and spoke to Stuart Birks in 2020 for Manawatū Conversations, held by Manawatū Heritage.",
    community: "Palmerston North, Aotearoa New Zealand",
    place: "Palmerston North",
    country: "New Zealand",
    region: "Oceania",
    coordinates: [175.61, -40.35],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 138,
    description:
      "In a photograph of the 1941 flood, three men walk up Albert Street, arms linked. Jenny Olsson’s father is one of the three. The water is up to their chests.",
    storyContext: [
      "In a photograph of the 1941 flood, three men walk up Albert Street, arms linked. Jenny Olsson’s father is one of the three. The water is up to their chests.",
      "Years later, Jenny and a fiancé went looking for land to build a house. Jenny’s father had a rule about one particular street, and the opening of the new floodgates did nothing to change it.",
      C18_NOTE,
    ],
    themes: ["Floods", "Fathers", "Rivers", "Home", "Rules"],
    storyType: ["Personal Account", "Family Memory"],
    transcript: THE_RIVER_SIDE_OF_CHURCH_STREET,
    source: {
      credit: "Jenny Olsson, Manawatū Conversations, created by Stuart Birks. Manawatū People’s Radio, broadcast 28 January 2020. Manawatū Heritage, Ian Matheson City Archives, Palmerston North. Recording excerpted, filtered, levelled and captioned",
      publication: {
        title: "Manawatū Heritage · Jenny Olsson Part 1, Growing up in Palmerston North · COMM1583550525",
        url: "https://manawatuheritage.pncc.govt.nz/item/67a3e27e-a159-47f8-9078-5b067e777deb",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-river-side-of-church-street",
      "An illustration from The River Side of Church Street",
      "A scene from the film The River Side of Church Street",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0341",
    slug: "only-summer-clothes",
    title: "Only Summer Clothes",
    storyteller: "Mohamed Iman Mohamed",
    storytellerBio:
      "Mohamed Iman Mohamed reads this account in Somali for LIDA Stories. The text is credited to Aamiina, an anonymous contributor, and was translated by Mohamed Abdirashid.",
    community: "Somalia and Norway",
    place: "Norway",
    country: "Norway",
    region: "Europe",
    coordinates: [10.75, 59.91],
    language: { code: "so", name: "Somali", endonym: "Soomaali" },
    subtitleLanguages: [L.en],
    duration: 193,
    description:
      "Aamiina and two brothers land in Norway in December with suitcases full of summer clothes. Somewhere beyond the airport doors is someone Aamiina has waited six years to see.",
    storyContext: [
      "Aamiina and two brothers land in Norway in December with suitcases full of summer clothes. Somewhere beyond the airport doors is someone Aamiina has waited six years to see.",
      "Mohamed Iman Mohamed reads Aamiina’s account in Somali. At first the streets of the new town seem strangely empty. Later come friends, and a place to go after school for help with homework and sewing lessons.",
      C18_NOTE,
    ],
    themes: ["Migration", "Winter", "Family", "Reunion", "New Homes"],
    storyType: ["Personal Account", "Reading"],
    transcript: ONLY_SUMMER_CLOTHES,
    source: {
      credit: "Imaanshaha Norway (Coming to Norway), by Aamiina for LIDA Stories. Somali translation by Mohamed Abdirashid. Read by Mohamed Iman Mohamed. Original illustrations by Julie Cornelia van Walsum, not used here. Audio LORE joined pages 2–9, omitted the spoken title, trimmed pauses and adapted the parallel text for English subtitles with new illustrations",
      publication: {
        title: "LIDA Stories · Imaanshaha Norway · 0029",
        url: "https://lidastories.net/uk/stories/so/0029/",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "only-summer-clothes",
      "An illustration from Only Summer Clothes",
      "A scene from the film Only Summer Clothes",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0342",
    slug: "the-whistling-man",
    title: "The Whistling Man",
    storyteller: "Asnath Mundjindjiri",
    storytellerBio:
      "Asnath Mundjindjiri reads Magda Swartz’s story in Otjiherero for Storybooks Namibia.",
    community: "Namibia",
    place: "Namibia",
    country: "Namibia",
    region: "Africa",
    coordinates: [17.08, -22.56],
    language: { code: "hz", name: "Otjiherero", endonym: "Otjiherero" },
    subtitleLanguages: [L.en],
    duration: 235,
    description:
      "At the Saturday market Rico can’t take his eyes off the tiny wooden giraffes and the beadwork. Then he hears a man whistling, and his mother has a whole walk’s worth of questions to answer.",
    storyContext: [
      "At the Saturday market Rico can’t take his eyes off the tiny wooden giraffes and the beadwork. Then he hears a man whistling, and his mother has a whole walk’s worth of questions to answer.",
      "Asnath Mundjindjiri reads Magda Swartz’s story in Otjiherero. Rico wants to know how the man found his way to town and how he reads. When his mother explains what makes the two of them different, Rico has a correction to make.",
      C18_NOTE,
    ],
    themes: ["Markets", "Blindness", "Curiosity", "Mothers", "Music"],
    storyType: ["Children’s Story", "Reading"],
    transcript: THE_WHISTLING_MAN,
    source: {
      credit: "Magda Swartz, The Whistling Man, African Storybook, Otjiherero translation by Asnath Mundjindjiri and Angelika Tjouṱuku. Read by Asnath Mundjindjiri for Storybooks Namibia. Original book illustrations by Petrus Amuthenu are not used. Pages 2–13 and 18–21 joined in sequence, pauses trimmed, English captions adapted and retimed from the parallel text, and new visuals added",
      publication: {
        title: "Storybooks Namibia · Omurumendu omutone worumbweze · 0367",
        url: "https://storybooksnamibia.net/stories/hz/0367/",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-whistling-man",
      "An illustration from The Whistling Man",
      "A scene from the film The Whistling Man",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0343",
    slug: "a-photo-with-the-snack-bag",
    title: "A Photo with the Snack Bag",
    storyteller: "Hong Farina",
    storytellerBio:
      "Hong Farina moved from Vietnam to Kingston, New York, in 2019 and was interviewed in 2022 by Madoris Santana for the Kingston Library’s immigrant oral history collection.",
    community: "Kingston, New York, USA",
    place: "Kingston, New York",
    country: "United States",
    region: "North America",
    coordinates: [-73.99, 41.93],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 102,
    description:
      "Hong Farina first saw Kingston through a car window in 2019, repeating the same three words over and over. They came in handy on a first visit to a warehouse store.",
    storyContext: [
      "Hong Farina first saw Kingston through a car window in 2019, repeating the same three words over and over. They came in handy on a first visit to a warehouse store.",
      "Asked what made for laughter after moving from Vietnam, Hong recalls a snack bag big enough to pose beside. At an American diner, the first meal was too much to finish. By the time of this interview, Hong could finish the whole plate.",
      C18_NOTE,
    ],
    themes: ["Immigration", "Food", "Shopping", "Humour", "New Homes"],
    storyType: ["Personal Account", "Anecdote"],
    transcript: A_PHOTO_WITH_THE_SNACK_BAG,
    source: {
      credit: "Hong Farina interviewed by Madoris Santana at Kingston Library, New York, 19 May 2022. Kingston Immigrant Oral History Project. Recording excerpted, filtered, levelled and captioned",
      publication: {
        title: "Kingston Immigrant Oral History Project · Hong Farina",
        url: "https://www.kingstonlibrary.org/kingston-immigrant-oral-history-collection/oral-history-farina-hong/",
      },
      license: BY_NC_SA_3,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence." + TRIMMED,
    },
    publicationDate: "2027-01-02",
    ...images(
      "a-photo-with-the-snack-bag",
      "An illustration from A Photo with the Snack Bag",
      "A scene from the film A Photo with the Snack Bag",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0344",
    slug: "the-height-of-a-boy",
    title: "The Height of a Boy",
    storyteller: "Elsa Teixeira",
    storytellerBio:
      "Elsa Teixeira translated and reads this LIDA Portugal story in Portuguese for LIDA Stories.",
    community: "Angola and Portugal",
    place: "Portugal",
    country: "Portugal",
    region: "Europe",
    coordinates: [-9.14, 38.72],
    language: { code: "pt", name: "Portuguese", endonym: "Português" },
    subtitleLanguages: [L.en],
    duration: 99,
    description:
      "In Angola, recruiters are looking for tall boys to fight in the civil war. Edson’s mother sends him to Portugal. At his new school, a teacher notices him for a very different reason.",
    storyContext: [
      "In Angola, recruiters are looking for tall boys to fight in the civil war. Edson’s mother sends him to Portugal. At his new school, a teacher notices him for a very different reason.",
      "Elsa Teixeira reads LIDA Portugal’s story in Portuguese. For Edson, it starts with a ball and a place on a team. Years later, he gets to decide who else gets a turn.",
      C18_NOTE,
    ],
    themes: ["War", "Migration", "School", "Football", "Belonging"],
    storyType: ["Educational Story", "Reading"],
    transcript: THE_HEIGHT_OF_A_BOY,
    source: {
      credit: "Destacar-se pelo motivo certo (Standing out for the right reason), written by LIDA Portugal, translated and read in Portuguese by Elsa Teixeira. Original illustrations by Sunniva Høiby-Øiset, not used here. Recording LORE joined pages 2–7, omitted the spoken title, trimmed pauses and adapted the parallel text for English captions with new illustrations",
      publication: {
        title: "LIDA Stories · Destacar-se pelo motivo certo · 0027",
        url: "https://lidastories.net/uk/stories/pt/0027/",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-height-of-a-boy",
      "An illustration from The Height of a Boy",
      "A scene from the film The Height of a Boy",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0345",
    slug: "the-seven-days-without-sun",
    title: "The Seven Days Without Sun",
    storyteller: "Feliks Sharvaev",
    storytellerBio:
      "Feliks Sharvaev, a speaker of the Derbet dialect of Kalmyk, was recorded in Tugtun in 2008. The recording is held in the INEL Kalmyk Corpus at Universität Hamburg.",
    community: "Tugtun, Kalmykia, Russia",
    place: "Tugtun, Kalmykia",
    country: "Russia",
    region: "Europe",
    coordinates: [45.0, 46.3],
    language: { code: "xal", name: "Kalmyk", endonym: "Хальмг келн" },
    subtitleLanguages: [L.en],
    duration: 161,
    description:
      "Gerl loves a young man from her village. Her father prefers a rich stranger. Then a third suitor sees her drawing water from the well. When Gerl refuses him, the whole of Dzungaria has to live with his answer.",
    storyContext: [
      "Gerl loves a young man from her village. Her father prefers a rich stranger. Then a third suitor sees her drawing water from the well. When Gerl refuses him, the whole of Dzungaria has to live with his answer.",
      "Every morning and every evening the sun follows Gerl around. Then he asks for her hand. Feliks Sharvaev tells a Kalmyk legend about a chase that never ends.",
      C18_NOTE,
    ],
    themes: ["The Sun", "Love", "Suitors", "Refusal", "Origins"],
    storyType: ["Origin Legend", "Love Story"],
    transcript: THE_SEVEN_DAYS_WITHOUT_SUN,
    source: {
      credit: "Feliks Sanalovich Sharvaev (SFS), Tugtun, 2008. Glosses by Sergey Say. English subtitles adapted from the archive’s Russian translation and checked against its Kalmyk transcript and English reference tier. Vlada Baranova (2025), INEL Kalmyk Corpus v1.0. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. Recording SFS_2008_Sun_flk",
      publication: {
        title: "INEL Kalmyk Corpus v1.0 · SFS_2008_Sun_flk · Sun",
        url: "https://hdl.handle.net/11022/0000-0007-FFB1-2",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-seven-days-without-sun",
      "An illustration from The Seven Days Without Sun",
      "A scene from the film The Seven Days Without Sun",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0346",
    slug: "we-crossed-on-the-water",
    title: "We Crossed on the Water",
    storyteller: "Eileen Curd",
    storytellerBio:
      "Eileen Curd came to New Zealand from Britain after the war. At ninety, Eileen spoke to Stuart Birks for Manawatū Conversations, held by Manawatū Heritage.",
    community: "Aotearoa New Zealand",
    place: "Manawatū",
    country: "New Zealand",
    region: "Oceania",
    coordinates: [175.6, -40.3],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 203,
    description:
      "Fred had been in New Zealand for a year by the time Eileen arrived. The letters had been coming for six months. Then Fred wrote a rather different sort of letter.",
    storyContext: [
      "Fred had been in New Zealand for a year by the time Eileen arrived. The letters had been coming for six months. Then Fred wrote a rather different sort of letter.",
      "At ninety, Eileen Curd tells Stuart Birks about two women travelling in opposite directions. Years later a birthday announcement on local radio brings the two women face to face in a dress shop.",
      C18_NOTE,
    ],
    themes: ["Migration", "Letters", "Love", "Coincidence", "Friendship"],
    storyType: ["Personal Account", "Love Story"],
    transcript: WE_CROSSED_ON_THE_WATER,
    source: {
      credit: "Eileen Curd in conversation with Stuart Birks. Manawatū Conversations, Manawatū People’s Radio, broadcast 11 January 2022. Manawatū Heritage, Ian Matheson City Archives, Palmerston North. Selected passages joined in order, sound adjusted and speech lightly condensed for English subtitles",
      publication: {
        title: "Manawatū Heritage · Eileen Curd Part 1, Coming to NZ, UK wartime childhood · COMM1652672109",
        url: "https://manawatuheritage.pncc.govt.nz/item/47936ed2-a529-43a6-b291-ea4b768ba0d9",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "we-crossed-on-the-water",
      "An illustration from We Crossed on the Water",
      "A scene from the film We Crossed on the Water",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0347",
    slug: "one-night-on-la-malinche",
    title: "One Night on La Malinche",
    storyteller: "Moisés Bautista",
    storytellerBio:
      "Moisés Bautista reads this Yųhmų legend in a Huasteca Nahuatl translation for Witsi, a library of openly licensed stories in Mexican languages.",
    community: "Ixtenco, Tlaxcala, Mexico",
    place: "Ixtenco, Tlaxcala",
    country: "Mexico",
    region: "North America",
    coordinates: [-97.89, 19.25],
    language: { code: "nhe", name: "Huasteca Nahuatl", endonym: "Nawatl" },
    subtitleLanguages: [L.en],
    duration: 101,
    description:
      "At the foot of La Malinche, a woman asks a woodcutter to carry her home. The path is lined with fruit trees and big cats come out of her house. He stays for supper. In the morning it takes him hardly any time to walk home.",
    storyContext: [
      "At the foot of La Malinche, a woman asks a woodcutter to carry her home. The path is lined with fruit trees and big cats come out of her house. He stays for supper. In the morning it takes him hardly any time to walk home.",
      "The stranger knows the way to her house. The woodcutter thinks he knows the way back. Moisés Bautista reads a Huasteca Nahuatl translation of this Yųhmų legend.",
      C18_NOTE,
    ],
    themes: ["Mountains", "Strangers", "Hospitality", "Time", "Animals"],
    storyType: ["Mountain Legend", "Reading"],
    transcript: ONE_NIGHT_ON_LA_MALINCHE,
    source: {
      credit: "Malinche (La Malinche), Witsi, 2024. María Ignacia Esperanza Yonca Gaspar and Micaela Cristóbal Yonca, from the Yųhmų oral tradition. Huasteca Nahuatl translation by Moisés Bautista Cruz, reading credited to Moisés Bautista. Spanish text credited to the authors in the Yųhmų edition, Audio LORE joined the recordings for pages 2–8, omitted the spoken title, trimmed pauses and adapted the parallel text for English subtitles",
      publication: {
        title: "Witsi",
        url: "https://witsi.net/stories/nhe/0020/",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "one-night-on-la-malinche",
      "An illustration from One Night on La Malinche",
      "A scene from the film One Night on La Malinche",
    ),
  },
  {
    ...PD_OPEN,
    id: "lore-0348",
    slug: "when-my-childhood-started",
    title: "When My Childhood Started",
    storyteller: "Hasanein Alrushdawi",
    storytellerBio:
      "Hasanein Alrushdawi, a U.S. Marine, was interviewed in 2023 at Marine Corps Air Station Beaufort, South Carolina. The interview was published by DVIDS.",
    community: "Baghdad, Iraq and Orlando, Florida, USA",
    place: "Orlando, Florida",
    country: "United States",
    region: "North America",
    coordinates: [-81.38, 28.54],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 191,
    description:
      "Hasanein’s father was an interpreter in Iraq. When the cover was blown, the family spent years in hiding near Basra. How would a child know that the danger was over at last?",
    storyContext: [
      "Hasanein’s father was an interpreter in Iraq. When the cover was blown, the family spent years in hiding near Basra. How would a child know that the danger was over at last?",
      "The distance between two homes shows up in an ordinary errand. In Florida, Hasanein could go to the store without having to imagine what might happen on the way.",
      C18_VIDEO_NOTE,
      C18_DVIDS_NOTE,
    ],
    themes: ["Safety", "Family", "Fathers", "Migration", "Childhood"],
    storyType: ["Personal Account", "Life Story"],
    transcript: WHEN_MY_CHILDHOOD_STARTED,
    source: {
      credit: "Hasanein Alrushdawi. U.S. Marine Corps video by Cpl. Rowdy Vanskike, 2nd Marine Aircraft Wing, 17 August 2023, VIRIN 230817-M-YH653-1005. DVIDS. Excerpted, reframed, levelled and captioned. The appearance of U.S. Department of Defense (DoD) visual information does not imply or constitute DoD endorsement.\nThe appearance of U.S. Department of War (DoW) visual information does not imply or constitute DoW endorsement",
      publication: {
        title: "DVIDS · Lance Cpl. Hasanein Alrushdawi interview · 896716",
        url: "https://www.dvidshub.net/video/896716/lance-cpl-hasanein-alrushdawi-interview",
      },
      license: PUBLIC_DOMAIN,
      changes: "Adapted by LORE: picture reframed, sound levelled, English captions edited for reading and timing, and titles. Original voice and video retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "when-my-childhood-started",
      "A still from When My Childhood Started",
      "A scene from the film When My Childhood Started",
    ),
  },
  {
    ...CANCEL_1989,
    id: "lore-0349",
    slug: "more-groundnuts-doctor",
    title: "More Groundnuts, Doctor",
    storyteller: "Idon Pandwe",
    storytellerBio:
      "Idon Pandwe performed this story at Kashiba, Zambia, in May 1989, in a session filmed by Robert Cancel.",
    community: "Nkomba, Kashiba, Zambia",
    place: "Kashiba, Luapula",
    country: "Zambia",
    region: "Africa",
    coordinates: [28.8, -9.9],
    language: L.bem,
    subtitleLanguages: [L.en],
    duration: 291,
    description:
      "Kalulu hoes a huge garden for his in-laws. When the groundnuts ripen, everybody gets a taste except the one who grew them. One evening he pays a quiet visit to his friend Bushbuck. The next day he takes to his bed.",
    storyContext: [
      "Kalulu hoes a huge garden for his in-laws. When the groundnuts ripen, everybody gets a taste except the one who grew them. One evening he pays a quiet visit to his friend Bushbuck. The next day he takes to his bed.",
      "What’s wrong with Kalulu the hare? His friend Bushbuck has a diagnosis ready before the first groan. Listen for the audience as Idon Pandwe asks for a second helping.",
      C20_MIX_NOTE,
    ],
    themes: ["Tricksters", "Hares", "Food", "In-laws", "Humour"],
    storyType: ["Folktale", "Trickster Tale"],
    transcript: MORE_GROUNDNUTS_DOCTOR,
    source: {
      credit: "Idon Pandwe, recorded by Robert Cancel at Kashiba, 31 May 1989. Lunda Storytelling 6, Robert Cancel, Storytelling in Northern Zambia, Open Book Publishers (2013), · Field video published by openbookpublishers, Excerpted, reframed and intercut with illustrations. English subtitles adapted and retimed from the video translation",
      publication: {
        title: "Robert Cancel · Storytelling in Northern Zambia · Lunda Storytelling 6",
        url: "https://commons.wikimedia.org/wiki/File:Idon_Pandwe,_%22Lunda_Storytelling_6%22..webm",
      },
      license: BY_3,
      changes: "Adapted by LORE: sound levelled, English captions edited, titles, and illustrated scenes (not documentary images) between passages of the original video. Original voices retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "more-groundnuts-doctor",
      "An illustration from More Groundnuts, Doctor",
      "A scene from the film More Groundnuts, Doctor",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0350",
    slug: "it-says-a-mama",
    title: "It Says “a,” Mama",
    storyteller: "Ángela Pérez López",
    storytellerBio:
      "Ángela Pérez López translated and reads this story by Elodia Ramírez Pérez in Tsotsil for Witsi, a library of openly licensed stories in Mexican languages.",
    community: "Mexico",
    place: "Mexico",
    country: "Mexico",
    region: "North America",
    coordinates: [-97.7, 17.3],
    language: { code: "tzo", name: "Tsotsil", endonym: "Bats’i k’op" },
    subtitleLanguages: [L.en],
    duration: 255,
    description:
      "Her grandparents say girls should learn to make tortillas. She wants the book her brother has. On her first day at school, she understands none of the teacher’s Spanish, so she watches his hands. At home, her mother asks her to read what she wrote.",
    storyContext: [
      "Her grandparents say girls should learn to make tortillas. She wants the book her brother has. On her first day at school, she understands none of the teacher’s Spanish, so she watches his hands. At home, her mother asks her to read what she wrote.",
      "She brings home one letter in a new notebook. Ángela Pérez López reads this Tsotsil translation of a story by Elodia Ramírez Pérez.",
      C18_NOTE,
    ],
    themes: ["School", "Girls", "Reading", "Mothers", "Learning"],
    storyType: ["Oral Tradition", "Reading"],
    transcript: IT_SAYS_A_MAMA,
    source: {
      credit: "K’uxi la jchan li “ae” (Cuando aprendí la “a”), Witsi, 2024. Elodia Ramírez Pérez, from the Tu’un Savi oral tradition. Tsotsil translation and reading by Ángela Pérez López. English captions based on the accompanying Spanish text, credited to Ramírez Pérez in the Tu’un Savi edition, Original illustrations by Karla Moo are not used. Audio LORE joined the recordings for pages 2–9, omitted the spoken title, trimmed pauses and adapted the parallel text for English subtitles",
      publication: {
        title: "Witsi",
        url: "https://witsi.net/stories/tzo/0021/",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "it-says-a-mama",
      "An illustration from It Says “a,” Mama",
      "A scene from the film It Says “a,” Mama",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0351",
    slug: "why-the-blacksmith-stopped-singing",
    title: "Why the Blacksmith Stopped Singing",
    storyteller: "Klavdiya Plotnikova",
    storytellerBio:
      "Klavdiya Plotnikova was the last known speaker of Kamas. These recordings were made by Ago Künnap between 1964 and 1969 and are held in the INEL Kamas Corpus at Universität Hamburg.",
    community: "Abalakovo, Krasnoyarsk Krai, Russia",
    place: "Abalakovo, Krasnoyarsk Krai",
    country: "Russia",
    region: "Europe",
    coordinates: [95.2, 55.4],
    language: { code: "xas", name: "Kamas" },
    subtitleLanguages: [L.en],
    duration: 122,
    description:
      "The merchant keeps watch over his money night and day. The blacksmith across the way sings at work and sleeps soundly. Curious about the difference, the merchant leaves his money at the forge.",
    storyContext: [
      "The merchant keeps watch over his money night and day. The blacksmith across the way sings at work and sleeps soundly. Curious about the difference, the merchant leaves his money at the forge.",
      "Klavdiya Plotnikova gives the bewildered merchant the same question twice. What happened to the singing? Listen for the storyteller’s own verdict at the end of this Forest Kamas tale.",
      C18_NOTE,
    ],
    themes: ["Money", "Happiness", "Singing", "Work", "Sleep"],
    storyType: ["Folktale", "Teaching Story"],
    transcript: WHY_THE_BLACKSMITH_STOPPED_SINGING,
    source: {
      credit: "Klavdiya Zakharovna Plotnikova (PKZ), recorded by Ago Künnap, 1964–1969. English translation by Tiina Klooster, adapted for subtitles. Valentin Gusev, Tiina Klooster and Beáta Wagner-Nagy (2023), INEL Kamas Corpus v2.0. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. Recording PKZ_196X_BlacksmithAndMerchant_flk",
      publication: {
        title: "INEL Kamas Corpus v2.0 · PKZ_196X_BlacksmithAndMerchant_flk · Blacksmith and merchant",
        url: "https://hdl.handle.net/11022/0000-0007-FC25-4",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "why-the-blacksmith-stopped-singing",
      "An illustration from Why the Blacksmith Stopped Singing",
      "A scene from the film Why the Blacksmith Stopped Singing",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0352",
    slug: "they-come-home-one-by-one",
    title: "They Come Home One by One",
    storyteller: "Archive speaker TD06",
    storytellerBio:
      "A speaker of Tondano from Watulaney, North Sulawesi, Indonesia, recorded in 2011. The archive identifies the storyteller only by the code TD06.",
    community: "North Sulawesi, Indonesia",
    place: "Watulaney, North Sulawesi",
    country: "Indonesia",
    region: "Asia",
    coordinates: [124.9, 1.3],
    language: L.tdn,
    subtitleLanguages: [L.en],
    duration: 207,
    description:
      "A mother and daughter share a house with the daughter’s teacher and that family. Each morning the house empties, leaving the dishes, the laundry and a few quiet hours. Then the speaker’s thoughts turn to a mother of seventy-two, back in Watulaney.",
    storyContext: [
      "A mother and daughter share a house with the daughter’s teacher and that family. Each morning the house empties, leaving the dishes, the laundry and a few quiet hours. Then the speaker’s thoughts turn to a mother of seventy-two, back in Watulaney.",
      "These two women do much the same work, towns apart. Listen for how the word “alone” changes when the daughter starts speaking of the mother back home.",
      C18_NOTE,
    ],
    themes: ["Mothers", "Daughters", "Work", "Loneliness", "Home"],
    storyType: ["Personal Account", "Life Story"],
    transcript: THEY_COME_HOME_ONE_BY_ONE,
    source: {
      credit: "TD06, recorded 2011. Timothy Brickell (2016), Multi-CAST Tondano. Recorded in Tataaran, September 2011. In Geoffrey Haig and Stefan Schnell (eds.), Multi-CAST, University of Bamberg. Aligned English text from version 2608, LORE edited mc_tondano_watulaney.mp3, source seconds 380.254–397.897, 416.445–452.358, 460.496–526.605, 535.597–542.130, 545.543–567.428, 571.586–604.613, and adapted the English for subtitles",
      publication: {
        title: "Multi-CAST Tondano · University of Bamberg",
        url: "https://doi.org/10.48564/unibafd-1nkkj-f9352",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "they-come-home-one-by-one",
      "An illustration from They Come Home One by One",
      "A scene from the film They Come Home One by One",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0353",
    slug: "he-dipped-his-wings",
    title: "He Dipped His Wings",
    storyteller: "Fred Hooker",
    storytellerBio:
      "Fred Hooker served as a gunner with No. 102 Squadron, RAF, and was interviewed by Tom Ozel in 2017 for the International Bomber Command Centre Digital Archive.",
    community: "Münster, Germany",
    place: "Münster",
    country: "Germany",
    region: "Europe",
    coordinates: [7.63, 51.96],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 193,
    description:
      "One moment Fred Hooker was listening to orders in a headset. The next, Fred was sitting in fresh air. In a burning Halifax, it took a flight engineer named Charlie only seconds to do what Fred would still see clearly seven decades later.",
    storyContext: [
      "One moment Fred Hooker was listening to orders in a headset. The next, Fred was sitting in fresh air. In a burning Halifax, it took a flight engineer named Charlie only seconds to do what Fred would still see clearly seven decades later.",
      "Two airmen stayed with Fred in quite different ways. One was the man who got Fred to the hatch. The other, the pilot of the little fighter circling the parachute, was trying to say something Fred could only guess at.",
      C18_NOTE,
    ],
    themes: ["War", "Aircraft", "Courage", "Strangers", "Survival"],
    storyType: ["Personal Account", "Wartime Memory"],
    transcript: HE_DIPPED_HIS_WINGS,
    source: {
      credit: "Fred Hooker, interviewed by Tom Ozel, 26 August 2017. International Bomber Command Centre Digital Archive, University of Lincoln. Original recording excerpted in sequence and lightly condensed for English captions",
      publication: {
        title: "IBCC Digital Archive · Interview with Fred Hooker. Two · AHookerFJ170826",
        url: "https://ibccdigitalarchive.lincoln.ac.uk/collections/document/11121",
      },
      license: BY_NC_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "he-dipped-his-wings",
      "An illustration from He Dipped His Wings",
      "A scene from the film He Dipped His Wings",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0354",
    slug: "grandma-and-i-in-the-willows",
    title: "Grandma and I in the Willows",
    storyteller: "Lodun Turdagina",
    storytellerBio:
      "Lodun Turdagina, a speaker of the Avam dialect of Nganasan, was recorded in Dudinka in 2006. The recording is held in the INEL Nganasan Corpus at Universität Hamburg.",
    community: "Taymyr Peninsula, Russia",
    place: "Taymyr Peninsula",
    country: "Russia",
    region: "Europe",
    coordinates: [88.0, 70.0],
    language: { code: "nio", name: "Nganasan" },
    subtitleLanguages: [L.en],
    duration: 187,
    description:
      "At six, Lodun knows the Russian fishermen only by the sweets and tea Grandpa brings home, and has never seen one. Then a boat comes along the river at dusk, and Grandma has a plan to keep them both out of sight.",
    storyContext: [
      "At six, Lodun knows the Russian fishermen only by the sweets and tea Grandpa brings home, and has never seen one. Then a boat comes along the river at dusk, and Grandma has a plan to keep them both out of sight.",
      "First they run. Then they crawl. By the time Grandma decides they can go home, a fire is already burning inside their tent. Lodun Turdagina remembers the evening of that first sight of the fishermen.",
      C18_NOTE,
    ],
    themes: ["Grandparents", "Strangers", "Fear", "Rivers", "Childhood"],
    storyType: ["Personal Account", "Childhood Memory"],
    transcript: GRANDMA_AND_I_IN_THE_WILLOWS,
    source: {
      credit: "Lodun Nadeevna Turdagina (TLN), recorded by Michael Daniel in Dudinka, 21 October 2006. English translation by Victoria Danilova and Florian Jark, adapted for subtitles. Maria Brykina, Valentin Gusev, Sándor Szeverényi and Beáta Wagner-Nagy (2025), INEL Nganasan Corpus v1.0. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. Recording TLN_061021_MyGrandmother_nar",
      publication: {
        title: "INEL Nganasan Corpus v1.0 · TLN_061021_MyGrandmother_nar · Meeting Russians for the first time",
        url: "https://hdl.handle.net/11022/0000-0007-FE63-C",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "grandma-and-i-in-the-willows",
      "An illustration from Grandma and I in the Willows",
      "A scene from the film Grandma and I in the Willows",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0355",
    slug: "two-enormous-geese",
    title: "Two Enormous Geese",
    storyteller: "Lidia Barberis",
    storytellerBio:
      "Lidia Barberis was a child in Piedmont during the Second World War. The interview is held by Memoro, La banca della memoria, and the International Bomber Command Centre Digital Archive.",
    community: "Piedmont, Italy",
    place: "Osasco, Piedmont",
    country: "Italy",
    region: "Europe",
    coordinates: [7.34, 44.85],
    language: L.it,
    subtitleLanguages: [L.en],
    duration: 147,
    description:
      "In 1943, Lidia’s baby sister fell ill. Every morning Lidia had to bring home the first milk from the same cow. The distance was easy enough by bicycle. It was the last few steps across the farmyard that caused the trouble.",
    storyContext: [
      "In 1943, Lidia’s baby sister fell ill. Every morning Lidia had to bring home the first milk from the same cow. The distance was easy enough by bicycle. It was the last few steps across the farmyard that caused the trouble.",
      "The woman who had nursed Lidia’s father was still helping the family a generation later. Hearing what the geese were doing, the old nurse offered a short piece of advice.",
      C18_NOTE,
    ],
    themes: ["War", "Animals", "Milk", "Sisters", "Fear"],
    storyType: ["Personal Account", "Wartime Memory"],
    transcript: TWO_ENORMOUS_GEESE,
    source: {
      credit: "Lidia Barberis. Memoro, La banca della memoria, and the International Bomber Command Centre Digital Archive, University of Lincoln. Excerpt of the archive audio with new English subtitles translated from the Italian. Archive contributors Francesca Campani and Maureen Clarke",
      publication: {
        title: "IBCC Digital Archive · Interview with Lidia Barberis · Memoro#Bombe-a-Torino_2.html",
        url: "https://ibccdigitalarchive.lincoln.ac.uk/collections/document/225",
      },
      license: BY_NC_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "two-enormous-geese",
      "An illustration from Two Enormous Geese",
      "A scene from the film Two Enormous Geese",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0356",
    slug: "are-you-angry",
    title: "Are You Angry?",
    storyteller: "Archive speaker TS01",
    storytellerBio:
      "A speaker of Tabasaran from Dagestan, Russia, recorded in 2010. The archive identifies the storyteller only by the code TS01.",
    community: "Dagestan, Russia",
    place: "Dagestan",
    country: "Russia",
    region: "Europe",
    coordinates: [48.0, 41.95],
    language: L.tab,
    subtitleLanguages: [L.en],
    duration: 256,
    description:
      "At a teahouse, a rich man offers work to three brothers in turn. Whoever loses his temper first will lose his head. After two brothers disappear, Selim sits down at the same table and listens very carefully. Soon he’s walking home from the pasture, whistling.",
    storyContext: [
      "At a teahouse, a rich man offers work to three brothers in turn. Whoever loses his temper first will lose his head. After two brothers disappear, Selim sits down at the same table and listens very carefully. Soon he’s walking home from the pasture, whistling.",
      "Selim can tend the sheep easily enough. What interests him is a group of men on horseback who have come looking for sheep to buy. A Tabasaran tale from Dagestan.",
      C18_NOTE,
    ],
    themes: ["Brothers", "Tempers", "Cleverness", "Work", "Bargains"],
    storyType: ["Folktale", "Traditional Tale"],
    transcript: ARE_YOU_ANGRY,
    source: {
      credit: "TS01, recorded 2010. Natalia Bogomolova, Dmitry Ganenkov and Nils N. Schiborr (2021), Multi-CAST Tabasaran. Recorded by Natalia Bogomolova with Dmitry Ganenkov. Transcribed and translated by Natalia Bogomolova. In Geoffrey Haig and Stefan Schnell (eds.), Multi-CAST, University of Bamberg. Aligned English text from version 2608, LORE edited mc_tabasaran_work.mp3, source seconds 0.000–7.680, 288.257–308.322, 311.846–322.268, 332.564–368.328, 540.383–544.977, 574.716–590.535, 605.182–629.773, 642.278–660.354, 793.472–885.926, and adapted the English for subtitles",
      publication: {
        title: "Multi-CAST Tabasaran · University of Bamberg",
        url: "https://doi.org/10.48564/unibafd-vqjky-k8g84",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "are-you-angry",
      "An illustration from Are You Angry?",
      "A scene from the film Are You Angry?",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0357",
    slug: "the-birds-in-the-morning",
    title: "The Birds in the Morning",
    storyteller: "Olha Shalai",
    storytellerBio:
      "Olha Shalai reads this LIDA Portugal story in a Ukrainian translation by Nazarii Malachynskyi for LIDA Stories.",
    community: "Ukraine and Portugal",
    place: "Portugal",
    country: "Portugal",
    region: "Europe",
    coordinates: [-9.14, 38.72],
    language: { code: "uk", name: "Ukrainian", endonym: "Українська" },
    subtitleLanguages: [L.en],
    duration: 186,
    description:
      "In her village in Ukraine, birds used to wake Yulia each morning. In Portugal, she finds work cleaning homes while her own home grows dangerous. At a women’s shelter she recognises a feeling she remembers from those mornings.",
    storyContext: [
      "In her village in Ukraine, birds used to wake Yulia each morning. In Portugal, she finds work cleaning homes while her own home grows dangerous. At a women’s shelter she recognises a feeling she remembers from those mornings.",
      "When Yulia goes to hospital with a broken arm, the doctors give a name to what has been happening to her. Olha Shalai reads this story in Ukrainian.",
      C18_NOTE,
    ],
    themes: ["Migration", "Work", "Courage", "Home", "Safety"],
    storyType: ["Migration Story", "Reading"],
    transcript: THE_BIRDS_IN_THE_MORNING,
    source: {
      credit: "Ранковий спів пташок (The sound of birds in the morning), written by LIDA Portugal for LIDA Stories. Ukrainian translation by Nazarii Malachynskyi, read by Olha Shalai. English parallel text Original illustrations by Vilius Aistis Vilimas are not used. Audio LORE joined the recordings for pages 2–8, omitted the spoken title, trimmed pauses and adapted the parallel text for English subtitles",
      publication: {
        title: "LIDA Stories",
        url: "https://lidastories.net/uk/stories/uk/0028/",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-birds-in-the-morning",
      "An illustration from The Birds in the Morning",
      "A scene from the film The Birds in the Morning",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0358",
    slug: "the-race-to-the-big-river",
    title: "The Race to the Big River",
    storyteller: "Tatyana Bolina",
    storytellerBio:
      "Tatyana Bolina, a speaker of Northern Evenki from Khantayskoye Ozero, was recorded in 2019. The recording is held in the INEL Evenki Corpus at Universität Hamburg.",
    community: "Khantayskoye Ozero, Taymyr, Russia",
    place: "Khantayskoye Ozero, Taymyr",
    country: "Russia",
    region: "Europe",
    coordinates: [91.2, 68.4],
    language: { code: "evn", name: "Northern Evenki" },
    subtitleLanguages: [L.en],
    duration: 154,
    description:
      "The elk thinks a reindeer that small gives hoofed animals a bad name. The reindeer has something to say about the size of the elk’s lungs. They agree to settle it with a race to the big river and back.",
    storyContext: [
      "The elk thinks a reindeer that small gives hoofed animals a bad name. The reindeer has something to say about the size of the elk’s lungs. They agree to settle it with a race to the big river and back.",
      "The reindeer gets to choose the distance. In Tatyana Bolina’s Northern Evenki telling, he also gets to say what the two of them ought to do once the race is over.",
      C18_NOTE,
    ],
    themes: ["Reindeer", "Elk", "Races", "Pride", "Animals"],
    storyType: ["Animal Tale", "Folktale"],
    transcript: THE_RACE_TO_THE_BIG_RIVER,
    source: {
      credit: "Tatyana Vasilievna Bolina (BTV), recorded by Valentin Gusev in Moscow, 22 August 2019. Transcription by Tatyana Bolina. English translation by Chris Lasse Däbritz, adapted for subtitles. Chris Lasse Däbritz, Valentin Gusev and Natalia Stoynova (2026), INEL Evenki Corpus v2.1. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. Recording BTV_20190822_ElkReindeer_flk",
      publication: {
        title: "INEL Evenki Corpus v2.1 · BTV_20190822_ElkReindeer_flk · Elk and reindeer",
        url: "https://hdl.handle.net/11022/0000-0008-034C-0",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-race-to-the-big-river",
      "An illustration from The Race to the Big River",
      "A scene from the film The Race to the Big River",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0359",
    slug: "three-miles-on-a-metal-road",
    title: "Three Miles on a Metal Road",
    storyteller: "Milton Wheeler",
    storytellerBio:
      "Milton Wheeler grew up in Rongotea in the 1940s and 1950s and spoke on Manawatū Conversations in 2022. The recording is held by Manawatū Heritage.",
    community: "Rongotea, Aotearoa New Zealand",
    place: "Rongotea",
    country: "New Zealand",
    region: "Oceania",
    coordinates: [175.43, -40.29],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 130,
    description:
      "There was one dependable vehicle on Milton Wheeler’s ride to school. You could see the cream lorry coming by the dust it raised. The real hazards came from the things Milton took along on the bike.",
    storyContext: [
      "There was one dependable vehicle on Milton Wheeler’s ride to school. You could see the cream lorry coming by the dust it raised. The real hazards came from the things Milton took along on the bike.",
      "On Thursdays the trouble started with a steel lunchbox. On another ride, Milton set off to catch eels. Listen for the laughter as Milton explains what got caught instead.",
      C18_NOTE,
    ],
    themes: ["School", "Bicycles", "Fishing", "Mischief", "Humour"],
    storyType: ["Personal Account", "Childhood Memory"],
    transcript: THREE_MILES_ON_A_METAL_ROAD,
    source: {
      credit: "Milton Wheeler with fellow participants on Manawatū Conversations. Archive creator Stuart Birks. Manawatū People’s Radio, broadcast 13 December 2022. Manawatū Heritage, Ian Matheson City Archives, Palmerston North. Interview passages joined in order and lightly condensed for English captions",
      publication: {
        title: "Manawatū Heritage · Milton Wheeler, 1940s-50s childhood, Part 1 · COMM1674002041",
        url: "https://manawatuheritage.pncc.govt.nz/item/ec8cf836-909a-4321-9787-f0eb93e89f39",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "three-miles-on-a-metal-road",
      "An illustration from Three Miles on a Metal Road",
      "A scene from the film Three Miles on a Metal Road",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0360",
    slug: "room-for-one-more",
    title: "Room for One More",
    storyteller: "Douglas Robinson",
    storytellerBio:
      "Douglas Robinson survived the sinking of the troopship Oronsay in 1942 and was interviewed by Annie Moody in 2016 for the International Bomber Command Centre Digital Archive.",
    community: "Atlantic Ocean, off West Africa",
    place: "Off West Africa",
    country: "Atlantic Ocean",
    region: "Africa",
    coordinates: [-20.87, 4.48],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 224,
    description:
      "The Oronsay was still in darkness when Douglas Robinson heard water rushing in. A raft went over the side and disappeared. There seemed very little point in following it.",
    storyContext: [
      "The Oronsay was still in darkness when Douglas Robinson heard water rushing in. A raft went over the side and disappeared. There seemed very little point in following it.",
      "Nine boats were tied together. On the eighth day the men wanted to untie them. They had scarcely begun to row apart when somebody noticed a speck far off in the sky.",
      C18_NOTE,
    ],
    themes: ["Shipwreck", "The Sea", "Rescue", "War", "Survival"],
    storyType: ["Personal Account", "Wartime Memory"],
    transcript: ROOM_FOR_ONE_MORE,
    source: {
      credit: "Douglas Robinson with Annie Moody, 11 September 2016, Oundle. International Bomber Command Centre Digital Archive, University of Lincoln. Interview excerpts joined in sequence. Electrical interference reduced, English subtitles lightly condensed",
      publication: {
        title: "IBCC Digital Archive · Interview with Douglas Robinson · ARobinsonD160911",
        url: "https://ibccdigitalarchive.lincoln.ac.uk/collections/document/8904",
      },
      license: BY_NC_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "room-for-one-more",
      "An illustration from Room for One More",
      "A scene from the film Room for One More",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0361",
    slug: "the-stone-across-from-munkes",
    title: "The Stone Across from Munkes",
    storyteller: "Evdokiya Rombandeeva",
    storytellerBio:
      "Evdokiya Rombandeeva, a speaker of Northern Mansi from the Sygva River, was recorded by Béla Kálmán in Leningrad in 1958. The recording is held in the INEL Mansi Corpus at Universität Hamburg.",
    community: "Sygva River, Western Siberia, Russia",
    place: "Sygva River, Western Siberia",
    country: "Russia",
    region: "Europe",
    coordinates: [60.5, 64.5],
    language: { code: "mns", name: "Mansi" },
    subtitleLanguages: [L.en],
    duration: 159,
    description:
      "Why are the people of Munkes called Paster? Evdokiya Rombandeeva once asked at home. The answer began with a boy who grew up in days, a trip to town and the little round loaf his mother insisted he eat before he left.",
    storyContext: [
      "Why are the people of Munkes called Paster? Evdokiya Rombandeeva once asked at home. The answer began with a boy who grew up in days, a trip to town and the little round loaf his mother insisted he eat before he left.",
      "A pair of skis lined with beaver fur. A river with just one night’s ice on it. Evdokiya Rombandeeva tells the story of the stone across from the landing at Munkes.",
      C18_NOTE,
    ],
    themes: ["Names", "Clans", "Mothers", "Sons", "Stones"],
    storyType: ["Origin Legend", "Family Story"],
    transcript: THE_STONE_ACROSS_FROM_MUNKES,
    source: {
      credit: "Evdokiya Ivanovna Rombandeeva (REI), recorded and transcribed by Béla Kálmán, Leningrad, 4 January 1958. Digitization by László Fejes. English translation by Nóra Wenszky, adapted for subtitles. Katalin Sipőcz and Beáta Wagner-Nagy (2026), INEL Mansi Corpus v1.0. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording REI_19580104_PasterClan_flk. Public edition license and sound files described in the INEL user documentation, section 1.3,",
      publication: {
        title: "INEL Mansi Corpus v1.0 · REI_19580104_PasterClan_flk · Paster clan",
        url: "https://inel.corpora.uni-hamburg.de/MansiCorpus/",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-stone-across-from-munkes",
      "An illustration from The Stone Across from Munkes",
      "A scene from the film The Stone Across from Munkes",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0362",
    slug: "three-euros-a-delivery",
    title: "Three Euros a Delivery",
    storyteller: "Andrea Ciasca Marra",
    storytellerBio:
      "Andrea Ciasca Marra translated and reads this LIDA Italia story in Italian for LIDA Stories.",
    community: "Italy",
    place: "Italy",
    country: "Italy",
    region: "Europe",
    coordinates: [12.5, 41.9],
    language: L.it,
    subtitleLanguages: [L.en],
    duration: 158,
    description:
      "At fifty-one, Agostino loses his job and starts delivering food on a bicycle. A good day brings in sixty euros, including tips. When a young rider dies, Agostino joins couriers from other companies to learn what rights they have and fight for more.",
    storyContext: [
      "At fifty-one, Agostino loses his job and starts delivering food on a bicycle. A good day brings in sixty euros, including tips. When a young rider dies, Agostino joins couriers from other companies to learn what rights they have and fight for more.",
      "One rider can lose his livelihood in a day. What happens when the riders compare notes? Andrea Ciasca Marra reads Agostino’s story in Italian.",
      C18_NOTE,
    ],
    themes: ["Work", "Bicycles", "Rights", "Solidarity", "Loss"],
    storyType: ["Working Life", "Reading"],
    transcript: THREE_EUROS_A_DELIVERY,
    source: {
      credit: "La storia di Agostino (Agostino’s story), written by LIDA Italia for LIDA Stories. Italian translation and reading by Andrea Ciasca Marra. English parallel text Original illustrations by Billie Cejka Risnes are not used. Audio LORE joined the recordings for pages 2–9, omitted the spoken title, trimmed pauses and adapted the parallel text for English subtitles",
      publication: {
        title: "LIDA Stories",
        url: "https://lidastories.net/uk/stories/it/0015/",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "three-euros-a-delivery",
      "An illustration from Three Euros a Delivery",
      "A scene from the film Three Euros a Delivery",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0363",
    slug: "when-the-dancing-ends",
    title: "When the Dancing Ends",
    storyteller: "Archive speaker KM01",
    storytellerBio:
      "A speaker of Kamang from Alor Island, Indonesia, recorded in 2010. The archive identifies the storyteller only by the code KM01.",
    community: "Alor Island, Indonesia",
    place: "Alor Island",
    country: "Indonesia",
    region: "Asia",
    coordinates: [124.6, -8.25],
    language: L.woi,
    subtitleLanguages: [L.en],
    duration: 239,
    description:
      "On Alor, a Kamang speaker asks us to imagine Atoitaa going to war with Takailubui. Atoitaa needs help. The village that sends its men will want to know how many drums a life is worth.",
    storyContext: [
      "On Alor, a Kamang speaker asks us to imagine Atoitaa going to war with Takailubui. Atoitaa needs help. The village that sends its men will want to know how many drums a life is worth.",
      "When the fighting ends, the drums and gongs are laid out for everyone to see. Only after people have danced through the night can the war be over.",
      C18_NOTE,
    ],
    themes: ["War", "Drums", "Dance", "Peace", "Villages"],
    storyType: ["Oral Account", "Custom"],
    transcript: WHEN_THE_DANCING_ENDS,
    source: {
      credit: "KM01, recorded 2010. Katherine Walker, George Saad, Antoinette Schapper and Clemens Mayer (2026), Multi-CAST Kamang. Recorded, transcribed and translated by Antoinette Schapper. In Geoffrey Haig and Stefan Schnell (eds.), Multi-CAST, University of Bamberg. Aligned English text from version 2608, LORE edited mc_kamang_war.mp3, source seconds 5.142–26.025, 45.385–223.425, 247.015–261.155, and adapted the English for subtitles",
      publication: {
        title: "Multi-CAST Kamang · University of Bamberg",
        url: "https://doi.org/10.48564/unibafd-ryx6m-gx868",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "when-the-dancing-ends",
      "An illustration from When the Dancing Ends",
      "A scene from the film When the Dancing Ends",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0364",
    slug: "taals-last-question",
    title: "Taal’s Last Question",
    storyteller: "Elena Uksusnikova",
    storytellerBio:
      "Elena Uksusnikova, a speaker of Lower Dolgan, was recorded by Ogduo Aksyonova in Dudinka in 1994. The recording is held in the INEL Dolgan Corpus at Universität Hamburg.",
    community: "Dudinka, Taymyr, Russia",
    place: "Dudinka, Taymyr",
    country: "Russia",
    region: "Europe",
    coordinates: [86.18, 69.4],
    language: { code: "dlg", name: "Dolgan" },
    subtitleLanguages: [L.en],
    duration: 208,
    description:
      "A gust of wind snatches Taal’s bedding while she sits drinking tea. By the time she catches up with it, she has a score to settle with the ice. Every answer she gets sends her to someone stronger.",
    storyContext: [
      "A gust of wind snatches Taal’s bedding while she sits drinking tea. By the time she catches up with it, she has a score to settle with the ice. Every answer she gets sends her to someone stronger.",
      "The mountain can hide the sun all winter. So how does a lemming bore right through it? Elena Uksusnikova gives old Taal a question for everyone she meets.",
      C18_NOTE,
    ],
    themes: ["Wind", "Ice", "Questions", "Nature", "Strength"],
    storyType: ["Folktale", "Cumulative Tale"],
    transcript: TAALS_LAST_QUESTION,
    source: {
      credit: "Elena Trifonovna Uksusnikova (UkET), recorded by Ogduo Aksyonova in Dudinka, 24 April 1994. English translation by Chris Lasse Däbritz, adapted for subtitles. Chris Lasse Däbritz, Nina Kudryakova and Eugénie Stapert (2022), INEL Dolgan Corpus v2.0. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. Recording UkET_19940424_OldWomanTaal_flk",
      publication: {
        title: "INEL Dolgan Corpus v2.0 · UkET_19940424_OldWomanTaal_flk · The old woman Taal",
        url: "https://hdl.handle.net/11022/0000-0007-F9A7-4",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "taals-last-question",
      "An illustration from Taal’s Last Question",
      "A scene from the film Taal’s Last Question",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0365",
    slug: "thank-you-birchbark-pot",
    title: "Thank You, Birchbark Pot",
    storyteller: "Klavdiya Plotnikova",
    storytellerBio:
      "Klavdiya Plotnikova was the last known speaker of Kamas. These recordings were made by Ago Künnap in Abalakovo between 1964 and 1969 and are held in the INEL Kamas Corpus at Universität Hamburg.",
    community: "Abalakovo, Krasnoyarsk Krai, Russia",
    place: "Abalakovo, Krasnoyarsk Krai",
    country: "Russia",
    region: "Europe",
    coordinates: [95.2, 55.4],
    language: { code: "xas", name: "Kamas" },
    subtitleLanguages: [L.en],
    duration: 128,
    description:
      "A girl helps a woman carry water. In return she gets a pot made of birchbark, two little instructions and the promise of all the porridge she and her brother can eat.",
    storyContext: [
      "A girl helps a woman carry water. In return she gets a pot made of birchbark, two little instructions and the promise of all the porridge she and her brother can eat.",
      "One day the girl goes out. Her brother tries the pot for himself. Klavdiya Plotnikova, the last known speaker of Kamas, tells this short tale in a recording made in the 1960s.",
      C18_NOTE,
    ],
    themes: ["Kindness", "Magic", "Food", "Siblings", "Rules"],
    storyType: ["Folktale", "Magic Tale"],
    transcript: THANK_YOU_BIRCHBARK_POT,
    source: {
      credit: "Klavdiya Zakharovna Plotnikova (PKZ), recorded by Ago Künnap in Abalakovo, 1964–1969. Archive of Estonian Dialects and Kindred Languages, University of Tartu. English translation by Tiina Klooster, adapted for subtitles. Valentin Gusev, Tiina Klooster and Beáta Wagner-Nagy (2023), INEL Kamas Corpus v2.0. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording PKZ_196X_FairyPot_flk",
      publication: {
        title: "INEL Kamas Corpus v2.0 · PKZ_196X_FairyPot_flk · Magic pot",
        url: "https://inel.corpora.uni-hamburg.de/KamasCorpus/",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "thank-you-birchbark-pot",
      "An illustration from Thank You, Birchbark Pot",
      "A scene from the film Thank You, Birchbark Pot",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0366",
    slug: "the-ring-on-her-hand",
    title: "The Ring on Her Hand",
    storyteller: "Maria Luisa Verniconi",
    storytellerBio:
      "Maria Luisa Verniconi grew up in Nettuno, Italy, during the Second World War. The interview is held by Memoro, La banca della memoria, and the International Bomber Command Centre Digital Archive.",
    community: "Nettuno, Italy",
    place: "Nettuno",
    country: "Italy",
    region: "Europe",
    coordinates: [12.66, 41.46],
    language: L.it,
    subtitleLanguages: [L.en],
    duration: 231,
    description:
      "Maria insists on going along to pick grapes. When the soldiers arrive, Maria jumps a ditch and loses sight of the others. All a small child knows to ask for is the name of the place where the family sleeps.",
    storyContext: [
      "Maria insists on going along to pick grapes. When the soldiers arrive, Maria jumps a ditch and loses sight of the others. All a small child knows to ask for is the name of the place where the family sleeps.",
      "Back at the stable comes the news that the trip to Rome may have to happen without Mum. Maria Luisa Verniconi remembers the long night that followed and the ring on Grandmother’s hand.",
      C18_NOTE,
    ],
    themes: ["War", "Mothers", "Grandmothers", "Fear", "Illness"],
    storyType: ["Personal Account", "Wartime Memory"],
    transcript: THE_RING_ON_HER_HAND,
    source: {
      credit: "Maria Luisa Verniconi, Memoro. La banca della memoria, and the International Bomber Command Centre Digital Archive, University of Lincoln. Archive contributors Francesca Campani and Maureen Clarke. Selected audio excerpts in order. English subtitles translated from the Italian recording and transcript",
      publication: {
        title: "IBCC Digital Archive · Interview with Maria Luisa Verniconi · Memoro#6506",
        url: "https://ibccdigitalarchive.lincoln.ac.uk/collections/document/305",
      },
      license: BY_NC_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-ring-on-her-hand",
      "An illustration from The Ring on Her Hand",
      "A scene from the film The Ring on Her Hand",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0367",
    slug: "the-animal-that-guards-her-heart",
    title: "The Animal That Guards Her Heart",
    storyteller: "Hilario Chi Canul",
    storytellerBio:
      "Hilario Chi Canul translated and reads this story by Elodia Ramírez Pérez in Yucatec Maya for Witsi, a library of openly licensed stories in Mexican languages.",
    community: "Mexico",
    place: "Mexico",
    country: "Mexico",
    region: "North America",
    coordinates: [-97.7, 17.3],
    language: { code: "yua", name: "Yucatec Maya", endonym: "Maaya t’aan" },
    subtitleLanguages: [L.en],
    duration: 242,
    description:
      "A mother carries her little girl to the house of an elder named Anacleto. He scatters a few grains of maize and sees something the mother cannot see. Somewhere, someone has covered the mouth of a burrow.",
    storyContext: [
      "A mother carries her little girl to the house of an elder named Anacleto. He scatters a few grains of maize and sees something the mother cannot see. Somewhere, someone has covered the mouth of a burrow.",
      "Who will look after the creature that watches over us? Hilario Chi Canul reads a Yucatec Maya translation of a story by Elodia Ramírez Pérez, drawn from the Tu’un Savi oral tradition.",
      C18_NOTE,
    ],
    themes: ["Illness", "Elders", "Mothers", "Animals", "Beliefs"],
    storyType: ["Oral Tradition", "Reading"],
    transcript: THE_ANIMAL_THAT_GUARDS_HER_HEART,
    source: {
      credit: "U yajkanul in chan xch’uupal (El nahual de mi hija), Witsi, 2024. Written by Elodia Ramírez Pérez from the Tu’un Savi oral tradition. Yucatec Maya translation and reading by Hilario Chi Canul. LORE omitted the spoken title, adjusted levels and translated the accompanying Spanish text for English subtitles. Spanish translation by Elodia Ramírez Pérez, Recording",
      publication: {
        title: "Witsi",
        url: "https://witsi.net/stories/yua/0022/",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-animal-that-guards-her-heart",
      "An illustration from The Animal That Guards Her Heart",
      "A scene from the film The Animal That Guards Her Heart",
    ),
  },
  {
    ...CANCEL_1989,
    id: "lore-0368",
    slug: "which-of-the-four",
    title: "Which of the Four?",
    storyteller: "Peter Bwalya",
    storytellerBio:
      "Peter Bwalya performed this story at Mbereshi, Zambia, in June 1989, in a session filmed by Robert Cancel.",
    community: "Mbereshi, Zambia",
    place: "Mbereshi, Luapula",
    country: "Zambia",
    region: "Africa",
    coordinates: [28.75, -9.75],
    language: L.bem,
    subtitleLanguages: [L.en],
    duration: 129,
    description:
      "Peter Bwalya raises one hand to count the four men who set off to rescue a chief’s daughter. The hunter has a job to do. So does the thief. The last two men give the storyteller a little trouble.",
    storyContext: [
      "Peter Bwalya raises one hand to count the four men who set off to rescue a chief’s daughter. The hunter has a job to do. So does the thief. The last two men give the storyteller a little trouble.",
      "At the end Bwalya puts a question to the people gathered at Mano’s village in Mbereshi. The storyteller’s answer breaks a taboo. Listen to what the people just outside the frame have to say about it.",
      C20_MIX_NOTE,
    ],
    themes: ["Riddles", "Rescue", "Skills", "Debate", "Community"],
    storyType: ["Folktale", "Dilemma Tale"],
    transcript: WHICH_OF_THE_FOUR,
    source: {
      credit: "Bwalya, Peter, “Lunda Storytelling 10,” in Storytelling in Northern Zambia by Robert Cancel. Cambridge, UK, Open Book Publishers, 2013. · Filmed by Robert Cancel at Mbereshi, 2 June 1989. Video published by openbookpublishers, Performance and discussion excerpted, reframed and intercut with illustrations. Subtitles adapted from the English video translation and checked against the book, pp. 196–197",
      publication: {
        title: "Robert Cancel · Storytelling in Northern Zambia · Lunda Storytelling 10",
        url: "https://commons.wikimedia.org/wiki/File:Peter_Bwalya,_%22Lunda_Storytelling_10%22..webm",
      },
      license: BY_3,
      changes: "Adapted by LORE: sound levelled, English captions edited, titles, and illustrated scenes (not documentary images) between passages of the original video. Original voices retained; no music added." + TRIMMED,
    },
    publicationDate: "2027-01-02",
    ...images(
      "which-of-the-four",
      "An illustration from Which of the Four?",
      "A scene from the film Which of the Four?",
    ),
  },
  {
    ...PD_OPEN,
    id: "lore-0369",
    slug: "you-have-your-luggage-already",
    title: "You Have Your Luggage Already",
    storyteller: "Michele Mangan",
    storytellerBio:
      "Michele Mangan was evacuated from Sint Maarten after Hurricane Irma in September 2017 and was interviewed in Puerto Rico. The interview was published by DVIDS.",
    community: "Sint Maarten and Puerto Rico",
    place: "Sint Maarten",
    country: "Sint Maarten",
    region: "North America",
    coordinates: [-63.05, 18.04],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 216,
    description:
      "Days after Hurricane Irma, a friend wakes Michele up at six with news of leaving. Two shopping bags are within reach. At the airport in Puerto Rico, having so little luggage turns out to be an advantage.",
    storyContext: [
      "Days after Hurricane Irma, a friend wakes Michele up at six with news of leaving. Two shopping bags are within reach. At the airport in Puerto Rico, having so little luggage turns out to be an advantage.",
      "In this interview recorded in September 2017, Michele Mangan has a hard time keeping a straight face about what got saved. Then the interviewer asks if the children were worried.",
      C18_VIDEO_NOTE,
      C23_DVIDS_NOTE,
    ],
    themes: ["Hurricanes", "Evacuation", "Friendship", "Humour", "Home"],
    storyType: ["Personal Account", "Disaster"],
    transcript: YOU_HAVE_YOUR_LUGGAGE_ALREADY,
    source: {
      credit: "Michele Mangan. Video by Staff Sgt. Erin Mills, 2D Audiovisual Squadron, via DVIDS, 11 September 2017, VIRIN 170911-F-JA280-004. Interview excerpted, reframed, colour and sound adjusted, English captions added. The appearance of U.S. Department of Defense (DoD) visual information does not imply or constitute DoD endorsement.\nThe appearance of U.S. Department of War (DoW) visual information does not imply or constitute DoW endorsement",
      publication: {
        title: "DVIDS · Hurricane Irma Evacuee Interview · 550320",
        url: "https://www.dvidshub.net/video/550320/hurricane-irma-evacuee-interview",
      },
      license: PUBLIC_DOMAIN,
      changes: "Adapted by LORE: picture reframed, sound levelled, English captions edited for reading and timing, and titles. Original voice and video retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "you-have-your-luggage-already",
      "A still from You Have Your Luggage Already",
      "A scene from the film You Have Your Luggage Already",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0370",
    slug: "a-canoe-for-two",
    title: "A Canoe for Two",
    storyteller: "Archive speaker VR05",
    storytellerBio:
      "A speaker of Vera’a from Vanua Lava, Vanuatu, recorded in 2007. The archive identifies the storyteller only by the code VR05.",
    community: "Vanua Lava, Vanuatu",
    place: "Vanua Lava",
    country: "Vanuatu",
    region: "Oceania",
    coordinates: [167.5, -13.8],
    language: L.vra,
    subtitleLanguages: [L.en],
    duration: 230,
    description:
      "Every canoe is leaving Vanua Lava. On the shore, a pregnant woman begs her brother for a place. When the last paddle disappears, she finds a cave. Years later, two young men ask her where everyone has gone.",
    storyContext: [
      "Every canoe is leaving Vanua Lava. On the shore, a pregnant woman begs her brother for a place. When the last paddle disappears, she finds a cave. Years later, two young men ask her where everyone has gone.",
      "From a cave to the edge of the sea, one woman raises a family in secret. This opening episode of a Vera’a legend ends with a request from her sons.",
      C18_NOTE,
    ],
    themes: ["Mothers", "Sons", "Caves", "Survival", "Canoes"],
    storyType: ["Legend", "Island Legend"],
    transcript: A_CANOE_FOR_TWO,
    source: {
      credit: "VR05, recorded 2007. Stefan Schnell (2015), Multi-CAST Vera’a. Recorded and annotated by Stefan Schnell. In Geoffrey Haig and Stefan Schnell (eds.), Multi-CAST, University of Bamberg. Aligned English text from version 2608, LORE edited mc_veraa_hhak.mp3, source seconds 0.000–9.850, 55.046–58.864, 63.814–86.217, 89.971–113.071, 133.223–138.605, 145.638–284.462, and adapted the English for subtitles",
      publication: {
        title: "Multi-CAST Vera'a · University of Bamberg",
        url: "https://doi.org/10.48564/unibafd-es22h-1j872",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "a-canoe-for-two",
      "An illustration from A Canoe for Two",
      "A scene from the film A Canoe for Two",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0371",
    slug: "sledge-go",
    title: "Sledge, Go!",
    storyteller: "Svetlana Aksyonova",
    storytellerBio:
      "Svetlana Aksyonova, a speaker of the Avam dialect of Nganasan from Ust-Avam, was recorded in 2016. The recording is held in the INEL Nganasan Corpus at Universität Hamburg.",
    community: "Ust-Avam, Taymyr, Russia",
    place: "Ust-Avam, Taymyr",
    country: "Russia",
    region: "Europe",
    coordinates: [90.1, 71.1],
    language: { code: "nio", name: "Nganasan" },
    subtitleLanguages: [L.en],
    duration: 132,
    description:
      "Dyaiku has just sailed down the side of a mountain on a little wooden sledge. Coming towards him is a giant ogress, laboriously towing her own reindeer. She likes the look of that sledge.",
    storyContext: [
      "Dyaiku has just sailed down the side of a mountain on a little wooden sledge. Coming towards him is a giant ogress, laboriously towing her own reindeer. She likes the look of that sledge.",
      "Dyaiku knows just what to tell her. In Svetlana Aksyonova’s Nganasan telling, the same two words sound very different the second time around.",
      C18_NOTE,
    ],
    themes: ["Tricksters", "Giants", "Sledges", "Reindeer", "Cleverness"],
    storyType: ["Trickster Tale", "Folktale"],
    transcript: SLEDGE_GO,
    source: {
      credit: "Svetlana Sygakovna Aksyonova (ASS), recorded by Josefina Budzisch in Moscow, 23 October 2016. Russian translation by Aksyonova. English translation by Sándor Szeverényi, Gerrit Jawinsky, Florian Jark and Alena Kulikova, adapted for subtitles. Maria Brykina, Valentin Gusev, Sándor Szeverényi and Beáta Wagner-Nagy (2025), INEL Nganasan Corpus v1.0. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording ASS_161023_Djajku1_flkd",
      publication: {
        title: "INEL Nganasan Corpus v1.0 · ASS_161023_Djajku1_flkd · Djajku",
        url: "https://inel.corpora.uni-hamburg.de/NganasanCorpus/",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "sledge-go",
      "An illustration from Sledge, Go!",
      "A scene from the film Sledge, Go!",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0372",
    slug: "where-gwadr-turned",
    title: "Where Gwadr Turned",
    storyteller: "Daure Kaumb",
    storytellerBio:
      "Daure Kaumb, a speaker of Komnzo, was recorded near Rouku, Western Province, Papua New Guinea, in 2012 by Christian Döhler.",
    community: "Near Rouku, Papua New Guinea",
    place: "Near Rouku, Western Province",
    country: "Papua New Guinea",
    region: "Oceania",
    coordinates: [141.6, -8.7],
    language: L.tci,
    subtitleLanguages: [L.en],
    duration: 163,
    description:
      "Where the creek opens out near Rouku, a crocodile came looking for a place to settle. Daure Kaumb tells how Gwadr got stuck, how he changed the land with his jaw and why a bird made him turn back.",
    storyContext: [
      "Where the creek opens out near Rouku, a crocodile came looking for a place to settle. Daure Kaumb tells how Gwadr got stuck, how he changed the land with his jaw and why a bird made him turn back.",
      "Gwadr gave the swamp a name, Sfisam. Whose land is it? At the end of the account, Kaumb offers to show us the very spot where the crocodile came in.",
      C20_MIX_NOTE,
    ],
    themes: ["Crocodiles", "Land", "Names", "Rivers", "Ancestors"],
    storyType: ["Place Story", "Origin Story"],
    transcript: WHERE_GWADR_TURNED,
    source: {
      credit: "Daure Kaumb, recorded by Christian Döhler near Rouku, Western Province, Papua New Guinea, 22 September 2012. Sfisam, tci20120922-09, version 2, Zenodo. LORE took the account from 00:04.00 to 02:21.57 of tci20120922a-09.wav. English captions adapted from Christian Döhler’s Komnzo text corpus, version 7, tci20120922a-09.eaf, (CC BY-NC 4.0). Field footage from tci20120922v-09.mpeg in the same record, synchronized to the separate audio and intercut with illustrations",
      publication: {
        title: "Komnzo text corpus · Christian Döhler",
        url: "https://doi.org/10.5281/zenodo.5653592",
      },
      license: BY_NC_4,
      changes: "Adapted by LORE: sound levelled, English captions edited, titles, and illustrated scenes (not documentary images) between passages of the original video. Original voices retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "where-gwadr-turned",
      "An illustration from Where Gwadr Turned",
      "A scene from the film Where Gwadr Turned",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0373",
    slug: "the-perfect-little-hostess",
    title: "The Perfect Little Hostess",
    storyteller: "Dianne McConnell and Rosalie Hunter",
    storytellerBio:
      "Dianne McConnell and Rosalie Hunter grew up on farms in the Manawatū and spoke to Stuart Birks in 2025 for Manawatū Conversations, held by Manawatū Heritage.",
    community: "Manawatū, Aotearoa New Zealand",
    place: "Manawatū",
    country: "New Zealand",
    region: "Oceania",
    coordinates: [175.6, -40.3],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 185,
    description:
      "A country dance every week, babies asleep two to a bassinet, ginger kisses gone before you could get to the front of the queue. Rosalie and Dianne can still put together quite a supper between them.",
    storyContext: [
      "A country dance every week, babies asleep two to a bassinet, ginger kisses gone before you could get to the front of the queue. Rosalie and Dianne can still put together quite a supper between them.",
      "The two women remember different ways of feeding a crowd. Rosalie recalls trestle tables at Brunswick. Dianne was sent around the hall with a plate in either hand, and ended up entertaining a very small guest.",
      C18_NOTE,
    ],
    themes: ["Dances", "Food", "Babies", "Community", "Humour"],
    storyType: ["Personal Account", "Community Memory"],
    transcript: THE_PERFECT_LITTLE_HOSTESS,
    source: {
      credit: "Dianne McConnell and Rosalie Hunter with Stuart Birks. Manawatū Conversations, Manawatū People’s Radio, broadcast 11 February 2025. Manawatū Heritage, Ian Matheson City Archives, Palmerston North. Excerpted and levelled with English subtitles lightly condensed",
      publication: {
        title: "Manawatū Heritage · Rosalie Hunter Part 2, Life on the family farm · COMM1752635719",
        url: "https://manawatuheritage.pncc.govt.nz/item/80cca96c-ab75-468c-b110-02db840510d2",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-perfect-little-hostess",
      "An illustration from The Perfect Little Hostess",
      "A scene from the film The Perfect Little Hostess",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0374",
    slug: "as-if-swatting-mosquitoes",
    title: "As If Swatting Mosquitoes",
    storyteller: "Lyubov Naltanova",
    storytellerBio:
      "Lyubov Naltanova, a speaker of Upper Dolgan, was recorded by Nina Kudryakova in Dudinka in 2002. The recording is held in the INEL Dolgan Corpus at Universität Hamburg.",
    community: "Dudinka, Taymyr, Russia",
    place: "Dudinka, Taymyr",
    country: "Russia",
    region: "Europe",
    coordinates: [86.18, 69.4],
    language: { code: "dlg", name: "Dolgan" },
    subtitleLanguages: [L.en],
    duration: 361,
    description:
      "Far out on the tundra, two young people are tired of meeting in secret. Hunter rides his white reindeer to ask for his sweetheart’s hand. A little bone comes flying over the stove.",
    storyContext: [
      "Far out on the tundra, two young people are tired of meeting in secret. Hunter rides his white reindeer to ask for his sweetheart’s hand. A little bone comes flying over the stove.",
      "Lyubov Naltanova first heard this story from an aunt, Claudia, in the first year of school. Listen for the way the telling slows down to show us the smallest movement of a hand.",
      C18_NOTE,
    ],
    themes: ["Love", "Reindeer", "Courtship", "Magic", "Secrets"],
    storyType: ["Courtship Tale", "Folktale"],
    transcript: AS_IF_SWATTING_MOSQUITOES,
    source: {
      credit: "Lyubov Egorovna Naltanova (NaLE), recorded by Nina Kudryakova in Dudinka, 2002. Transcription and Russian translation by Nina Kudryakova. English translation by Chris Lasse Däbritz, adapted for subtitles. Chris Lasse Däbritz, Nina Kudryakova and Eugénie Stapert (2022), INEL Dolgan Corpus v2.0. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording NaLE_2002_StonyBone_flk",
      publication: {
        title: "INEL Dolgan Corpus v2.0 · NaLE_2002_StonyBone_flk · The stony bone",
        url: "https://inel.corpora.uni-hamburg.de/DolganCorpus/",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "as-if-swatting-mosquitoes",
      "An illustration from As If Swatting Mosquitoes",
      "A scene from the film As If Swatting Mosquitoes",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0375",
    slug: "a-ladle-and-a-piece-of-wood",
    title: "A Ladle and a Piece of Wood",
    storyteller: "Latami Dashilame",
    storytellerBio:
      "Latami Dashilame, a speaker of Yongning Na, was recorded in 2008 by Alexis Michaud. The recording is held in the Pangloss Collection at CNRS-LACITO.",
    community: "Yongning, Yunnan, China",
    place: "Yongning, Yunnan",
    country: "China",
    region: "Asia",
    coordinates: [100.78, 27.72],
    language: { code: "nru", name: "Yongning Na", endonym: "Na" },
    subtitleLanguages: [L.en],
    duration: 201,
    description:
      "One herder refuses his lunch every day. Every evening he comes home with a greasy mouth. A relative decides to follow him up the mountain. What the family finds will put their whole valley under water.",
    storyContext: [
      "One herder refuses his lunch every day. Every evening he comes home with a greasy mouth. A relative decides to follow him up the mountain. What the family finds will put their whole valley under water.",
      "It takes eighteen water buffaloes to pull the fish from its hiding place. When the water comes, a mother and daughter have only a ladle and a piece of wood to help them escape. Latami Dashilame tells how Lugu Lake and its first boat came to be.",
      C18_NOTE,
    ],
    themes: ["Lakes", "Floods", "Fish", "Mothers", "Origins"],
    storyType: ["Origin Legend", "Flood Story"],
    transcript: A_LADLE_AND_A_PIECE_OF_WOOD,
    source: {
      credit: "Latami Dashilame (Latami Dashi-Lame), How the Lake was created, version 3, 16 May 2008. Alexis Michaud, CNRS-LACITO, Pangloss Collection. Original recording and annotation © Alexis Michaud, and listed under Segment edition from the Pangloss dataset, Alexis Michaud, Benjamin Galliot and Séverine Guillaume, CC BY-NC-SA 4.0. LORE joined selected Lake3_S clips in sequence, adjusted sound and adapted the English subtitles from the aligned translations",
      publication: {
        title: "Pangloss Collection · CNRS-LACITO",
        url: "https://huggingface.co/datasets/Lacito/pangloss/tree/main/yong1288",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "a-ladle-and-a-piece-of-wood",
      "An illustration from A Ladle and a Piece of Wood",
      "A scene from the film A Ladle and a Piece of Wood",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0376",
    slug: "the-yellow-and-white-dress",
    title: "The Yellow and White Dress",
    storyteller: "James Flowers",
    storytellerBio:
      "James Flowers worked in a munitions factory during the Second World War and was interviewed by Michael Jeffries in 2015 for the International Bomber Command Centre Digital Archive.",
    community: "Sutton-in-Ashfield, England",
    place: "Sutton-in-Ashfield",
    country: "United Kingdom",
    region: "Europe",
    coordinates: [-1.26, 53.12],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 206,
    description:
      "James has just enough time to get home, change clothes and cycle back to the swimming baths. Tonight there’s a band playing. From the balcony comes a glimpse of yellow and white.",
    storyContext: [
      "James has just enough time to get home, change clothes and cycle back to the swimming baths. Tonight there’s a band playing. From the balcony comes a glimpse of yellow and white.",
      "There are thousands of soldiers in training nearby. What chance has a boy from the munitions factory? Seventy years later James Flowers can barely get through the answer for laughing.",
      C18_NOTE,
    ],
    themes: ["Love", "Dances", "War", "Bicycles", "Humour"],
    storyType: ["Personal Account", "Love Story"],
    transcript: THE_YELLOW_AND_WHITE_DRESS,
    source: {
      credit: "Horace James Flowers with Michael Jeffries, 2 June 2015. International Bomber Command Centre Digital Archive, University of Lincoln. Archive contributors Julie Williams, Heather Hughes and Maureen Clarke. Audio excerpt, level adjustment and lightly condensed English subtitles",
      publication: {
        title: "IBCC Digital Archive · Interview with James Flowers · AFlowersHJ150602",
        url: "https://ibccdigitalarchive.lincoln.ac.uk/collections/document/40",
      },
      license: BY_NC_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-yellow-and-white-dress",
      "An illustration from The Yellow and White Dress",
      "A scene from the film The Yellow and White Dress",
    ),
  },
  {
    ...NONCOMMERCIAL,
    id: "lore-0377",
    slug: "eyes-that-saw-everything",
    title: "Eyes That Saw Everything",
    storyteller: "Tatyana Bolina",
    storytellerBio:
      "Tatyana Bolina, a speaker of Northern Evenki from Khantayskoye Ozero, was recorded in 2019. The recording is held in the INEL Evenki Corpus at Universität Hamburg.",
    community: "Khantayka, Taymyr, Russia",
    place: "Khantayka, Taymyr",
    country: "Russia",
    region: "Europe",
    coordinates: [91.2, 68.4],
    language: { code: "evn", name: "Northern Evenki" },
    subtitleLanguages: [L.en],
    duration: 129,
    description:
      "When the shaman came to visit, Tatyana was small enough to be frightened by the shaman’s eyes. Tatyana remembers what was said about the family’s future. By the time of this telling, the children and grandchildren can be counted.",
    storyContext: [
      "When the shaman came to visit, Tatyana was small enough to be frightened by the shaman’s eyes. Tatyana remembers what was said about the family’s future. By the time of this telling, the children and grandchildren can be counted.",
      "Two people hear what lies ahead of them. One is Tatyana’s mother. The other is a man from Igarka who picks a quarrel with Nyokcho. Tatyana Bolina remembers a shaman who, for a time, was afraid to wear the shaman’s own clothes.",
      C18_NOTE,
    ],
    themes: ["Shamans", "Childhood", "Mothers", "Prophecy", "Family"],
    storyType: ["Personal Account", "Family Memory"],
    transcript: EYES_THAT_SAW_EVERYTHING,
    source: {
      credit: "Tatyana Vasilievna Bolina (BTV), recorded by Alexandre Arkhipov in Moscow, 15 August 2019. Transcription by Tatyana Bolina. English translation by Chris Lasse Däbritz, adapted for subtitles. Chris Lasse Däbritz, Valentin Gusev and Natalia Stoynova (2026), INEL Evenki Corpus v2.1. Universität Hamburg, The INEL corpora of indigenous Northern Eurasian languages. · Recording BTV_20190815_ShamanNyokcho_nar",
      publication: {
        title: "INEL Evenki Corpus v2.1 · BTV_20190815_ShamanNyokcho_nar · Stories about the shaman Nyokcho from Xantayka",
        url: "https://inel.corpora.uni-hamburg.de/EvenkiCorpus/",
      },
      license: BY_NC_SA_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "eyes-that-saw-everything",
      "An illustration from Eyes That Saw Everything",
      "A scene from the film Eyes That Saw Everything",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0378",
    slug: "the-money-for-lunch",
    title: "The Money for Lunch",
    storyteller: "Supapornpong Surapornpaiboon",
    storytellerBio:
      "Supapornpong Surapornpaiboon reads this LIDA Stories account, written by Aranya, in a Thai translation by Pimusa Butrdee.",
    community: "Thailand and Norway",
    place: "Norway",
    country: "Norway",
    region: "Europe",
    coordinates: [10.75, 59.91],
    language: { code: "th", name: "Thai", endonym: "ภาษาไทย" },
    subtitleLanguages: [L.en],
    duration: 212,
    description:
      "In Bangkok there was factory work. In Norway there is so little money of one’s own that the lunch money from a husband gets saved instead. Classmates have an idea about where to find work. So does the husband.",
    storyContext: [
      "In Bangkok there was factory work. In Norway there is so little money of one’s own that the lunch money from a husband gets saved instead. Classmates have an idea about where to find work. So does the husband.",
      "An hour on the road, a garage and a dog to walk. A woman looks back at the life imagined before the marriage. Supapornpong Surapornpaiboon reads Aranya’s story in Thai.",
      C18_NOTE,
    ],
    themes: ["Migration", "Marriage", "Money", "Work", "Independence"],
    storyType: ["Migration Story", "Reading"],
    transcript: THE_MONEY_FOR_LUNCH,
    source: {
      credit: "มีสามีแก่ (An old man as a husband), written by Aranya, LIDA Stories. Thai translation by Pimusa Butrdee, read by Supapornpong Surapornpaiboon. English parallel edition The original illustrations by Sunniva Høiby-Øiset are not used. Audio LORE joined the recordings for pages 2–8, omitted the spoken title, trimmed pauses and adapted the parallel text for English subtitles",
      publication: {
        title: "LIDA Stories",
        url: "https://lidastories.net/uk/stories/th/0030/",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-money-for-lunch",
      "An illustration from The Money for Lunch",
      "A scene from the film The Money for Lunch",
    ),
  },
  {
    ...PD_OPEN,
    id: "lore-0379",
    slug: "if-it-wasnt-for-the-rain",
    title: "If It Wasn’t for the Rain",
    storyteller: "Vincent Santiago",
    storytellerBio:
      "Vincent Santiago, a U.S. Marine sergeant major with family in Guam, was interviewed in Okinawa in 2016. The interview was published by DVIDS.",
    community: "Guam",
    place: "Guam",
    country: "Guam",
    region: "Oceania",
    coordinates: [144.79, 13.44],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 218,
    description:
      "Rain is pounding on the church in Guam. Four or five pews are filled with the family of Ana Quinene Cruz. Uncle Joe stands up to speak, reaching back to a childhood day with a mother towelling a small child’s hair dry.",
    storyContext: [
      "Rain is pounding on the church in Guam. Four or five pews are filled with the family of Ana Quinene Cruz. Uncle Joe stands up to speak, reaching back to a childhood day with a mother towelling a small child’s hair dry.",
      "In Okinawa in 2016, Vincent Santiago passed on what was said in that church. The story travels from a boy called indoors to the Japanese occupation of Guam, and back again to the faces in the pews.",
      C20_MIX_NOTE,
      C23_DVIDS_NOTE,
    ],
    themes: ["War", "Family", "Grief", "Mothers", "Memory"],
    storyType: ["Personal Account", "Family Memory"],
    transcript: IF_IT_WASNT_FOR_THE_RAIN,
    source: {
      credit: "Vincent Santiago. Video by Cpl. Nathaniel Cray, III Marine Expeditionary Force, via DVIDS, 16 September 2016, VIRIN 160919-M-XX123-945. Selected interview passages in order with adjusted audio and lightly condensed English captions. The appearance of U.S. Department of Defense (DoD) visual information does not imply or constitute DoD endorsement.\nThe appearance of U.S. Department of War (DoW) visual information does not imply or constitute DoW endorsement",
      publication: {
        title: "DVIDS · Sgt. Maj. Vincent Santiago Interview · 483837",
        url: "https://www.dvidshub.net/video/483837/sgt-maj-vincent-santiago-interview",
      },
      license: PUBLIC_DOMAIN,
      changes: "Adapted by LORE: sound levelled, English captions edited, titles, and illustrated scenes (not documentary images) between passages of the original video. Original voices retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "if-it-wasnt-for-the-rain",
      "An illustration from If It Wasn’t for the Rain",
      "A scene from the film If It Wasn’t for the Rain",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0380",
    slug: "the-black-stone-of-azraq",
    title: "The Black Stone of Azraq",
    storyteller: "Jad Al Younis",
    storytellerBio:
      "Jad Al Younis lives in Al Azraq Al Shamali, Jordan, and was filmed in 2024 telling how Druze families came to Azraq. The video is in the public domain on Wikimedia Commons.",
    community: "Al Azraq Al Shamali, Jordan",
    place: "Al Azraq Al Shamali",
    country: "Jordan",
    region: "Asia",
    coordinates: [36.82, 31.88],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 105,
    description:
      "For Jad Al Younis, the black stone around Azraq once meant safety. You had to know the way through it. In the 1920s, Jad’s grandmother was told to leave Syria at night and cross the desert.",
    storyContext: [
      "For Jad Al Younis, the black stone around Azraq once meant safety. You had to know the way through it. In the 1920s, Jad’s grandmother was told to leave Syria at night and cross the desert.",
      "The grandmother was looking for the people who could say what had become of the grandmother’s husband. The story of how Druze families came to Azraq comes down to one short sentence about Jad’s great-grandfather.",
      C20_MIX_NOTE,
    ],
    themes: ["Migration", "Deserts", "Grandmothers", "Safety", "Family"],
    storyType: ["Personal Account", "Family History"],
    transcript: THE_BLACK_STONE_OF_AZRAQ,
    source: {
      credit: "Jad Al Younis, interviewed in Al Azraq Al Shamali, Jordan. Jad 2ii, Iainsimpsonstewart, 14 February 2024, Wikimedia Commons. Original video dedicated to the public domain under CC0 1.0. Opening passage excerpted, wind rumble reduced and English captions transcribed and lightly condensed by LORE. Illustrations interpret the family account",
      publication: {
        title: "Jad 2ii · The story of how the Druze came to Azraq",
        url: "https://commons.wikimedia.org/wiki/File:Jad_2ii.webm",
      },
      license: CC0,
      changes: "Adapted by LORE: sound levelled, English captions edited, titles, and illustrated scenes (not documentary images) between passages of the original video. Original voices retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-black-stone-of-azraq",
      "An illustration from The Black Stone of Azraq",
      "A scene from the film The Black Stone of Azraq",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0381",
    slug: "the-water-chose-lupita",
    title: "The Water Chose Lupita",
    storyteller: "Moisés Bautista",
    storytellerBio:
      "Moisés Bautista reads this P’urhepecha story by Alicia Mateo Manzo in a Huasteca Nahuatl translation for Witsi, a library of openly licensed stories in Mexican languages.",
    community: "Santa Cruz Tanaco, Michoacán, Mexico",
    place: "Santa Cruz Tanaco, Michoacán",
    country: "Mexico",
    region: "North America",
    coordinates: [-101.93, 19.68],
    language: { code: "nhe", name: "Huasteca Nahuatl", endonym: "Nawatl" },
    subtitleLanguages: [L.en],
    duration: 213,
    description:
      "In Santa Cruz Tanaco the young women decorate wild honeycombs with bread, flowers and fruit. The orchestra plays all night. At sunrise everyone comes with bowls and buckets. Each person who goes home drenched has helped remember a girl named Lupita.",
    storyContext: [
      "In Santa Cruz Tanaco the young women decorate wild honeycombs with bread, flowers and fruit. The orchestra plays all night. At sunrise everyone comes with bowls and buckets. Each person who goes home drenched has helped remember a girl named Lupita.",
      "Why does a whole town have water? Alicia Mateo Manzo shares a story from the P’urhepecha oral tradition. Moisés Bautista reads it in Huasteca Nahuatl.",
      C18_NOTE,
    ],
    themes: ["Water", "Festivals", "Springs", "Community", "Remembrance"],
    storyType: ["Festival Legend", "Reading"],
    transcript: THE_WATER_CHOSE_LUPITA,
    source: {
      credit: "Lupita Cachacha, Witsi, 2024. Written by Alicia Mateo Manzo from the P’urhepecha oral tradition. Huasteca Nahuatl translation by Moisés Bautista Cruz, reading credited to Moisés Bautista. English captions from the parallel Spanish text by Alicia Mateo Manzo, LORE omitted the title, adjusted the audio and translated the Spanish for subtitles. Recording Original illustrations by Ana Paula Barajas Pérez are not used",
      publication: {
        title: "Witsi",
        url: "https://witsi.net/stories/nhe/0013/",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-water-chose-lupita",
      "An illustration from The Water Chose Lupita",
      "A scene from the film The Water Chose Lupita",
    ),
  },
  {
    ...RESEARCH_OPEN,
    id: "lore-0382",
    slug: "the-horse-knew-where-to-stop",
    title: "The Horse Knew Where to Stop",
    storyteller: "Reg Bridewell",
    storytellerBio:
      "Reg Bridewell grew up in the family bakery in Palmerston North and spoke to Stuart Birks in 2019 for Manawatū Conversations, held by Manawatū Heritage.",
    community: "Palmerston North, Aotearoa New Zealand",
    place: "Palmerston North",
    country: "New Zealand",
    region: "Oceania",
    coordinates: [175.61, -40.35],
    language: L.en,
    subtitleLanguages: [L.en],
    duration: 172,
    description:
      "In wartime Palmerston North, the clock at Bridewell’s Bakery ran on rising dough. In a cold spell it took longer. Reg Bridewell remembers Dad getting a few hours’ sleep between mixing the dough and baking the bread.",
    storyContext: [
      "In wartime Palmerston North, the clock at Bridewell’s Bakery ran on rising dough. In a cold spell it took longer. Reg Bridewell remembers Dad getting a few hours’ sleep between mixing the dough and baking the bread.",
      "The family had four covered carts, each stacked with loaves. Halfway through a conversation about rationing, Reg remembers a question meant for Stuart. Has Stuart heard about the horses?",
      C18_NOTE,
    ],
    themes: ["Bread", "Horses", "War", "Family", "Work"],
    storyType: ["Personal Account", "Working Life"],
    transcript: THE_HORSE_KNEW_WHERE_TO_STOP,
    source: {
      credit: "Reg Bridewell interviewed by Stuart Birks, “Reg Bridewell on Bridewell’s Bakery,” Manawatū Conversations, Manawatū People’s Radio, broadcast 8 January 2019. Manawatū Heritage, Ian Matheson City Archives, Palmerston North. Two excerpts, levelled and captioned in English",
      publication: {
        title: "Manawatū Heritage · Reg Bridewell on Bridewell’s Bakery · COMM1550128565",
        url: "https://manawatuheritage.pncc.govt.nz/item/0d2807a4-c200-43b9-a669-10b1fea2adbe",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-horse-knew-where-to-stop",
      "An illustration from The Horse Knew Where to Stop",
      "A scene from the film The Horse Knew Where to Stop",
    ),
  },
  {
    ...MULTI_CAST,
    id: "lore-0383",
    slug: "tea-before-the-boat-home",
    title: "Tea Before the Boat Home",
    storyteller: "Archive speaker UR01",
    storytellerBio:
      "A speaker of Uruangnirin from Kiaba and Tarak, Karas Islands, Indonesia, recorded in 2022. The archive identifies the storyteller only by the code UR01.",
    community: "Kiaba and Tarak, Karas Islands, Indonesia",
    place: "Kiaba and Tarak, Karas Islands",
    country: "Indonesia",
    region: "Asia",
    coordinates: [132.3, -3.5],
    language: L.urn,
    subtitleLanguages: [L.en],
    duration: 227,
    description:
      "A boat leaves Kiaba at eight. In Tarak, the family has made tea especially for the visitors. It’s the first of several cups that mark the hours of Maulud, the Prophet’s birthday.",
    storyContext: [
      "A boat leaves Kiaba at eight. In Tarak, the family has made tea especially for the visitors. It’s the first of several cups that mark the hours of Maulud, the Prophet’s birthday.",
      "In Kiaba on 9 October 2022, a visitor to Tarak looks back on the day before. The women arrive one after another. Everyone stands to recite, and the women give their alms first.",
      C18_NOTE,
    ],
    themes: ["Festivals", "Tea", "Faith", "Boats", "Community"],
    storyType: ["Personal Account", "Festival"],
    transcript: TEA_BEFORE_THE_BOAT_HOME,
    source: {
      credit: "UR01, recorded 2022. Eline Visser (2025), Multi-CAST Uruangnirin. Recording and language documentation by Eline Visser. In Geoffrey Haig and Stefan Schnell (eds.), Multi-CAST, University of Bamberg. Aligned English text from version 2608, LORE edited mc_uruangnirin_maulud.mp3, source seconds 12.439–44.465, 46.130–68.852, 98.951–195.370, 210.225–231.391, 233.487–262.044, and adapted the English for subtitles",
      publication: {
        title: "Multi-CAST Uruangnirin · University of Bamberg",
        url: "https://doi.org/10.48564/unibafd-jyv7d-5hk35",
      },
      license: BY_4,
      changes: "Adapted by LORE: an excerpt or complete telling, English captions edited for reading, titles, and illustration and animation (not documentary images). Original voice retained; no music added.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "tea-before-the-boat-home",
      "An illustration from Tea Before the Boat Home",
      "A scene from the film Tea Before the Boat Home",
    ),
  },
  {
    ...SA_OPEN,
    id: "lore-0384",
    slug: "the-children-slept-in-the-middle",
    title: "The Children Slept in the Middle",
    storyteller: "Gyani Maiya Sen-Kusunda",
    storytellerBio:
      "Gyani Maiya Sen-Kusunda, one of the last speakers of Kusunda, spoke with Uday Raj Aaley in 2018 for the OpenSpeaks Gejmehac Gipan project, recorded by Subhashish Panigrahi.",
    community: "Kulmor, Dang district, Nepal",
    place: "Kulmor, Dang district",
    country: "Nepal",
    region: "Asia",
    coordinates: [82.3, 28.1],
    language: { code: "kgg", name: "Kusunda" },
    subtitleLanguages: [L.en],
    duration: 215,
    description:
      "In Kusunda, Gyani Maiya Sen-Kusunda tells Uday Raj Aaley how the family made a home in the forest. The men hunted. Women went to the village for food. When the food ran out, they moved and put up a roof somewhere else.",
    storyContext: [
      "In Kusunda, Gyani Maiya Sen-Kusunda tells Uday Raj Aaley how the family made a home in the forest. The men hunted. Women went to the village for food. When the food ran out, they moved and put up a roof somewhere else.",
      "Remembering the long winter nights, Gyani Maiya and Uday try out the words for warming yourself by a fire. Laughter. Then comes the answer to where the children slept.",
      C20_MIX_NOTE,
    ],
    themes: ["Forests", "Hunting", "Hunger", "Family", "Fire"],
    storyType: ["Personal Account", "Life Story"],
    transcript: THE_CHILDREN_SLEPT_IN_THE_MIDDLE,
    source: {
      credit: "Gyani Maiya Sen-Kusunda in conversation with Uday Raj Aaley. Nomadic Life, OpenSpeaks, Gejmehac Gipan project, 11341/0000-0000-0000-A235. Recorded in 2018 by Subhashish Panigrahi for Gyani Maiya. Directed and edited by Subhashish Panigrahi. Kusunda and Nepali subtitles by Uday Raj Aaley and English translation by Subhashish Panigrahi. Excerpted, sound filtered, English captions condensed and retimed, and illustrated by LORE. Original and adaptation under CC BY-SA 4.0,",
      publication: {
        title: "OpenSpeaks · Gejmehac Gipan · Nomadic Life",
        url: "https://commons.wikimedia.org/wiki/File:OpenSpeaks-Kgg-Gejmehac_Gipan-Gyani_Maiya_Sen_Kusunda-Nomadic_Life.webm",
      },
      license: BY_SA_4,
      changes: "Adapted by LORE: sound levelled, English captions edited, titles, and illustrated scenes (not documentary images) between passages of the original video. Original voices retained; no music added. The adapted film is shared under the same licence.",
    },
    publicationDate: "2027-01-02",
    ...images(
      "the-children-slept-in-the-middle",
      "An illustration from The Children Slept in the Middle",
      "A scene from the film The Children Slept in the Middle",
    ),
  },
];
