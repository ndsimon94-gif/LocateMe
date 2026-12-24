/**
 * Static-preview support. A preview build (scripts/preview/build.sh) is a
 * plain folder of files that may be served below some unknown path, so each
 * page sets `window.__LORE_ROOT` to the folder's address and every internal
 * link is resolved against it. In the real site this is never set and every
 * helper here returns its input unchanged.
 */
declare global {
  interface Window {
    __LORE_ROOT?: string;
  }
}

export function previewRoot(): string | undefined {
  return typeof window === "undefined" ? undefined : window.__LORE_ROOT;
}

/** An internal path ("/stories/x?y") as a URL that works in a static preview. */
export function sitePath(path: string): string {
  const root = previewRoot();
  if (!root || !path.startsWith("/") || path.startsWith("//")) return path;
  const cut = path.search(/[?#]/);
  const p = cut < 0 ? path : path.slice(0, cut);
  const rest = cut < 0 ? "" : path.slice(cut);
  const last = p.split("/").pop() ?? "";
  const file = p.endsWith("/") ? `${p}index.html` : last.includes(".") ? p : `${p}/index.html`;
  return root + file.slice(1) + rest;
}

/** Navigate to an internal path: the app router normally, a plain page load in a static preview. */
export function go(path: string, push: (href: string) => void) {
  if (previewRoot()) window.location.href = sitePath(path);
  else push(path);
}
