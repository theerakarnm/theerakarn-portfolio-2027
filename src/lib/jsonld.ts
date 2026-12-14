import { content, products } from "../data/content";
import { abs, cap, productLabel, scrub, SITE } from "./seo";

const { hero, about, contact, otherWork } = content;
const id = (frag: string) => `${SITE}/#${frag}`;
const bi = (v: { th: string; en: string }) => [
  { "@language": "th", "@value": v.th },
  { "@language": "en", "@value": v.en },
];
const org = (name: string) => about.founded.find((f) => f.name === name);

const emailLink = contact.links.find((l) => l.href.startsWith("mailto:"));
const sameAs = contact.links.filter((l) => l.href.startsWith("https://")).map((l) => l.href);
const [, university = about.study.en] = about.study.en.split(", ");

const company = (name: string, frag: string) => {
  if (!org(name)) throw new Error(`content.json: founded entry "${name}" missing`);
  return { "@type": "Organization", "@id": id(frag), name, founder: { "@id": id("person") } };
};

const apps = products.map((p) => ({
  "@type": "SoftwareApplication",
  "@id": id(p.id),
  name: productLabel(p),
  alternateName: p.wordmark,
  url: p.url,
  description: scrub(p.body.en),
  inLanguage: ["th", "en"],
  ...(/macOS/.test(p.label) ? { operatingSystem: "macOS" } : {}),
  ...(p.productOf ? { publisher: { "@id": id("scinova") } } : {}),
}));

const items = otherWork.items.map((w, i) => ({
  "@type": "ListItem",
  position: i + 1,
  item: { "@type": "CreativeWork", name: w.name, description: w.th, ...(w.url ? { url: w.url } : {}) },
}));

export function buildGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": id("profile"),
        url: abs("/"),
        name: `${hero.name.en} (${hero.name.th})`,
        inLanguage: "th",
        isPartOf: { "@id": id("website") },
        mainEntity: { "@id": id("person") },
      },
      {
        "@type": "Person",
        "@id": id("person"),
        name: bi(hero.name),
        url: abs("/"),
        jobTitle: about.founded[0].role.en,
        description: `${about.title.en}: ${about.founded.map((f) => f.name).join(", ")}`,
        ...(emailLink ? { email: emailLink.href.replace("mailto:", "") } : {}),
        sameAs,
        alumniOf: { "@type": "CollegeOrUniversity", name: [{ "@language": "th", "@value": about.study.th }, { "@language": "en", "@value": university }] },
        worksFor: { "@id": id("planthia") },
      },
      company("Planthia Tech", "planthia"),
      company("SciNova", "scinova"),
      { "@type": "WebSite", "@id": id("website"), url: abs("/"), name: hero.name.en, inLanguage: "th", publisher: { "@id": id("person") } },
      ...apps,
      { "@type": "ItemList", "@id": id("other-work"), name: otherWork.title.en, numberOfItems: items.length, itemListElement: items },
    ],
  };
}
