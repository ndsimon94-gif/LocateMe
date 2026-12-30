import { getEpisodes, PODCAST, type PodcastEpisode } from "@/data/podcast";
import { SITE } from "@/data/site";
import { absolute } from "@/lib/seo";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rfc822 = (date: string) => new Date(`${date}T12:00:00Z`).toUTCString();
/** Chapter times as written in the show notes: 08:59, or 1:02:03 past an hour. */
const hms = (seconds: number) => {
  const s = Math.floor(seconds);
  const parts = [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, "0"));
  return s >= 3600 ? parts.join(":").replace(/^0/, "") : parts.slice(1).join(":");
};

function chaptersText(e: PodcastEpisode) {
  return e.chapters.map((c) => `${hms(c.start)} ${c.title}${c.teller ? ` (${c.teller})` : ""}`).join("\n");
}

function notes(e: PodcastEpisode) {
  const page = absolute(`/podcast#episode-${e.number}`);
  const films = e.chapters
    .filter((c) => c.slug)
    .map((c) => `<li><a href="${absolute(`/stories/${c.slug}`)}">${esc(c.title)}</a>${c.teller ? `, ${esc(c.teller)}` : ""}</li>`)
    .join("");
  const credits = e.credits.map((c) => `<li>${esc(c.text)}${c.href ? ` <a href="${esc(c.href)}">${esc(c.href)}</a>` : ""}</li>`).join("");
  return [
    e.contentNote ? `<p><strong>Content note.</strong> ${esc(e.contentNote)}</p>` : "",
    `<p>${esc(e.description)}</p>`,
    `<p>Hosted by ${esc(PODCAST.host)}. ${esc(PODCAST.hostNote)} Music and production by LORE, Living Oral Record Exchange.</p>`,
    `<p>Chapters</p><pre>${esc(chaptersText(e))}</pre>`,
    films ? `<p>Watch and read along</p><ul>${films}</ul>` : "",
    e.related?.length
      ? `<p>More from LORE</p><ul>${e.related.map((r) => `<li><a href="${absolute(`/stories/${r.slug}`)}">${esc(r.title)}</a>, ${esc(r.teller)}${r.note ? `. ${esc(r.note)}` : ""}</li>`).join("")}</ul>`
      : "",
    `<p>${esc(e.prompt)} Share a story with LORE at <a href="${absolute("/share")}">${absolute("/share")}</a></p>`,
    `<p>Recording credits</p><ul>${credits}</ul>`,
    `<p><a href="${page}">${page}</a></p>`,
  ].join("");
}

function item(e: PodcastEpisode) {
  return `
    <item>
      <title>${esc(e.title)}</title>
      <itunes:title>${esc(e.title)}</itunes:title>
      <itunes:season>${e.season}</itunes:season>
      <itunes:episode>${e.number}</itunes:episode>
      <itunes:episodeType>full</itunes:episodeType>
      <guid isPermaLink="false">lore-podcast-${e.slug}</guid>
      <link>${absolute(`/podcast#episode-${e.number}`)}</link>
      <pubDate>${rfc822(e.published!)}</pubDate>
      <description><![CDATA[${notes(e)}]]></description>
      <itunes:summary>${esc(e.description)}</itunes:summary>
      <enclosure url="${esc(absolute(e.audio.src))}" length="${e.audio.bytes}" type="audio/mpeg"/>
      <itunes:duration>${Math.round(e.audio.duration)}</itunes:duration>
      <itunes:image href="${absolute(e.cover.full)}"/>
      <itunes:explicit>${e.explicit ? "true" : "false"}</itunes:explicit>
    </item>`;
}

/**
 * The podcast's RSS feed: what Apple Podcasts, Spotify and other apps read.
 * Only episodes with a `published` date are listed (see src/data/podcast.ts).
 */
export function GET() {
  const episodes = getEpisodes().filter((e) => e.published);
  const t = PODCAST.trailer;
  const trailer = t.published
    ? `
    <item>
      <title>${esc(t.title)}</title>
      <itunes:episodeType>trailer</itunes:episodeType>
      <guid isPermaLink="false">lore-podcast-trailer</guid>
      <link>${absolute("/podcast")}</link>
      <pubDate>${rfc822(t.published)}</pubDate>
      <description>${esc(t.description)}</description>
      <enclosure url="${esc(absolute(t.audio.src))}" length="${t.audio.bytes}" type="audio/mpeg"/>
      <itunes:duration>${t.audio.duration}</itunes:duration>
      <itunes:explicit>false</itunes:explicit>
    </item>`
    : "";
  const categories = PODCAST.categories
    .map(([main, sub]) => (sub ? `<itunes:category text="${esc(main)}"><itunes:category text="${esc(sub)}"/></itunes:category>` : `<itunes:category text="${esc(main)}"/>`))
    .join("\n    ");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" xmlns:podcast="https://podcastindex.org/namespace/1.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(PODCAST.title)}</title>
    <link>${absolute("/podcast")}</link>
    <atom:link href="${absolute("/podcast/feed.xml")}" rel="self" type="application/rss+xml"/>
    <language>${PODCAST.language}</language>
    <copyright>© ${new Date().getFullYear()} LORE. Recordings remain under the stewardship of their storytellers and archives.</copyright>
    <description>${esc(`${PODCAST.tagline} ${PODCAST.description} Hosted by ${PODCAST.host}. ${PODCAST.hostNote}`)}</description>
    <itunes:summary>${esc(PODCAST.description)}</itunes:summary>
    <itunes:author>${esc(PODCAST.author)}</itunes:author>
    <itunes:owner>
      <itunes:name>${esc(PODCAST.author)}</itunes:name>
      <itunes:email>${esc(SITE.email)}</itunes:email>
    </itunes:owner>
    <itunes:image href="${absolute(PODCAST.cover.full)}"/>
    <image>
      <url>${absolute(PODCAST.cover.full)}</url>
      <title>${esc(PODCAST.title)}</title>
      <link>${absolute("/podcast")}</link>
    </image>
    ${categories}
    <itunes:explicit>${getEpisodes().some((e) => e.explicit) ? "true" : "false"}</itunes:explicit>
    <itunes:type>episodic</itunes:type>
    <podcast:locked>no</podcast:locked>${trailer}${episodes.map(item).join("")}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
