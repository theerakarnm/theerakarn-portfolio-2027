# Theerakarn Maiwong - portfolio export

Everything needed to rebuild the portfolio page in a UI framework (React, Next.js, Vue, Astro, Svelte...).
Exported from the Design canvas on 2026-12-15.

## What is in here

```
static/                      A working, framework-free build of the page. Open index.html through any static server.
  index.html                 The page as rendered, components already drawn to plain HTML with inline styles.
  assets/fonts/              The three typefaces (woff2).
  assets/css/fonts.css       @font-face rules.
  assets/css/tokens.css      Inks, stocks, type stacks as CSS variables.
  assets/css/page.css        Page rules: links, focus ring, pinned scenes, helpers.
  assets/css/eukron-components.css   The Eukron design-system stylesheet.
  assets/js/folio-motion.js  The built motion bundle (GSAP + ScrollTrigger included).
source/
  motion/src/main.ts         Motion source. The five story beats are written at the top of the file.
  motion/package.json        `npm i && npm run build` rebuilds dist/folio-motion.js.
  canvas/Main.dc.html        The original canvas file (Claude Design format, uses <x-import> components).
  canvas/canvas.json         Canvas index.
design-system/eukron/
  tokens.json                Eukron design tokens.
  components/bundle.js       Eukron React components (global window.Eukron, needs React 18).
  components/bundle.css      Their stylesheet.
content/content.json         All copy, links and numbers, Thai and English, in story order.
reference/                   Full-page screenshots at 1440 px and 420 px, every scene in its finished frame.
```

## Fastest path

1. Serve `static/` (`npx serve static`) and use it as the visual reference while you port.
2. Copy `static/assets/fonts` and the three CSS files into your app's global styles.
3. Feed the page from `content/content.json`.
4. Keep the `data-m` attributes on the elements listed below and load `folio-motion.js` once after the page renders, or port `source/motion/src/main.ts` into a component (see "Motion in a framework").

## Page structure (story order)

| # | Section | Root element | Notes |
|---|---------|--------------|-------|
| 01 | Hero / hook | `section[data-m="hero"]` | Name, one sentence, contact links, the half-fed file card (`hook-in` > `hook-file`). |
| 02 | About | `section` with `#h-person` | 2 companies + 1 startup team, earlier roles, study. Blue paste-up dot grid + large registration mark in the background. |
| 03 | MunMuang | `section[data-m="mun-track"].pin-track` > `.pin-stage` | Violet stock. Pinned scene on desktop. |
| 04 | Tenerie | `section[data-m="ten-track"].pin-track` > `.pin-stage` | Night stock. Pinned scene on desktop. |
| 05 | Audimed (SciNova) | `section[data-m="aud"]` | Paper stock, blue ledger rules, off-register blue plate behind the PDx panel. |
| 06 | Four kinds of work | spec table, rows `div[data-m="spec-row"]` | Ink roller prints each row. |
| 07 | Other work | `#h-index` | 9 rows. Cellar and Cairn have no link yet. |
| 08 | Trust | `section[data-m="trust"]` | Press counter: 10+, 5, 4.8/5 Fastwork. Digit wheels `span[data-m="odo"][data-i]`. |
| 09 | Colophon + contact | `section[data-m="exit"]` | `#contact` is the tear card. |

Breakpoints: below 760 px everything stacks; pins need at least 760 px wide and 680 px tall.

## Tokens

| Token | Value | Use |
|---|---|---|
| `--paper` | `#f2ede1` | Page stock |
| `--stock-violet` | `#7c3aed` | MunMuang scene |
| `--stock-night` | `#0b0b0e` | Tenerie scene |
| `--ink-black` | `#1a1a1a` | Text, rules |
| `--ink-blue` | `#0078bf` | Plate 02, Audimed, guides |
| `--ink-orange` | `#ff6c2f` | Plate 03, accents, focus ring |

Type: Bricolage Grotesque (display, variable 200-800, width 75-100), Noto Sans Thai (Thai and body, variable 300-900), IBM Plex Mono 400/500/600 (labels). All three are under the SIL Open Font License.

