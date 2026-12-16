import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { generateLlmsFullTxt } from "@/lib/llms-generator";

export const Route = createFileRoute("/llms-full.txt")({
  server: {
    handlers: {
      GET: async () => {
        return new Response(generateLlmsFullTxt(), {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=86400",
          },
        });
      },
    },
  },
});
