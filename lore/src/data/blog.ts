/**
 * The LORE Journal: long-form articles at /blog.
 *
 * Authors: the articles are written by LORE and published under pen names
 * (see AUTHORS). The site says so on the journal and on every article. A pen
 * name has no bio, photo or invented background. To credit a real
 * collaborator, change `name` in AUTHORS (and drop `penName`) once that person
 * has agreed to put their name on the article.
 *
 * Text: each block is a paragraph, heading, quotation or list. Inside text,
 * [words](/stories/slug) makes a link and _words_ makes italics. Every fact
 * and quotation is traced to an entry in `sources`, or to a story page on this
 * site. Nobody is quoted who did not say the words, and no article describes
 * an experience its author did not have.
 *
 * Images: licensed stock photographs from Pexels, under the Pexels License
 * (free for commercial and nonprofit use, no attribution required:
 * https://www.pexels.com/license/). Photographers are credited on each article
 * anyway. The people pictured are not LORE storytellers and do not endorse LORE.
 */

export interface BlogAuthor {
  name: string;
  /** True while the name is a pen name for LORE's own writers. */
  penName?: boolean;
}

export const AUTHORS = {
  ellison: { name: "Mara Ellison", penName: true },
  avery: { name: "Jonah Avery", penName: true },
  calder: { name: "Iris Calder", penName: true },
  hale: { name: "Samuel Hale", penName: true },
  brook: { name: "Nadia Brook", penName: true },
} satisfies Record<string, BlogAuthor>;

export type AuthorKey = keyof typeof AUTHORS;

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string; cite: string }
  | { type: "list"; items: string[]; ordered?: boolean };

