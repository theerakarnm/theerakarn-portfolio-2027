/*
 * Five beats. Scroll position is the clock.
 * 1. Hook: the sheet is pulled through once on load (the name rises out of the plate, the three inks slam into register), and a photo sent from LINE, S__48529411.jpg, catches half-fed at the gripper edge and does not land.
 * 2. Person: the next scroll stamps three company plates, Planthia Tech, Eukron and SciNova, with the earlier roles and the degree set under them.
 * 3. Proof: on violet MunMuang stock the same file drops out of the slot, lands, gets renamed and filed, and comes back when someone asks for it.
 * 4. Range: the stock changes with the job (night for the Tenerie keypress, paper for the SciNova plate of Audimed), then an ink roller prints the four kinds of work.
 * 5. Exit: the press counter rolls up the client tally (10+, 5, 4.8 on Fastwork), then the finished sheet rises out through the gripper and tears along the perforation, leaving the contact links.
 *
 * Seek-safe: every tween is scrubbed by ScrollTrigger except the opening pull of beat 1 (1.15 s, once, only at the top of the page).
 * Only transform, opacity (as instant cuts) and clip-path are animated. The markup's own CSS is the finished frame of
 * every beat, so with this file missing, with reduced motion, or on a board that cannot scroll, the page reads complete.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Pins need a wide and tall enough window to hold a whole scene; everywhere else the scenes play in normal flow.
const DESK = "(min-width: 760px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)";
const MOB = "(max-width: 759.98px) and (prefers-reduced-motion: no-preference), (max-height: 679.98px) and (prefers-reduced-motion: no-preference)";

type Live = { root: HTMLElement; mm: gsap.MatchMedia };
let live: Live | null = null;
let openingPlayed = false;
let queued = false;

function scrollParent(el: HTMLElement): HTMLElement | Window | null {
  let n = el.parentElement;
  while (n && n !== document.body && n !== document.documentElement) {
    const oy = getComputedStyle(n).overflowY;
    if ((oy === "auto" || oy === "scroll") && n.scrollHeight > n.clientHeight + 4) return n;
    n = n.parentElement;
  }
  const se = document.scrollingElement || document.documentElement;
  return se.scrollHeight > window.innerHeight + 4 ? window : null;
}

// An instant cut: the brand never fades ink in, it is on the sheet or it is not.
const cut = (tl: gsap.core.Timeline, el: Element | null, on: boolean, at: number | string) => {
  if (el) tl.set(el, { autoAlpha: on ? 1 : 0 }, at);
};

function build(root: HTMLElement, pinned: boolean) {
  const q = <T extends Element = HTMLElement>(s: string) => root.querySelector<T & HTMLElement>(s);
  const qa = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));

  // 1. HOOK ---------------------------------------------------------------
  const hero = q('[data-m="hero"]');
  const hookIn = q('[data-m="hook-in"]');
  const hookFile = q('[data-m="hook-file"]');
  if (!openingPlayed && (root.getBoundingClientRect().top > -40)) {
    openingPlayed = true;
    opening(root, hookIn);
  }
  if (hero && hookFile) {
    // Feeding: the card slides down past the gripper line, which keeps cutting it off.
    gsap.fromTo(
      hookFile,
      { y: 0, clipPath: "inset(0px 0px 46px 0px)" },
      {
        y: 58,
        clipPath: "inset(0px 0px 104px 0px)",
        ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom 25%", scrub: true },
      },
    );
  }

  // 2. PERSON -------------------------------------------------------------
  qa('[data-m="co"]').forEach((row) => {
    gsap.set(row, { autoAlpha: 0 }); // drawn now: a scrubbed timeline sitting at 0 does not render its own sets
    const tl = gsap.timeline({
      scrollTrigger: { trigger: row, start: "top 88%", end: "top 62%", scrub: true },
    });
    tl.set(row, { autoAlpha: 0, scale: 1.1, transformOrigin: "0% 50%" }, 0);
    cut(tl, row, true, 0.001);
    tl.to(row, { scale: 1, duration: 1, ease: "power4.in" }, 0.001);
  });

  // 3. PROOF: MunMuang ------------------------------------------------------
  const munTrack = q('[data-m="mun-track"]');
  const munBg = q('[data-m="mun-bg"]');
  if (munTrack && munBg) {
    // Violet stock wipes in from the right as the scene arrives.
    gsap.fromTo(
      munBg,
      { clipPath: "inset(0% 0% 0% 100%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "none",
        scrollTrigger: { trigger: munTrack, start: "top bottom", end: "top 15%", scrub: true },
      },
    );
  }
  if (munTrack) {
    const drop = q('[data-m="mun-drop"]');
    const stamp = q('[data-m="mun-stamp"]');
    const row = q('[data-m="mun-row"]');
    const swap = q('[data-m="mun-swap"]');
    const ask = q('[data-m="mun-ask"]');
    const reply = q('[data-m="mun-reply"]');
    const hit = q('[data-m="mun-hit"]');
    gsap.set([stamp, row, ask, reply].filter(Boolean), { autoAlpha: 0 });
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: pinned
        ? { trigger: munTrack, start: "top top", end: "bottom bottom", scrub: true }
        : { trigger: munTrack, start: "top 70%", end: "bottom 70%", scrub: true },
    });
    if (drop) tl.fromTo(drop, { yPercent: -100, clipPath: "inset(100% 0% 0% 0%)" }, { yPercent: 0, clipPath: "inset(0% 0% 0% 0%)", duration: 1.2 }, 0);
    if (stamp) {
      tl.set(stamp, { autoAlpha: 0, scale: 1.1 }, 0);
      cut(tl, stamp, true, 1.3);
      tl.to(stamp, { scale: 1, duration: 0.3, ease: "power4.in" }, 1.3);
    }
    if (row) {
      tl.set(row, { autoAlpha: 0 }, 0);
      cut(tl, row, true, 1.8);
    }
    if (swap) tl.fromTo(swap, { y: 0, yPercent: 0 }, { y: 0, yPercent: -50, duration: 0.5, ease: "power2.inOut" }, 2.1);
    if (ask) {
      tl.set(ask, { autoAlpha: 0 }, 0);
      cut(tl, ask, true, 2.9);
    }
    if (reply) {
      tl.set(reply, { autoAlpha: 0 }, 0);
      cut(tl, reply, true, 3.3);
    }
    if (hit) tl.fromTo(hit, { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 0.5 }, 3.3);
    tl.to({}, { duration: 0.6 }); // hold the finished frame before the pin lets go
  }

  // 4. RANGE: Tenerie ------------------------------------------------------
  const tenTrack = q('[data-m="ten-track"]');
  const tenBg = q('[data-m="ten-bg"]');
  if (tenTrack && tenBg) {
    gsap.fromTo(
      tenBg,
      { clipPath: "inset(0% 0% 100% 0%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "none",
        scrollTrigger: { trigger: tenTrack, start: "top bottom", end: "top 15%", scrub: true },
      },
    );
  }
  if (tenTrack) {
    const down = q('[data-m="ten-key-down"]');
    const up = q('[data-m="ten-key-up"]');
    const line = q('[data-m="ten-line"]');
    const wave = q('[data-m="ten-wave"]');
    const paste = q('[data-m="ten-paste"]');
    if (down) gsap.set(down, { autoAlpha: 1 });
    if (paste) gsap.set(paste, { autoAlpha: 0 });
    if (up) gsap.set(up, { autoAlpha: 0 });
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: pinned
        ? { trigger: tenTrack, start: "top top", end: "bottom bottom", scrub: true }
        : { trigger: tenTrack, start: "top 70%", end: "bottom 70%", scrub: true },
    });
    tl.set(down, { autoAlpha: 1 }, 0).set(up, { autoAlpha: 0 }, 0);
    if (wave) tl.fromTo(wave, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 2.4 }, 0.2);
    if (line) tl.fromTo(line, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 2.4 }, 0.2);
    cut(tl, down, false, 2.8);
    cut(tl, up, true, 2.8);
    if (paste) {
      tl.set(paste, { autoAlpha: 0 }, 0);
      cut(tl, paste, true, 3.0);
    }
    tl.to({}, { duration: 0.8 });
  }

  // 4. RANGE: Audimed (a SciNova product) ----------------------------------
  const aud = q('[data-m="aud"]');
  const bars = qa('[data-m="aud-bar"]');
  if (aud && bars.length) {
    gsap.fromTo(
      bars,
      { clipPath: "inset(0% 100% 0% 0%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "none",
        stagger: 0.25,
        scrollTrigger: { trigger: aud, start: "top 70%", end: "center 45%", scrub: true },
      },
    );
  }

  // 4. RANGE: the ink roller prints the four kinds of work -----------------
  qa('[data-m="spec-row"]').forEach((wrap) => {
    const roller = wrap.querySelector<HTMLElement>('div[aria-hidden="true"]');
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: wrap, start: "top 90%", end: "top 50%", scrub: true, invalidateOnRefresh: true },
    });
    tl.fromTo(wrap, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, 0);
    if (roller) {
      // The roller is hidden in the page's own CSS; it only shows while it is printing a row, then rolls off the edge.
      tl.set(roller, { visibility: "visible" }, 0);
      tl.fromTo(roller, { x: () => -wrap.offsetWidth }, { x: 0, duration: 1 }, 0);
      tl.to(roller, { x: () => roller.offsetWidth + 4, duration: 0.25 }, 1);
      tl.set(roller, { visibility: "hidden" }, 1.25);
    }
  });

  // 5. EXIT: the press counter rolls up the tally -----------------------------
  const trust = q('[data-m="trust"]');
  const odos = qa('[data-m="odo"]');
  if (trust && odos.length) {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: trust, start: "top 80%", end: "top 30%", scrub: true },
    });
    // Each digit wheel holds 0-9 and a second 0 (11 rows); data-i is the row it stops on.
    odos.forEach((wheel, k) => {
      const stop = Number(wheel.dataset.i || 0);
      tl.fromTo(wheel, { y: 0, yPercent: 0 }, { y: 0, yPercent: (-100 * stop) / 11, duration: 1, ease: "power2.out" }, k * 0.1);
    });
    const meter = q('[data-m="meter"]');
    if (meter) tl.fromTo(meter, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 3% 0% 0%)", duration: 0.8, ease: "none" }, 0.35);
  }

  // 5. EXIT -----------------------------------------------------------------
  const exit = q('[data-m="exit"]');
  const sheet = q('[data-m="exit-sheet"]');
  const tear = q('[data-m="exit-tear"]');
  if (exit && sheet) {
    gsap.fromTo(
      sheet,
      { y: 180 },
      { y: 0, ease: "none", scrollTrigger: { trigger: exit, start: "top bottom", end: "top 25%", scrub: true } },
    );
  }
  // TearCard: stub, perforation, then the sheet that tears away.
  const stub = tear?.querySelector<HTMLElement>('div[aria-hidden="true"]');
  const torn = stub?.parentElement?.children[2] as HTMLElement | undefined;
  if (exit && torn) {
    gsap.fromTo(
      torn,
      { x: 0, y: 0, rotation: 0, transformOrigin: "0% 0%" },
      {
        x: 6,
        y: 8,
        rotation: -2,
        ease: "power2.in",
        scrollTrigger: { trigger: exit, start: "bottom 115%", end: "bottom bottom", scrub: true },
      },
    );
  }
}

// Beat 1, on load: one pull of the sheet through the press, 1.15 s in all, then the scroll takes over.
function opening(root: HTMLElement, hookIn: HTMLElement | null) {
  const q = (s: string) => root.querySelector<HTMLElement>(s);
  const words = Array.from(root.querySelectorAll<HTMLElement>('[data-m="kin-word"]'));
  const label = q('[data-m="kin-label"]');
  const en = q('[data-m="kin-en"]');
  const copy = q('[data-m="kin-copy"]');
  const cta = q('[data-m="kin-cta"]');
  const plates = en ? Array.from(en.querySelectorAll<HTMLElement>('div[aria-hidden="true"]')) : [];
  const black = en?.querySelector<HTMLElement>("p");
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
  if (label) tl.fromTo(label, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "power2.inOut" }, 0);
  // The Thai name rises out of the plate a word at a time; the clip keeps tone marks whole once it lands.
  if (words.length)
    tl.fromTo(
      words,
      { yPercent: 70, clipPath: "inset(0% -4% 100% -4%)" },
      { yPercent: 0, clipPath: "inset(-40% -4% -40% -4%)", duration: 0.6, stagger: 0.09 },
      0.05,
    );
  // Three plates, laid far apart, slam into register; the black key plate lands last.
  if (plates[0]) tl.from(plates[0], { x: -70, y: 26, duration: 0.55 }, 0.25);
  if (plates[1]) tl.from(plates[1], { x: 70, y: -22, duration: 0.55 }, 0.3);
  if (black) tl.fromTo(black, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.4, ease: "power2.inOut" }, 0.45);
  if (en) tl.fromTo(en, { scale: 1.06, transformOrigin: "0% 60%" }, { scale: 1, duration: 0.2, ease: "power4.in" }, 0.8);
  if (copy) tl.set(copy, { autoAlpha: 0 }, 0).set(copy, { autoAlpha: 1 }, 0.7).from(copy, { y: 14, duration: 0.35 }, 0.7);
  if (cta) tl.set(cta, { autoAlpha: 0 }, 0).set(cta, { autoAlpha: 1 }, 0.8);
  // The photo arrives from the chat and catches in the gripper.
  if (hookIn) tl.from(hookIn, { y: -150, rotation: -9, duration: 0.75, ease: "power3.out" }, 0.35);
}

function start(root: HTMLElement) {
  const scroller = scrollParent(root);
  if (!scroller) return; // nothing scrolls here (the canvas overview): every beat stays on its finished frame
  ScrollTrigger.defaults({ scroller: scroller === window ? window : (scroller as HTMLElement) });
  const mm = gsap.matchMedia();
  live = { root, mm };
  mm.add({ desk: DESK, mob: MOB }, (ctx) => {
    const pinned = Boolean(ctx.conditions?.desk);
    // The pinned scenes get their scroll length only while motion runs; reduced motion never sees it.
    document.documentElement.dataset.folioMotion = pinned ? "pin" : "flow";
    build(root, pinned);
    ScrollTrigger.refresh();
    return () => {
      delete document.documentElement.dataset.folioMotion;
    };
  }, root);
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

function teardown() {
  if (!live) return;
  live.mm.revert();
  ScrollTrigger.getAll().forEach((t) => t.kill());
  live = null;
}

function ready(root: HTMLElement) {
  // Components mounted from the design system have drawn their plates once an aria-hidden layer exists.
  return Array.from(root.querySelectorAll("[data-need]")).every((n) => n.querySelector('[aria-hidden="true"]'));
}

function boot() {
  queued = false;
  if (live && !live.root.isConnected) teardown();
  if (live) return;
  const root = document.querySelector<HTMLElement>("[data-folio]");
  if (root && ready(root)) start(root);
}

const queue = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(boot);
};

new MutationObserver(queue).observe(document.documentElement, { childList: true, subtree: true });
window.addEventListener("pagehide", teardown);
window.addEventListener("pageshow", queue);
queue();
