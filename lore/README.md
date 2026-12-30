# LORE — Living Oral Record Exchange

*A home for the stories that outlive us.*

The website for LORE: a nonprofit home for stories passed between generations, told by the people who carry them.

This is a standalone Next.js site (App Router, TypeScript, CSS Modules). It lives in its own folder and shares nothing with the Expo app at the repo root.

```bash
cd lore
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Everything comes from the story records

Pages, filters, the map, search, "Echoes" and related stories are all **derived** from story records. No story page is written by hand.

| File | What it is |
| --- | --- |
| `src/data/types.ts` | The `Story` data model (with comments on every field) |
| `src/data/stories.ts` | **12 fictional DEMO records.** Every one is `demo: true` and labelled on the site |
| `src/data/taxonomy.ts` | Story-type descriptions and region order. It only describes; it never limits what appears |
| `src/data/site.ts` | Contact email, social links (placeholders) |
| `src/data/donate-links.ts` | Art of Mastery's Stripe Payment Links for gifts (once and monthly) |
| `src/lib/stories.ts` | The only access layer: queries, facets, filtering, search, related stories |

### Adding real stories

1. Delete the demo records in `src/data/stories.ts`, or change `getAllStories()` in `src/lib/stories.ts` to load from a CMS or database.
2. Give each record `video.src` (MP4/HLS) and `video.subtitles` (WebVTT files by language code). The player switches from simulated demo playback to the real video.
3. Give `thumbnail.src` / `still.src` real photographs. The generated placeholder art is only drawn when `src` is missing.
4. `transcript` is a list of timed segments (`start`, `end`, `original`, `english`, `translations`). It drives the subtitles, the read-along panel and the full transcript. If `original` is left empty, the page says transcription is in progress.
5. `culturalProtocol.level` is one of `open`, `attribution` or `guided`, and its `notes` should be written or approved by the storyteller or community.

### Scale

- Browsing, the map and the search overlay receive a light `StorySummary` (no transcripts).
- The site-wide search fetches `/search-index.json` lazily, the first time it opens.
- Map markers cluster in screen space as you zoom, so thousands of points stay readable.
- The archive shows 24 stories at a time with a "Show more" button. There is no infinite scroll.
- Facets are sorted alphabetically or by the taxonomy, never by popularity.
- Beyond a few thousand records, replace `filterStories` with a prebuilt index (MiniSearch, Pagefind) and paginate `getStorySummaries`.

## The podcast

`/podcast` and the podcast feed at `/podcast/feed.xml` are built from `src/data/podcast.ts`. To add an episode, add one record there (the file's header lists the steps). The MP3s live in the media bucket under `podcast/`, beside the films; the covers and the banner are in `public/podcast/`. The feed lists only episodes with a `published` date, so nothing reaches Apple Podcasts or Spotify until one is set. Submit `https://lorestories.org/podcast/feed.xml` to each directory, then put the show's links in `PODCAST.listenOn`.

## The app (home screen and offline listening)

LORE installs as an app from the browser, with no store: `/get-the-app` explains how on iPhone, Android and computers, and offers Chrome's one-step install where it can.

| File | What it does |
| --- | --- |
| `src/app/manifest.ts` | Name, icons (`public/app/`), full-screen launch, home screen shortcuts |
| `public/sw.js` | Service worker: keeps the last copy of each page, the site's scripts and pictures, and serves saved stories with no connection. Bump `VERSION` when the offline page changes |
| `src/lib/offline.ts` | "Save to listen offline": stores a story's soundtrack, page and pictures on the device, and the list shown at `/saved` |
| `src/components/app/AppRuntime.tsx` | Registers the worker (production builds only) |

Saved soundtracks are downloaded from the media bucket, so the R2 bucket `lore-films` has a CORS rule allowing GET from lorestories.org (and localhost for testing). With no connection, a story opens in Listen mode.

Later, the same site can go into Google Play as a Trusted Web Activity (Bubblewrap, plus `/.well-known/assetlinks.json`), and into the App Store wrapped with features of its own.

## Forms

The Share a Story, Contact, Newsletter and Support forms post to `/api/*`, and `src/lib/intake.ts` checks each one and emails it to LORE's inbox (`FORMS_TO_EMAIL`) through Cloudflare Email Routing, from `forms@lorestories.org`. Hitting Reply answers the person who wrote in. The inbox must be a verified destination address in Email Routing. Newsletter sign-ups arrive in the inbox too, unless MailerLite keys are set, in which case they go straight onto the list. Resend can stand in for Cloudflare email if needed.

Until `FORMS_TO_EMAIL` is set, the live site answers "not connected yet" rather than dropping messages, and `npm run dev` just logs them. The privacy note is at `/privacy`.

## Settings

Everything that differs between environments is an environment variable, listed in `.env.example`. `NEXT_PUBLIC_*` values are baked in at build time: they live in `.env.production`, which is committed because none of them are secret. The important ones:

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The public web address. Link previews (the share image) are built from it |
| `NEXT_PUBLIC_MEDIA_BASE` | Where the films are served from (the R2 bucket's public address) |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_YOUTUBE_URL`, `NEXT_PUBLIC_INSTAGRAM_URL` | Public links |

## Hosting on Cloudflare

The site runs on Cloudflare Workers through the [OpenNext adapter](https://opennext.js.org/cloudflare). Pages are prerendered and served as static assets; only the form endpoints run code.

```bash
npm run preview          # build and run locally in the Workers runtime (http://localhost:8787)
npx wrangler login       # once
npx wrangler secret put FORMS_TO_EMAIL      # LORE's inbox, verified in Email Routing
npm run deploy
```

The site answers on lorestories.org and www.lorestories.org (`routes` in `wrangler.jsonc`). For local secrets, put them in `.dev.vars`.

## Films

The films are not in git and are not uploaded with the site (`public/.assetsignore`). Make web-sized copies with

```bash
bash scripts/films/encode.sh <folder of originals> <output folder>
```

(1080p H.264, about 3.5 Mbps, streams before it finishes downloading), upload the output to an R2 bucket with public access on a subdomain such as `media.`, and set `NEXT_PUBLIC_MEDIA_BASE` to that address. Each film is `<slug>.mp4`.

## Design notes

- Type: Cormorant Garamond (display), Newsreader (reading), Instrument Sans (labels).
- Palette: paper, ink, clay, ochre, moss and firelight, defined as tokens in `src/app/globals.css`.
- Motion is slow and respects `prefers-reduced-motion`.
- There are no view counts, likes, trending lists or "recommended for you". Related stories are linked by place, theme and kind of story.

## The Journal (blog)

`/blog` lists long-form articles, and `/blog/[slug]` renders each one. All of it comes from `src/data/blog.ts`: title, summary, author, photograph (with credit), body, sources and the LORE stories it links to. Articles are written by LORE under pen names, and the site says so; to credit a real collaborator, change the name in `AUTHORS` once they have agreed. Article photographs are Pexels stock images in `public/blog/`. `blogSitemapEntries()` in `src/lib/blog.ts` gives the sitemap entries.
