"use client";
/**
 * Stand-in for next/link in static preview builds only (see build.sh): a plain
 * <a> whose internal href is resolved against the preview's root.
 */
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { sitePath } from "@/lib/preview";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string | { pathname?: string; search?: string; hash?: string };
  prefetch?: boolean;
  replace?: boolean;
  scroll?: boolean;
  children?: ReactNode;
};

export default function Link({ href, prefetch: _p, replace: _r, scroll: _s, ...rest }: Props) {
  const h = typeof href === "string" ? href : `${href.pathname ?? ""}${href.search ?? ""}${href.hash ?? ""}`;
  return <a href={sitePath(h)} {...rest} suppressHydrationWarning />;
}
