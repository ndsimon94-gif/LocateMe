/**
 * Writes every story's English lines, with their timings, as JSON for
 * narrate.py. Run from lore/: npx tsx scripts/narration/export-transcripts.ts > /tmp/stories.json
 */
import { STORIES } from "../../src/data/stories";
import { HIDDEN } from "../../src/data/curation";

const out = STORIES.filter((s) => !(s.slug in HIDDEN) && s.language.code !== "en" && s.video.audio && s.transcript.length).map((s) => ({
  slug: s.slug,
  title: s.title,
  language: s.language.code,
  languageName: s.language.name,
  storyteller: s.storyteller,
  storytellerRole: s.storytellerRole,
  description: s.description,
  segments: s.transcript.map(({ start, end, english }) => ({ start, end, english })),
}));
process.stdout.write(JSON.stringify(out, null, 1));
