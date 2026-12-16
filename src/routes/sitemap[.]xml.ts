import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { FLEET_GALLERY, OG_IMAGE, SITE, SITE_UPDATED_AT } from "@/lib/site-data";
import { LOCAL_AREAS } from "@/lib/local-seo";
import { SERVICE_PILLARS } from "@/lib/services-seo";
import { DRIVER_GUIDES } from "@/lib/guides-seo";

interface SitemapEntry {
  path: string;
  lastmod: string;
  changefreq: "daily" | "weekly" | "monthly" | "yearly";
  priority: string;
  alternates?: Array<{ hreflang: string; href: string }>;
  images?: Array<{ loc: string; title: string; caption: string; geoLocation?: string }>;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const galleryImages = FLEET_GALLERY.map((p) => ({
          loc: `${SITE}${p.full1280}`,
          title: p.caption,
          caption: p.alt,
          geoLocation: p.location,
        }));

        const dePath = "/de/pannenhilfe-kuestrin-frankfurt-oder-a12-s3";
        const plDePath = "/pomoc-drogowa-niemcy-a12-a10";
        const crossBorderAlternates = [
          { hreflang: "pl-PL", href: `${SITE}${plDePath}` },
          { hreflang: "de-DE", href: `${SITE}${dePath}` },
          { hreflang: "x-default", href: `${SITE}${plDePath}` },
        ];

        const entries: SitemapEntry[] = [
          {
            path: "/",
            lastmod: SITE_UPDATED_AT,
            changefreq: "daily",
            priority: "1.0",
            images: [
              {
                loc: OG_IMAGE.url,
                title: "CarBoss Tomaszewski — Pomoc Drogowa 24/7 i Laweta",
                caption: OG_IMAGE.alt,
                geoLocation: "Cychry, Polska",
              },
              ...galleryImages,
            ],
          },
          {
            path: "/wulkanizacja-kostrzyn-nad-odra",
            lastmod: SITE_UPDATED_AT,
            changefreq: "weekly",
            priority: "0.98",
            alternates: [
              { hreflang: "pl-PL", href: `${SITE}/wulkanizacja-kostrzyn-nad-odra` },
              { hreflang: "de-DE", href: `${SITE}${dePath}` },
              { hreflang: "x-default", href: `${SITE}/wulkanizacja-kostrzyn-nad-odra` },
            ],
          },
          {
            path: "/cennik",
            lastmod: SITE_UPDATED_AT,
            changefreq: "weekly",
            priority: "0.95",
          },
          {
            path: "/obszar-dzialania",
            lastmod: SITE_UPDATED_AT,
            changefreq: "weekly",
            priority: "0.95",
          },
          {
            path: "/poradnik",
            lastmod: SITE_UPDATED_AT,
            changefreq: "weekly",
            priority: "0.9",
          },
          {
            path: "/o-nas",
            lastmod: SITE_UPDATED_AT,
            changefreq: "monthly",
            priority: "0.85",
            images: galleryImages,
          },
          {
            path: "/kontakt",
            lastmod: SITE_UPDATED_AT,
            changefreq: "monthly",
            priority: "0.9",
          },
          ...SERVICE_PILLARS.map((s) => ({
            path: `/${s.slug}`,
            lastmod: SITE_UPDATED_AT,
            changefreq: "weekly" as const,
            priority: "0.95",
          })),
          ...LOCAL_AREAS.map((a) => ({
            path: `/${a.slug}`,
            lastmod: SITE_UPDATED_AT,
            changefreq: "weekly" as const,
            priority: "0.9",
            alternates: a.slug === "pomoc-drogowa-niemcy-a12-a10" ? crossBorderAlternates : undefined,
          })),
          {
            path: dePath,
            lastmod: SITE_UPDATED_AT,
            changefreq: "weekly",
            priority: "0.9",
            alternates: crossBorderAlternates,
          },
          ...DRIVER_GUIDES.map((g) => ({
            path: `/poradnik/${g.slug}`,
            lastmod: g.updatedAt,
            changefreq: "monthly" as const,
            priority: "0.85",
          })),
          {
            path: "/polityka-prywatnosci",
            lastmod: SITE_UPDATED_AT,
            changefreq: "yearly",
            priority: "0.3",
          },
          {
            path: "/regulamin",
            lastmod: SITE_UPDATED_AT,
            changefreq: "yearly",
            priority: "0.3",
          },
        ];

        const urls = entries.map((e) => {
          const lines = [
            `  <url>`,
            `    <loc>${escapeXml(`${SITE}${e.path}`)}</loc>`,
            `    <lastmod>${e.lastmod}</lastmod>`,
            `    <changefreq>${e.changefreq}</changefreq>`,
            `    <priority>${e.priority}</priority>`,
          ];

          if (e.alternates) {
            for (const alt of e.alternates) {
              lines.push(
                `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${escapeXml(alt.href)}" />`,
              );
            }
          }

          if (e.images) {
            for (const img of e.images) {
              lines.push(`    <image:image>`);
              lines.push(`      <image:loc>${escapeXml(img.loc)}</image:loc>`);
              lines.push(`      <image:title>${escapeXml(img.title)}</image:title>`);
              lines.push(`      <image:caption>${escapeXml(img.caption)}</image:caption>`);
              if (img.geoLocation) {
                lines.push(
                  `      <image:geo_location>${escapeXml(img.geoLocation)}</image:geo_location>`,
                );
              }
              lines.push(`    </image:image>`);
            }
          }

          lines.push(`  </url>`);
          return lines.join("\n");
        });

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=86400",
          },
        });
      },
    },
  },
});
