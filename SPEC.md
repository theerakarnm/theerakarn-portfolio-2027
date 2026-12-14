# SPEC - theerakarnm.dev portfolio in Astro (SEO + AIEO)

Status: **DRAFT for review. Nothing is scaffolded or installed.** Build starts only after you reply "approved".

Format: the `to-spec` template (Problem, Solution, User Stories, Implementation Decisions, Testing, Out of Scope, Notes) plus the sections you asked for (structure, component map, data flow, main.ts port, SEO, AIEO, budget, open questions).
The `to-spec` skill normally publishes to an issue tracker. You asked for a root `SPEC.md`, so I did not publish anywhere.

Inputs read in full: `design-export/README.md`, `content/content.json`, `static/index.html` and its 4 CSS files, `source/motion/src/main.ts` and its package.json, `design-system/eukron/{tokens.json,components/bundle.js,bundle.css}`. The `reference/*.png` files (1440x7852, 420x12452) are the visual target.
`design-export/` is a copy of the zip placed in the repo. It stays read-only.

---

## Problem Statement

The portfolio exists only as a design export: an 86 KB HTML file of inline styles, a pre-built motion bundle, and React-only design-system components. It has no real SEO (generic title, no canonical, no structured data, no sitemap) and nothing for AI engines (no llms.txt, no Markdown alternate, no bot policy). It cannot be maintained, since every string lives inside inline styles. A recruiter, client, search crawler or LLM agent that does not run JavaScript must still read the full, correct page.

## Solution

An Astro 5 static site, one page, visually identical to the export. Each Eukron component and each section becomes a plain `.astro` component with scoped CSS. All copy comes from one Zod-validated data file. The motion is the export's `main.ts`, ported (not rewritten) into one client script. The page ships complete SEO (meta, OG, JSON-LD `@graph`, sitemap, robots) and AIEO (`/llms.txt`, `/llms-full.txt`, `/index.md`, a visible fact summary, explicit AI-bot allow rules). The HTML is the finished frame of every motion beat, so no-JS, reduced-motion and crawlers read everything.

---

## Project structure

```
astro.config.mjs        site: https://theerakarnm.dev, integrations: [sitemap()], output: static
package.json            astro, @astrojs/sitemap, gsap (zod comes from astro)
tsconfig.json           astro/tsconfigs/strict
SPEC.md
design-export/          read-only
public/
  favicon.svg           (pending approval, Q5)
  (favicon.ico, apple-touch-icon.png only if Q5 allows a rasterizer)
src/
  data/
    schema.ts           Zod schemas + inferred types for content and chrome
    content.json        copy of design-export/content/content.json (export stays untouched)
    chrome.json         decorative print-furniture strings (Q2)
    content.ts          parse(content.json) once, export typed `content`
  styles/
    fonts.css tokens.css eukron-components.css page.css   (ported from export, see "CSS")
  assets/fonts/         the 5 woff2 files, hashed via ?url imports
  layouts/Base.astro    <html lang="th">, <head>, <main data-folio>, the one motion <script>
  components/
    eukron/             SheetFrame RegMark MonoLabel MisregText PlateChip Halftone Bilingual
                        InkLink KeyCap SpecTable SpecRow (owns InkRoller) ColorBar TearCard
    sections/           Hero About MunMuang Tenerie Audimed Services OtherWork Trust Colophon
                        (Colophon contains the #contact TearCard; PressCounter lives in Trust)
    seo/                Head.astro  JsonLd.astro  FactSummary.astro
  lib/
    jsonld.ts           builds the @graph from `content`
    markdown.ts         renders `content` to Markdown (shared by llms-full and index.md)
    seo.ts              title, description, URLs (single source for Head and JSON-LD)
  scripts/
    folio-motion.ts     port of main.ts
  pages/
    index.astro
    index.md.ts         GET -> /index.md
    llms.txt.ts         GET -> /llms.txt
    llms-full.txt.ts    GET -> /llms-full.txt
    robots.txt.ts       GET -> /robots.txt (uses Astro `site` for the sitemap URL)
    og.png.ts           GET -> /og.png, build time (blocked on Q4)
tests/                  node:test scripts against dist/ (Q8)
```

