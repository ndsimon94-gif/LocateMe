import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { Still } from "@/components/Still";
import { StoryCard } from "@/components/StoryCard";
import { PlaceGlobe } from "@/components/story/PlaceGlobe";
import { SaveOffline } from "@/components/story/SaveOffline";
import { PlaybackProvider } from "@/components/story/Playback";
import { StoryPlayer } from "@/components/story/StoryPlayer";
import { narrationFor } from "@/data/narration";
import { Transcript } from "@/components/story/Transcript";
import { FILM_IMAGE_CREDITS } from "@/data/film-credits";
import type { ProtocolLevel } from "@/data/types";
import { formatDuration, getAllStories, getRelated, getStoryBySlug } from "@/lib/stories";
import { SHARE_DEFAULTS, jsonLd, storyBreadcrumbLd, storyVideoLd } from "@/lib/seo";
import styles from "./story.module.css";

export function generateStaticParams() {
  return getAllStories().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/stories/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getStoryBySlug(slug);
  if (!s) return {};
  return {
    // Search results cut titles at about 60 characters, so the storyteller is named only when it fits.
    title: `${s.title} — told by ${s.storyteller}`.length <= 55 ? `${s.title} — told by ${s.storyteller}` : s.title,
    description: s.description,
    alternates: { canonical: `/stories/${s.slug}` },
    robots: s.demo ? { index: false } : undefined,
    // The story's own branded thumbnail (title and storyteller on the image) is its link preview.
    openGraph: {
      ...SHARE_DEFAULTS,
      type: "video.other",
      url: `/stories/${s.slug}`,
      ...(s.thumbnail.src ? { images: [{ url: s.thumbnail.src, width: 1280, height: 720, alt: s.thumbnail.alt || `${s.title}, told by ${s.storyteller}` }] } : {}),
    },
  };
}

const PROTOCOL: Record<ProtocolLevel, { title: string; body: string }> = {
  open: {
    title: "Shared openly",
    body: "The storyteller is glad for this story to be watched and passed on, with their name and community attached.",
  },
  attribution: {
    title: "Shared, with conditions",
    body: "Listen freely. Please ask before excerpting, adapting or reusing this recording in any other work.",
  },
  guided: {
    title: "Shared with particular care",
    body: "The storyteller or their community has asked that this story be treated in specific ways. Please read their notes.",
  },
};

