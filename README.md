# theerakarn-portfolio-2027

Portfolio of Theerakarn Maiwong (ธีรกานต์ ใหม่วงค์).
Astro 5 static site, Thai first with English, styled like a print shop sheet.
Live at https://theerakarnm.dev

## Stack

- Astro 5, static output, no UI framework.
- GSAP + ScrollTrigger for scroll motion (one client script).
- Zod (from `astro/zod`) to validate content.
- `@astrojs/sitemap`.

## Develop

```sh
npm install
npm run dev
npm run build
npm test
```

Node 22 or newer.

## How it works

- All copy lives in `src/data/content.json`.
  The Zod schema in `src/data/schema.ts` fails the build on a bad or missing field.
- One parsed object feeds the HTML, the JSON-LD graph, `/llms.txt`, `/llms-full.txt` and `/index.md`.
- Each Eukron design-system part and each page section is its own `.astro` component.
- Motion is a port of the design export's `main.ts`.
  Without JS, with reduced motion, or on small screens the page shows its finished frame.

## SEO and AI-engine files

Built into `dist/`:
`/sitemap-index.xml`, `/robots.txt`, `/llms.txt`, `/llms-full.txt`, `/index.md`, `/og.png`.
Structured data is one JSON-LD `@graph` (ProfilePage, Person, Organizations, WebSite, SoftwareApplications, ItemList).

## Docs

- `SPEC.md` scope, decisions and open questions.
- `AGENTS.md` rules for coding agents.
- `design-export/` read-only design reference (HTML, CSS, motion source, reference PNGs).
