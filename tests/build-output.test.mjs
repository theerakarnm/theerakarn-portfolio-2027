// Behavior checks on the built site. Run `npm run build` first (npm test does).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { join } from "node:path";

const dist = new URL("../dist/", import.meta.url).pathname;
const read = (f) => readFileSync(join(dist, f), "utf8");
const html = read("index.html");
const content = JSON.parse(readFileSync(new URL("../src/data/content.json", import.meta.url), "utf8"));
const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])["@graph"];

test("crawl and AI files exist", () => {
  for (const f of ["llms.txt", "llms-full.txt", "index.md", "sitemap-index.xml", "robots.txt", "favicon.svg", "og.png", "favicon.ico", "apple-touch-icon.png"]) {
    assert.ok(existsSync(join(dist, f)), `${f} missing`);
  }
});

test("document outline and language", () => {
  assert.match(html, /<html lang="th"/);
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1);
  assert.equal((html.match(/<h2[\s>]/g) ?? []).length, 8);
  assert.equal((html.match(/<main[\s>]/g) ?? []).length, 1);
  assert.equal((html.match(/<nav[\s>]/g) ?? []).length, 0);
  assert.equal((html.match(/<section[^>]*aria-labelledby/g) ?? []).length, 9);
});

test("head: title, description, canonical, robots, social", () => {
  const desc = html.match(/<meta name="description" content="([^"]*)"/)[1];
  assert.ok(desc.length > 0 && [...desc].length <= 160, `description is ${[...desc].length} chars`);
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/theerakarnm\.dev\/"/);
  assert.match(html, /<meta name="robots" content="index,follow/);
  assert.match(html, /property="og:type" content="profile"/);
  assert.match(html, /property="og:locale" content="th_TH"/);
  assert.match(html, /property="og:locale:alternate" content="en_US"/);
  assert.match(html, /<link rel="alternate" type="text\/markdown" href="\/index\.md"/);
  assert.match(html, /rel="preload"[^>]*noto-sans-thai-variable[^>]*crossorigin/);
  assert.match(html, /rel="preload"[^>]*bricolage-grotesque-variable[^>]*crossorigin/);
});

test("external links are opened safely and no third-party origin is loaded", () => {
  for (const a of html.match(/<a [^>]*href="https?:\/\/[^"]*"[^>]*>/g) ?? []) {
    assert.match(a, /rel="noopener"/, a);
  }
  const loaded = html.match(/(?:src|href)="https?:\/\/[^"]*"/g) ?? [];
  const nonLinks = loaded.filter((x) => !/^href=/.test(x));
  assert.deepEqual(nonLinks, []);
});

test("JSON-LD graph has the planned nodes and no rating markup", () => {
  const types = graph.map((n) => n["@type"]);
  for (const t of ["ProfilePage", "Person", "WebSite", "ItemList"]) assert.ok(types.includes(t), t);
  assert.equal(types.filter((t) => t === "Organization").length, 2);
  assert.equal(types.filter((t) => t === "SoftwareApplication").length, 3);
  const orgNames = graph.filter((n) => n["@type"] === "Organization").map((n) => n.name);
  assert.deepEqual(orgNames.sort(), ["Planthia Tech", "SciNova"]);
  assert.ok(!orgNames.includes("Eukron"));
  const raw = JSON.stringify(graph);
  assert.doesNotMatch(raw, /AggregateRating|"Review"|ratingValue|reviewCount/);
  const aud = graph.find((n) => n["@id"]?.endsWith("#audimed"));
  assert.equal(aud.publisher["@id"], graph.find((n) => n.name === "SciNova")["@id"]);
  const list = graph.find((n) => n["@type"] === "ItemList");
  assert.equal(list.itemListElement.length, 9);
  const unlinked = content.otherWork.items.filter((i) => !i.url).map((i) => i.name);
  for (const li of list.itemListElement) assert.equal("url" in li.item, !unlinked.includes(li.item.name), li.item.name);
});

