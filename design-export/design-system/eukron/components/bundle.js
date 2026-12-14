/* @ds-bundle: {"format":4,"namespace":"Eukron","components":[{"name":"InkLink"},{"name":"KeyCap"},{"name":"SheetFrame"},{"name":"SpecTable"},{"name":"SpecRow"},{"name":"InkRoller"},{"name":"TearCard"},{"name":"ColorBar"},{"name":"Halftone"},{"name":"MisregText"},{"name":"PlateChip"},{"name":"RegMark"},{"name":"Bilingual"},{"name":"MonoLabel"}]} */
(function(){var React=window.React;var __ns={};
Object.assign(__ns,(function(){
function InkLink({ href = "#", children, color = "var(--ink-black)", hoverColor = "var(--ink-blue)", underline, size = "clamp(20px,2.4vw,40px)", arrow = true, external = true, mono = false }) {
  const [h, setH] = React.useState(false);
  return /* @__PURE__ */ React.createElement(
    "a",
    {
      href,
      target: external ? "_blank" : void 0,
      rel: external ? "noopener" : void 0,
      onMouseEnter: () => setH(true),
      onMouseLeave: () => setH(false),
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: "0.3em",
        color: h ? hoverColor : color,
        fontFamily: mono ? "var(--font-mono)" : "var(--font-display)",
        fontWeight: mono ? 400 : 700,
        fontSize: size,
        textDecoration: "underline",
        textDecorationColor: underline,
        textDecorationThickness: mono ? void 0 : 2,
        textUnderlineOffset: mono ? "0.2em" : "0.18em"
      }
    },
    children,
    arrow && /* @__PURE__ */ React.createElement("svg", { width: "0.75em", height: "0.75em", viewBox: "0 0 16 16", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { d: "M3 13 L13 3 M5 3 H13 V11", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "square" }))
  );
}

return {InkLink};
})());
Object.assign(__ns,(function(){
function KeyCap({ children = "\u2325", pressed = false, color = "var(--paper)", size = "clamp(62px,6vw,92px)", style }) {
  return /* @__PURE__ */ React.createElement("div", { "aria-hidden": "true", style: {
    width: size,
    height: size,
    boxSizing: "border-box",
    border: "2px solid " + color,
    borderBottomWidth: pressed ? 2 : 8,
    color,
    display: "grid",
    placeItems: "center",
    fontFamily: "var(--font-mono)",
    fontSize: "clamp(24px,2.4vw,38px)",
    transform: pressed ? "translateY(6px)" : "none",
    ...style
  } }, children);
}

return {KeyCap};
})());
Object.assign(__ns,(function(){
const corner = (pos) => {
  const s = { position: "absolute", width: 16, height: 16 };
  const b = "1.5px solid currentColor";
  if (pos.includes("t")) {
    s.top = 12;
    s.borderTop = b;
  } else {
    s.bottom = 12;
    s.borderBottom = b;
  }
  if (pos.includes("l")) {
    s.left = 12;
    s.borderLeft = b;
  } else {
    s.right = 12;
    s.borderRight = b;
  }
  return s;
};
const SW = ["var(--ink-black)", "var(--ink-blue)", "var(--ink-orange)", "var(--ink-green)"];
function SheetFrame({ tl = "SC 01/07 - COLD OPEN", tr = "EUKRON TECH - COMPANY PROFILE", bl = "PLATE 00 / REGISTRATION", br = "3 INKS - BLK / BLU / ORG", color = "var(--ink-black)", fixed = false, swatches = true }) {
  const t = { position: "absolute" };
  return /* @__PURE__ */ React.createElement("div", { "aria-hidden": "true", style: { position: fixed ? "fixed" : "absolute", inset: 0, zIndex: 50, pointerEvents: "none", color, transition: "color 240ms", fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase" } }, ["tl", "tr", "bl", "br"].map((p) => /* @__PURE__ */ React.createElement("div", { key: p, style: corner(p) })), /* @__PURE__ */ React.createElement("div", { style: { ...t, top: 16, left: 40 } }, tl), /* @__PURE__ */ React.createElement("div", { style: { ...t, top: 16, right: 40 } }, tr), /* @__PURE__ */ React.createElement("div", { style: { ...t, bottom: 16, left: 40 } }, bl), /* @__PURE__ */ React.createElement("div", { style: { ...t, bottom: 16, right: 40 } }, br), swatches && /* @__PURE__ */ React.createElement("div", { style: { ...t, right: 14, top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 3 } }, SW.map((c) => /* @__PURE__ */ React.createElement("div", { key: c, style: { width: 10, height: 10, background: c } })), /* @__PURE__ */ React.createElement("div", { style: { width: 10, height: 10, backgroundColor: "var(--paper)", backgroundImage: "radial-gradient(circle, var(--ink-blue) 0 1.3px, transparent 1.6px)", backgroundSize: "4px 4px" } }), /* @__PURE__ */ React.createElement("div", { style: { width: 10, height: 10, border: "1px solid currentColor", boxSizing: "border-box" } })));
}

return {SheetFrame};
})());
Object.assign(__ns,(function(){
const COLS = "minmax(52px,9rem) minmax(0,1fr) auto";
function SpecTable({ headers = ["ITEM", "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 / DESCRIPTION", "PLATE"], children, style }) {
  return /* @__PURE__ */ React.createElement("div", { style: { borderTop: "2px solid var(--ink-black)", ...style } }, /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: COLS, gap: 16, padding: "10px 0", borderBottom: "1.5px solid var(--ink-black)", fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.08em" } }, headers.map((h, i) => /* @__PURE__ */ React.createElement("span", { key: i }, h))), children);
}
function SpecRow({ num, th, en, plate, roller = false, numColor = "var(--ink-blue)" }) {
  return /* @__PURE__ */ React.createElement("div", { style: { position: "relative", overflow: "hidden", borderBottom: "1.5px solid var(--ink-black)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: COLS, gap: 16, alignItems: "baseline", padding: "2.2vh 0", paddingRight: roller ? "clamp(26px,3.4vw,54px)" : 0 } }, /* @__PURE__ */ React.createElement("span", { style: { fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(22px,3vw,48px)", lineHeight: 1, color: numColor } }, num), /* @__PURE__ */ React.createElement("span", { style: { display: "grid", gap: 4 } }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 600, fontSize: "clamp(18px,2.1vw,34px)", lineHeight: 1.3 } }, th), /* @__PURE__ */ React.createElement("span", { lang: "en", style: { fontFamily: "var(--font-mono)", fontSize: "clamp(12px,1vw,15px)" } }, en)), /* @__PURE__ */ React.createElement("span", { style: { fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.06em" } }, plate)), roller && /* @__PURE__ */ React.createElement(InkRoller, { style: { position: "absolute", top: 0, bottom: 0, right: 0 } }));
}
function InkRoller({ width = "clamp(26px,3.4vw,54px)", style }) {
  return /* @__PURE__ */ React.createElement("div", { "aria-hidden": "true", style: { width, borderLeft: "3px solid var(--ink-orange)", backgroundColor: "var(--ink-black)", backgroundImage: "radial-gradient(circle, var(--paper) 0 1.2px, transparent 1.5px)", backgroundSize: "6px 6px", ...style } });
}

return {SpecTable,SpecRow,InkRoller};
})());
Object.assign(__ns,(function(){
function TearCard({ stub = "\u0E09\u0E35\u0E01\u0E15\u0E32\u0E21\u0E23\u0E2D\u0E22 / TEAR HERE", children, torn = false, style }) {
  return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", minWidth: 0, ...style } }, /* @__PURE__ */ React.createElement("div", { "aria-hidden": "true", style: { flex: "0 0 auto", width: 54, border: "1.5px solid var(--ink-black)", borderRight: 0, display: "grid", placeItems: "center" } }, /* @__PURE__ */ React.createElement("span", { style: { writingMode: "vertical-rl", transform: "rotate(180deg)", fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.1em" } }, stub)), /* @__PURE__ */ React.createElement("div", { "aria-hidden": "true", style: { flex: "0 0 auto", width: 0, borderLeft: "2px dashed var(--ink-black)" } }), /* @__PURE__ */ React.createElement("div", { style: {
    flex: "1 1 auto",
    minWidth: 0,
    boxSizing: "border-box",
    border: "1.5px solid var(--ink-black)",
    borderLeft: 0,
    background: "var(--paper)",
    padding: "clamp(20px,3vw,44px)",
    display: "grid",
    gap: "clamp(18px,3vh,32px)",
    transformOrigin: "0 0",
    transform: torn ? "translate(10px,14px) rotate(-3.5deg)" : "none"
  } }, children));
}

return {TearCard};
})());
Object.assign(__ns,(function(){
const K = "var(--ink-black)", B = "var(--ink-blue)", O = "var(--ink-orange)";
const dots = (c, r) => ({ backgroundImage: "radial-gradient(circle, " + c + " 0 " + r + "px, transparent " + (r + 0.3) + "px)", backgroundSize: "5px 5px" });
const CELLS = [{ background: K }, { background: B }, { background: O }, "overprint", dots(K, 0.5), dots(K, 0.9), dots(K, 1.3), dots(K, 1.7), dots(K, 2.1), dots(K, 2.6), dots(B, 1), dots(B, 2), dots(O, 1), dots(O, 2)];
function ColorBar({ height = 18, style }) {
  return /* @__PURE__ */ React.createElement("div", { "aria-hidden": "true", style: { display: "grid", gridTemplateColumns: "repeat(14,minmax(0,1fr))", height, border: "1px solid var(--ink-black)", ...style } }, CELLS.map((c, i) => c === "overprint" ? /* @__PURE__ */ React.createElement("div", { key: i, style: { background: B } }, /* @__PURE__ */ React.createElement("div", { style: { width: "100%", height: "100%", background: O, mixBlendMode: "multiply" } })) : /* @__PURE__ */ React.createElement("div", { key: i, style: c })));
}

return {ColorBar};
})());
Object.assign(__ns,(function(){
function Halftone({ ink = "var(--ink-blue)", dot = 2.6, pitch = 9, round = false, width = 200, height = 200, blend = true, background, style, children }) {
  return /* @__PURE__ */ React.createElement("div", { "aria-hidden": children ? void 0 : "true", style: {
    width,
    height,
    borderRadius: round ? "50%" : 0,
    mixBlendMode: blend ? "multiply" : "normal",
    backgroundColor: background,
    backgroundImage: "radial-gradient(circle, " + ink + " 0 " + dot + "px, transparent " + (dot + 0.4) + "px)",
    backgroundSize: pitch + "px " + pitch + "px",
    ...style
  } }, children);
}

return {Halftone};
})());
Object.assign(__ns,(function(){
function MisregText({ children, offset = 2, keyline = false, as: Tag = "div", style, plates = ["blue", "orange", "black"] }) {
  const has = (p) => plates.indexOf(p) > -1;
  const layer = { position: "absolute", inset: 0, mixBlendMode: "multiply" };
  return /* @__PURE__ */ React.createElement("div", { style: { position: "relative", fontFamily: "var(--font-display)", fontWeight: 800, fontVariationSettings: "'wdth' 75, 'opsz' 96", letterSpacing: "-0.045em", lineHeight: 0.8, whiteSpace: "nowrap", ...style } }, keyline && /* @__PURE__ */ React.createElement("div", { "aria-hidden": "true", style: { position: "absolute", inset: 0, color: "transparent", WebkitTextStroke: "1.5px var(--ink-black)" } }, children), has("blue") && /* @__PURE__ */ React.createElement("div", { "aria-hidden": "true", style: { ...layer, color: "var(--ink-blue)", transform: "translate(" + -offset + "px," + offset / 2 + "px)" } }, children), has("orange") && /* @__PURE__ */ React.createElement("div", { "aria-hidden": "true", style: { ...layer, color: "var(--ink-orange)", transform: "translate(" + offset + "px," + -offset * 0.75 + "px)" } }, children), /* @__PURE__ */ React.createElement(Tag, { style: { position: "relative", margin: 0, font: "inherit", mixBlendMode: "multiply", color: has("black") ? "var(--ink-black)" : "transparent" } }, children));
}

return {MisregText};
})());
Object.assign(__ns,(function(){
function PlateChip({ ink = "var(--ink-blue)", filled = true, children, size = 10 }) {
  return /* @__PURE__ */ React.createElement("span", { style: { display: "flex", alignItems: "center", gap: 8, fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.08em", lineHeight: 1.4 } }, /* @__PURE__ */ React.createElement("span", { style: { position: "relative", width: size, height: size, boxSizing: "border-box", border: "1.5px solid " + ink, flex: "none" } }, filled && /* @__PURE__ */ React.createElement("span", { style: { position: "absolute", inset: 0, background: ink } })), children);
}

return {PlateChip};
})());
Object.assign(__ns,(function(){
function RegMark({ size = 44, color = "var(--ink-black)", weight = 1.5, style }) {
  const mid = size / 2 - weight / 2;
  return /* @__PURE__ */ React.createElement("div", { "aria-hidden": "true", style: { position: "relative", width: size, height: size, flex: "none", ...style } }, /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", left: 0, right: 0, top: mid, height: weight, background: color } }), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", top: 0, bottom: 0, left: mid, width: weight, background: color } }), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: size * 9 / 44, border: weight + "px solid " + color, borderRadius: "50%" } }));
}

