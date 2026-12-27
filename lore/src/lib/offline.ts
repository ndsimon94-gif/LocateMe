"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * Stories saved on this device, to listen to with no connection.
 *
 * A saved story is its page, its soundtrack and its pictures, stored in the
 * "lore-saved" cache that the service worker (public/sw.js) answers from.
 * The list of what is saved, with enough to show it on /saved, is kept in
 * localStorage. Nothing about it leaves the device.
 */
export const SAVED_CACHE = "lore-saved";
const KEY = "lore-saved-stories";
const EVENT = "lore-saved-change";

export interface SavedStory {
  slug: string;
  title: string;
  storyteller: string;
  place: string;
  duration: number;
  /** Picture for the list. */
  image?: string;
  imageAlt?: string;
  savedAt: number;
  bytes: number;
  /** Everything stored for this story, so it can all be removed. */
  urls: string[];
}

export function offlineSupported(): boolean {
  return typeof window !== "undefined" && "caches" in window && "serviceWorker" in navigator && !window.__LORE_ROOT;
}

function read(): Record<string, SavedStory> {
  try {
    return JSON.parse(window.localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

function write(all: Record<string, SavedStory>) {
  window.localStorage.setItem(KEY, JSON.stringify(all));
  cachedSnapshot = null;
  window.dispatchEvent(new Event(EVENT));
}

let cachedSnapshot: SavedStory[] | null = null;
function snapshot(): SavedStory[] {
  if (!cachedSnapshot) cachedSnapshot = Object.values(read()).sort((a, b) => b.savedAt - a.savedAt);
  return cachedSnapshot;
}
const EMPTY: SavedStory[] = [];

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cachedSnapshot = null;
      cb();
    }
  };
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}

/** Every saved story, newest first. Empty while rendering on the server. */
export function useSavedStories(): SavedStory[] {
  return useSyncExternalStore(subscribe, snapshot, () => EMPTY);
}

function abs(u: string): string {
  return new URL(u, window.location.href).href;
}

export interface SaveInput {
  slug: string;
  title: string;
  storyteller: string;
  place: string;
  duration: number;
  audio: string;
  images: { src?: string; alt?: string }[];
}

/**
 * Stores a story on the device. `onProgress` gets 0–1 as the soundtrack
 * downloads. Throws if the soundtrack can't be fetched.
 */
export async function saveStory(s: SaveInput, onProgress?: (p: number) => void): Promise<void> {
  const cache = await caches.open(SAVED_CACHE);
  const pageUrl = abs(`/stories/${s.slug}`);
  const audioUrl = abs(s.audio);

  // The soundtrack first: it's the part that matters, and the largest.
  // "reload" skips any copy the browser already holds without the headers a cross-site file needs.
  const res = await fetch(audioUrl, { mode: "cors", cache: "reload" });
  if (!res.ok || !res.body) throw new Error(`Could not download the recording (${res.status})`);
  const total = Number(res.headers.get("Content-Length")) || 0;
  const reader = res.body.getReader();
  const chunks: BlobPart[] = [];
  let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value as BlobPart);
    got += value.byteLength;
    if (total) onProgress?.(Math.min(0.97, got / total));
  }
  const type = res.headers.get("Content-Type") || "audio/mp4";
  const audioBlob = new Blob(chunks, { type });
  await cache.put(audioUrl, new Response(audioBlob, { headers: { "Content-Type": type, "Content-Length": String(audioBlob.size) } }));

  // The page itself, and its pictures.
  const pageRes = await fetch(pageUrl, { credentials: "same-origin" });
  if (pageRes.ok) await cache.put(pageUrl, pageRes);
  let bytes = audioBlob.size;
  const imageUrls = [...new Set(s.images.map((i) => i.src).filter((x): x is string => !!x).map(abs))].filter(
    (u) => new URL(u).origin === window.location.origin,
  );
  await Promise.all(
    imageUrls.map(async (u) => {
      try {
        const r = await fetch(u);
        if (r.ok) {
          const b = await r.clone().blob();
          bytes += b.size;
          await cache.put(u, r);
        }
      } catch {}
    }),
  );

  // Make sure the page's own scripts and styles are kept too.
  warmServiceWorker();

  // Ask the browser not to clear saved stories when space runs low.
  try {
    await navigator.storage?.persist?.();
  } catch {}

  const all = read();
  const first = s.images.find((i) => i.src);
  all[s.slug] = {
    slug: s.slug,
    title: s.title,
    storyteller: s.storyteller,
    place: s.place,
    duration: s.duration,
    image: first?.src,
    imageAlt: first?.alt,
    savedAt: Date.now(),
    bytes,
    urls: [audioUrl, pageUrl, ...imageUrls],
  };
  write(all);
  onProgress?.(1);
}

export async function removeStory(slug: string): Promise<void> {
  const all = read();
  const s = all[slug];
  if (s) {
    const cache = await caches.open(SAVED_CACHE);
    await Promise.all(s.urls.map((u) => cache.delete(u)));
  }
  delete all[slug];
  write(all);
}

/** Hands the worker the files this page already loaded, so they're there next time with no connection. */
export function warmServiceWorker() {
  const sw = navigator.serviceWorker?.controller;
  if (!sw) return;
  const urls = new Set<string>();
  for (const e of performance.getEntriesByType("resource")) urls.add(e.name);
  document.querySelectorAll<HTMLScriptElement>("script[src]").forEach((s) => urls.add(s.src));
  document.querySelectorAll<HTMLLinkElement>("link[rel=stylesheet], link[rel=preload], link[rel=icon]").forEach((l) => urls.add(l.href));
  const here = window.location.origin;
  sw.postMessage({ type: "warm", urls: [...urls].filter((u) => u.startsWith(here)) });
}

/** False when the browser reports no connection. */
export function useOnline(): boolean {
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  return online;
}

/** True when LORE was opened from the home screen rather than in a browser tab. */
export function useStandalone(): boolean {
  const [standalone, setStandalone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(display-mode: standalone)");
    const update = () => setStandalone(mq.matches || (navigator as Navigator & { standalone?: boolean }).standalone === true);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return standalone;
}

export function formatBytes(n: number): string {
  if (n < 1024 * 1024) return `${Math.max(1, Math.round(n / 1024))} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}
