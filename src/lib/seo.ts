import { content, products } from "../data/content";

// Single source for Head, JSON-LD and the Markdown endpoints. All text derives from content.json.
export const SITE = import.meta.env.SITE.replace(/\/$/, "");
const { hero, about } = content;

export const abs = (path = "/") => `${SITE}${path}`;
export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Thai name of MunMuang is the first segment of its subtitle ("มันม่วง - ..."). */
export const productLabel = (p: (typeof products)[number]) => (p.id === "munmuang" ? (p.subtitle ?? "").split(" - ")[0] : cap(p.wordmark));

/** AI- and crawler-facing text never carries the clinical wording of the visible Audimed copy. */
export const scrub = (s: string) => s.replace(/\ban inpatient /g, "a ").replace(/inpatient /g, "").replace(/ผู้ป่วยใน/g, "");

const founded = about.founded.map((f) => f.name);
const [firstName, ...rest] = hero.name.en.split(" ");

const title = `${hero.name.th} | ${hero.name.en} - ${about.title.th}`;
const description = `${hero.sentence.th} ${about.title.th} (${founded.join(", ")}) ผลงาน: ${products.map(productLabel).join(", ")}`;
if (description.length > 160) throw new Error(`meta description is ${description.length} chars, limit 160`);

export const seo = {
  title,
  description,
  url: abs("/"),
  image: abs("/og.png"),
  imageAlt: `${hero.name.en} - ${about.title.en}`,
  siteName: hero.name.en,
  firstName,
  lastName: rest.join(" "),
  founded,
};