Q8 asks you to confirm `tests/` and a `.gitignore` (node_modules, dist, .astro). Both sit outside your "work only in" list.

### Component map

| Section (story order) | Astro component | Eukron components it uses | Motion hooks (`data-m`) |
|---|---|---|---|
| 01 Hero / hook | `Hero` | SheetFrame, MonoLabel, MisregText, InkLink, RegMark | hero, kin-label, kin-word x2, kin-en, kin-copy, kin-cta, hook-in, hook-file |
| 02 About | `About` | RegMark (large), Halftone, PlateChip, MonoLabel, Bilingual | co x3 |
| 03 MunMuang | `MunMuang` | SheetFrame, MisregText, MonoLabel, InkLink, Bilingual | mun-track, mun-bg, mun-drop, mun-stamp, mun-row, mun-swap, mun-ask, mun-reply, mun-hit |
| 04 Tenerie | `Tenerie` | SheetFrame, KeyCap, MisregText, PlateChip, InkLink, Bilingual | ten-track, ten-bg, ten-key-down, ten-key-up, ten-wave, ten-line, ten-paste |
| 05 Audimed | `Audimed` | MisregText, Halftone, PlateChip, InkLink, Bilingual | aud, aud-bar x3 |
| 06 Four kinds of work | `Services` | SpecTable, SpecRow | spec-row x4 |
| 07 Other work | `OtherWork` | InkLink, MonoLabel | none |
| 08 Trust | `Trust` | MonoLabel, Bilingual, InkLink | trust, odo x5, meter |
| 09 Colophon + contact | `Colophon` | TearCard, ColorBar, InkLink, RegMark, MonoLabel | exit, exit-sheet, exit-tear |

Rules for every Eukron component:
- Plain `.astro`, props mirror the React props in `bundle.js`, inline styles become scoped `<style>` (the `static/index.html` inline values are the visual source of truth).
- DOM shape is preserved where motion depends on it: `MisregText` (aria-hidden `div` plates, black `<p>`), `TearCard` (the torn sheet is the 3rd child of its root), `SpecRow` (ink roller is the `div[aria-hidden]`).
- `InkLink` hover is CSS `:hover`, not state. `Halftone`/`ColorBar`/`RegMark`/`SheetFrame`/`KeyCap` stay `aria-hidden`.
- No React, no hydration islands. Zero JS except the one motion script.

### CSS
`fonts.css`, `tokens.css`, `eukron-components.css`, `page.css` are carried over as global styles, with these changes only: font URLs point at the hashed assets; the `[style*="2.2vh"]` attribute-selector hack in `page.css` is deleted because `SpecRow` gets fixed padding (20px) natively (README known issue); the SpecRow stacking fix below.
Focus ring stays `a:focus-visible{outline:2px solid #ff6c2f;outline-offset:4px}`.

### SpecRow fix (the one deliberate visual change)
Below 760px, `SpecRow` and the `SpecTable` header switch from the 3-column grid to a single column in this order: number, text (Thai then English), plate. The header row is hidden below 760px, because the stacked rows carry their own plate label. At 760px and up it is unchanged. The ink-roller clip animation is unchanged.

---

## Data flow

```
design-export/content/content.json
        | (copied once)
        v
src/data/content.json --Zod parse (src/data/schema.ts, at build)--> typed `content`
        |
        +--> section components (every visible string, href, number)
        +--> lib/seo.ts -> <title>, description, canonical, OG/Twitter
        +--> lib/jsonld.ts -> JSON-LD @graph
        +--> lib/markdown.ts -> /index.md, /llms-full.txt
        +--> llms.txt.ts -> /llms.txt
        +--> og.png.ts -> OG image text
```

- The Zod schema is strict. A missing key, wrong type or malformed URL fails `npm run build`. Examples: `url: z.string().url().nullable()`, `todo` optional and never rendered, `counters[].value` string, `outOf` number.
- Facts needed in Person and Organization nodes that content.json does not hold (see Q3) are not added to the data. They are omitted, or you provide them.
- Decorative print-furniture text that is in the export HTML but not in content.json (Q2) lives in `chrome.json`, is `aria-hidden`, and carries no facts.
- Nothing in components hard-codes a string. The test suite checks this (see Testing).

