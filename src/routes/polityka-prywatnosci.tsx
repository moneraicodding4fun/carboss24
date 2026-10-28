import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import html from "../../public/polityka-prywatnosci.html?raw";

export const Route = createFileRoute("/polityka-prywatnosci")({
  server: {
    handlers: {
      GET: async () =>
        new Response(html, {
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
