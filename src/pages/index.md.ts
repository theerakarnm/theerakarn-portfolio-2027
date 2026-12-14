import type { APIRoute } from "astro";
import { pageMarkdown } from "../lib/markdown";

export const GET: APIRoute = () => new Response(pageMarkdown({ scrub: false }), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
