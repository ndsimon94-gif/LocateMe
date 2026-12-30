import type { Metadata } from "next";
import Link from "next/link";
import { ChapterTime, PlayButton, PodcastPlayer, type PodcastTrack } from "@/components/podcast/PodcastPlayer";
import { Reveal } from "@/components/Reveal";
import { getEpisodesInOrder, PODCAST, SEASONS } from "@/data/podcast";
import { getStoryBySlug } from "@/lib/stories";
import styles from "./podcast.module.css";

const DESCRIPTION = "Stories in the voices of the people who carry them. Each episode of the LORE podcast follows one question through memories, folk tales and family customs from the archive.";

export const metadata: Metadata = {
  title: "Podcast",
  description: DESCRIPTION,
  alternates: { canonical: "/podcast", types: { "application/rss+xml": [{ url: "/podcast/feed.xml", title: PODCAST.name }] } },
  openGraph: { images: [{ url: PODCAST.share, width: 1200, height: 630, alt: PODCAST.name }] },
};

const minutes = (s: number) => `${Math.round(s / 60)} min`;

export default function PodcastPage() {
  const episodes = getEpisodesInOrder();
  const season = SEASONS[episodes[0]?.season ?? 1];
  const tracks: PodcastTrack[] = [
    { id: "trailer", kicker: PODCAST.name, title: PODCAST.trailer.title, src: PODCAST.trailer.audio.src, duration: PODCAST.trailer.audio.duration, cover: PODCAST.cover.small },
    ...episodes.map((e) => ({ id: e.slug, kicker: `Episode ${e.number}`, title: e.title, src: e.audio.src, duration: e.audio.duration, cover: e.cover.small })),
  ];
  const listenOn = [
    ["Apple Podcasts", PODCAST.listenOn.apple],
    ["Spotify", PODCAST.listenOn.spotify],
    ["YouTube", PODCAST.listenOn.youtube],
  ].filter((l): l is [string, string] => !!l[1]);

  return (
    <PodcastPlayer tracks={tracks}>
      {/* ───────── The show ───────── */}
      <section className={`dark ${styles.hero}`} aria-labelledby="podcast-title">
        <div className={`wrap ${styles.heroGrid}`}>
          <div>
            <Reveal as="p" className="label label-rule">
              {PODCAST.name}
            </Reveal>
            <Reveal as="h1" id="podcast-title" className={`display ${styles.title}`} delay={150}>
              Stories, in the voices <em>of the people who carry them.</em>
            </Reveal>
            <Reveal delay={300}>
              <p className={styles.lede}>{PODCAST.description}</p>
              <ul className={styles.questions}>
                {PODCAST.questions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={450} className={styles.heroActions}>
              <PlayButton id="trailer" label="Play the trailer" detail={`Hosted by ${PODCAST.host} · ${minutes(PODCAST.trailer.audio.duration)}`} />
              <a href={episodes.length ? `#episode-${episodes[0].number}` : "#episodes"} className="btn">
                Start with episode 1
              </a>
            </Reveal>
            <Reveal delay={550} className={styles.subscribe}>
              {listenOn.map(([name, href]) => (
                <a key={name} href={href} target="_blank" rel="noopener" className="text-link">
                  {name}
                </a>
              ))}
              <a href="/podcast/feed.xml" className="text-link">
                RSS feed
              </a>
            </Reveal>
          </div>
          <Reveal className={styles.heroArt} delay={200}>
            <img src={PODCAST.cover.small} alt={`${PODCAST.name} cover: stills from LORE films around the title`} width={800} height={800} />
          </Reveal>
        </div>
        <p className={`wrap ${styles.hostNote}`}>{PODCAST.hostNote}</p>
      </section>

      {/* ───────── Episodes ───────── */}
      <section id="episodes" className={`section ${styles.episodes}`} aria-labelledby="episodes-title">
        <div className="wrap">
          <Reveal className={styles.episodesHead}>
            <p className="label label-rule">{season.title}</p>
            <h2 id="episodes-title" className="display h2">
              One question <em>at a time.</em>
            </h2>
            <p className={styles.episodesNote}>
              {season.note} Each episode links to the films, so you can watch the storytellers and read along.
            </p>
          </Reveal>

          <ol className={styles.list}>
            {episodes.map((e) => (
              <li key={e.slug} id={`episode-${e.number}`} className={styles.episode}>
                <Reveal className={styles.cover}>
                  <img src={e.cover.small} alt={`Episode ${e.number} cover: ${e.title}`} width={800} height={800} loading="lazy" />
                </Reveal>
                <div className={styles.body}>
                  <p className={styles.kicker}>
                    <span>
                      S{e.season} · Episode {e.number}
                    </span>
                    <span>{minutes(e.audio.duration)}</span>
                    {e.explicit && <span className={styles.explicit}>Explicit</span>}
                  </p>
                  <h3 className={`display ${styles.epTitle}`}>{e.title}</h3>
                  <p className={styles.subtitle}>{e.subtitle}</p>
                  <p className={styles.desc}>{e.description}</p>
                  {e.contentNote && (
                    <p className={styles.note}>
                      <strong>Content note.</strong> {e.contentNote}
                    </p>
                  )}
                  <div className={styles.epPlay}>
                    <PlayButton id={e.slug} label="Play episode" detail={`Hosted by ${PODCAST.host}`} />
                    <a href={e.audio.src} download className="text-link">
                      Download
                    </a>
                  </div>

                  <h4 className="label">In this episode</h4>
                  <ol className={styles.chapters}>
                    {e.chapters.map((c) => {
                      const story = c.slug ? getStoryBySlug(c.slug) : undefined;
                      return (
                        <li key={c.start}>
                          <ChapterTime id={e.slug} start={c.start} title={c.title} />
                          <span className={styles.chTitle}>
                            {c.title}
                            {c.teller && <small>{c.teller}</small>}
                          </span>
                          {story && (
                            <Link href={`/stories/${story.slug}`} className={styles.film}>
                              Watch the film <span aria-hidden="true">→</span>
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ol>

                  {e.related && (
                    <>
                      <h4 className={`label ${styles.relatedHead}`}>More from LORE</h4>
                      <ul className={styles.related}>
                        {e.related.map((r) => (
                          <li key={r.slug}>
                            <Link href={`/stories/${r.slug}`}>
                              <span className={styles.chTitle}>
                                {r.title}
                                <small>
                                  {r.teller}
                                  {r.note ? `. ${r.note}` : ""}
                                </small>
                              </span>
                              <span className={styles.film}>
                                Watch the film <span aria-hidden="true">→</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  <div className={styles.prompt}>
                    <p>{e.prompt}</p>
                    <Link href="/share" className="text-link">
                      Share a story with LORE <span aria-hidden="true">→</span>
                    </Link>
                  </div>

                  <details className={styles.credits}>
                    <summary>Recording credits</summary>
                    <ul>
                      {e.credits.map((c) => (
                        <li key={c.text}>
                          {c.text}{" "}
                          {c.href && (
                            <a href={c.href} target="_blank" rel="noopener">
                              Source
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </details>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </PodcastPlayer>
  );
}
