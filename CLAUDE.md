# Upper Floor — Website — CLAUDE.md
*Last updated: 2026-09-29 · Owner: Archie Norris · Stage: shipped (production)*

## A · What this folder is
The production marketing website for **Upper Floor** — an ecom **marketing agency** (Meta ads
management + the creative that feeds it; creative-only available). Next.js 14. Part of the Upper Floor venture (the agency that houses Signal + all clients).

## B · The Goal
- **North Star:** a polished agency site that converts visitors into agency enquiries.
- **Done looks like:** production-ready, responsive, deployed on Vercel.
- **Out of scope:** the Signal product, the client portal (separate folders).

## C · Stack
- **Languages:** TypeScript
- **Frameworks:** Next.js 14 (App Router) · React 18 · Tailwind CSS
- **Hosting:** Vercel
- **Run locally:** `npm run dev`
- **Key files:** `app/` · `components/` · `lib/` · `public/` · `README.md`

## D · Decisions
*One line each. Long-form → `memory/decisions.md`.*
- `2026` — Next.js 14 App Router + Tailwind, because it's the standard agency-site stack here
- `2026-08` — `/portfolio` is a link-only client portfolio (no nav link, in sitemap); 15 videos self-hosted in `public/media/portfolio/`, autoplay-muted tap-for-sound
- `2026-08` — never run `next build` while the dev server is up (shared `.next` corrupts)
- `2026-09` — booking is **Cal.com**, not Calendly (Calendly was too slow); one shared
  `CalEmbed` component + `CAL_LINK` in `lib/booking.ts`, embedded on `/` (`#book`) and `/contact` (`#book-call`)
- `2026-09` — booking cards are `max-w-5xl`, never `max-w-3xl` (under ~1000px Cal collapses to a
  tall stacked layout); keep the app.cal.com preconnect/preload in `layout.tsx` and the skeleton
  in `CalEmbed` — ~5s of the load is Cal's own app and can't be optimised from here
- `2026-09` — `/workwithus` is the Meta-ads landing page: self-contained (no nav, no links out),
  noindexed + out of the sitemap, one CTA (`#book` Cal embed). The tap-for-sound clips are shared with `/portfolio`
  via `components/site/SoundVideo.tsx`
- `2026-09-04` — portfolio clips are **lazy by design**: `SoundVideoCard`/`VideoCard` render a lazy
  `<img>` poster (never the `poster` attribute, which browsers fetch eagerly) and `preload="none"`,
  stepping up to `metadata` one screen ahead and `auto` a quarter screen ahead; pass `eager` only
  to the first ~2 above-the-fold cards. `/media/portfolio/*` is cached immutable for a year, so
  **never overwrite a clip in place — add a new stem** (`brand-N`). Encode recipe in
  `memory/decisions.md` (720×1280 H.264 CRF 27, maxrate 1.1 Mbps, AAC 80k, faststart, JPEG poster at 1s)
- `2026-09-04` — new brands ION8, KELV, Dissertation Collective: logos live in `public/media/portfolio/`
  as white-on-transparent PNGs (KELV is a rendered Cinzel-Bold wordmark, the brand has no image logo);
  `/workwithus` gained a 12-clip wall (2-col mobile grid, 6 shown + expand) and a 6-format "Range" row
- `2026-09-08` — company line is **"ecom marketing agency"** (Meta ads + creative), not "content agency":
  titles, metadata, JSON-LD, footer, home copy and `/workwithus` all say so. CTAs are plain "Book a call";
  copy stays friendly (no "qualify"/gatekeeping) and never knocks other agencies
- `2026-09-22` — Meta Pixel `2617859228647373` is **site-wide**: `<MetaPixel />` in the root layout,
  env-gated by `NEXT_PUBLIC_META_PIXEL_ID` (set in Vercel prod + preview, not `.env.local`), fires
  PageView on load and on client-side route changes; `CalEmbed` fires `Schedule` + `Lead` on
  `bookingSuccessfulV2` (Cal deprecated v1) for every embed (`/`, `/contact`, `/workwithus`)
