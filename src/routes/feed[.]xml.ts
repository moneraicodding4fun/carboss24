import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { BRAND_NAME, SITE } from "@/lib/site-data";
import { DRIVER_GUIDES } from "@/lib/guides-seo";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const Route = createFileRoute("/feed.xml")({
  server: {
    handlers: {
      GET: async () => {
        const items = DRIVER_GUIDES.map((g) => {
          const link = `${SITE}/poradnik/${g.slug}`;
          const pubDate = new Date(`${g.publishedAt}T08:00:00Z`).toUTCString();
          return [
            `    <item>`,
            `      <title>${escapeXml(g.title)}</title>`,
            `      <link>${escapeXml(link)}</link>`,
            `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
            `      <pubDate>${pubDate}</pubDate>`,
            `      <category>${escapeXml(g.category)}</category>`,
            `      <description>${escapeXml(`${g.quickAnswer} ${g.excerpt}`)}</description>`,
            `    </item>`,
          ].join("\n");
        });

        const rss = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">`,
          `  <channel>`,
          `    <title>${escapeXml(`${BRAND_NAME} — Poradnik Kierowcy 24/7`)}</title>`,
          `    <link>${SITE}/poradnik</link>`,
          `    <description>${escapeXml("Praktyczne poradniki pomocy drogowej, mobilnej wulkanizacji i bezpieczeństwa na S3, A2 i A12 od CarBoss Tomaszewski.")}</description>`,
          `    <language>pl-PL</language>`,
          `    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />`,
          ...items,
          `  </channel>`,
          `</rss>`,
        ].join("\n");

        return new Response(rss, {
          headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=86400",
          },
        });
      },
    },
  },
});