test("robots.txt allows the AI crawlers and names the sitemap", () => {
  const r = read("robots.txt");
  for (const bot of ["GPTBot", "ClaudeBot", "Claude-Web", "PerplexityBot", "Google-Extended", "OAI-SearchBot"]) {
    assert.match(r, new RegExp(`User-agent: ${bot}\\nAllow: /`));
  }
  assert.match(r, /Sitemap: https:\/\/theerakarnm\.dev\/sitemap-index\.xml/);
});

test("llms files follow the plan and stay clinical-wording free", () => {
  const t = read("llms.txt");
  assert.match(t, /^# Theerakarn Maiwong/);
  assert.match(t, /^> /m);
  assert.match(t, /\(https:\/\/theerakarnm\.dev\/llms-full\.txt\)/);
  for (const f of ["llms.txt", "llms-full.txt"]) assert.doesNotMatch(read(f), /patient|hospital|inpatient|ผู้ป่วย|โรงพยาบาล/i, f);
  assert.doesNotMatch(JSON.stringify(graph), /patient|hospital|ผู้ป่วย/i);
});

test("index.md carries every content string of the page", () => {
  const md = read("index.md");
  const strings = [content.hero.name.th, content.hero.sentence.en, content.about.title.th, ...content.services.items.map((i) => i.th), ...content.otherWork.items.map((i) => i.name), ...content.trust.counters.map((c) => c.en), ...content.contact.links.map((l) => l.label)];
  for (const s of strings) assert.ok(md.includes(s), `index.md misses: ${s}`);
});

test("items without a URL in content.json are not linked", () => {
  for (const { name } of content.otherWork.items.filter((i) => !i.url)) {
    const row = html.match(new RegExp(`<span[^>]*>${name}</span>.*?</li>`, "s"))[0];
    assert.doesNotMatch(row, /<a /, `${name} must not be linked`);
  }
});

test("social card: 1200x630 PNG and large Twitter card", () => {
  const png = readFileSync(join(dist, "og.png"));
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.match(html, /property="og:image" content="https:\/\/theerakarnm\.dev\/og\.png"/);
});

test("forbidden content never ships", () => {
  assert.doesNotMatch(html, /(?:\+66|\b0[689]\d[- ]?\d{3}[- ]?\d{4}\b)/);
  assert.doesNotMatch(html, /AggregateRating/);
  assert.doesNotMatch(html, /hospital|โรงพยาบาล|claim amount(?!, or hospital)/i);
});

test("finished frame is in the HTML (no-JS readable)", () => {
  for (const s of ["10", "4.8", content.products[0].demo.reply.split(" - ")[1], content.products[1].demo.transcript, "Gooroo", "YNW"]) {
    assert.ok(html.includes(s), s);
  }
  assert.equal((html.match(/data-m="spec-row"/g) ?? []).length, 4);
  assert.equal((html.match(/data-m="odo"/g) ?? []).length, 5);
});

test("script budget: motion bundle plus at most 5 KB of other script", () => {
  const dir = join(dist, "_astro");
  const js = readdirSync(dir).filter((f) => f.endsWith(".js"));
  const sizes = js.map((f) => ({ f, gz: gzipSync(readFileSync(join(dir, f))).length }));
  assert.equal(js.length, 1, `expected one script, got ${js.join(", ")}`);
  assert.ok(sizes[0].gz < 60 * 1024, `${sizes[0].f} is ${sizes[0].gz} B gzipped`);
  assert.equal((html.match(/<script(?![^>]*ld\+json)[^>]*>/g) ?? []).filter((s) => !/src=/.test(s)).length <= 1, true);
});

test("no hard-coded Thai copy in components", () => {
  const root = new URL("../src/", import.meta.url).pathname;
  const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
  const files = ["components", "pages", "layouts", "scripts"].flatMap((d) => walk(join(root, d)));
  const offenders = files.filter((f) => /[\u0E00-\u0E7F]/.test(readFileSync(f, "utf8")));
  assert.deepEqual(offenders, []);
});