export interface BlogPost {
  slug: string;
  title: string;
  /** One or two sentences under the title, also used as the page description. */
  dek: string;
  author: AuthorKey;
  /** ISO date. */
  date: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    position?: string;
    /** The photograph shows people, so the caption says they are not LORE storytellers. */
    showsPeople?: boolean;
    credit: { photographer: string; url: string };
  };
  body: BlogBlock[];
  /** Stories on the site the article talks about, shown as cards at the end. */
  stories: string[];
  sources: { label: string; url?: string }[];
  keywords: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  /* ───────────────────────── 1 ───────────────────────── */
  {
    slug: "when-an-elder-dies-a-library-burns",
    title: "When an Elder Dies, a Library Burns. Or Does It?",
    dek: "The most famous sentence about oral tradition has itself been passed from mouth to mouth, and changed along the way. That is exactly the point.",
    author: "ellison",
    date: "2026-12-27",
    image: {
      src: "/blog/when-an-elder-dies.jpg",
      alt: "A large bonfire burning at night, throwing sparks into the dark.",
      width: 1600,
      height: 901,
      position: "50% 60%",
      credit: { photographer: "Jens Mahnke", url: "https://www.pexels.com/photo/776113/" },
    },
    body: [
      {
        type: "p",
        text: "There is a sentence you will meet sooner or later if you spend any time around people who care about oral tradition. In Africa, it goes, when an old person dies, a library burns. It is printed on posters, opens conference talks, and turns up in fundraising letters. It is usually credited to Amadou Hampâté Bâ, the Malian writer and ethnologist born in Bandiagara around 1900, who spent much of his life recording the oral knowledge of West Africa and who served on UNESCO’s Executive Board in the 1960s.",
      },
      {
        type: "p",
        text: "Here is the interesting thing. When Bâ addressed UNESCO’s General Conference in 1960, the published accounts of that speech give a plainer image: he said he regarded the death of each of these traditional knowledge-keepers as the burning of an untapped cultural store. The famous version, with its library, seems to have settled into shape a little later, and today it circulates in a dozen wordings. An old man, an elder, a wise person; a library, a whole library, a library burning to the ground.",
      },
      {
        type: "p",
        text: "In other words, the most quoted sentence about oral tradition has behaved exactly like oral tradition. Its core has held steady for more than sixty years. Its surface has been reshaped by every person who carried it, to fit the room they were speaking in. Nobody would say the proverb has been lost because its words drifted. It has been kept alive _because_ people kept saying it.",
      },
      { type: "h2", text: "A different kind of archive" },
      {
        type: "p",
        text: "The library comparison was meant as a compliment, and a necessary one. For a long time, institutions treated stories without a written source as charming but unreliable, a lesser cousin of “real” history. Bâ’s point was that an elder holds knowledge as dense and as specific as any book collection: genealogies, land boundaries, laws, medicine, songs, the reasons things are done the way they are done.",
      },
      {
        type: "p",
        text: "International law has slowly caught up. UNESCO’s 2003 Convention for the Safeguarding of the Intangible Cultural Heritage names “oral traditions and expressions, including language as a vehicle of the intangible cultural heritage” as the first of the domains it protects, ahead of performing arts, rituals, craftsmanship and knowledge of nature.",
      },
      {
        type: "p",
        text: "But the metaphor has limits, and it is worth being honest about them. A library is a building full of fixed objects. You can walk in, take a book from the shelf, and read it without anyone knowing. An elder is not like that at all. An elder decides what to tell, to whom, and when. The same story told to a grandchild at bedtime and to a visiting researcher with a recorder may not be the same story, and that is not a flaw in the archive. It is how the archive works.",
      },
      { type: "h2", text: "What a told story carries that a book cannot" },
      {
        type: "p",
        text: "Listen to a few of the recordings in LORE’s archive and you start to hear the things a library card would miss.",
      },
      {
        type: "p",
        text: "In [Kurunmi, the Warlord Who Would Not Bend](/stories/kurunmi-the-warlord-who-would-not-bend), a local chief of Ìjàyè in Nigeria tells the nineteenth-century fall of the town not as distant history but as family history: how Kurunmi’s descendants changed their names to survive, and why so many people still call Ìjàyè home. A textbook might give you the dates of the war. It would not give you the names people quietly stopped using.",
      },
      {
        type: "p",
        text: "In [Yeyemoolu, the Queen Who Became a Well](/stories/yeyemoolu-the-queen-who-became-a-well), the storyteller plays out the voices of the legend and then steps outside it, to explain that the well is still in the palace at Ile-Ife and that people draw water from it to pray. The story is not only about the past. It is an instruction for how to stand in a particular place today.",
      },
      {
        type: "p",
        text: "In [The Widow Who Could Not Say His Name](/stories/the-widow-who-could-not-say-his-name), from Odisha in India, a widow forbidden by custom to speak her husband’s name tells a magistrate a riddle instead: four multiplied by fourteen, and four more. The answer is sixty, and her husband’s name, Sathia, means sixty. The story carries a custom, a language, a piece of arithmetic and a quiet act of courage, all in one breath. Translate it into English and the joke has to be explained.",
      },
      {
        type: "p",
        text: "And in [The Hare Who Took Off His Skin](/stories/the-hare-who-took-off-his-skin), recorded in northern Zambia in 1989, the village headman Henry Chakobe opens the trickster tale with a proverb, and calls the tale a _mulumbe_, the Bemba word for a told story. The frame matters. It tells the listeners what kind of thing they are about to hear and how to listen to it.",
      },
      { type: "h2", text: "Not burning, but not being asked" },
      {
        type: "p",
        text: "The image of fire suggests sudden, total loss. The truth is usually slower and quieter. Stories rarely vanish in one night. They thin out. Grandchildren move to the city, or speak another language at school. Nobody asks for the long version anymore. The teller begins to assume nobody wants it, and the parts that were only ever told on request stop being told.",
      },
      {
        type: "p",
        text: "That is why the library metaphor, for all its power, can leave us feeling helpless. You cannot put out a fire that has already happened. But you can ask a question. Most of what is lost is lost not because an elder died, but because nobody sat down beforehand and said: tell me again, the long way, the way your grandmother told it.",
      },
      {
        type: "p",
        text: "Recording helps, and LORE exists partly to give recordings a good home. But a recording is not the same thing as a living tradition, any more than a pressed flower is a garden. The best recordings are the ones made inside a relationship: by a grandchild, a neighbor, a community member who will go on hearing the story after the camera is put away. Bâ’s library does not burn when the elder dies. It burns, a little at a time, every evening the story is not told.",
      },
      {
        type: "p",
        text: "So the next time you see the proverb on a poster, in whatever wording it has reached you, notice that it reached you at all. Then go and ask someone for a story. If you would like help recording it, LORE has written a practical guide to [recording a grandparent’s stories](/blog/how-to-record-a-grandparents-stories), and if the story is one its teller would like to share, you can [bring it to LORE](/share).",
      },
    ],
    stories: [
      "kurunmi-the-warlord-who-would-not-bend",
      "yeyemoolu-the-queen-who-became-a-well",
      "the-widow-who-could-not-say-his-name",
      "the-hare-who-took-off-his-skin",
    ],
    sources: [
      {
        label: "“Amadou Hampâté Bâ”, Wikipedia: on his 1960 address to UNESCO’s General Conference and the later “library” wording",
        url: "https://en.wikipedia.org/wiki/Amadou_Hamp%C3%A2t%C3%A9_B%C3%A2",
      },
      {
        label: "UNESCO, Convention for the Safeguarding of the Intangible Cultural Heritage (2003), Article 2",
        url: "https://ich.unesco.org/en/convention",
      },
      {
        label: "Robert Cancel, Storytelling in Northern Zambia: Theory, Method, Practice and Other Necessary Fictions (Open Book Publishers, 2013)",
        url: "https://www.openbookpublishers.com/product/137",
      },
    ],
    keywords: ["oral tradition", "Amadou Hampâté Bâ", "when an elder dies a library burns", "intangible cultural heritage", "storytelling"],
  },

  /* ───────────────────────── 2 ───────────────────────── */
  {
    slug: "what-goes-quiet-when-a-language-does",
    title: "What Goes Quiet When a Language Does",
    dek: "Nearly half the world’s languages are endangered. The numbers are real, but what disappears is never a number. It is jokes, riddles, kinship and the sound of home.",
    author: "avery",
    date: "2026-12-27",
    image: {
      src: "/blog/when-a-language-goes-quiet.jpg",
      showsPeople: true,
      alt: "Close-up of an elderly person’s weathered hands holding a few nuts, outdoors.",
      width: 1600,
      height: 1067,
      position: "50% 45%",
      credit: { photographer: "Alex Aparicio", url: "https://www.pexels.com/photo/17043023/" },
    },
    body: [
      {
        type: "p",
        text: "Start with the figures, because they are startling and because they are easy to forget. Ethnologue, the reference catalogue of the world’s languages, counts 7,170 living languages in its 2026 edition. Of those, it classifies 3,226, about 45 percent, as endangered. More than a thousand are in its most serious category, languages whose only active users are of the grandparent generation or older.",
      },
      {
        type: "p",
        text: "The United Nations took these numbers seriously enough to declare 2022 to 2032 the International Decade of Indigenous Languages, by a General Assembly resolution adopted in December 2019, with UNESCO leading the work. Governments have set targets of their own. Wales’s _Cymraeg 2050_ strategy, launched in 2017, aims for a million Welsh speakers by the middle of the century, and to double the share of people who use Welsh every day.",
      },
      {
        type: "p",
        text: "Statistics like these are necessary. They move budgets and policies. But a percentage cannot tell you what a language actually holds, and so it cannot tell you what is lost when one goes quiet. For that, you have to listen to people speaking.",
      },
      { type: "h2", text: "Humor that does not survive translation" },
      {
        type: "p",
        text: "In [The Humor of a Mother Tongue](/stories/the-humor-of-a-mother-tongue), Ying Li explains how the Chinese of Henan differs from standard Mandarin. “Zhong” means okay. A snake is a “chang chong”, a long worm. An elementary school maths teacher compared slow pupils to a turtle in a pot: the longer you stay, the worse it gets. You can translate the words, and we have. But the delight in Ying Li’s voice comes from somewhere a translation does not reach: the pleasure of a way of speaking that belongs to a particular place and a particular childhood.",
      },
      {
        type: "p",
        text: "Humor is often the first thing to go and the last thing anyone thinks to record. Dictionaries capture words. Grammars capture rules. Jokes, teasing, wordplay and the precise timing of a funny story live only in conversation, and a language that has stopped being spoken at the dinner table loses them first.",
      },
      { type: "h2", text: "A map of who belongs to whom" },
      {
        type: "p",
        text: "In [A Small World in Yiddish](/stories/a-small-world-in-yiddish), Suri describes life in Williamsburg, Brooklyn, where speaking rich Satmar Yiddish lets strangers work out who your family is within minutes. A shopkeeper turns out to have been at camp with Suri’s father forty-five years earlier. A teenage boy announces that they are cousins. A baker on Second Avenue turns out to be family and calls before every holiday.",
      },
      {
        type: "p",
        text: "What Suri is describing is a language working as a map: of relations, of history, of who can be trusted and who owes whom a phone call before Passover. Languages hold these maps everywhere. Kinship terms, forms of address, the words you may not say in front of certain relatives. When a language is replaced by a national or global one, the new language can name the same people, but the map is redrawn, and often flattened.",
      },
      { type: "h2", text: "The sound of home" },
      {
        type: "p",
        text: "In [The Taste of Home](/stories/the-taste-of-home), María, who left Paraguay for Argentina in search of a better life, speaks in Guarani about what is missed most: family, language, a mother’s sopa and chipa, fresh milk. Spanish is hard, and Guarani is kept for the relatives who visit. The language here is not a heritage object. It is the voice in which María misses things.",
      },
      {
        type: "p",
        text: "Many people who move away keep their first language in exactly this way, for family, for feeling, for the things too close to say in the language of work. It is one reason why language loss so often happens not over centuries but in a single generation: parents who speak a language with each other, and not with their children, because they want their children to get on.",
      },
      { type: "h2", text: "Riddles only one language can tell" },
      {
        type: "p",
        text: "Some stories simply cannot exist in another language. In [The Widow Who Could Not Say His Name](/stories/the-widow-who-could-not-say-his-name), from Odisha, a widow names her dead husband to a magistrate through a riddle whose answer, sixty, is also the meaning of his name. The plot depends on Odia. Translate it and you get a story that has to stop and explain itself, which is another way of saying you get a different story.",
      },
      { type: "h2", text: "People are not giving up" },
      {
        type: "p",
        text: "It would be wrong to tell this only as a story of decline, because the people in these recordings do not.",
      },
      {
        type: "p",
        text: "In [A Language Is a People](/stories/a-language-is-a-people), Ismail, from the village of Chirag in Dagestan, remembers his grandfather the blacksmith, who drowned crossing a river, and his grandmother, who raised four children through hunger. Then he ends with a plea: keep speaking the language. His family history and his language are, for him, the same subject.",
      },
      {
        type: "p",
        text: "In [Finding My Welsh Again](/stories/finding-my-welsh-again), Sandra Wyn grew up hearing Welsh but not speaking it. Sandra remembers learning poems for the Urdd Eisteddfod in the sixties, then years of working in England and Scotland, then coming home and going to night classes as an adult, to help the language last. Revival is not abstract. It is an adult learner with a notebook on a weekday evening.",
      },
      {
        type: "p",
        text: "And in [So That Our Script May Live](/stories/so-that-our-script-may-live), two Vai speakers from Liberia hold up a book printed entirely in the Vai script, one of the writing systems created in West Africa itself, and ask their government and the wider world to help keep it in use. They remember schools that once taught it. Their request is specific and practical: help us so that this book does not die.",
      },
      { type: "h2", text: "What listening can do" },
      {
        type: "p",
        text: "No website saves a language. Languages are kept alive by being spoken, by children hearing them at home and using them with friends, by communities deciding they matter, and by governments that fund schools, broadcasts and teachers. What an archive like LORE can do is smaller but still useful. It can keep a good copy of a voice. It can put a recording back in the hands of the family and community it came from. And it can let people far away hear that a language they have never encountered is full of jokes, grief, recipes and plans.",
      },
      {
        type: "p",
        text: "Every story on LORE is presented in the language it was told in, with translation alongside, never instead. That is a principle, but it is also a practical choice. A translation can tell you what was said. Only the original can tell you how it sounded to the people it was said for. If you know someone whose language is carrying stories nobody else can tell, [LORE would like to hear from you](/share).",
      },
    ],
    stories: [
      "the-humor-of-a-mother-tongue",
      "a-small-world-in-yiddish",
      "the-taste-of-home",
      "a-language-is-a-people",
      "finding-my-welsh-again",
      "so-that-our-script-may-live",
    ],
    sources: [
      { label: "Ethnologue, “How many languages are endangered?” (29th edition, 2026)", url: "https://www.ethnologue.com/insights/how-many-languages-endangered/" },
      {
        label: "United Nations General Assembly resolution 74/135 (2019), proclaiming the International Decade of Indigenous Languages 2022–2032",
        url: "https://unpfii.desa.un.org/recommendations/area-of-work/international%20decade%20of%20indigenous%20languages%20%282022-2032%29",
      },
      { label: "Welsh Government, Cymraeg 2050: A million Welsh speakers (2017), and its annual reports", url: "https://www.gov.wales/cymraeg-2050-annual-reports" },
    ],
    keywords: ["endangered languages", "language loss", "language revitalization", "International Decade of Indigenous Languages", "mother tongue"],
  },

  /* ───────────────────────── 3 ───────────────────────── */
  {
    slug: "why-every-culture-needs-a-trickster",
    title: "Why Every Culture Needs a Trickster",
    dek: "Spider, hare, mouse, crow: the world’s storytellers keep inventing the same troublemaker. He is greedy, clever and usually caught, and he may be the best teacher a story ever had.",
    author: "calder",
    date: "2026-12-27",
    image: {
      src: "/blog/why-every-culture-has-a-trickster.jpg",
      alt: "A spider’s web strung with dew between the dried seed heads of a wild plant on a misty morning.",
      width: 1600,
      height: 1067,
      position: "50% 40%",
      credit: { photographer: "NastyaSensei", url: "https://www.pexels.com/photo/593988/" },
    },
    body: [
      {
        type: "p",
        text: "Once, the stories of the Akan people say, all the stories in the world belonged to Nyame, the god of the sky. Anansi the spider climbed up to ask what they would cost. Nyame named a price that should have been impossible: bring me creatures no one can catch, the python, the leopard, the hornets. Anansi, who was small and had no strength worth mentioning, went home and thought. One by one, by flattery and trickery, he brought them in. And so the stories came down from the sky, and in Akan they are still called _anansesɛm_, spider stories, whoever happens to be in them.",
      },
      {
        type: "p",
        text: "It is worth pausing on that. A whole culture’s word for stories is named after a cheat.",
      },
      { type: "h2", text: "The same troublemaker, everywhere" },
      {
        type: "p",
        text: "Anansi is not alone. In much of southern and central Africa the trickster is a hare; in the Bemba stories of northern Zambia he is Kalulu. Across the Atlantic, carried by enslaved Africans and their descendants, Anansi is still told in the Caribbean and the American South, where he is sometimes called Aunt Nancy, and the hare stories grew into the Br’er Rabbit tales. In many Indigenous traditions of North America the part is played by Coyote or Raven. Europe has its foxes, its Reynard and its Till Eulenspiegel.",
      },
      {
        type: "p",
        text: "These characters did not all come from one source. They seem to be something human storytellers invent again and again, which raises a better question than “where did the trickster come from?” The better question is: what is he for?",
      },
      { type: "h2", text: "A rehearsal for breaking the rules" },
      {
        type: "p",
        text: "Watch what happens in [The Hare Who Took Off His Skin](/stories/the-hare-who-took-off-his-skin), recorded in a Zambian village in 1989. In a time of famine, Kalulu finds a tree he cannot climb and a friend he can cheat. The trick works, and works again, and the audience enjoys it, because a hungry listener in a hungry season knows exactly why he does it. Then the friend begins to watch.",
      },
      {
        type: "p",
        text: "That is the trickster’s shape almost everywhere. He does what everyone has been tempted to do: take more than his share, lie his way out, mock the powerful. The story lets the audience enjoy the transgression safely, at a distance, through a small animal. And then, very often, the world catches up with him. The listener gets to feel both the pleasure of breaking the rule and the reason the rule exists.",
      },
      {
        type: "p",
        text: "This is a sophisticated way to teach. A list of commandments tells you what not to do. A trickster story lets you feel why you might want to, and then shows you what it costs.",
      },
      { type: "h2", text: "Wisdom cannot be kept in a pot" },
      {
        type: "p",
        text: "Sometimes the lesson lands on the trickster himself. In [Anansi and Wisdom](/stories/anansi-and-wisdom), a Ghanaian tale read in Swahili for the African Storybook Project, Nyame, the god in the sky, gives Anansi the clay pot that holds all the wisdom of the world, and Anansi, greedy as ever, decides to hide it at the top of a tall tree. The pot keeps bumping his knees as he climbs. His young son, watching from below, offers the obvious advice: tie it to your back. It works, and that is the problem. The great keeper of all wisdom has just been taught something by a child. By the end the pot has smashed on the ground, and wisdom is free for anyone to take. That, the story says, is how people learned to farm, to sew and to make iron tools. Wisdom does not belong to one person, and the smallest member of the household may have the piece you were missing.",
      },
      {
        type: "p",
        text: "It is hard not to read that as a story about stories themselves. Anansi won them from the sky by being clever, and then learned, in another telling, that cleverness hoarded is worth nothing. Stories, like wisdom, only work when they are passed on.",
      },
      { type: "h2", text: "The boaster, the borrower and the bird who keeps the score" },
      {
        type: "p",
        text: "Not every troublemaker is a trickster in the full sense. Many are simply proud, and pride gets its own kind of story.",
      },
      {
        type: "p",
        text: "In [Urujangu: The Wild Mouse](/stories/urujangu-the-wild-mouse), told in Kinyarwanda by Catherine Mukandamage of Kigali, a house mouse boasts to its wild cousin from the fields about the fine food it eats indoors, right up until they reach the house. It is the kind of story parents tell children so that the lesson arrives as a picture rather than a lecture.",
      },
      {
        type: "p",
        text: "In [Why the Crow Is Black](/stories/why-the-crow-is-black), a Jinghpaw story from Myanmar, the birds gather for the great Manau festival and lend their finest feathers to one bird, who then forgets the kindness that made him beautiful. Since that day, the story says, he calls only after dark.",
      },
      {
        type: "p",
        text: "And in [The Honeyguide’s Revenge](/stories/the-honeyguides-revenge), a Zulu tale, a honeyguide leads a hungry young man to a hive. When he refuses to share the reward, the bird remembers. It helps to know that honeyguides are real birds, and that in parts of Africa people really do follow them to wild bees’ nests and leave them a share of the comb. The folktale is not fantasy pasted over nature. It is a code of conduct for a real partnership between people and an animal, told in a form children will remember.",
      },
      { type: "h2", text: "Why we still need him" },
      {
        type: "p",
        text: "It is tempting to think of these as children’s stories, and many of them are told to children. But the trickster has always been as much for adults. He shows the powerful being made to look foolish by the weak. He asks whether the rules are fair, even as the story enforces them. He reminds a community that intelligence and goodness are not the same thing, and that cleverness without generosity ends badly.",
      },
      {
        type: "p",
        text: "Those are not lessons any culture grows out of. Perhaps that is why the spider, the hare and the crow keep turning up, in every language and every century. Some truths are easier to hear when they are told by someone who is, quite obviously, up to no good.",
      },
      {
        type: "p",
        text: "You can hear all of these stories in LORE’s archive, in the languages they were told in, and [explore many more folktales](/explore) from around the world.",
      },
    ],
    stories: [
      "anansi-and-wisdom",
      "the-hare-who-took-off-his-skin",
      "urujangu-the-wild-mouse",
      "why-the-crow-is-black",
      "the-honeyguides-revenge",
    ],
    sources: [
      {
        label: "The Story Museum, “Anansi and the Collection of Stories” (a retelling of the Akan story of how Anansi won the stories from Nyame)",
        url: "https://storymuseum.org.uk/1001-stories/anansi-and-the-collection-of-stories",
      },
      {
        label: "Robert Cancel, Storytelling in Northern Zambia (Open Book Publishers, 2013), on Kalulu the Hare in Bemba storytelling",
        url: "https://www.openbookpublishers.com/product/137",
      },
      {
        label: "Claire N. Spottiswoode, Keith S. Begg and Colleen M. Begg, “Reciprocal signaling in honeyguide-human mutualism”, Science 353 (2016): 387–389",
        url: "https://www.repository.cam.ac.uk/handle/1810/256963",
      },
      { label: "Lewis Hyde, Trickster Makes This World: Mischief, Myth, and Art (Farrar, Straus and Giroux, 1998), for further reading" },
    ],
    keywords: ["trickster tales", "Anansi", "Kalulu the hare", "African folktales", "folklore", "animal tales"],
  },

  /* ───────────────────────── 4 ───────────────────────── */
  {
    slug: "who-owns-a-story",
    title: "Who Owns a Story?",
    dek: "The law has clear answers about who owns a recording. It has far fewer about who owns the story inside it. Here is how LORE tries to hold that question honestly.",
    author: "hale",
    date: "2026-12-27",
    image: {
      src: "/blog/who-owns-a-story.jpg",
      showsPeople: true,
      alt: "An elderly person’s open, upturned hands, wearing pale bangles, held out against a dark background.",
      width: 1600,
      height: 898,
      position: "50% 50%",
      credit: { photographer: "Pranavsinh Suratia", url: "https://www.pexels.com/photo/5486872/" },
    },
    body: [
      {
        type: "p",
        text: "Imagine a grandmother tells her grandson a story she learned from her own grandmother, who learned it from hers. The grandson records it on his phone and posts it online. A filmmaker sees it, likes it, and adapts it into a short film. Who owns the story?",
      },
      {
        type: "p",
        text: "Most people’s instinct is that the family does, or perhaps the community the story comes from. The law in many countries tends to give a different answer, and the gap between those two answers is one of the most important and least discussed problems in the preservation of oral tradition.",
      },
      { type: "h2", text: "What copyright was built for" },
      {
        type: "p",
        text: "Copyright, broadly speaking, was designed to protect an individual author’s original expression once it is fixed in some form: written down, printed, recorded. It lasts for a limited time, and then the work passes into the public domain, free for anyone to use.",
      },
      {
        type: "p",
        text: "Traditional stories fit that model badly. They often have no single author. They exist in many versions at once. They are not “fixed” until somebody records them, and the person who records them may well end up holding rights in the recording that the storyteller does not. And a story that has been told for centuries can look, to a legal system, like the very definition of something old enough to be free for all.",
      },
      {
        type: "p",
        text: "Communities have pointed out this mismatch for decades. Since 2000, the World Intellectual Property Organization has hosted an Intergovernmental Committee devoted to intellectual property and genetic resources, traditional knowledge and folklore, where governments and Indigenous representatives have argued over how, or whether, the law should protect what it calls traditional cultural expressions. The discussions continue, which tells you how hard the problem is.",
      },
      { type: "h2", text: "Stewardship instead of ownership" },
      {
        type: "p",
        text: "While the law debates, many communities and archives have built their own frameworks. Two are especially useful to know.",
      },
      {
        type: "p",
        text: "The first is the CARE Principles for Indigenous Data Governance, published in 2019 through the Global Indigenous Data Alliance. CARE stands for Collective benefit, Authority to control, Responsibility and Ethics. In plain terms: data and recordings about Indigenous peoples should benefit those peoples; their right to decide how it is used should be recognised; those who hold it should be accountable for how they use it; and people’s rights and wellbeing come first at every stage. CARE was written to sit alongside the more technical FAIR principles that guide open research data, as a reminder that “open” is not automatically the same as “good”.",
      },
      {
        type: "p",
        text: "The second is Local Contexts, founded in 2010 by Jane Anderson and Kim Christen, which offers Traditional Knowledge Labels. The labels are deliberately not licences. Instead of granting legal permissions, they let a community attach its own expectations to a recording in an archive: that it should be credited in a certain way, that it belongs to a particular season, that it is meant for certain listeners only. They put the community’s voice back into the catalogue record, where it has usually been missing.",
      },
      { type: "h2", text: "When permission is the story" },
      {
        type: "p",
        text: "Sometimes a story is itself about this question. In [The Mountain’s Unseen Door](/stories/the-mountains-unseen-door), from the Arhuaco people of Colombia’s Sierra Nevada de Santa Marta, a traveler climbs a mountain simply to explore. An elder explains why sacred places must be approached with permission, and how the Mamos, the Arhuaco spiritual guides, guide visitors. The door opens with respect. It is hard to think of a better parable for archives. Being able to reach something is not the same as being welcome to it.",
      },
      {
        type: "p",
        text: "In [Prayers Before the Boats](/stories/prayers-before-the-boats), an elder of Itoman in Okinawa describes the prayers, races and rituals of Yukkanuhii, a day that belongs to the town’s fishing families. A recording like this can travel anywhere in seconds. The ritual it describes cannot, and should not. Whoever shares the recording is responsible for remembering the difference.",
      },
      { type: "h2", text: "How LORE tries to hold this" },
      {
        type: "p",
        text: "LORE does not claim to have solved any of this. What we can do is be clear about our own practice, and let people hold us to it.",
      },
      {
        type: "list",
        items: [
          "Stories are shared, not taken. LORE works with storytellers and communities who want their stories to be heard, and recording a story never means it must be made public.",
          "Every story page says how the story may be used. Some are open, some ask for attribution, and some carry guidance written or approved by the storyteller or community.",
          "Some recordings in the archive were made by researchers and published under open licences. For those, LORE shows who recorded them, where they were first published, the licence, and what LORE changed. An open licence answers the legal question. It does not end the ethical one, which is why those stories still carry context about where they come from.",
          "Consent is ongoing. Storytellers and community representatives can come back to LORE at any time about a correction, a change in permissions, or a wish for a story to be taken down.",
          "Families and communities should always be able to have good, full-quality copies of their own recordings.",
        ],
      },
      {
        type: "p",
        text: "The full list is on [our principles page](/principles). The short version is the one that opened this article. A story can be recorded, licensed, posted and adapted, but it still comes from somewhere and from someone. LORE’s job is to keep that connection visible, so that anyone who hears the story also hears where it came from, and who is still looking after it.",
      },
    ],
    stories: ["the-mountains-unseen-door", "prayers-before-the-boats", "the-heart-of-the-world"],
    sources: [
      { label: "Global Indigenous Data Alliance, CARE Principles for Indigenous Data Governance (2019)", url: "https://www.gida-global.org/care" },
      { label: "Local Contexts, Traditional Knowledge (TK) Labels", url: "https://localcontexts.org/labels/traditional-knowledge-labels/" },
      {
        label: "WIPO, Intergovernmental Committee on Intellectual Property and Genetic Resources, Traditional Knowledge and Folklore (IGC)",
        url: "https://www.wipo.int/tk/en/igc/",
      },
    ],
    keywords: ["who owns a story", "traditional knowledge", "CARE principles", "TK Labels", "oral history ethics", "cultural heritage"],
  },

  /* ───────────────────────── 5 ───────────────────────── */
  {
    slug: "how-to-record-a-grandparents-stories",
    title: "How to Record a Grandparent’s Stories",
    dek: "You do not need a studio or a degree in oral history. You need a quiet room, a phone, some good questions, and the patience to let silence do some of the work.",
    author: "brook",
    date: "2026-12-27",
    image: {
      src: "/blog/how-to-record-a-grandparents-stories.jpg",
      showsPeople: true,
      alt: "An older woman and a young woman talking over cups of tea at a table by a window.",
      width: 1600,
      height: 1067,
      position: "50% 40%",
      credit: { photographer: "cottonbro studio", url: "https://www.pexels.com/photo/5585248/" },
    },
    body: [
      {
        type: "p",
        text: "Almost everyone who loses a grandparent says some version of the same thing: I wish I had asked. I wish I had written it down. I wish I had their voice. The good news is that recording a family member’s stories is far easier than it sounds, and the equipment is probably already in your pocket. Here is a practical guide, drawn from long-standing oral history practice, including the Smithsonian’s widely used _Folklife and Oral History Interviewing Guide_.",
      },
      { type: "h2", text: "Before you press record" },
      {
        type: "p",
        text: "**Ask first, and explain why.** Tell your grandparent what you would like to do and what the recording is for: for the family, for the grandchildren, perhaps one day to share more widely. Let them say no, or not yet, or only about certain things. A conversation that starts with trust will be a better recording than one that starts with a microphone.",
      },
      {
        type: "p",
        text: "**Do a little homework.** Look through old photographs, letters or documents together beforehand, and make a short list of the people, places and events you are curious about. Objects are wonderful prompts. A wedding photograph, a tool, a recipe card or a piece of cloth can open a door that a direct question would not.",
      },
      {
        type: "p",
        text: "**Choose the right place.** Pick a quiet room with soft furnishings, away from the kitchen fan, the television, the ticking clock and the road. Sit close, at an angle rather than across a big table. Make sure your grandparent is comfortable, with water nearby, and plan for an hour at most. You can always come back.",
      },
      { type: "h2", text: "The equipment" },
      {
        type: "p",
        text: "A modern smartphone records good-quality sound. A few things make it much better:",
      },
      {
        type: "list",
        items: [
          "Put the phone in airplane mode, so that calls and notifications do not interrupt or add interference.",
          "If you can, use a small clip-on (lavalier) microphone that plugs into the phone. It costs little and makes the voice clearer than anything else you can do.",
          "If you are filming as well, prop the phone on a stand or a pile of books, horizontally, with light falling on your grandparent’s face from a window rather than from behind them.",
          "Record a thirty-second test and listen back with headphones before you begin.",
          "Check battery and storage. A long conversation can fill more space than you expect.",
        ],
      },
      { type: "h2", text: "During the conversation" },
      {
        type: "p",
        text: "**Start with a label.** At the beginning of the recording, say the date, where you are, your name and theirs, and ask them to say their full name and where and when they were born. Future listeners, including you, will be grateful.",
      },
      {
        type: "p",
        text: "**Ask open questions.** “Did you like school?” gets a yes or a no. “What was the walk to school like?” gets a story. Questions that begin with how, what was it like, tell me about, and what do you remember tend to open things up.",
      },
      {
        type: "p",
        text: "**Follow the energy.** Your list of questions is a map, not a timetable. If your grandmother lights up while talking about the neighbor who kept goats, stay with the goats. The best material often arrives by a side door.",
      },
      {
        type: "p",
        text: "**Let silence work.** After an answer, wait a few seconds before you speak. People often add the most important thing after a pause. Nod rather than saying “mm-hm” over their words, which is hard to edit out later.",
      },
      {
        type: "p",
        text: "**Let them speak in the language they think in.** If your grandparent grew up speaking another language, ask them to tell at least some stories in it, even if you will need help to translate. A story told in its own language carries rhythm, humor and meaning that a translation cannot. Translation can come later.",
      },
      {
        type: "p",
        text: "**Ask for the story, not just the facts.** “Is there a story you were told as a child that you still remember?” “What did your parents say when…?” “Tell it to me the way it was told to you.” Folktales, family legends, sayings and songs are as precious as dates and places.",
      },
      { type: "h2", text: "Questions to get you started" },
      {
        type: "list",
        items: [
          "What is the earliest thing you remember?",
          "Tell me about the house you grew up in. Walk me through it, room by room.",
          "Who told you stories when you were small? Can you tell me one of them?",
          "What did your family eat on special days, and who cooked it?",
          "What work did your parents do? What did you learn from watching them?",
          "Were there sayings or proverbs your family used? What did they mean?",
          "What changed the most in your lifetime?",
          "Is there something you know how to do that you worry nobody will know after you?",
          "What would you want your great-grandchildren to know about you?",
        ],
      },
      { type: "h2", text: "Afterwards" },
      {
        type: "p",
        text: "**Save it in more than one place, straight away.** Copy the file to a computer and to cloud storage the same day. Keep the original, full-quality file, not just a compressed version sent through a messaging app.",
      },
      {
        type: "p",
        text: "**Write down what you have.** Make a short note with the date, the people present, and a list of the topics and stories covered, with rough times. A full transcript is wonderful if you have time for it, but even a simple log makes a recording findable years later.",
      },
      {
        type: "p",
        text: "**Give a copy back.** Share the recording with the person you recorded and with the rest of the family. This is one of LORE’s own principles: the people whose voices are in a recording should always be able to have a good copy of it.",
      },
      {
        type: "p",
        text: "**Ask again before sharing more widely.** Agreeing to be recorded for the family is not the same as agreeing to be on the internet. If you would like to share a story publicly, ask, and respect the answer. Some stories belong to a family, a season or a particular audience.",
      },
      { type: "h2", text: "Imperfect is fine" },
      {
        type: "p",
        text: "Some of the most moving recordings in LORE’s archive are not polished at all. In [After Labuyu](/stories/after-labuyu), an Arta woman in the Philippines remembers a typhoon, and the interviewer’s questions and the unclear passages are left in. In [Until We Grow Old](/stories/until-we-grow-old), an Arta elder gives wedding advice at an interviewer’s request, with the pauses still marked. In [A Small World in Yiddish](/stories/a-small-world-in-yiddish) and [The Taste of Home](/stories/the-taste-of-home), people simply talk about their lives in the language that is theirs. What makes these recordings precious is not sound quality. It is that someone asked, and someone answered.",
      },
      {
        type: "p",
        text: "So do not wait for the perfect microphone or the perfect weekend. Ask this month. And if the stories you record are ones your family would like the world to hear, [LORE would be honoured to help them find a home](/share).",
      },
    ],
    stories: ["after-labuyu", "until-we-grow-old", "a-small-world-in-yiddish", "the-taste-of-home"],
    sources: [
      {
        label: "Marjorie Hunt, The Smithsonian Folklife and Oral History Interviewing Guide (Smithsonian Center for Folklife and Cultural Heritage, 2003; revised 2016)",
        url: "https://folklife.si.edu/the-smithsonian-folklife-and-oral-history-interviewing-guide/smithsonian",
      },
    ],
    keywords: ["how to record family stories", "oral history interview", "interview grandparents", "family history", "questions to ask grandparents"],
  },
];

export function getBlogPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function authorOf(post: BlogPost): BlogAuthor {
  return AUTHORS[post.author];
}

/** Words in the article, for the reading-time estimate. */
export function readingMinutes(post: BlogPost): number {
  const text = post.body
    .map((b) => (b.type === "list" ? b.items.join(" ") : b.text))
    .join(" ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  return Math.max(1, Math.round(text.split(/\s+/).length / 230));
}
