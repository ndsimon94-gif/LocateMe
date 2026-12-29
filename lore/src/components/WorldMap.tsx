"use client";

import { geoEqualEarth, geoGraticule10, geoPath } from "d3-geo";
import { select } from "d3-selection";
import { zoom as d3zoom, zoomIdentity, type ZoomBehavior, type ZoomTransform } from "d3-zoom";
import "d3-transition";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { go } from "@/lib/preview";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import landTopo from "world-atlas/land-110m.json";
import { formatDuration, type KinGroup, type StorySummary } from "@/lib/stories";
import { Still } from "./Still";
import styles from "./WorldMap.module.css";

const topo = landTopo as unknown as Topology<{ land: GeometryCollection }>;
const LAND = feature(topo, topo.objects.land);
const SPHERE = { type: "Sphere" } as const;
const GRATICULE = geoGraticule10();

const REGION_VIEWS: { name: string; center: [number, number]; k: number }[] = [
  { name: "Africa", center: [18, 3], k: 2.3 },
  { name: "Asia", center: [95, 32], k: 2 },
  { name: "Europe", center: [12, 50], k: 3.2 },
  { name: "North America", center: [-95, 38], k: 2.1 },
  { name: "South America", center: [-60, -18], k: 2.3 },
  { name: "Oceania", center: [155, -18], k: 2.3 },
];

/** Old-atlas names for the waters, set in italic between the lights. */
const SEAS: { name: string; at: [number, number] }[] = [
  { name: "Pacific Ocean", at: [-140, -8] },
  { name: "Atlantic Ocean", at: [-36, 12] },
  { name: "Indian Ocean", at: [78, -24] },
  { name: "Southern Ocean", at: [10, -58] },
];

interface Cluster {
  key: string;
  x: number;
  y: number;
  stories: StorySummary[];
}

/** Markers closer than this many screen pixels gather into one. */
const CLUSTER_PX = 26;

/** A small, repeatable random number from a string, so every story's lantern flickers its own way. */
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return ((h >>> 0) % 10000) / 10000;
}

/** A fixed night sky, the same on every visit. */
const STARS = Array.from({ length: 170 }, (_, i) => {
  const r = (n: number) => hash(`${i}:${n}`);
  return { x: r(1), y: r(2), size: 0.4 + r(3) * r(3) * 1.6, twinkle: r(4) < 0.28, delay: r(5) * 8, dur: 3 + r(6) * 5 };
});

