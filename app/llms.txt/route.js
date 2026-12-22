import { short } from "../llmtext";

export const dynamic = "force-static";

export function GET() {
  return new Response(short(), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