---

## SEO plan

**Document**
- `<html lang="th">`. English spans keep `lang="en"`.
- One `<h1>` (Thai name, `id="who"`), English name directly under it (inside the `MisregText` block, as in the export). One `<h2>` per section after the hero: person, MunMuang, Tenerie, Audimed, spec, index, trust, colophon (8 `h2`, the hero is the `h1`). Section ids match the export (`h-person`, `h-mun`, ...).
- `<main>` wraps everything, each `<section aria-labelledby>`. No `<nav>`.
- Every external link: visible text, `target="_blank" rel="noopener"`. mailto and `#contact` are internal-type and have neither.

**Head** (all from `lib/seo.ts`, derived from content.json)
- Title (82 chars): `ธีรกานต์ ใหม่วงค์ | Theerakarn Maiwong - ผู้ก่อตั้ง Planthia Tech, Eukron, SciNova` (final wording in Q6).
- Description (132 chars, limit 160, a build check enforces it): `ผมสร้างเว็บแอป ระบบหลังบ้าน และระบบบนคลาวด์มามากกว่า 5 ปี ผู้ก่อตั้ง Planthia Tech, Eukron และ SciNova ผลงาน มันม่วง Tenerie Audimed`
- `<link rel="canonical" href="https://theerakarnm.dev/">`, `<meta name="robots" content="index,follow,max-image-preview:large">`.
- Open Graph: `og:type=profile`, `og:locale=th_TH`, `og:locale:alternate=en_US`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image` (+ width, height, alt), `profile:first_name`/`profile:last_name` (Theerakarn / Maiwong).
- Twitter: `summary_large_image`, title, description, image, image alt.
- `<link rel="alternate" type="text/markdown" href="/index.md">`.
- Fonts: preload `bricolage-grotesque-variable.woff2` and `noto-sans-thai-variable.woff2` (`crossorigin`), `font-display: swap`. Self-hosted only; zero third-party requests.

**OG image**: `/og.png`, 1200x630, generated at build time in print-shop style: paper stock, three inks, misregistered name, the one-line sentence, registration marks. Needs an image-rendering dependency, so it is blocked on Q4.

**JSON-LD**: one `<script type="application/ld+json">` with one `@graph`. All nodes use `@id` fragments of `https://theerakarnm.dev/`.

| Node | Fields (all from content.json) |
|---|---|
| `ProfilePage` | url, name, inLanguage `th`, `mainEntity` -> Person, isPartOf -> WebSite |
| `Person` | name `[{@language:th}, {@language:en}]`, email `contact@theerakarnm.dev`, `sameAs` [GitHub, LinkedIn, Fastwork], `alumniOf` Chiang Mai University (CollegeOrUniversity, name only), `worksFor` Planthia Tech, `jobTitle` (Q3), description (includes Eukron as plain text: "founder of Eukron, a startup team") |
| `Organization` Planthia Tech | name, `founder` -> Person. No url (none in content.json) |
| `Organization` SciNova | name, `founder` -> Person. No url |
| `WebSite` | url, name, inLanguage, publisher -> Person |
| `SoftwareApplication` x3 | MunMuang (url, description), Tenerie (url, `operatingSystem: macOS`, description), Audimed (url, description, `publisher` -> SciNova). `applicationCategory`: Q3 |
| `ItemList` Other work | 9 `ListItem`, position, name, description, `url` only where content.json has one (Cellar, Cairn, Gooroo, YNW have none) |

- **Eukron is never an Organization.** It appears only as text inside the Person description and the About section.
- **No `AggregateRating`, no `Review`**, no `rating*`, no client counts. The 4.8/5 Fastwork score, 10+ and 5 are visible text only. The test suite fails the build if these strings appear in any JSON-LD.
- No phone, no address, no dates that content.json does not have.

