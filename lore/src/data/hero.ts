/**
 * The opening sequence on the home page.
 *
 * These are licensed stock photographs, not LORE storytellers, so they carry
 * no names or places: only the lines of the sequence. All are from Pexels,
 * under the Pexels License (free for commercial and nonprofit use, no
 * attribution required: https://www.pexels.com/license/). Photographers are
 * credited here and on the About page. Under that license, don't present
 * these people as endorsing LORE or as storytellers in the archive.
 *
 * `focus` keeps the face in frame when the image is cropped for a phone.
 */
import type { StoryImage } from "./types";

export interface HeroSlide {
  image: StoryImage;
  line: string;
  credit: { photographer: string; source: string };
}

const pexels = (id: number, focus: string): StoryImage => ({ src: `/hero/${id}.jpg`, alt: "", position: focus });

export const HERO_SLIDES: HeroSlide[] = [
  {
    image: pexels(2969470, "30% 35%"),
    line: "Every elder carries a library.",
    credit: { photographer: "Rahul Pandit", source: "https://www.pexels.com/photo/shallow-focus-photography-of-man-in-yellow-top-facing-sideways-2969470/" },
  },
  {
    image: pexels(26811030, "68% 25%"),
    line: "Some of it has never been written down.",
    credit: { photographer: "Precious Memories Vietnam", source: "https://www.pexels.com/photo/photo-of-an-elderly-smiling-woman-holding-grains-in-her-hand-26811030/" },
  },
  {
    image: pexels(2955792, "48% 30%"),
    line: "It was told by firelight, at kitchen tables, on the long walk home.",
    credit: { photographer: "Phúc Phạm", source: "https://www.pexels.com/photo/a-gray-haired-old-man-without-a-shirt-2955792/" },
  },
  {
    image: pexels(29716433, "52% 35%"),
    line: "Each story holds a place, a people, a way of seeing.",
    credit: { photographer: "Caleb Ishaya", source: "https://www.pexels.com/photo/portrait-of-elderly-woman-in-traditional-nigerian-attire-29716433/" },
  },
  {
    image: pexels(8172812, "84% 40%"),
    line: "When a storyteller is gone, the story can go too.",
    credit: { photographer: "Kindel Media", source: "https://www.pexels.com/photo/man-in-blue-shirt-beside-black-horse-8172812/" },
  },
  {
    image: pexels(34540, "44% 35%"),
    line: "Unless someone is listening.",
    credit: { photographer: "Pixabay", source: "https://www.pexels.com/photo/grandmother-making-faces-34540/" },
  },
  {
    image: pexels(638196, "50% 30%"),
    line: "Come and listen.",
    credit: { photographer: "Rene Terp", source: "https://www.pexels.com/photo/woman-in-red-tank-top-smiling-638196/" },
  },
];
