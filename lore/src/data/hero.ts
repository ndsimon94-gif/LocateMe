/**
 * The opening sequence on the home page.
 *
 * Photos: licensed stock photographs, not LORE storytellers, so they carry no
 * names or places. All are from Pexels, under the Pexels License (free for
 * commercial and nonprofit use, no attribution required:
 * https://www.pexels.com/license/). Photographers are credited here and on the
 * About page. Under that license, don't present these people as endorsing LORE
 * or as storytellers in the archive.
 *
 * Quotes: each is traced to the published work named in `source`. The person
 * pictured is never the author, so the author is always shown with the quote.
 * Quotes that could not be traced to an original work were left out (for
 * example the "untold story" line credited to Maya Angelou, and the
 * "nourishment, shelter and companionship" line credited to Philip Pullman).
 *
 * `focus` keeps the subject in frame when the image is cropped for a phone.
 */
import type { StoryImage } from "./types";

export interface HeroSlide {
  image: StoryImage;
  quote: string;
  author: string;
  /** The work the quote comes from, as shown under it. */
  work: string;
  credit: { photographer: string; source: string };
}

const pexels = (id: number, focus: string): StoryImage => ({ src: `/hero/${id}.jpg`, alt: "", position: focus });

export const HERO_SLIDES: HeroSlide[] = [
  {
    image: pexels(7504929, "38% 40%"),
    quote: "The universe is made of stories, not of atoms.",
    author: "Muriel Rukeyser",
    work: "The Speed of Darkness, 1968",
    credit: { photographer: "Artem Podrez", source: "https://www.pexels.com/photo/7504929/" },
  },
  {
    image: pexels(981608, "48% 35%"),
    quote: "Sometimes a person needs a story more than food to stay alive.",
    author: "Barry Lopez",
    work: "Crow and Weasel, 1990",
    credit: { photographer: "Sarmad Mughal", source: "https://www.pexels.com/photo/981608/" },
  },
  {
    image: pexels(29716433, "52% 35%"),
    quote: "The truth about stories is that that's all we are.",
    author: "Thomas King",
    work: "The Truth About Stories, 2003",
    credit: { photographer: "Caleb Ishaya", source: "https://www.pexels.com/photo/29716433/" },
  },
  {
    image: pexels(1101726, "62% 40%"),
    quote: "We tell ourselves stories in order to live.",
    author: "Joan Didion",
    work: "The White Album, 1979",
    credit: { photographer: "Juan Pablo Serrano", source: "https://www.pexels.com/photo/1101726/" },
  },
  {
    image: pexels(17044199, "50% 45%"),
    quote: "Stories matter. Many stories matter.",
    author: "Chimamanda Ngozi Adichie",
    work: "The Danger of a Single Story, 2009",
    credit: { photographer: "Jorge García", source: "https://www.pexels.com/photo/17044199/" },
  },
  {
    image: pexels(1049557, "64% 45%"),
    quote: "They aren't just entertainment. Don't be fooled. They are all we have, you see.",
    author: "Leslie Marmon Silko",
    work: "Ceremony, 1977",
    credit: { photographer: "Edward Eyer", source: "https://www.pexels.com/photo/1049557/" },
  },
];
