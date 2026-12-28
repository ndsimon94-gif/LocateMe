/**
 * Stories that can be heard in English, read by an AI voice.
 *
 * Each narration is made from the story's own English translation by
 * scripts/narration/narrate.py and uploaded beside the film as <slug>.en.m4a.
 * The storyteller's voice stays underneath, quieter while the English is spoken.
 * Add a slug here only once its file is uploaded.
 */
import { narrationFile } from "./stories";

/** The voice is named on the page so no one mistakes it for the storyteller. */
export const NARRATOR = "AI voice";

export const NARRATED: string[] = [];

const SET = new Set(NARRATED);

export function narrationFor(slug: string): string | undefined {
  return SET.has(slug) ? narrationFile(slug) : undefined;
}