return {RegMark};
})());
Object.assign(__ns,(function(){
const SIZES = {
  hero: { th: "clamp(40px,6.2vw,108px)", thW: 700, thLh: 1.25, en: "clamp(20px,2.4vw,38px)", enFont: "display", gap: 4 },
  title: { th: "clamp(30px,4.4vw,76px)", thW: 700, thLh: 1.25, en: "clamp(13px,1.2vw,18px)", enFont: "mono", gap: 8 },
  item: { th: "clamp(18px,2.1vw,34px)", thW: 600, thLh: 1.3, en: "clamp(12px,1vw,15px)", enFont: "mono", gap: 4 },
  body: { th: "clamp(15px,1.35vw,22px)", thW: 600, thLh: 1.35, en: "clamp(11px,0.9vw,13px)", enFont: "mono", gap: 2 }
};
function Bilingual({ th, en, size = "item", enFont, color, style }) {
  const s = SIZES[size] || SIZES.item;
  const ef = (enFont || s.enFont) === "display";
  return /* @__PURE__ */ React.createElement("span", { style: { display: "grid", gap: s.gap, color, ...style } }, /* @__PURE__ */ React.createElement("span", { style: { fontFamily: "var(--font-thai)", fontWeight: s.thW, fontSize: s.th, lineHeight: s.thLh, textWrap: "pretty" } }, th), /* @__PURE__ */ React.createElement("span", { lang: "en", style: ef ? { fontFamily: "var(--font-display)", fontWeight: 700, fontVariationSettings: "'wdth' 85", fontSize: s.en, lineHeight: 1 } : { fontFamily: "var(--font-mono)", fontSize: s.en, lineHeight: 1.45 } }, en));
}

return {Bilingual};
})());
Object.assign(__ns,(function(){
function MonoLabel({ children, size = 12, tracking = "0.08em", color, align, style, as: Tag = "div" }) {
  return /* @__PURE__ */ React.createElement(Tag, { style: { fontFamily: "var(--font-mono)", fontSize: size, letterSpacing: tracking, lineHeight: 1.4, textTransform: "uppercase", color, textAlign: align, ...style } }, children);
}

return {MonoLabel};
})());
window.Eukron=__ns;})();
