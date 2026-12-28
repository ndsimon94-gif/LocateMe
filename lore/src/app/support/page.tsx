import type { Metadata } from "next";
import Link from "next/link";
import { ArchiveSlideshow } from "@/components/ArchiveSlideshow";
import { DonatePanel } from "@/components/DonatePanel";
import p from "@/components/Page.module.css";
import { Reveal } from "@/components/Reveal";
import { GOALS } from "@/data/gifts";
import { getAllStories, getArchiveSlides } from "@/lib/stories";
import styles from "./support.module.css";

export const metadata: Metadata = {
  title: "Support LORE",
  description: "LORE is a nonprofit. Your support helps record, translate and care for stories, and the people who tell them.",
  alternates: { canonical: "/support" },
};

/** Places the stories come from, as pictured on their story pages. */
const PLACES = [
  "a-language-is-a-people",
  "prayers-before-the-boats",
  "the-riddle-of-the-rice-fields",
  "la-tunda",
  "the-cape-of-tears",
  "the-mill-at-noon-summit",
  "levator-the-river-dragon",
  "the-reef-that-carried-him-home",
];

/** Counted from the story records, so the figures stay true as the archive grows. */
function archiveFigures() {
  const stories = getAllStories();
  return {
    stories: stories.length,
    languages: new Set(stories.filter((s) => s.language.code !== "und").map((s) => s.language.name)).size,
    countries: new Set(stories.map((s) => s.country)).size,
  };
}

export default function SupportPage() {
  const archive = archiveFigures();
  return (
    <>
      <section className={`wrap ${p.hero}`}>
        <Reveal as="p" className="label label-rule">
          Support LORE
        </Reveal>
        <Reveal as="h1" className={`display ${p.title}`} delay={150}>
          Help keep <em>the room open.</em>
        </Reveal>
        <Reveal className={p.intro} delay={300}>
          <p>LORE is a nonprofit project. It exists because people choose to support it — so that stories can be recorded with care, and listened to freely.</p>
        </Reveal>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="goals-title">
        <div className={`wrap ${p.bandGrid}`}>
          <Reveal>
            <p className="label label-rule">What we’re working toward</p>
            <h2 id="goals-title" className="display h2">
              Stories that <em>outlive us.</em>
            </h2>
          </Reveal>
          <ol className={styles.goals}>
            {GOALS.map((g, i) => (
              <Reveal as="li" key={g.title} delay={i * 90}>
                <span aria-hidden="true">{["i", "ii", "iii"][i]}.</span>
                <div>
                  <h3>{g.title}</h3>
                  <p>{g.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className={`section ${styles.give}`} aria-labelledby="donate-title" id="donate">
        <div className="wrap">
          <Reveal className={styles.giveHead}>
            <p className="label label-rule">Donate</p>
            <h2 id="donate-title" className="display h2">
              Choose what <em>your gift does.</em>
            </h2>
            <p>Give once, or give each month. Each amount below goes toward a different part of the work.</p>
          </Reveal>
          <Reveal delay={150}>
            <DonatePanel />
          </Reveal>
        </div>
      </section>

      <section className={`section ${styles.sofar}`} aria-labelledby="sofar-title">
        <div className={`wrap ${p.bandGrid}`}>
          <Reveal>
            <p className="label label-rule">The archive so far</p>
            <h2 id="sofar-title" className="display h2">
              Every story, <em>free to hear.</em>
            </h2>
          </Reveal>
          <Reveal delay={200} className={p.bandText}>
            <dl className={styles.figures}>
              {[
                [archive.stories, archive.stories === 1 ? "story" : "stories"],
                [archive.languages, archive.languages === 1 ? "language" : "languages"],
                [archive.countries, archive.countries === 1 ? "country" : "countries"],
              ].map(([n, what]) => (
                <div key={what}>
                  <dt>{what}</dt>
                  <dd>{n}</dd>
                </div>
              ))}
            </dl>
            <p>
              Each one is open to anyone, anywhere, with no account and no paywall. Gifts are what let the archive grow while staying that way: more tellings recorded, more languages subtitled, and every recording kept safe for the people it came from.
            </p>
          </Reveal>
        </div>
        <div className={styles.sofarShow}>
          <ArchiveSlideshow slides={getArchiveSlides(PLACES)} label="Places the stories come from" />
        </div>
      </section>

      <section className={`section ${styles.ways}`} aria-labelledby="ways-title">
        <div className="wrap">
          <h2 id="ways-title" className="sr-only">
            Other ways to support
          </h2>
          <div className={`${p.split} ${styles.two}`}>
            <Reveal className={p.panel}>
              <p className="label">Become a Supporter</p>
              <h3>Walk alongside the archive</h3>
              <p>
                Supporters give regularly and hear from us a few times a year — which stories have arrived, where we’ve been, and what’s coming. No perks, no ranks. Just a closer view.
              </p>
              <div className={p.push}>
                <Link href="/contact?topic=supporter" className="btn">
                  Become a Supporter
                </Link>
              </div>
            </Reveal>
            <Reveal className={p.panel} delay={150}>
              <p className="label">Partner With LORE</p>
              <h3>For foundations, institutions & organisations</h3>
              <p>
                We welcome partnerships with foundations, cultural and educational institutions, language organisations and grant-makers who share our approach to consent and stewardship.
              </p>
              <div className={p.push}>
                <Link href="/contact?topic=partnership" className="btn">
                  Start a conversation
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Architecture for future partners & grants — hidden until there is something to show. */}
      <section className={`section ${styles.partners}`} aria-labelledby="partners-title">
        <div className={`wrap ${p.bandGrid}`}>
          <Reveal>
            <p className="label label-rule">Partners & funders</p>
            <h2 id="partners-title" className="display h3">
              The people and organisations who make LORE possible will be acknowledged here.
            </h2>
          </Reveal>
          <Reveal delay={200} className={p.bandText}>
            <p>
              LORE is at its beginning. If your organisation would like to be among the first to support it, we’d be glad to hear from you.
            </p>
            <p className="meta">LORE is a nonprofit initiative. Tax-deductibility details will be published here once confirmed.</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
