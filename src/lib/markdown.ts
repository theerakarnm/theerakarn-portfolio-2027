import { content, products } from "../data/content";
import { abs, productLabel, scrub, SITE } from "./seo";

const { hero, about, services, otherWork, trust, colophon, contact } = content;

type Opts = { /** strip clinical wording (AI-facing files); index.md keeps the page verbatim */ scrub: boolean };

export const summaryLine = () => `${hero.sentence.en} ${about.title.en}: ${about.founded.map((f) => f.name).join(", ")}.`;

const bullet = (l: string[]) => l.map((x) => `- ${x}`).join("\n");

/** The whole page as Markdown, in story order. Thai first, English second. */
export function pageMarkdown(o: Opts): string {
  const s = (t: string) => (o.scrub ? scrub(t) : t);
  const out: string[] = [];
  out.push(`# ${hero.name.th} (${hero.name.en})`, `> ${hero.sentence.th}\n> ${hero.sentence.en}`, `URL: ${abs("/")}`);
  out.push(`## ${about.title.th}\n${about.title.en}`);
  out.push(
    bullet(about.founded.map((f) => `**${f.name}** - ${f.role.th} / ${f.role.en} (${f.dates.th} / ${f.dates.en})`)),
    `Before:\n${bullet(about.before.map((b) => `${b.org} - ${b.role} (${b.dates})`))}`,
    `Study: ${about.study.th} - ${about.study.en}`,
  );
  for (const p of products) {
    out.push(
      `## ${productLabel(p)} (${p.wordmark})`,
      ...(p.subtitle ? [p.subtitle] : []),
      ...(p.productOf ? [`A product of ${p.productOf}.`] : []),
      s(p.body.th),
      s(p.body.en),
      `Link: [${new URL(p.url).host}](${p.url})`,
    );
  }
  out.push(
    `## ${services.title.th}\n${services.title.en}`,
    bullet(services.items.map((i) => `${i.num}. ${i.th} / ${i.en}`)),
    `## ${otherWork.title.th}\n${otherWork.title.en}`,
    bullet(otherWork.items.map((w) => `**${w.name}** - ${w.th}${w.url ? ` ([${w.linkText}](${w.url}))` : ` (${w.linkText})`}`)),
    `## ${trust.title.th}\n${trust.title.en}`,
    bullet(trust.counters.map((c) => `${c.th} / ${c.en}${c.proof ? ` [${c.proof.label}](${c.proof.url})` : ""}`)),
    `## ${contact.title.th} / ${contact.title.en}`,
    bullet(contact.links.map((l) => `[${l.label}](${l.href})`)),
    `Published by ${colophon.publisher}. Typefaces: ${colophon.typefaces.join(", ")}. ${colophon.note.en}`,
  );
  return out.join("\n\n") + "\n";
}

/** llmstxt.org index: H1, blockquote summary, then H2 link lists. */
export function llmsTxt(): string {
  const prod = products.map((p) => `- [${productLabel(p)}](${p.url}): ${scrub(p.body.en)}`);
  const other = otherWork.items.map((w) => (w.url ? `- [${w.name}](${w.url}): ${w.th}` : `- ${w.name}: ${w.th}`));
  const lines = [
    `# ${hero.name.en} (${hero.name.th})`,
    `> ${summaryLine()}`,
    `Thai first, English second. Site: ${SITE}/`,
    `## Products`,
    prod.join("\n"),
    `## Services`,
    bullet(services.items.map((i) => `${i.en}`)),
    `## Other work`,
    other.join("\n"),
    `## Contact`,
    bullet(contact.links.map((l) => `[${l.label}](${l.href})`)),
    `## Optional`,
    `- [Full page as Markdown](${abs("/llms-full.txt")}): everything on the page in one file.`,
    `- [Page Markdown](${abs("/index.md")}): the page as plain Markdown.`,
  ];
  return lines.join("\n\n") + "\n";
}

