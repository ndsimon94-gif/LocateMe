import p from "@/components/Page.module.css";
import { Reveal } from "@/components/Reveal";
import { Still } from "@/components/Still";
import { FOUNDER } from "@/data/founder";
import styles from "./about.module.css";

/** Nick's portrait and story on the About page. Content lives in src/data/founder.ts. */
export function FounderSection() {
  return (
    <section
      id="founder"
      className={`section ${styles.founder}`}
      aria-labelledby="founder-title"
    >
      <div className={`wrap ${styles.founderGrid}`}>
        <Reveal className={styles.founderPortrait}>
          <Still
            image={FOUNDER.portrait}
            className={styles.founderStill}
            sizes="(max-width: 900px) 80vw, 34vw"
          />
        </Reveal>
        <div className={styles.founderText}>
          <Reveal>
            <p className="label label-rule">The founder</p>
            <h2 id="founder-title" className="display h2">
              {FOUNDER.name}
            </h2>
            <p className={styles.founderRole}>{FOUNDER.role}, LORE</p>
          </Reveal>
          {FOUNDER.quote && (
            <Reveal as="blockquote" delay={150} className={styles.founderQuote}>
              <p>“{FOUNDER.quote}”</p>
            </Reveal>
          )}
          <Reveal delay={250} className={p.bandText}>
            {FOUNDER.bio.map((para, n) => (
              <p key={n} className={n === 0 ? p.big : undefined}>
                {para}
              </p>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
