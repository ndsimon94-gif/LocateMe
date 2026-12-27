import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { plainText, RichText } from "@/components/blog/RichText";
import { StoryCard } from "@/components/StoryCard";
import { Still } from "@/components/Still";
import { SITE } from "@/data/site";
import { SHARE_DEFAULTS } from "@/lib/seo";
import { authorOf, formatPostDate, getBlogPost, getBlogPosts, PEN_NAME_NOTE, readingMinutes } from "@/lib/blog";
import { getStoryBySlug, toSummary } from "@/lib/stories";
import styles from "../blog.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  const author = authorOf(post).name;
  return {
    title: post.title,
    description: post.dek,
    keywords: post.keywords,
    authors: [{ name: author }],
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      ...SHARE_DEFAULTS,
      type: "article",
      title: post.title,
      description: post.dek,
      publishedTime: post.date,
      authors: [author],
      images: [{ url: post.image.src, width: post.image.width, height: post.image.height, alt: post.image.alt }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.dek, images: [post.image.src] },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const author = authorOf(post);
  const stories = post.stories.map(getStoryBySlug).filter((s) => s !== undefined).map(toSummary);
  const others = getBlogPosts().filter((p) => p.slug !== post.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.dek,
    datePublished: post.date,
    image: `${SITE.url}${post.image.src}`,
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
    author: author.penName ? { "@type": "Organization", name: "LORE", url: SITE.url } : { "@type": "Person", name: author.name },
    publisher: { "@type": "Organization", name: "LORE — Living Oral Record Exchange", url: SITE.url },
    keywords: post.keywords.join(", "),
    articleBody: post.body
      .map((b) => (b.type === "list" ? b.items.map(plainText).join(" ") : plainText(b.text)))
      .join("\n\n"),
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <header className={`wrap ${styles.head}`}>
        <p className="label label-rule">
          <Link href="/blog">The LORE Journal</Link>
        </p>
        <h1 className={`display ${styles.title}`}>{post.title}</h1>
        <p className={`lede ${styles.lede}`}>{post.dek}</p>
        <p className={`meta ${styles.byline}`}>
          By {author.name} · <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {readingMinutes(post)} min read
        </p>
      </header>

      <figure className={`wrap ${styles.hero}`}>
        <Still
          image={{ src: post.image.src, alt: post.image.alt, position: post.image.position }}
          className={styles.heroImg}
          priority
        />
        <figcaption className={`meta ${styles.caption}`}>
          Photograph by{" "}
          <a href={post.image.credit.url} rel="noopener">
            {post.image.credit.photographer}
          </a>{" "}
          on Pexels.{post.image.showsPeople && " Stock photograph; the people pictured are not LORE storytellers."}
        </figcaption>
      </figure>

      <div className="wrap">
        <div className={styles.body}>
          {post.body.map((b, i) => {
            switch (b.type) {
              case "h2":
                return <h2 key={i}>{b.text}</h2>;
              case "quote":
                return (
                  <blockquote key={i} className={styles.quote}>
                    <RichText text={b.text} />
                    <cite>{b.cite}</cite>
                  </blockquote>
                );
              case "list": {
                const L = b.ordered ? "ol" : "ul";
                return (
                  <L key={i}>
                    {b.items.map((it, j) => (
                      <li key={j}>
                        <RichText text={it} />
                      </li>
                    ))}
                  </L>
                );
              }
              default:
                return (
                  <p key={i}>
                    <RichText text={b.text} />
                  </p>
                );
            }
          })}
        </div>

        <footer className={styles.endnotes}>
          <p className="label">Sources</p>
          <ol className={styles.sources}>
            {post.sources.map((s) => (
              <li key={s.label}>
                {s.url ? (
                  <a href={s.url} rel="noopener">
                    {s.label}
                  </a>
                ) : (
                  s.label
                )}
              </li>
            ))}
          </ol>
          <p className={`meta ${styles.note}`}>{PEN_NAME_NOTE}</p>
        </footer>
      </div>

      {stories.length > 0 && (
        <section className={`wrap ${styles.related}`} aria-labelledby="in-this-article">
          <p className="label label-rule" id="in-this-article">
            Stories in this article
          </p>
          <div className={styles.grid}>
            {stories.map((s) => (
              <StoryCard key={s.slug} story={s} />
            ))}
          </div>
        </section>
      )}

      <section className={`wrap ${styles.related}`} aria-labelledby="more-journal">
        <p className="label label-rule" id="more-journal">
          More from the Journal
        </p>
        <ul className={styles.more}>
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/blog/${o.slug}`}>
                <h3>{o.title}</h3>
                <span className="meta">By {authorOf(o).name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