Rules: 2 px heavy rules between sections, 1.5 px inside. Gutter 6vw, content max width 1320 px.

## Motion

GSAP 3 + ScrollTrigger only. Scroll position is the clock: every tween is scrubbed except the opening, which plays once on load (1.15 s).
Only `transform`, `opacity` (as instant cuts, never fades) and `clip-path` are animated.
The markup's own CSS is the finished frame of every beat, so with no JS, reduced motion, or a page that can't scroll, everything reads complete.

| Beat | Hooks (`data-m`) | What happens |
|---|---|---|
| 1 Hook | `kin-label`, `kin-word` x2, `kin-en` (MisregText), `kin-copy`, `kin-cta`, `hook-in`, `hook-file` | Opening: label wipes in, Thai name rises a word at a time, the blue and orange plates slam into register, the photo card catches in the gripper. On scroll the card feeds down through the gripper. |
| 2 Person | `co` x3 | Each founded-company row stamps in (cut + scale 1.1 to 1). |
| 3 Proof | `mun-bg`, `mun-drop`, `mun-stamp`, `mun-row`, `mun-swap`, `mun-ask`, `mun-reply`, `mun-hit` | Violet wipes in from the right; file drops from the slot, LANDED stamp, row appears and the name swaps to the renamed file, question and answer cut in, orange underline. |
| 4 Range | `ten-bg`, `ten-key-down`/`ten-key-up`, `ten-wave`, `ten-line`, `ten-paste`; `aud-bar` x3; `spec-row` x4 | Night wipes down; key held, transcript revealed with clip-path, key released, line pasted. Audimed bars print in. Ink roller prints each spec row then rolls off. |
| 5 Exit | `odo` x5, `meter`; `exit-sheet`, `exit-tear` | Counter wheels roll to 10+, 5, 4.8 and the rating meter fills; the colophon sheet rises through the gripper and the contact card tears (-2 degrees). |

Media rules: `gsap.matchMedia` with pins only at `(min-width: 760px) and (min-height: 680px)`; smaller screens get the same timelines in normal flow; `prefers-reduced-motion: reduce` gets nothing. Pins are CSS `position: sticky` on `.pin-stage` inside a 260vh `.pin-track`, switched on by `html[data-folio-motion="pin"]` (set by the script), so no pin-spacer DOM is injected. `ScrollTrigger.refresh()` runs after fonts load; everything is killed on `pagehide`.

### Motion in a framework

The bundle finds `[data-folio]`, waits until the Eukron components inside `[data-need]` have drawn their plates, then starts. In a framework:

- React / Next.js: move `build()` and `opening()` from `main.ts` into a `useLayoutEffect` (or `useGSAP` from `@gsap/react`) on the page root, scope it with `gsap.context(..., rootRef)` and return `ctx.revert()`. Drop the MutationObserver boot.
- Vue / Nuxt: same in `onMounted` with `gsap.context`, revert in `onBeforeUnmount`.
- Keep the `data-m` hooks, or swap them for refs.
- The `scrollParent` helper is only for the canvas preview; in a normal page the scroller is `window`.

## Components to rebuild

The Eukron components used: SheetFrame, RegMark, MonoLabel, MisregText, PlateChip, Halftone, Bilingual, InkLink, KeyCap, SpecTable, SpecRow, ColorBar, TearCard.
`static/index.html` shows each one already rendered, with its inline styles. `design-system/eukron/components/bundle.js` is the React source build if you want to mount them directly (React 18, global `window.Eukron`).

Two of them depend on their DOM for motion: MisregText (plates are its `div[aria-hidden]` children, black is the `p`) and TearCard (the torn sheet is the third child of its root). SpecRow's ink roller is its `div[aria-hidden]`.

## Known issues to fix in the rebuild

- Cellar and Cairn have no links: the GitHub owner was masked in the brief.
- SpecRow pads with `2.2vh`; `page.css` overrides it to 20 px. In your own component, use fixed padding.
- At phone width the four-kinds-of-work rows are cramped, because SpecRow keeps its desktop grid. Stack number, text and plate on small screens.
- Pinned scenes need 680 px of height; below that they play in flow (by design).