**Crawl files**
- `@astrojs/sitemap` -> `/sitemap-index.xml` and `/sitemap-0.xml`.
- `/robots.txt`: `User-agent: *` Allow `/`; explicit `Allow: /` blocks for GPTBot, ClaudeBot, Claude-Web, PerplexityBot, Google-Extended, OAI-SearchBot; `Sitemap: https://theerakarnm.dev/sitemap-index.xml`.
- Favicon set derived from the export's `RegMark` (a cross inside a circle). Needs approval before drawing anything (Q5).

## AIEO plan

- **`/llms.txt`** (llmstxt.org): `# Theerakarn Maiwong (ธีรกานต์ ใหม่วงค์)`, a `>` blockquote one-paragraph summary, then `##` sections with `- [name](url): description` lists: Products (MunMuang, Tenerie, Audimed), Other work (the 9 items; unlinked ones listed as plain text), Services (the 4 kinds of work), Contact (email, GitHub, LinkedIn, Fastwork). Also links `/llms-full.txt` and `/index.md`. Generated from `content`.
- **`/llms-full.txt`**: the whole page as clean Markdown in story order, from `lib/markdown.ts` (Thai first, English echoes under it). No hand-copied text.
- **`/index.md`**: same renderer as llms-full, page-shaped (front matter-free, with title, canonical URL line). Advertised by `<link rel="alternate" type="text/markdown">`.
- **Visible fact summary** (`FactSummary.astro`): a short plain block high on the page: who (name, "ผู้ก่อตั้ง Planthia Tech, Eukron, SciNova"), where ("ประเทศไทย / Thailand", from the hero label), what he builds (the hero sentence), how to contact (email link). Text only from content.json. Visible, not `sr-only`, not hidden. Placement and styling: Q7.
- **robots.txt** allows the six AI user agents listed above.
- **No-JS completeness**: every revealed fact (MunMuang file list and Q&A, Tenerie transcript, counters 10+/5/4.8, all 9 other-work rows, contact links) is in the server HTML. The CSS is the finished frame; the script only hides and reveals during scroll. Odometer wheels render the full 0-9-0 column in HTML, with the final digit shown by CSS (`translateY` to the stop row) and a `.sr` text of the number, so the value reads without JS.

---

## Port plan for main.ts

Port to `src/scripts/folio-motion.ts`. Keep: `DESK` / `MOB` media strings verbatim, every `data-m` selector, every tween, position, ease, duration, `cut()` helper, the 1.15 s opening and `openingPlayed` (once, only when the page loads at the top).

Changes (the minimum for Astro):

| Export | Port | Why |
|---|---|---|
| `scrollParent()` | removed; scroller is `window` | The canvas preview is gone |
| MutationObserver `boot`, `ready()`, `[data-need]` | removed; `start()` runs once on `DOMContentLoaded` | Components are static HTML |
| `gsap.matchMedia()` alone | wrapped in `gsap.context(() => { mm = gsap.matchMedia(); ... }, root)` | Scoped selectors, one revert call |
| teardown on `pagehide` | revert on `pagehide` **and** `astro:before-swap` (listener present even though there is no `<ClientRouter/>`) | Your constraint |
| `pageshow` re-queue | `pageshow` with `persisted` re-runs `start()` | bfcache restore after `pagehide` revert |
| `ScrollTrigger.refresh()` after `fonts.ready` | kept | Thai font swap changes layout |

Unchanged behavior: below the DESK query, timelines still run in flow (`MOB`); `prefers-reduced-motion: reduce` matches neither query, so nothing animates, nothing pins, and `data-folio-motion` is never set. Pins are CSS `position: sticky` in `page.css`, switched on by `html[data-folio-motion="pin"]` (260vh `.pin-track`). Only transform, opacity (instant `autoAlpha` cuts) and clip-path are animated.

Loaded once from `Base.astro` through a single module `<script>` (Astro bundles and dedupes). `gsap` and `ScrollTrigger` are imported from the npm `gsap` package (no CDN, no `@gsap/react`).

