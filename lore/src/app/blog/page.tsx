import type { Metadata } from "next";
import Link from "next/link";
import p from "@/components/Page.module.css";
import { Reveal } from "@/components/Reveal";
import { Still } from "@/components/Still";
import { authorOf, formatPostDate, getBlogPosts, PEN_NAME_NOTE, readingMinutes } from "@/lib/blog";
import styles from "./blog.module.css";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Essays from LORE on oral tradition, endangered languages, folktales, the ethics of recording, and how to record the stories in your own family.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  const posts = getBlogPosts();
  return (
    <>
      <section className={`wrap ${p.hero}`}>
        <Reveal as="p" className="label label-rule">
          The LORE Journal
        </Reveal>
        <Reveal as="h1" className={`display ${p.title}`} delay={150}>
          Notes on the stories <em>that outlive us.</em>
        </Reveal>
        <Reveal className={p.intro} delay={300}>
          <p>Essays on oral tradition, language and memory, and on how stories are kept, shared and cared for.</p>
          <p className={styles.note}>{PEN_NAME_NOTE}</p>
        </Reveal>
      </section>

      <section className="wrap">
        <ol className={styles.list}>
          {posts.map((post, i) => (
            <Reveal as="li" key={post.slug} className={styles.item}>
              <Link href={`/blog/${post.slug}`} className={styles.card}>
                <div className={styles.frame}>
                  <Still image={{ src: post.image.src, alt: post.image.alt, position: post.image.position }} className={styles.img} priority={i === 0} />
                </div>
                <div className={styles.text}>
                  <p className="label">
                    {formatPostDate(post.date)} · {readingMinutes(post)} min read
                  </p>
                  <h2 className={`display ${styles.cardTitle}`}>{post.title}</h2>
                  <p className={styles.dek}>{post.dek}</p>
                  <p className="meta">By {authorOf(post).name}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  );
}