/** A gentle arc between two points, bowed to one side like a thread laid over the world. */
function arc(a: [number, number], b: [number, number]): string {
  const [x1, y1] = a;
  const [x2, y2] = b;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const bow = 0.22;
  // Always bow "upward" on screen, so threads read as arches.
  const sign = dx >= 0 ? -1 : 1;
  const cx = mx + sign * -dy * bow;
  const cy = my + sign * dx * bow;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

export function WorldMap({
  stories,
  variant = "section",
  threads = [],
  className = "",
}: {
  stories: StorySummary[];
  variant?: "section" | "full";
  /** "One Story, Many Peoples" groups to offer as threads across the map (full map only). */
  threads?: KinGroup[];
  className?: string;
}) {
  const router = useRouter();
  const box = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const zoomRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [t, setT] = useState<ZoomTransform>(zoomIdentity);
  const [active, setActive] = useState<{ id: string; pinned: boolean } | null>(null);
  const [thread, setThread] = useState<string | null>(null);
  const [lit, setLit] = useState(false);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Measure.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // The lanterns are lit one by one, west to east, the first time the map is seen.
  useEffect(() => {
    if (!size.w || lit) return;
    const timer = setTimeout(() => setLit(true), 3200);
    return () => clearTimeout(timer);
  }, [size.w, lit]);

  /**
   * The drawable world. On a tall phone screen the full map is drawn wider
   * than the viewport, filling its height, and can be panned side to side.
   */
  const extent = useMemo(() => {
    const worldW = variant === "full" ? Math.max(size.w, size.h * 1.7) : size.w;
    const x0 = (size.w - worldW) / 2;
    return { x0, x1: x0 + worldW };
  }, [size, variant]);

  const projection = useMemo(() => {
    if (!size.w) return null;
    const padX = variant === "full" ? 28 : 14;
    const padTop = variant === "full" ? (size.w < 640 ? 96 : 150) : 14;
    const padBottom = variant === "full" ? (size.w < 640 ? 72 : 64) : 14;
    return geoEqualEarth().fitExtent(
      [
        [extent.x0 + padX, padTop],
        [extent.x1 - padX, size.h - padBottom],
      ],
      SPHERE,
    );
  }, [size, variant, extent]);

  const paths = useMemo(() => {
    if (!projection) return null;
    const p = geoPath(projection);
    return { land: p(LAND) ?? "", sphere: p(SPHERE) ?? "", grat: p(GRATICULE) ?? "" };
  }, [projection]);

  const projected = useMemo(() => {
    if (!projection) return [];
    return stories
      .map((s) => ({ s, p: projection(s.coordinates) }))
      .filter((d): d is { s: StorySummary; p: [number, number] } => !!d.p);
  }, [stories, projection]);

  const threadList = useMemo(
    () => (variant === "full" ? threads.filter((g) => stories.some((s) => s.kin.includes(g.name))) : []),
    [threads, stories, variant],
  );
  const openThread = thread ? threadList.find((g) => g.name === thread) ?? null : null;

  // Zoom & pan.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !size.w) return;
    const z = d3zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 14])
      .translateExtent([
        [extent.x0, 0],
        [extent.x1, size.h],
      ])
      .filter((event: Event & { button?: number; ctrlKey?: boolean; metaKey?: boolean; touches?: TouchList }) => {
        if (event.type === "wheel") return variant === "full" || !!event.ctrlKey || !!event.metaKey;
        if (event.type.startsWith("touch")) return variant === "full" || (event.touches?.length ?? 0) > 1;
        return !event.button;
      })
      .on("zoom", (e) => setT(e.transform));
    zoomRef.current = z;
    select(svg).call(z).on("dblclick.zoom", null);
    // Re-apply constraints for the new extent.
    z.translateBy(select(svg), 0, 0);
    return () => {
      select(svg).on(".zoom", null);
    };
  }, [size, variant, extent]);

  const zoomTo = useCallback((next: ZoomTransform, ms = 1200) => {
    const svg = svgRef.current;
    if (!svg || !zoomRef.current) return;
    select(svg).transition().duration(ms).call(zoomRef.current.transform, next);
  }, []);

  const zoomBy = (k: number) => {
    const svg = svgRef.current;
    if (!svg || !zoomRef.current) return;
    select(svg).transition().duration(700).call(zoomRef.current.scaleBy, k);
  };

  const focusOn = (center: [number, number], k: number) => {
    if (!projection) return;
    const p = projection(center);
    if (!p) return;
    setActive(null);
    zoomTo(zoomIdentity.translate(size.w / 2, size.h / 2).scale(k).translate(-p[0], -p[1]));
  };

  // While a thread is followed, only its tales are lit; the rest wait as faint embers.
  const inThread = useCallback((s: StorySummary) => !thread || s.kin.includes(thread), [thread]);

  // Cluster in screen space at the current zoom.
  const clusters = useMemo(() => {
    const out: Cluster[] = [];
    for (const { s, p } of projected) {
      if (!inThread(s)) continue;
      const [x, y] = t.apply(p);
      const near = out.find((c) => Math.hypot(c.x - x, c.y - y) < CLUSTER_PX);
      if (near) {
        const n = near.stories.length;
        near.x = (near.x * n + x) / (n + 1);
        near.y = (near.y * n + y) / (n + 1);
        near.stories.push(s);
      } else out.push({ key: s.id, x, y, stories: [s] });
    }
    return out;
  }, [projected, t, inThread]);

  const embers = useMemo(
    () => (thread ? projected.filter(({ s }) => !inThread(s)).map(({ s, p }) => ({ id: s.id, p: t.apply(p) })) : []),
    [projected, t, thread, inThread],
  );

  // Keep the preview attached to its marker as the map moves.
  const activeLive = active && clusters.find((c) => c.stories.some((s) => s.id === active.id));
  const activeStory = activeLive?.stories.find((s) => s.id === active!.id) ?? null;

  /** Where each story sits on screen right now. */
  const screenOf = useMemo(() => {
    const m = new Map<string, [number, number]>();
    for (const { s, p } of projected) m.set(s.id, t.apply(p));
    return m;
  }, [projected, t]);

  // Threads: the followed group's tales joined west to east, or the kin of the story under the pointer.
  const threadArcs = useMemo(() => {
    if (variant !== "full") return [];
    if (thread) {
      const pts = projected
        .filter(({ s }) => s.kin.includes(thread))
        .sort((a, b) => a.s.coordinates[0] - b.s.coordinates[0])
        .map(({ s }) => screenOf.get(s.id)!);
      return pts.slice(1).map((b, i) => ({ key: `${thread}-${i}`, d: arc(pts[i], b), i }));
    }
    if (activeStory && activeStory.kin.length) {
      const from = screenOf.get(activeStory.id)!;
      return projected
        .filter(({ s }) => s.id !== activeStory.id && s.kin.some((k) => activeStory.kin.includes(k)))
        .map(({ s }, i) => ({ key: `${activeStory.id}-${s.id}`, d: arc(from, screenOf.get(s.id)!), i }));
    }
    return [];
  }, [variant, thread, activeStory, projected, screenOf]);

  const open = (c: Cluster, pointerType?: string) => {
    if (c.stories.length > 1) {
      if (!projection) return;
      const pts = c.stories.map((s) => projection(s.coordinates)!).filter(Boolean);
      const xs = pts.map((p) => p[0]);
      const ys = pts.map((p) => p[1]);
      const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
      const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
      const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), 1);
      const k = Math.min(14, Math.max(t.k * 2, (Math.min(size.w, size.h) * 0.5) / span));
      zoomTo(zoomIdentity.translate(size.w / 2, size.h / 2).scale(k).translate(-cx, -cy));
      setActive(null);
      return;
    }
    // On touch, the first tap previews and the second opens.
    if (pointerType === "touch" && !(active?.pinned && active.id === c.stories[0].id)) {
      setActive({ id: c.stories[0].id, pinned: true });
      return;
    }
    go(`/stories/${c.stories[0].slug}`, router.push);
  };

  const hover = (c: Cluster | null) => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    if (c) {
      if (c.stories.length === 1) setActive({ id: c.stories[0].id, pinned: false });
    } else {
      leaveTimer.current = setTimeout(() => setActive((a) => (a?.pinned ? a : null)), 260);
    }
  };

  /** Let the map choose: fly to one lantern somewhere in the world and open it. */
  const wander = () => {
    if (!projection) return;
    const pool = projected.filter(({ s }) => inThread(s) && s.id !== active?.id);
    if (!pool.length) return;
    const { s, p } = pool[Math.floor(Math.random() * pool.length)];
    const k = 9;
    const tx = size.w / 2 - p[0] * k;
    const ty = size.h * (size.w < 640 ? 0.32 : 0.55) - p[1] * k;
    setActive(null);
    zoomTo(zoomIdentity.translate(tx, ty).scale(k), 1800);
    setTimeout(() => setActive({ id: s.id, pinned: true }), 1850);
  };

  const follow = (name: string | null) => {
    setActive(null);
    setThread((cur) => (cur === name ? null : name));
    if (name && t.k > 1.01) zoomTo(zoomIdentity);
  };

  const compact = size.w < 640;
  const preview = activeLive && activeStory ? { c: activeLive, s: activeStory } : null;
  const places = new Set(stories.map((s) => `${s.place}|${s.country}`)).size;
  const fade = Math.max(0, Math.min(1, (3.2 - t.k) / 1.6));

  return (
    <div
      className={`${styles.map} ${styles[variant]} ${lit ? "" : styles.igniting} ${thread ? styles.following : ""} ${className}`}
      ref={box}
    >
      {/* The sky behind the world. It drifts a little as the map is moved. */}
      <div
        className={styles.sky}
        aria-hidden="true"
        style={{ transform: `translate(${((t.x / t.k) * 0.05).toFixed(1)}px, ${((t.y / t.k) * 0.05).toFixed(1)}px)` }}
      >
        {size.w > 0 &&
          STARS.map((s, i) => (
            <span
              key={i}
              className={s.twinkle ? styles.twinkle : styles.star}
              style={{
                left: `${s.x * 100}%`,
                top: `${s.y * 100}%`,
                width: s.size,
                height: s.size,
                animationDelay: `${s.delay}s`,
                animationDuration: `${s.dur}s`,
              }}
            />
          ))}
        <span className={styles.shooting} />
      </div>

      <svg
        ref={svgRef}
        className={styles.svg}
        width={size.w}
        height={size.h}
        role="group"
        aria-label={`Map of stories in the archive: ${stories.length} stories from ${places} places`}
        onClick={(e) => {
          if (e.target === svgRef.current) setActive(null);
        }}
      >
        <defs>
          <pattern id="lore-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="5" className={styles.hatch} />
          </pattern>
          <radialGradient id="lore-ocean" cx="50%" cy="45%" r="62%">
            <stop offset="0" stopColor="#221c16" />
            <stop offset="0.75" stopColor="#17130f" />
            <stop offset="1" stopColor="#0f0c09" />
          </radialGradient>
          <linearGradient id="lore-land" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a3127" />
            <stop offset="1" stopColor="#2b241c" />
          </linearGradient>
          <radialGradient id="lore-lantern">
            <stop offset="0" stopColor="#ffd9a0" stopOpacity="0.85" />
            <stop offset="0.28" stopColor="#e9a35e" stopOpacity="0.42" />
            <stop offset="1" stopColor="#d9a36a" stopOpacity="0" />
          </radialGradient>
        </defs>
        {paths && (
          <g transform={t.toString()}>
            <path d={paths.sphere} className={styles.halo} />
            <path d={paths.sphere} fill="url(#lore-ocean)" className={styles.sphere} />
            <path d={paths.grat} className={styles.graticule} />
            <path d={paths.land} className={styles.coastGlow} />
            <path d={paths.land} fill="url(#lore-land)" className={styles.land} />
            <path d={paths.land} fill="url(#lore-hatch)" className={styles.landHatch} style={{ opacity: 0.6 * Math.max(0, 1 - (t.k - 1) / 2.5) }} />
            <path d={paths.land} className={styles.coastEcho} transform="translate(1.1 0.9)" />
          </g>
        )}

        {/* Sea names, fading as you come closer. */}
        {projection && fade > 0 && (
          <g className={styles.seas} style={{ opacity: fade, fontSize: Math.max(8, Math.min(15, size.w / 95)) }} aria-hidden="true">
            {SEAS.map((sea, i) => {
              const p = projection(sea.at);
              if (!p) return null;
              const [x, y] = t.apply(p);
              if (x < -100 || x > size.w + 100) return null;
              return (
                <text key={i} x={x} y={y} className={styles.sea}>
                  {sea.name}
                </text>
              );
            })}
          </g>
        )}

        {/* Faint embers: the stories outside the thread being followed. */}
        {embers.length > 0 && (
          <g aria-hidden="true">
            {embers.map((e) => (
              <circle key={e.id} cx={e.p[0]} cy={e.p[1]} r="1.6" className={styles.ember} />
            ))}
          </g>
        )}

        {/* Golden threads between tales that are kin. */}
        {threadArcs.length > 0 && (
          <g className={styles.threads} aria-hidden="true" key={thread ?? activeStory?.id}>
            {threadArcs.map((a) => (
              <g key={a.key}>
                <path d={a.d} className={styles.threadGlow} />
                <path
                  d={a.d}
                  pathLength={1}
                  className={styles.thread}
                  style={{ animationDelay: `${Math.min(a.i, 14) * (thread ? 140 : 40)}ms` }}
                />
                {thread && (
                  <circle r="1.8" className={styles.spark}>
                    <animateMotion dur={`${4 + (a.i % 3)}s`} begin={`${(a.i * 0.37).toFixed(2)}s`} repeatCount="indefinite" path={a.d} />
                  </circle>
                )}
              </g>
            ))}
          </g>
        )}

        <g>
          {clusters.map((c) => {
            const single = c.stories.length === 1;
            const s = c.stories[0];
            const isActive = activeLive?.key === c.key;
            const label = single
              ? `${s.title}, told by ${s.storyteller}. ${s.place}, ${s.country}.`
              : `${c.stories.length} stories in this area. Zoom in.`;
            const h = hash(s.id);
            const ignite = lit ? undefined : `${Math.max(0, Math.min(1, c.x / Math.max(size.w, 1))) * 1900 + h * 400}ms`;
            return (
              <a
                key={c.key}
                href={single ? `/stories/${s.slug}` : "#"}
                aria-label={label}
                className={`${styles.marker} ${isActive ? styles.markerActive : ""}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && hover(c)}
                onPointerLeave={(e) => e.pointerType === "mouse" && hover(null)}
                onFocus={() => single && setActive({ id: s.id, pinned: false })}
                onBlur={() => setActive((a) => (a?.pinned ? a : null))}
                onClick={(e) => {
                  e.preventDefault();
                  const pt = (e.nativeEvent as PointerEvent).pointerType;
                  open(c, pt);
                }}
              >
                <g transform={`translate(${c.x.toFixed(1)} ${c.y.toFixed(1)})`}>
                  <g className={styles.lamp} style={{ animationDelay: ignite }}>
                    <circle r="26" className={styles.hit} />
                    {single ? (
                      <>
                        <circle
                          r="15"
                          fill="url(#lore-lantern)"
                          className={styles.glow}
                          style={{ animationDelay: `${(-h * 6).toFixed(2)}s`, animationDuration: `${(2.6 + h * 2.8).toFixed(2)}s` }}
                        />
                        <circle r="7.5" className={styles.ring} style={{ animationDelay: `${(-h * 5).toFixed(2)}s` }} />
                        <circle r="2.6" className={styles.dot} />
                      </>
                    ) : (
                      <>
                        <circle
                          r={20 + Math.min(14, c.stories.length * 1.2)}
                          fill="url(#lore-lantern)"
                          className={styles.glow}
                          style={{ animationDelay: `${(-h * 6).toFixed(2)}s`, animationDuration: `${(3 + h * 3).toFixed(2)}s` }}
                        />
                        <circle r={11 + Math.min(9, c.stories.length * 0.7)} className={styles.cluster} />
                        <text className={styles.count} dy="0.34em">
                          {c.stories.length}
                        </text>
                      </>
                    )}
                  </g>
                </g>
              </a>
            );
          })}
        </g>
      </svg>

      {variant === "full" && <Compass className={styles.compass} />}

      {variant === "full" && (
        <header className={styles.cartouche}>
          <p className={styles.kicker}>The LORE atlas</p>
          <h1 className={styles.title}>
            Where the stories <em>are told</em>
          </h1>
          <p className={styles.sub}>
            {stories.length} stories, each a light in the place it belongs to.
          </p>
          <nav className={styles.regions} aria-label="Travel to a region">
            <button type="button" onClick={() => zoomTo(zoomIdentity)} className={styles.region}>
              The whole world
            </button>
            {REGION_VIEWS.filter((r) => stories.some((s) => s.region === r.name)).map((r) => (
              <button type="button" key={r.name} className={styles.region} onClick={() => focusOn(r.center, r.k)}>
                {r.name}
              </button>
            ))}
          </nav>
        </header>
      )}

      {preview && (
        <div
          className={`${styles.preview} ${compact ? styles.previewDocked : ""}`}
          style={
            compact
              ? undefined
              : {
                  left: Math.min(Math.max(preview.c.x, 160), size.w - 160),
                  top: preview.c.y,
                  transform: preview.c.y > 320 ? "translate(-50%, calc(-100% - 24px))" : "translate(-50%, 24px)",
                }
          }
          onPointerEnter={() => leaveTimer.current && clearTimeout(leaveTimer.current)}
          onPointerLeave={() => hover(null)}
        >
          <Link href={`/stories/${preview.s.slug}`} className={styles.previewLink}>
            <Still image={preview.s.thumbnail} className={styles.previewImg} focus="center" />
            <span className={styles.previewBody}>
              <span className={styles.previewPlace}>
                {preview.s.place === preview.s.country ? preview.s.country : `${preview.s.place}, ${preview.s.country}`}
              </span>
              <span className={styles.previewTitle}>{preview.s.title}</span>
              <span className={styles.previewMeta}>
                Told by {preview.s.storyteller}
                <br />
                {preview.s.community}
                {preview.s.languageEndonym || preview.s.language ? ` · ${preview.s.languageEndonym ?? preview.s.language}` : ""}
              </span>
              <span className={styles.previewCta}>
                Listen · {formatDuration(preview.s.duration)} <span aria-hidden="true">→</span>
              </span>
            </span>
          </Link>
          {variant === "full" && preview.s.kin.length > 0 && (
            <div className={styles.previewKin}>
              <span>Also told far away:</span>
              {preview.s.kin.map((k) => (
                <button key={k} type="button" className={styles.kinLink} onClick={() => follow(k)}>
                  {k}
                </button>
              ))}
            </div>
          )}
          {compact && (
            <button type="button" className={styles.previewClose} onClick={() => setActive(null)} aria-label="Close preview">
              ×
            </button>
          )}
        </div>
      )}

      {threadList.length > 0 && (
        <div className={styles.threadBar}>
          {openThread && (
            <div className={styles.threadNote} aria-live="polite">
              <p className={styles.threadName}>{openThread.name}</p>
              <p>{openThread.note}</p>
              <p className={styles.threadMeta}>
                Told in {openThread.countries.join(" · ")}
                {" — "}
                <Link href={`/explore?tale=${encodeURIComponent(openThread.name)}`}>read them side by side →</Link>
              </p>
            </div>
          )}
          <div className={styles.threadChips} role="group" aria-label="Follow a thread between tales told in different places">
            <span className={styles.threadLabel}>Follow a thread</span>
            {threadList.map((g) => (
              <button
                key={g.name}
                type="button"
                className={styles.threadChip}
                aria-pressed={thread === g.name}
                onClick={() => follow(g.name)}
              >
                {g.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className={styles.controls}>
        <button type="button" onClick={() => zoomBy(1.8)} aria-label="Zoom in">
          +
        </button>
        <button type="button" onClick={() => zoomBy(1 / 1.8)} aria-label="Zoom out">
          −
        </button>
        {t.k > 1.01 && (
          <button type="button" onClick={() => zoomTo(zoomIdentity)} aria-label="Show the whole world" className={styles.reset}>
            ◯
          </button>
        )}
      </div>

      <button
        type="button"
        className={styles.wander}
        onClick={wander}
        aria-label={compact && variant === "full" ? "Let the map choose a story" : undefined}
      >
        <span aria-hidden="true" className={styles.wanderStar}>
          ✦
        </span>
        {compact ? (variant === "full" ? null : "Surprise me") : "Let the map choose a story"}
      </button>

      {variant === "section" && (
        <p className={styles.legend}>
          {stories.length} {stories.length === 1 ? "story" : "stories"} · {places} {places === 1 ? "place" : "places"}
        </p>
      )}

      <ul className="sr-only">
        {stories.map((s) => (
          <li key={s.id}>
            <Link href={`/stories/${s.slug}`}>
              {s.title} — {s.storyteller}, {s.place}, {s.country}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A hand-drawn compass rose, in the corner like the old maps. */
function Compass({ className }: { className?: string }) {
  const pts = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg className={className} viewBox="-60 -60 120 120" aria-hidden="true">
      <circle r="44" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="0.8" />
      <circle r="40" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="0.5" strokeDasharray="1 2.4" />
      {pts.map((a) => {
        const long = a % 90 === 0;
        const r = long ? 52 : 30;
        const w = long ? 7 : 5;
        return (
          <g key={a} transform={`rotate(${a})`}>
            <path d={`M0 ${-r} L${w} 0 L0 0 Z`} fill="currentColor" fillOpacity={long ? 0.75 : 0.4} />
            <path d={`M0 ${-r} L${-w} 0 L0 0 Z`} fill="currentColor" fillOpacity={long ? 0.3 : 0.15} />
          </g>
        );
      })}
      <circle r="3" fill="currentColor" />
      <text y="-54" textAnchor="middle" fontSize="10" fill="currentColor" style={{ fontFamily: "var(--font-display)" }}>
        N
      </text>
    </svg>
  );
}
