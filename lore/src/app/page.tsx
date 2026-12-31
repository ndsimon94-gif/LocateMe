import type { Metadata } from "next";
import Link from "next/link";
import { BrowseIndex } from "@/components/BrowseIndex";
import { HeroMontage } from "@/components/HeroMontage";
import { Reveal } from "@/components/Reveal";
import { Still } from "@/components/Still";
import { StoryCard } from "@/components/StoryCard";
import { WorldMap } from "@/components/WorldMap";
import { HERO_SLIDES } from "@/data/hero";
import { EPISODES, PODCAST } from "@/data/podcast";
import { STORY_TYPES } from "@/data/taxonomy";
import { buildFacets, formatDuration, getFeaturedPicks, getFeaturedStory, getKinGroups, getStorySummaries, getTraditionalStories, getVoices } from "@/lib/stories";
import styles from "./page.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const featured = getFeaturedStory();
  const all = getStorySummaries();
  const traditional = getTraditionalStories();
  const facets = buildFacets(traditional);
  // Echoes: the "One Story, Many Peoples" groups that reach the most places.
  const echoes = [...getKinGroups()].sort((a, b) => b.countries.length - a.countries.length).slice(0, 5);
  const voices = getVoices().slice(0, 4);
  const picks = getFeaturedPicks().filter((p) => p.story.id !== featured.id);
  const typeNotes = Object.fromEntries(STORY_TYPES.map((t) => [t.name, t.note]));

  return (
    <>
      <HeroMontage slides={HERO_SLIDES} />

      {/* ───────── Introduction ───────── */}
      <section id="begin" className={`section ${styles.intro}`}>
        <div className="wrap">
          <Reveal as="p" className={`label label-rule ${styles.introLabel}`}>
            An introduction
          </Reveal>
          <div className={styles.introText}>
            <Reveal as="p" className={styles.introLine}>
              For as long as people have gathered together, we have told each other stories.
            </Reveal>
            <Reveal as="p" className={styles.introLine} delay={250}>
              Stories carry memory and humour, belief and warning, the names of places and the shape of a life.
            </Reveal>
            <Reveal as="p" className={`${styles.introLine} ${styles.introLast}`} delay={500}>
              LORE is a home for stories passed between generations — told by the people who carry them, in the words they choose.
            </Reveal>
          </div>
          <Reveal className={styles.triptych} delay={300}>
            <span>One person.</span>
            <span>One camera.</span>
            <span>One story.</span>
          </Reveal>
        </div>
      </section>

      {/* ───────── Featured story ───────── */}
      <section className={`dark ${styles.featured}`} aria-labelledby="featured-title">
        <div className={styles.featuredGrid}>
          <Reveal className={styles.featuredImage}>
            <Still image={featured.still ?? featured.thumbnail} className={styles.featuredStill} focus="center" />
          </Reveal>
          <div className={styles.featuredText}>
            <Reveal as="p" className="label label-rule">
              An invitation to listen
            </Reveal>
            <Reveal delay={150}>
              <h2 id="featured-title" className={`display ${styles.featuredTitle}`}>
                {featured.title}
              </h2>
              <p className={styles.featuredTeller}>
                Told by <strong>{featured.storyteller}</strong>
                {featured.storytellerRole ? `, ${featured.storytellerRole}` : ""}
              </p>
            </Reveal>
            <Reveal delay={300}>
              <p className={styles.featuredDesc}>{featured.description}</p>
              <dl className={styles.card}>
                <div>
                  <dt>Community</dt>
                  <dd>{featured.community}</dd>
                </div>
                <div>
                  <dt>Place</dt>
                  <dd>
                    {featured.place}, {featured.country}
                  </dd>
                </div>
                <div>
                  <dt>Told in</dt>
                  <dd>{featured.language.name}</dd>
                </div>
                <div>
                  <dt>Length</dt>
                  <dd>{formatDuration(featured.duration)}</dd>
                </div>
              </dl>
            </Reveal>
            <Reveal delay={450} className={styles.featuredActions}>
              <Link href={`/stories/${featured.slug}`} className={styles.watch}>
                <span className={styles.play} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16">
                    <path d="M8 5.5v13l10-6.5z" fill="currentColor" />
                  </svg>
                </span>
                <span>
                  Watch the story
                  <small>Sit with {featured.storyteller} for {formatDuration(featured.duration)}</small>
                </span>
              </Link>
              {featured.demo && <span className="demo-tag">Demo record</span>}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── Map ───────── */}
      <section className={`section ${styles.mapSection}`} aria-labelledby="map-title">
        <div className="wrap">
          <div className={styles.split}>
            <Reveal>
              <p className="label label-rule">Explore the world</p>
              <h2 id="map-title" className="display h2">
                Wander <em>toward a voice</em>
              </h2>
            </Reveal>
            <Reveal delay={200} className={styles.splitAside}>
              <p className="lede">Each mark is a person, telling a story from the place it belongs to.</p>
              <Link href="/map" className="text-link">
                Open the full map <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>
          <Reveal delay={200} className={styles.mapFrame}>
            <WorldMap stories={all} />
          </Reveal>
        </div>
      </section>

      {/* ───────── Chosen by LORE ───────── */}
      {picks.length > 0 && (
        <section className={`section ${styles.voices}`} aria-labelledby="voices-title">
          <div className="wrap">
            <div className={styles.split}>
              <Reveal>
                <p className="label label-rule">Chosen by LORE</p>
                <h2 id="voices-title" className="display h2">
                  Where to <em>begin</em>
                </h2>
              </Reveal>
              <Reveal delay={200} className={styles.splitAside}>
                <p className="lede">A handful of stories we keep returning to, and would hand to anyone listening for the first time.</p>
                <Link href="/explore" className="text-link">
                  All stories <span aria-hidden="true">→</span>
                </Link>
              </Reveal>
            </div>
            <ul className={styles.voiceGrid}>
              {picks.map(({ story, why }, i) => (
                <Reveal as="li" key={story.id} delay={(i % 4) * 150} className={`${styles.pick} ${styles[`v${i % 4}`]}`}>
                  <StoryCard story={story} />
                  <p className={styles.why}>{why}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ───────── Voices ───────── */}
      {voices.length > 0 && (
        <section className={`section ${styles.voicesStrip}`} aria-labelledby="voices-strip-title">
          <div className="wrap">
            <div className={styles.split}>
              <Reveal>
                <p className="label label-rule">Voices</p>
                <h2 id="voices-strip-title" className="display h2">
                  In their <em>own words</em>
                </h2>
              </Reveal>
              <Reveal delay={200} className={styles.splitAside}>
                <p className="lede">People speaking about the languages they carry, the homes they come from and what they hope to pass on.</p>
                <Link href="/voices" className="text-link">
                  All voices <span aria-hidden="true">→</span>
                </Link>
              </Reveal>
            </div>
            <ul className={styles.voiceGrid}>
              {voices.map((s, i) => (
                <Reveal as="li" key={s.id} delay={i * 150} className={styles[`v${i}`]}>
                  <StoryCard story={s} />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ───────── Browse ───────── */}
      <section className={`section ${styles.browse}`} aria-labelledby="browse-title">
        <div className="wrap">
          <Reveal>
            <p className="label label-rule">Browse the archive</p>
            <h2 id="browse-title" className="display h2">
              Begin anywhere
            </h2>
            <p className={styles.browseNote}>
              These ways in are loose on purpose. Different communities sort their stories differently, and a single story can belong to many shelves.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <BrowseIndex facets={facets} typeNotes={typeNotes} />
          </Reveal>
        </div>
      </section>

      {/* ───────── Echoes ───────── */}
      {echoes.length > 0 && (
        <section className={`section ${styles.echoes}`} aria-labelledby="echoes-title">
          <div className="wrap">
            <Reveal className={styles.echoHead}>
              <p className="label label-rule">Echoes</p>
              <h2 id="echoes-title" className="display h3">
                Stories from places thousands of miles apart, <em>returning to the same things</em>
              </h2>
            </Reveal>
            <ol className={styles.echoList}>
              {echoes.map((e, i) => (
                <Reveal as="li" key={e.name} delay={i * 120}>
                  <Link href={`/explore?tale=${encodeURIComponent(e.name)}`} className={styles.echo}>
                    <span className={styles.echoTheme}>{e.name}</span>
                    <span className={styles.echoRule} aria-hidden="true" />
                    <span className={styles.echoPlaces}>{e.countries.join(" · ")}</span>
                  </Link>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ───────── Podcast ───────── */}
      <section className={`dark ${styles.podcast}`} aria-labelledby="podcast-band-title">
        <div className={`wrap ${styles.podcastGrid}`}>
          <Reveal className={styles.podcastArt}>
            <Link href="/podcast" tabIndex={-1} aria-hidden="true">
              <img src={PODCAST.cover.small} alt="" width={800} height={800} loading="lazy" />
            </Link>
          </Reveal>
          <Reveal delay={150}>
            <p className="label label-rule">{PODCAST.name}</p>
            <h2 id="podcast-band-title" className="display h2">
              Listen to the stories <em>speak to one another.</em>
            </h2>
            <p className={styles.podcastText}>
              Each episode follows one question through voices from the archive, hosted by {PODCAST.host}. Season One is complete: {EPISODES.length} episodes, to hear in order or one at a time.
            </p>
            <ul className={styles.podcastEpisodes}>
              {EPISODES.map((e) => (
                <li key={e.slug}>
                  <Link href={`/podcast#episode-${e.number}`}>
                    <span>{e.number}</span> {e.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/podcast" className="btn">
              Listen to the podcast
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ───────── Invitation ───────── */}
      <section className={`section ${styles.invite}`} aria-labelledby="invite-title">
        <div className="wrap">
          <div className={styles.inviteGrid}>
            <Reveal>
              <h2 id="invite-title" className={`display ${styles.inviteTitle}`}>
                Is there a story <em>you carry?</em>
              </h2>
            </Reveal>
            <Reveal delay={250} className={styles.inviteBody}>
              <p className="lede">LORE grows through the people who use it. Anyone can suggest a story, or someone who should be heard.</p>
              <ul className={styles.inviteList}>
                <li>A story you carry yourself</li>
                <li>A storyteller in your family or community</li>
                <li>An elder, or someone who keeps a tradition</li>
                <li>A story you believe deserves a home here</li>
              </ul>
              <p className={styles.inviteSoft}>You don’t need a camera crew, or to be a professional storyteller. What matters is the story.</p>
              <Link href="/share" className="btn btn-solid">
                Share a Story
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