- `2026-09-22` — Meta domain verification tag (`facebook-domain-verification`) lives in root
  `metadata.verification.other` in `app/layout.tsx` — server-rendered into `<head>`; never move it client-side
- `2026-09-23` — **leads belong to Signal, not this repo.** `/api/contact` posts enquiries to
  `signal.upperfloor.co/api/leads` (`lib/leads.ts`, `SIGNAL_LEADS_SECRET`), which stores them and pings
  `#leads` in Slack; Cal.com's webhook points at Signal directly, so there's no Cal route here. Email is
  now OPTIONAL in `/api/contact` — a missing SMTP config can no longer swallow an enquiry
- `2026-09-28` — `/workwithus` offer is a **free Meta ad account audit**, not free creative (Archie + Jack
  signed off): targets established brands, and the fit list names **£15k+/month Meta spend** to match the
  Cal.com spend bands (we price on spend). Copy still friendly, but it now says who it's for; this
  narrows the 2026-09-08 "no gatekeeping" rule. Meta ads for it go in a fresh campaign
- `2026-09-28` — `/workwithus` now **qualifies AND disqualifies**: a "for you if / not for you (yet) if"
  pair (pre-launch, no Meta yet, under £1k/month = not a fit) sits straight under a shorter hero with the
  Cal embed right below it — no clicking to find the calendar. Prices never go on the page (pricing
  ladder: said on the call)
- `2026-09-29` — `/workwithus` books through **Cal's public API, not the embed**: `page.tsx` fetches free
  slots server-side (`lib/cal-api.ts`, ISR 60s) so times are in the HTML, `BookCall` is an instant picker in
  the hero (tap time → name, email, phone, spend band), posting to `/api/book`. Phone is required (Cal
  `attendeePhoneNumber`, E.164). No full calendar: the day strip scrolls ~3 weeks; the Cal embed shows only if slots fail to load. **Any new required
  question in the Cal event breaks API bookings until the picker asks it too.** Other pages keep `CalEmbed`

- `2026-12-22` — **homepage rebuilt for the rebrand** (Upper Floor = ecom **creative** agency, no media buying):
  `app/page.tsx` → `components/home/Home.tsx` + `content.ts` + scoped `home.css` (`.ufh`), Inter via next/font,
  brand kit #FC3401 / #000 / #F5F2EB / #272727. Media in `public/media/home/` (540x960 web cuts, never overwrite in
  place). Loop clips are lazy (lazy `<img>` poster, src only near screen, paused off screen). "apply for free ads"
  posts to `/api/free-ads` → Signal leads (name "Free ads: <domain>", no email). `#book` = `CalEmbed`. Site-wide
  metadata now says "Ecom Creative Agency"; share image `/media/og-upper-floor.png` (1200x630, kit orange)
- `2026-12-22` — **`/workwithus` retired** (Archie: not needed). Page, `/api/book`, `/api/slots` and `lib/cal-api.ts`
  deleted; `/workwithus` 307-redirects to `/` in `next.config.mjs`. Older `/workwithus` notes above are history
  (code is in git before PR 5 if it's ever wanted back)

## E · Memory Map
`memory/` (B.L.A.S.T. scheme): `project-brief` · `task-plan` · `findings` · `progress` ·
`decisions` · `current-strategy` · `next-actions` · `bugs-and-risks` · `session-summaries`.

## F · References
- **Wiki:** [[Obsidian WIKI]] (`../Obsidian WIKI/`)

## Memory & Wiki (3-tier memory system)
- **Memory Save** — when I say *save / wrap up / remember this*, write a dated summary to `memory/session-summaries.md` (newest at top): H1 · TL;DR · What we discussed / decided / next. Never without an explicit trigger.
- **Wiki sync** — durable, cross-project knowledge → ingest up into [[Obsidian WIKI]] (`../Obsidian WIKI/`) and `[[link]]` back; proactively flag at session end.
- Voice/tone → global `~/.claude/CLAUDE.md`.
