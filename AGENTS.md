# AGENTS.md

Rules for any agent working in this repo.
Common rules in `/Users/jametirakarn/.agents/AGENTS.md` apply too.

## What this is

Single-page Astro 5 static portfolio for Theerakarn Maiwong, served at `https://theerakarnm.dev`.
Thai first, English second, "print shop" visual language.
`SPEC.md` is the source of truth for scope and decisions.

## Hard rules

- `design-export/` is read-only reference. Never edit it.
- Never touch `.env`, CI config or deployment settings.
- Dependencies allowed: `astro`, `@astrojs/sitemap`, `gsap`, `satori`, `@resvg/resvg-js` (OG image and icons) (`zod` comes from `astro/zod`).
  Anything else needs the owner's approval first.
- No React, Tailwind or UI library. Eukron components are plain `.astro` with scoped CSS.
- Every visible string comes from `src/data/content.json`, validated by the Zod schema in `src/data/schema.ts`.
  Never hard-code copy in components.
- Never invent metrics, clients, testimonials, dates, URLs or claims.
  If a fact is missing, list it as an open question.
- Never publish hospital names, patient data, claim amounts or phone numbers.
- No `AggregateRating` or `Review` JSON-LD, ever.
- Eukron is a founder project, never an `Organization`.
- Items with a null url in content.json (Gooroo, YNW) render without links.
- Out of scope: extra pages, blog, CMS, analytics, cookie banner, dark mode, i18n routing, `<nav>`.
- Never use the em dash. Use "-".

## Layout

- `src/data/` content, Zod schema, `chrome.json` (decorative print marks, aria-hidden).
- `src/components/eukron/` design-system parts. `src/components/sections/` the 9 page sections.
- `src/components/seo/` head, JSON-LD, fact summary. `src/lib/` pure builders (SEO, JSON-LD, Markdown).
- `src/scripts/folio-motion.ts` the only client script (port of `design-export/source/motion/src/main.ts`).
- `src/pages/` `index.astro` plus text endpoints: `llms.txt`, `llms-full.txt`, `index.md`, `robots.txt`.
- `tests/` `node:test` checks against `dist/`.

## Motion rules

- Keep `data-m` hooks and the DOM shape the motion selects by (`MisregText` plates, `TearCard` third child, `SpecRow` roller).
- Animate only transform, opacity (instant cuts) and clip-path.
- Pins only at `(min-width: 760px) and (min-height: 680px)`, via CSS sticky.
- The HTML/CSS is the finished frame. No JS or reduced motion must still read complete.
- Opening (1.15 s) plays once.

## Commands

- `npm run dev` dev server.
- `npm run build` must finish with zero errors and zero warnings.
- `npm test` builds, then runs `tests/*.test.mjs` against `dist/`.

## Commits

Conventional Commits, subject under about 50 chars, imperative, capitalized, no period.
One logical change per commit. No co-author trailers.

## Done means

Build clean, tests pass, and list which checks ran and which were left out.
