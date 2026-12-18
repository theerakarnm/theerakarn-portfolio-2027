import { z } from "astro/zod";

const bi = z.object({ th: z.string().min(1), en: z.string().min(1) }).strict();
const url = z.string().url();
const ink = z.enum(["black", "blue", "orange"]);

export const contentSchema = z
  .object({
    meta: z.object({ title: z.string(), lang: z.literal("th"), note: z.string() }).strict(),
    hero: z
      .object({
        label: z.string(),
        name: bi,
        sentence: bi,
        cta: z.array(z.object({ label: z.string(), href: z.string() }).strict()).length(2),
        hook: z
          .object({ file: z.string(), fileMeta: z.string(), status: z.string(), tray: z.tuple([z.string(), z.string()]), caption: bi })
          .strict(),
      })
      .strict(),
    about: z
      .object({
        label: z.string(),
        title: bi,
        founded: z
          .array(z.object({ chip: z.string(), ink, name: z.string(), role: bi, dates: bi }).strict())
          .length(3),
        before: z.array(z.object({ org: z.string(), role: z.string(), dates: z.string() }).strict()),
        study: bi,
      })
      .strict(),
    products: z
      .array(
        z
          .object({
            id: z.enum(["munmuang", "tenerie", "audimed"]),
            stock: z.enum(["violet", "night", "paper"]),
            label: z.string(),
            wordmark: z.string(),
            subtitle: z.string().optional(),
            productOf: z.string().optional(),
            body: bi,
            chips: z.array(z.string()).optional(),
            url,
            demo: z.record(z.string(), z.unknown()),
          })
          .strict(),
      )
      .length(3),
    services: z
      .object({
        label: z.string(),
        title: bi,
        items: z.array(z.object({ num: z.string(), plate: z.string(), th: z.string(), en: z.string() }).strict()).length(4),
      })
      .strict(),
    otherWork: z
      .object({
        label: z.string(),
        title: bi,
        items: z
          .array(
            z
              .object({ num: z.string(), name: z.string(), th: z.string(), url: url.nullable(), linkText: z.string(), todo: z.string().optional() })
              .strict(),
          )
          .length(9),
      })
      .strict(),
    trust: z
      .object({
        label: z.string(),
        title: bi,
        counters: z
          .array(
            z
              .object({
                label: z.string(),
                value: z.string(),
                outOf: z.number().optional(),
                th: z.string(),
                en: z.string(),
                proof: z.object({ label: z.string(), url }).strict().optional(),
              })
              .strict(),
          )
          .length(3),
      })
      .strict(),
    colophon: z
      .object({
        publisher: z.string(),
        typefaces: z.array(z.string()),
        inks: z.array(z.object({ name: z.string(), hex: z.string() }).strict()),
        stock: z.array(z.string()),
        note: bi,
        perforation: z.string(),
      })
      .strict(),
    contact: z
      .object({ id: z.literal("contact"), title: bi, links: z.array(z.object({ label: z.string(), href: z.string() }).strict()).length(4) })
      .strict(),
  })
  .strict();

// Per-product demo shapes: parsed where used so a wrong key fails the build.
export const demoSchemas = {
  munmuang: z
    .object({
      steps: z.string(),
      incoming: z.string(),
      stamp: z.string(),
      files: z.array(z.object({ name: z.string(), type: z.string(), from: z.string().optional() }).strict()).length(3),
      ask: z.string(),
      reply: z.string(),
    })
    .strict(),
  tenerie: z.object({ key: z.string(), steps: z.array(z.string()).length(3), transcript: z.string() }).strict(),
  audimed: z
    .object({ line: z.string(), choices: z.array(z.string()).length(3), footnote: z.string(), rule: z.string() })
    .strict(),
};

export type Content = z.infer<typeof contentSchema>;

const sheet = z.object({ tl: z.string(), tr: z.string(), bl: z.string(), br: z.string() }).strict();
export const chromeSchema = z
  .object({
    note: z.string(),
    hero: z.object({ sheet, plate: z.string(), gripper: z.string(), nowrap: z.array(z.string()) }).strict(),
    about: z.object({ before: z.string(), study: z.string() }).strict(),
    munmuang: z.object({ sheet, chat: z.string(), slot: z.string(), filesHead: z.tuple([z.string(), z.string()]) }).strict(),
    tenerie: z.object({ sheet, listening: z.string(), target: z.string() }).strict(),
    audimed: z.object({ productOf: z.string(), plate: z.string(), chip: z.string(), bars: z.tuple([z.number(), z.number(), z.number()]) }).strict(),
    services: z.object({ headers: z.tuple([z.string(), z.string(), z.string()]) }).strict(),
    otherWork: z.object({ headers: z.tuple([z.string(), z.string(), z.string(), z.string()]) }).strict(),
    facts: z.object({ label: z.string(), name: z.string(), base: z.string(), founder: z.string(), builds: z.string(), contact: z.string() }).strict(),
    colophon: z
      .object({
        title: z.object({ th: z.string(), en: z.string() }).strict(),
        gripper: z.string(),
        dt: z.object({ publisher: z.string(), typefaces: z.string(), inks: z.string(), stock: z.string() }).strict(),
      })
      .strict(),
  })
  .strict();
export type Chrome = z.infer<typeof chromeSchema>;
