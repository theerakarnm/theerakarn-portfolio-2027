import raw from "./content.json";
import rawChrome from "./chrome.json";
import { chromeSchema, contentSchema, demoSchemas } from "./schema";

// Parsed once at build: a bad field fails the build, not the page.
export const content = contentSchema.parse(raw);
export const chrome = chromeSchema.parse(rawChrome);

function product<K extends keyof typeof demoSchemas>(id: K) {
  const p = content.products.find((x) => x.id === id);
  if (!p) throw new Error(`content.json: product "${id}" missing`);
  return { ...p, demo: demoSchemas[id].parse(p.demo) };
}

export const munmuang = product("munmuang");
export const tenerie = product("tenerie");
export const audimed = product("audimed");
export const products = [munmuang, tenerie, audimed] as const;

/** Last " - " segment of the hero label is the place line (e.g. "ประเทศไทย / THAILAND"). */
export const place = content.hero.label.split(" - ").at(-1) ?? "";
if (!place) throw new Error("content.json: hero.label has no place segment");