Known behaviors to preserve and check: the `torn` lookup via `stub.parentElement.children[2]`; `kin-en` plates via `div[aria-hidden]` and the black layer via `p`; the roller via `div[aria-hidden]` inside `spec-row`; the spec-row roller is `visibility:hidden` in CSS until it prints.

## Performance budget

| Metric | Budget |
|---|---|
| Lighthouse mobile | Performance >= 90, A11y 100, Best Practices 100, SEO 100 |
| LCP / CLS / TBT (lab, mobile) | <= 2.5 s / <= 0.05 / <= 200 ms |
| JS shipped | motion bundle (gsap core + ScrollTrigger + port, ~47 KB gzip in the export build) + **<= 5 KB** of any other script (target 0) |
| CSS | <= 30 KB gzip total, all inlined or one file |
| Fonts | 5 woff2 (~188 KB total); only the two variable fonts are preloaded; Plex Mono 400/500/600 load on use |
| Requests to other origins | 0 |
| Images | none in the page (the hook photo card is CSS); `/og.png` only for crawlers |
| HTML | <= 60 KB uncompressed (the export is 86 KB because of inline styles) |

## Test plan

One seam, the highest one: **the built `dist/` output**, exercised by `npm run build` then assertions on files and on the served page. No unit tests of component internals.

| Check | How |
|---|---|
| Build clean | `npm run build` exit 0, no Astro warnings |
| Data | Zod parse passes; a test that every `content.json` string appears in `index.md` and in the built HTML; no string literal copy in components (grep for Thai in `src/components`) |
| SEO | assert title, description <= 160, canonical, robots, OG, Twitter, one `h1`, 8 `h2`, `lang` attrs, rel on external links |
| JSON-LD | parse, node types present, no `AggregateRating`/`Review`; Schema.org validator pass (manual paste of the built script, subagent) |
| AIEO | `dist/llms.txt`, `llms-full.txt`, `index.md`, `sitemap-index.xml`, `robots.txt` exist and match the plan; six bots in robots |
| Forbidden content | built output has no phone number pattern, no `AggregateRating`; (hospital/patient wording: Q1) |
| No JS | Playwright with `javaScriptEnabled:false`: every section visible, all text and links readable |
| Reduced motion | Playwright `reducedMotion:'reduce'`: no `data-folio-motion` attribute, no inline `transform`/`clip-path`, nothing sticky |
| Keyboard | Tab through every link, focus ring computed outline is `#ff6c2f` |
| Visual diff | Playwright full-page screenshots at 1440 and 420 vs `reference/*.png`, section by section; differences listed in the report |
| Lighthouse | mobile, 3 runs, median |
| JS weight | sum of `dist/_astro/*.js` gzip vs budget |

Playwright and Lighthouse are not in your allowed dependency list. Proposal: run them with `npx` from a temp directory outside the repo so `package.json` stays clean (Q8). The Lighthouse, Schema and visual-diff checks are delegated to a subagent in Phase 2.

## Implementation steps (Phase 2, each ends with a progress line)

1. Scaffold Astro 5, add the four dependencies, `astro.config.mjs`, tsconfig, `.gitignore`.
2. Copy fonts/CSS, `content.json`, write Zod schema and loader.
3. Eukron components (13), each checked against its inline output in `static/index.html`.
4. Sections 01-09 with `data-m` hooks and finished-frame CSS.
5. Port `folio-motion.ts`; check pins, reduced motion, opening once.
6. SEO head, JSON-LD, FactSummary, sitemap, robots, favicon (as approved).
7. AIEO endpoints.
8. OG image (as approved).
9. Tests, Lighthouse, Schema, visual diff (subagent), fixes, final report.

---

## User Stories

