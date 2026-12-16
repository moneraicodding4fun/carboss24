import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { generateLlmsTxt } from "@/lib/llms-generator";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () => {
        return new Response(generateLlmsTxt(), {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=86400",
          },
        });
      },
    },
  },
});
