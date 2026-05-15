# Hithaishi — cinematic portfolio (Next.js)

Legacy static site lives in repo root (`index.html`). **This app** is under `web/`.

## Phase 1

Next.js 16 + TS + Tailwind v4 tokens, Syne + JetBrains Mono, Lenis, Framer LazyMotion, GSAP registration, Zustand theme/motion, shell + grain.

## Phase 2

Cinematic intro, hero + R3F particle field (desktop fine pointer), custom cursor, profile image.

## Phase 3

Floating + mobile nav (6 sections), Lenis + ScrollTrigger, anchor smooth scroll, `ScrollReveal`, bento `#overview`, contact band.

## Phase 4

Project data + cinematic cards + Zustand modal + filters (`#projects`).

## Phase 5

- **Hackathons** (`#hackathons`) — `src/data/hackathons.ts` (FLOW + reserve slot), mission cards with horizontal snap on mobile, **`HackathonModal`** (portal `z-[510]`).
- **Research hub** (`#research`) — filter chips (All / Medium / Papers / Speaking), three animated columns, data in `src/data/blogs.ts` + `src/data/research.ts` (draft flags), Medium profile link, MDX handoff note in UI.
- **Nav** — `Trophy` + `BookOpen` entries; page order: Hero → Bento → Projects → Hackathons → Research → Contact.

## Phase 6

- **Portfolio assistant** — `PortfolioAssistant` in `client-chrome` (floating launcher `z-[515]`, panel `z-[520]`), Zustand `assistant-store`.
- **API** — `POST /api/chat` (`src/app/api/chat/route.ts`) uses `@google/generative-ai` + `gemini-2.0-flash` with `buildKnowledgePack()` (`src/lib/ai/knowledge-pack.ts`). Missing key returns `{ code: "NO_API_KEY" }` (HTTP 200); UI falls back to `fallback-replies.ts`.
- **Env** — copy `web/.env.example` to `.env.local` and set `GEMINI_API_KEY`.

## Phase 7

- **Contact** — `#contact` adds **`ContactTerminal`**: cyber uplink panel, quick subject chips, honeypot field, loading/success states, optional “demo mode” when Firestore is not wired.
- **API** — `POST /api/contact` (`src/app/api/contact/route.ts`) validates input, applies per-IP rate limit (`src/lib/contact/rate-limit.ts`), writes **`contact_submissions`** via **Firebase Admin** (`src/lib/firebase/admin.ts`). Without Admin env vars the handler returns `{ ok: true, stored: false }` (no throw).
- **Analytics** — **`FirebaseAnalytics`** in `providers.tsx` logs `page_view` when all `NEXT_PUBLIC_FIREBASE_*` + `MEASUREMENT_ID` are set; otherwise it no-ops.
- **Env** — see `web/.env.example` for Admin + public web config.

## Phase 8

- **Performance** — Below-the-fold sections (`BentoGrid`, `ProjectsShowcase`, `HackathonsSection`, `ResearchHub`, `ContactBand`) load via `next/dynamic` with **`SectionSkeleton`**; `next.config.ts` uses **`optimizePackageImports`** for `lucide-react`, `framer-motion`, and R3F packages. Hero stays static for LCP; WebGL hero was already device-gated.
- **SEO / deploy** — **`src/lib/site.ts`** centralises title/description/social URLs; **`app/sitemap.ts`** + **`app/robots.ts`**; **`JsonLd`** (Person + WebSite) in root layout; metadata **`keywords`**, **`alternates.canonical`**, expanded OpenGraph. Set **`NEXT_PUBLIC_SITE_URL`** on Vercel (or Netlify) to your production origin.
- **Accessibility** — **`useFocusTrap`** on project, hackathon, and assistant dialogs; visible **`focus-visible`** rings on floating nav + mobile dock; **`aria-current="page"`** on active nav links; close buttons have explicit **`aria-label`**; **`#main`** uses **`tabIndex={-1}`** so “Skip to main” can move focus correctly.
- **Responsive** — Mobile dock links meet a **44×44px** minimum touch target (`min-h` / `min-w`).

## Commands

```bash
cd web
npm run dev
npm run build
```

**Resumes:** add two PDFs to `web/public/` with these exact names so the hero and contact downloads work: `resume-cybersecurity.pdf`, `resume-software-developer.pdf`. To use different filenames, edit `src/config/resumes.ts`.

## Next

Optional hardening: Web Vitals reporting, E2E tests, Turnstile on `/api/contact`, or MDX-backed research posts.
