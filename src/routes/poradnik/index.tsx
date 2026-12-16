import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Clock, Phone, Search } from "lucide-react";
import { DRIVER_GUIDES, type DriverGuide } from "@/lib/guides-seo";
import { PHONE, SITE, TEL } from "@/lib/site-data";
import {
  breadcrumbNode,
  buildPageHead,
  businessEntityNode,
  founderNode,
  webPageNode,
  websiteNode,
} from "@/lib/seo-schema";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const Route = createFileRoute("/poradnik/")({
  head: () =>
    buildPageHead({
      path: "/poradnik",
      title: "Poradnik Kierowcy — Awarie na S3 i A2, Cennik Lawety, OC Sprawcy | CarBoss",
      description:
        "12 praktycznych poradników dla kierowców: awaria na S3 i A2, holowanie z OC sprawcy, cennik lawety 2026, przebita opona, rozładowany akumulator, złe paliwo i holowanie z Niemiec.",
      graph: [
        businessEntityNode(),
        founderNode(),
        websiteNode(),
        webPageNode({
          path: "/poradnik",
          type: "CollectionPage",
          name: "Poradnik Kierowcy — CarBoss Tomaszewski",
          description:
            "Baza praktycznej wiedzy dla kierowców na drogach zachodniej Polski (S3, A2, A12) i w sytuacjach awaryjnych.",
        }),
        {
          "@type": "ItemList",
          name: "Artykuły i poradniki dla kierowców — CarBoss",
          numberOfItems: DRIVER_GUIDES.length,
          itemListElement: DRIVER_GUIDES.map((g, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: g.title,
            url: `${SITE}/poradnik/${g.slug}`,
          })),
        },
        breadcrumbNode([
          { name: "Strona główna", path: "/" },
          { name: "Poradnik kierowcy", path: "/poradnik" },
        ]),
      ],
    }),
  component: PoradnikIndexPage,
});

const CATEGORIES: Array<"Wszystkie" | DriverGuide["category"]> = [
  "Wszystkie",
  "Autostrady i S3",
  "Cennik i OC",
  "Opony i Wulkanizacja",
  "Awarie w trasie",
  "Niemcy i Granica",
];

function PoradnikIndexPage() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("Wszystkie");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const visible = DRIVER_GUIDES.filter((g) => {
    const matchCat = cat === "Wszystkie" || g.category === cat;
    const matchQ =
      !q ||
      g.title.toLowerCase().includes(q) ||
      g.excerpt.toLowerCase().includes(q) ||
      g.quickAnswer.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader ctaSource="poradnik_index" />

      <main>
        <section className="relative overflow-hidden border-b border-border/60 py-14 md:py-20">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="relative mx-auto max-w-7xl px-4 md:px-8">
            <nav aria-label="Ścieżka nawigacji" className="mb-5 text-xs text-muted-foreground">
              <Link to="/" className="hover:text-primary">
                Strona główna
              </Link>
              <span className="mx-2">/</span>
              <span className="text-foreground">Poradnik kierowcy</span>
            </nav>

            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <BookOpen className="h-4 w-4" />
              Baza wiedzy kierowcy · {DRIVER_GUIDES.length} poradników
            </div>
            <h1 className="max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">
              Poradnik <span className="text-gradient-red">Kierowcy 24/7</span>
            </h1>
            <p
              data-speakable="true"
              className="mt-4 max-w-3xl text-base text-muted-foreground md:text-lg"
            >
              Konkretne instrukcje, które ratują czas, pieniądze i bezpieczeństwo na drodze: co
              zrobić przy awarii na S3 lub A2, jak rozliczyć lawetę z OC sprawcy, co zrobić po
              zatankowaniu złego paliwa i jak tanio ściągnąć auto z Niemiec.
            </p>

            <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCat(c)}
                    className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      cat === c
                        ? "border-primary bg-primary/15 text-primary"
                        : "border-border bg-surface text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Szukaj np. S3, OC, opona, diesel..."
                  aria-label="Szukaj poradników"
                  className="w-full rounded-md border border-border bg-surface py-2.5 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((g) => (
                <article
                  key={g.slug}
                  className="group flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-[var(--shadow-red)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="rounded bg-primary/10 px-2.5 py-1 font-semibold text-primary">
                        {g.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-muted-foreground">
                        <Clock className="h-3.5 w-3.5" />
                        {g.readTimeMin} min czytania
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-xl font-bold leading-snug text-foreground group-hover:text-primary">
                      <Link to="/poradnik/$slug" params={{ slug: g.slug }}>
                        {g.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {g.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4 text-xs">
                    <time dateTime={g.updatedAt} className="text-muted-foreground">
                      Aktualizacja: {g.updatedAt}
                    </time>
                    <Link
                      to="/poradnik/$slug"
                      params={{ slug: g.slug }}
                      className="inline-flex items-center gap-1 font-semibold text-primary"
                    >
                      Czytaj poradnik <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {visible.length === 0 && (
              <div className="rounded-xl border border-border bg-surface p-10 text-center">
                <p className="text-sm text-muted-foreground">
                  Brak poradników pasujących do frazy „{query}”.
                </p>
              </div>
            )}

            <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-primary/40 bg-surface p-7 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-2xl font-bold">
                  Potrzebujesz pomocy na drodze teraz, a nie teorii?
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Zadzwoń pod nasz numer alarmowy 24/7 — pomożemy od razu na miejscu.
                </p>
              </div>
              <a
                href={TEL}
                data-cta="poradnik_index_call"
                className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[var(--gradient-red)] px-5 py-3.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-red)]"
              >
                <Phone className="h-4 w-4" />
                Zadzwoń 24/7: {PHONE}
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