1. As a hiring manager, I want the page to open with the Thai name, an English name and one sentence on what he builds, so that I know who he is in seconds.
2. As a hiring manager, I want his contact email on the first screen, so that I can write without hunting.
3. As a potential client, I want the four kinds of work listed with Thai and English text, so that I can see whether he does what I need.
4. As a potential client, I want each product to link to its live site, so that I can try it.
5. As a potential client reading on a phone, I want the four-kinds-of-work rows to stack number, text and plate, so that nothing is cramped.
6. As a visitor on a phone, I want each section to play its motion in normal flow, so that nothing is pinned in a screen too small for it.
7. As a visitor on a laptop, I want MunMuang and Tenerie pinned scenes that play as I scroll, so that I see each product used.
8. As a visitor who prefers reduced motion, I want no animation and no pinning, so that the page is comfortable.
9. As a visitor with JavaScript off, I want every section in its finished state, so that I can read everything.
10. As a keyboard user, I want an orange focus ring on every link and a Tab order that follows the page, so that I can navigate without a mouse.
11. As a screen-reader user, I want one `h1`, one `h2` per section and decorative print marks hidden, so that the outline makes sense.
12. As a Thai reader, I want Thai first and English second everywhere, with `lang` set correctly, so that text is read and hyphenated correctly.
13. As a searcher for his name, I want a unique title and description, so that the result is clear and accurate.
14. As someone sharing the link, I want a 1200x630 card in the print-shop style, so that the preview looks like the site.
15. As Google, I want a canonical URL, a sitemap and a single JSON-LD graph, so that the page is indexed as his profile.
16. As Google, I want no self-served rating markup, so that the site is not penalized.
17. As an LLM crawler, I want `/llms.txt` with a summary and linked sections, so that I can describe him and his work correctly.
18. As an LLM agent, I want `/llms-full.txt` and `/index.md` in Markdown, so that I can ingest the whole page without parsing HTML.
19. As a crawler that does not run JS, I want the counters, file lists, transcript and links in the HTML, so that I see the complete page.
20. As an AI search engine, I want robots.txt to allow my user agent, so that I may cite him.
21. As a visitor, I want a short visible summary near the top (who, where, what, contact), so that I and any parser get the key facts at once.
22. As a visitor, I want Cellar and Cairn shown without links, so that I do not click dead URLs.
23. As the site owner, I want every string in one validated data file, so that changing a fact is a one-line edit and a typo breaks the build, not the page.
24. As the site owner, I want no invented metrics, clients, testimonials or dates, so that every claim is true.
25. As the site owner, I want no hospital, patient, claim amounts or phone numbers published, so that I stay compliant (see Q1).
26. As the site owner, I want Eukron described as my startup team, not a company, so that I do not misstate a legal entity.
27. As the site owner, I want no third-party font or script requests, so that the page is fast and private.
28. As the site owner, I want a mobile Lighthouse score of 90+ / 100 / 100 / 100, so that the page measures as well as it looks.
29. As a visitor returning with the back button, I want motion restored after a bfcache restore, so that the page does not break.
30. As the site owner, I want the opening animation to play once, at the top, in 1.15 s, so that it is a signature and not a nuisance.

## Implementation Decisions

- Static output, one route plus four text endpoints and an image endpoint; no SSR, no adapters, no view-transition router.
- Zod is the single gate for content; the same parsed object feeds HTML, JSON-LD, Markdown, llms.txt and the OG image. This is what makes "no hand-copied text" true.
- `index.md` and `llms-full.txt` share one Markdown renderer; they differ only in the header.
- Components keep the export's DOM shape wherever motion selects by structure, and keep `data-m` hooks verbatim.
- Odometer wheels and meters render their final state in HTML and CSS; the script animates from zero to that frame (matching the export, where the wheel `data-i` is the stop row).
- Descriptions of products in JSON-LD and llms.txt reuse the English body copy from content.json, so facts stay in one place (but see Q1 for Audimed).
- Hosting-level concerns (headers, redirects, caching, CI, `.env`) are out of this build.

## Testing Decisions

- A good test checks external behavior of the built site (files in `dist/`, DOM as a visitor or crawler sees it), never component internals.
- One seam: `dist/` plus a static server. Prior art: none in this repo (it is empty); the checks follow the Acceptance Criteria one to one.
- Tooling constraint in Q8.

## Out of Scope

Extra pages, blog, CMS, analytics, cookie banner, dark mode, i18n routing, a service worker, a `<nav>`, any React/Tailwind/UI library, changes to `design-export/`, `.env`, CI and deployment configuration, new logos, AggregateRating/Review markup, and any content not in content.json.

