import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Renders the small inline syntax used in journal articles:
 * [words](/path) for links, **words** for bold, _words_ for italics.
 * Internal links go through next/link; external ones open normally.
 */
const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|_([^_]+)_/g;

export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(TOKEN)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    if (m[1] !== undefined) {
      const href = m[2];
      out.push(
        href.startsWith("/") ? (
          <Link key={key++} href={href}>
            {m[1]}
          </Link>
        ) : (
          <a key={key++} href={href} rel="noopener">
            {m[1]}
          </a>
        ),
      );
    } else if (m[3] !== undefined) {
      out.push(<strong key={key++}>{m[3]}</strong>);
    } else if (m[4] !== undefined) {
      out.push(<em key={key++}>{m[4]}</em>);
    }
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** The same text with the markup removed, for descriptions and structured data. */
export function plainText(text: string): string {
  return text.replace(TOKEN, (_m, a, _h, b, c) => a ?? b ?? c ?? "");
}
