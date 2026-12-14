import type { APIRoute } from "astro";
import { pageMarkdown } from "../lib/markdown";

export const GET: APIRoute = () => new Response(pageMarkdown({ scrub: true }), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