export default async function StoryPage({ params }: PageProps<"/stories/[slug]">) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) notFound();

  const related = getRelated(story);
  const hasOriginalText = story.transcript.some((s) => s.original);
  const narration = story.demo ? undefined : narrationFor(story.slug);
  const protocol = PROTOCOL[story.culturalProtocol.level];
  const sections = [
    { id: "about", label: "About this story" },
    { id: "storyteller", label: "The storyteller" },
    ...(story.lineage?.length ? [{ id: "lineage", label: "The story’s lineage" }] : []),
    { id: "place", label: "Place" },
    ...(story.transcript.length ? [{ id: "transcript", label: "Transcript" }] : []),
    ...(story.culturalContext?.length ? [{ id: "context", label: "Cultural context" }] : []),
    { id: "care", label: "Care & permissions" },
  ];

  const videoLd = storyVideoLd(story);
  const breadcrumbLd = storyBreadcrumbLd(story);

  return (
    <PlaybackProvider segments={story.transcript} duration={story.duration} hasVideo={!!story.video.src} hasAudio={!!story.video.audio} hasNarration={!!narration} initialCaptions={story.video.burnedInSubtitles ? "off" : "en"}>
      <article>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd) }} />
        {videoLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(videoLd) }} />}
        {/* ───────── The film ───────── */}
        <section className={`dark ${styles.film}`} id="film" aria-label="The film">
          <div className={styles.filmInner}>
            <StoryPlayer
              media={story.video}
              narration={narration}
              poster={story.thumbnail}
              title={story.title}
              storyteller={story.storyteller}
              language={story.language}
              subtitleLanguages={story.subtitleLanguages}
              hasOriginalText={hasOriginalText}
              listenImage={story.still ?? story.portrait}
            />
          </div>

          <header className={`wrap ${styles.titleBlock}`}>
            <div className={styles.titleMain}>
              <p className="label label-rule">{story.storyType.join(" · ")}</p>
              <h1 className={`display ${styles.title}`}>{story.title}</h1>
              {story.originalTitle && (
                <p className={styles.originalTitle} lang={story.language.code}>
                  {story.originalTitle}
                </p>
              )}
              <p className={styles.teller}>
                Told by <strong>{story.storyteller}</strong>
                {story.storytellerRole ? `, ${story.storytellerRole}` : ""}
              </p>
              {story.video.audio && !story.demo && (
                <SaveOffline
                  slug={story.slug}
                  title={story.title}
                  storyteller={story.storyteller}
                  place={`${story.place}, ${story.country}`}
                  duration={story.duration}
                  audio={story.video.audio}
                  images={[story.thumbnail, story.still, story.portrait].filter((i) => !!i).map((i) => ({ src: i!.src, alt: i!.alt }))}
                />
              )}
              {story.demo && (
                <p className={styles.demo}>
                  <span className="demo-tag">Demo record</span>
                  <span>Everything on this page is fictional placeholder content, shown so the design can be experienced.</span>
                </p>
              )}
            </div>
            <dl className={styles.facts}>
              <div>
                <dt>Community</dt>
                <dd>{story.community}</dd>
              </div>
              <div>
                <dt>Place</dt>
                <dd>
                  {story.place}, {story.country}
                </dd>
              </div>
              {story.language.code !== "und" && (
              <div>
                <dt>Told in</dt>
                <dd>
                  {story.language.name}
                  {story.language.endonym && story.language.endonym !== story.language.name && (
                    <span className={styles.endonym} lang={story.language.code}>
                      {" "}
                      · {story.language.endonym}
                    </span>
                  )}
                </dd>
              </div>
              )}
              {story.subtitleLanguages.length > 0 && (
                <div>
                  <dt>Subtitles</dt>
                  <dd>{story.subtitleLanguages.map((l) => l.name).join(", ")}</dd>
                </div>
              )}
              <div>
                <dt>Length</dt>
                <dd>About {formatDuration(story.duration)}</dd>
              </div>
            </dl>
          </header>
        </section>

        {/* ───────── Context ───────── */}
        <div className={`wrap ${styles.body}`}>
          <nav className={styles.toc} aria-label="On this page">
            <p className="label">On this page</p>
            <ol>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.label}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className={styles.sections}>
            <Reveal as="section" id="about" className={styles.section}>
              <h2 className={styles.h}>About this story</h2>
              <p className={styles.lead}>{story.description}</p>
              <div className="prose">
                {/* Many records open their context with the description itself; show it once. */}
                {story.storyContext
                  .filter((p, i) => !(i === 0 && p.trim() === story.description.trim()))
                  .map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
              </div>
              <ul className={styles.themes} aria-label="Themes">
                {story.themes.map((t) => (
                  <li key={t}>
                    <Link href={`/explore?theme=${encodeURIComponent(t)}`}>{t}</Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal as="section" id="storyteller" className={`${styles.section} ${styles.teller2}`}>
              <div className={styles.portrait}>
                <Still image={story.portrait ?? story.thumbnail} className={styles.portraitImg} />
              </div>
              <div>
                <h2 className={styles.h}>The storyteller</h2>
                <p className={styles.name}>{story.storyteller}</p>
                <p className="meta">{story.community}</p>
                <div className="prose">
                  <p>{story.storytellerBio}</p>
                </div>
              </div>
            </Reveal>

            {story.pullQuote && (
              <Reveal as="figure" className={styles.quote}>
                <blockquote>“{story.pullQuote}”</blockquote>
                <figcaption className="label">— {story.storyteller}</figcaption>
              </Reveal>
            )}

            {story.lineage?.length ? (
              <Reveal as="section" id="lineage" className={styles.section}>
                <h2 className={styles.h}>The story’s lineage</h2>
                <div className={`prose ${styles.lineage}`}>
                  {story.lineage.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </Reveal>
            ) : null}

            <Reveal as="section" id="place" className={`${styles.section} ${styles.place}`}>
              <div>
                <h2 className={styles.h}>Place</h2>
                <p className={styles.placeName}>{story.place}</p>
                <p className="meta">
                  {story.country} · {story.region}
                </p>
                <p className={styles.placeNote}>Locations are shown only as precisely as the storyteller is comfortable sharing.</p>
                <Link href={`/explore?region=${encodeURIComponent(story.region)}&view=map`} className="text-link">
                  Other stories from {story.region} <span aria-hidden="true">→</span>
                </Link>
              </div>
              <PlaceGlobe coordinates={story.coordinates} label={`${story.place}, ${story.country}`} />
            </Reveal>

            {story.transcript.length ? (
              <Reveal as="section" id="transcript" className={styles.section}>
                <h2 className={styles.h}>Transcript</h2>
                <p className={styles.sub}>
                  {story.language.code === "en"
                    ? "In the storyteller’s own words. Tap a time to hear that moment."
                    : story.transcript.some((t) => t.original)
                      ? "In the storyteller’s own words, with translation alongside. Tap a time to hear that moment."
                      : "The English translation shown in the film. Tap a time to hear that moment."}
                </p>
                <Transcript language={story.language} translations={story.subtitleLanguages} />
              </Reveal>
            ) : null}

            {story.culturalContext?.length ? (
              <Reveal as="section" id="context" className={styles.section}>
                <h2 className={styles.h}>Cultural context</h2>
                <p className={styles.sub}>Offered or approved by the storyteller and their community.</p>
                <div className="prose">
                  {story.culturalContext.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </Reveal>
            ) : null}

            <Reveal as="section" id="care" className={`${styles.section} ${styles.care}`}>
              <h2 className={styles.h}>Care &amp; permissions</h2>
              <div className={styles.careCard} data-level={story.culturalProtocol.level}>
                <p className={styles.careTitle}>{protocol.title}</p>
                <p>{story.culturalProtocol.summary ?? protocol.body}</p>
                {story.culturalProtocol.notes.length > 0 && (
                  <ul>
                    {story.culturalProtocol.notes.map((n, i) => (
                      <li key={i}>{n}</li>
                    ))}
                  </ul>
                )}
                {story.culturalProtocol.steward && <p className="meta">{story.culturalProtocol.steward}</p>}
              </div>
              {story.source && (
                <div className={styles.source}>
                  <p className={styles.careTitle}>Source &amp; licence</p>
                  <p>
                    {story.source.credit}. From{" "}
                    {story.source.publication.url ? (
                      <a href={story.source.publication.url} rel="noopener">
                        {story.source.publication.title}
                      </a>
                    ) : (
                      story.source.publication.title
                    )}
                    .
                  </p>
                  <p>
                    Shared under the{" "}
                    <a href={story.source.license.url} rel="license noopener">
                      {story.source.license.name}
                    </a>{" "}
                    licence.
                  </p>
                  {story.source.changes && <p className="meta">{story.source.changes}</p>}
                </div>
              )}
              {FILM_IMAGE_CREDITS[story.slug] && (
                <div className={styles.source}>
                  <p className={styles.careTitle}>Photographs and footage in the film</p>
                  <ul>
                    {FILM_IMAGE_CREDITS[story.slug].map((c) => (
                      <li key={c.url + c.what}>
                        <a href={c.url} rel="noopener">
                          {c.what}
                        </a>
                        {c.by && <>, {c.by}</>} ({c.license})
                      </li>
                    ))}
                  </ul>
                  <p className="meta">Shown for context; these are not pictures of the storyteller or of the events told.</p>
                </div>
              )}
              <p className={styles.careNote}>
                Appearing online does not make a story free to take. It remains in the care of the people who carry it.
              </p>
              <p className={styles.careNote}>
                Are you connected to this story? We welcome corrections, added context, and requests about permissions or removal.{" "}
                <Link href={`/contact?about=${story.slug}`}>Get in touch</Link>.
              </p>
            </Reveal>
          </div>
        </div>

        {/* ───────── Continue exploring ───────── */}
        {related.length > 0 && (
          <section className={`section ${styles.related}`} aria-labelledby="continue">
            <div className="wrap">
              <p className="label label-rule">Continue exploring</p>
              <h2 id="continue" className="display h2">
                Where this story might lead
              </h2>
              {related.map((g) => (
                <div key={g.heading} className={styles.group}>
                  <h3 className={styles.groupHead}>{g.heading}</h3>
                  <div className={styles.groupGrid}>
                    {g.stories.map((s) => (
                      <StoryCard key={s.id} story={s} />
                    ))}
                  </div>
                  {g.more && (
                    <p className={styles.groupMore}>
                      <Link href={g.more.href} className="text-link">
                        {g.more.label} <span aria-hidden="true">→</span>
                      </Link>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </article>
    </PlaybackProvider>
  );
}
