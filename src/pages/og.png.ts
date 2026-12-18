import type { APIRoute } from "astro";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { content } from "../data/content";
import { seo } from "../lib/seo";

// Print-shop card at build time: paper stock, three misregistered inks, registration marks.
const font = (f: string) => readFile(join(process.cwd(), "src/assets/og", f)) // build runs from the repo root; import.meta.url points into dist/;
const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style: { display: "flex", ...style }, children } });

const INK = { black: "#1a1a1a", blue: "#0078bf", orange: "#ff6c2f", paper: "#f2ede1" };
const corner = (pos: Record<string, number>, b: Record<string, string>) => h("div", { position: "absolute", width: 40, height: 40, ...pos, ...b });
const line = "3px solid " + INK.black;

export const GET: APIRoute = async () => {
  const { hero } = content;
  const [bricolage, thai, mono] = await Promise.all([font("bricolage-800.ttf"), font("noto-sans-thai-800.ttf"), font("plex-mono-500.ttf")]);
  const name = (color: string, dx: number, dy: number) =>
    h("div", { position: "absolute", left: dx, top: dy, color, fontFamily: "Bricolage", fontSize: 120, letterSpacing: -6 }, hero.name.en);
  const tree = h("div", { boxSizing: "border-box", width: 1200, height: 630, background: INK.paper, position: "relative", flexDirection: "column", justifyContent: "center", padding: "0 96px", color: INK.black }, [
    corner({ top: 24, left: 24 }, { borderTop: line, borderLeft: line }),
    corner({ top: 24, right: 24 }, { borderTop: line, borderRight: line }),
    corner({ bottom: 24, left: 24 }, { borderBottom: line, borderLeft: line }),
    corner({ bottom: 24, right: 24 }, { borderBottom: line, borderRight: line }),
    h("div", { fontFamily: "Thai", fontSize: 96, lineHeight: 1.25 }, hero.name.th),
    h("div", { position: "relative", height: 130, marginTop: 8, width: 1000 }, [name(INK.blue, -3, 1.5), name(INK.orange, 3, -2.25), name(INK.black, 0, 0)]),
    h("div", { fontFamily: "Thai", fontSize: 34, marginTop: 36, maxWidth: 960 }, hero.sentence.th),
    h("div", { fontFamily: "Mono", fontSize: 24, marginTop: 14 }, new URL(seo.url).host),
    h("div", { position: "absolute", left: 96, right: 96, bottom: 56, height: 22, border: line }, [
      h("div", { flex: 1, background: INK.black }), h("div", { flex: 1, background: INK.blue }), h("div", { flex: 1, background: INK.orange }),
    ]),
  ]);
  const svg = await satori(tree as never, {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Bricolage", data: bricolage, weight: 800 },
      { name: "Thai", data: thai, weight: 800 },
      { name: "Mono", data: mono, weight: 500 },
    ],
  });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
  return new Response(png, { headers: { "Content-Type": "image/png" } });
};