## Further Notes

- Dependencies at build: `astro`, `@astrojs/sitemap`, `gsap`. `zod` is imported from `astro/zod`.
- The export's `folio-motion.js` is already a built bundle; it is not used. `main.ts` is the source of truth for the port.
- The export meta description says "software engineer and founder", which is not a claim content.json makes for his job title. It is not reused.

---

## Open questions (need your answer before or during Phase 2)

1. **Audimed wording vs. your rule.** content.json's own Audimed copy contains "ผู้ป่วย / inpatient case", "ไม่มีข้อมูลผู้ป่วย" and the line "No patient, chart number, claim amount or hospital name, ever." Your constraint says never mention a patient or hospital, but the copy is also locked. *Default I will follow unless you say otherwise:* the visible page and `/index.md` render content.json verbatim; the meta description, JSON-LD `description`, OG image and llms.txt use the neutral clause "groups a case and shows the result of each principal-diagnosis (PDx) choice" (no "inpatient", no "patient"); the `rule` line is never emitted. Or tell me to rewrite the visible copy too.
2. **Print-furniture text not in content.json** (SheetFrame corners like "SHEET 01/09 - FEED", "REGISTRATION", "BLK / BLU / ORG", spec table headers "ITEM / รายการ / DESCRIPTION / PLATE", SheetFrame labels per scene). Needed to match the reference. OK to hold them in a separate `chrome.json`, aria-hidden, treated as decoration, not as facts?
3. **Missing facts for JSON-LD.** content.json has no: Person `jobTitle` (it has role "Founder and CEO" at Planthia Tech, and the degree "Software Engineer"), `applicationCategory` for the three apps, URLs for Planthia Tech / SciNova / Eukron, city. I will emit `jobTitle: "Founder and CEO"` (Planthia Tech) unless you prefer otherwise, omit `applicationCategory`, and omit the URLs. Supply any you want included.
4. **OG image dependency.** A Thai-text PNG at build needs a renderer (proposal: `satori` + `@resvg/resvg-js`, plus the existing Noto Sans Thai/Bricolage fonts) or reusing `sharp` that Astro already pulls in with an SVG whose text depends on system fonts (unreliable for Thai). May I add `satori` and `@resvg/resvg-js`? Until you answer, `/og.png` is not built and the OG tags point at the path anyway.
5. **Favicon.** Proposal: SVG favicon from the export's RegMark (cross-in-circle, ink black with an orange center dot). No new logo. Producing `favicon.ico` and `apple-touch-icon.png` needs a rasterizer (same dependency as Q4). Approve the mark and the dependency, or SVG only?
6. **Title and description wording** above are my drafts from content.json facts. Approve or edit. Description at 132 chars is under the 160 limit.
7. **Fact-summary block placement.** The hero already shows the label (Thailand), name, sentence and email. A fifth visible element near the top changes the pixel match with the reference. Proposal: one compact mono line block, sits at the bottom of the hero (inside its padding, below the CTA row), same type scale as the existing `MonoLabel`. I will list the difference in the visual-diff report. Alternative: reuse the hero label + sentence + email as the summary and add only a `<dl>` for "who / where / builds / contact" in mono. OK?
8. **Tests and tooling.** Playwright and Lighthouse are outside the dependency list. I propose running them with `npx` from a temp directory (nothing added to `package.json`), plus `node --test` scripts in `tests/`, and adding `.gitignore`. Both `tests/` and `.gitignore` are outside your "work only in" list. OK?
9. **Cellar and Cairn** have no URL. They render as unlinked rows with the content.json `linkText` ("GITHUB - OPEN SOURCE", "GITHUB") as plain text, and appear in JSON-LD and llms.txt without `url`. Real GitHub repo URLs needed from you to link them.
10. **Gooroo** (no public URL) and **YNW** (in progress) render unlinked and are described exactly as in content.json.
11. **Copying the export.** The repo had no `design-export/`, so I copied the unzipped zip into it. It is untracked by git so far. Should it be committed, or ignored?
