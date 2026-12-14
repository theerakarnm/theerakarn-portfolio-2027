export type Seg = { text: string; nw: boolean };

/** Split text so each listed phrase can be rendered in a no-wrap span (Thai has no spaces to break on safely). */
export function splitNowrap(text: string, phrases: readonly string[]): Seg[] {
  let segs: Seg[] = [{ text, nw: false }];
  for (const p of phrases) {
    segs = segs.flatMap((s) => {
      if (s.nw || !s.text.includes(p)) return [s];
      const parts = s.text.split(p);
      return parts.flatMap((t, i) => (i < parts.length - 1 ? [{ text: t, nw: false }, { text: p, nw: true }] : [{ text: t, nw: false }]));
    });
  }
  return segs.filter((s) => s.text !== "");
}
