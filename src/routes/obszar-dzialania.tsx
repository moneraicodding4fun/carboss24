import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { LOCAL_AREAS, PHONE, TEL } from "@/lib/local-seo";
import { SITE } from "@/lib/site-data";
import {
  breadcrumbNode,
  buildPageHead,
  businessEntityNode,
  founderNode,
  webPageNode,
  websiteNode,
} from "@/lib/seo-schema";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const Route = createFileRoute("/obszar-dzialania")({
  head: () =>
    buildPageHead({
      path: "/obszar-dzialania",
      title: "Obszar Działania — Pomoc Drogowa w 16 Miastach, S3, A2, A12 | CarBoss",
      description:
        "Sprawdź pełny zasięg pomocy drogowej i mobilnej wulkanizacji CarBoss z bazy w Cychrach: Dębno, Kostrzyn, Gorzów Wlkp., Myślibórz, Słubice, Świecko, Chojna, S3, A2 i Niemcy A12.",
      graph: [
        businessEntityNode(),
        founderNode(),
        websiteNode(),
        webPageNode({
          path: "/obszar-dzialania",
          type: "CollectionPage",
          name: "Obszar działania CarBoss Tomaszewski — 16 miast i tras",
          description:
            "Mapa i lista wszystkich 16 miejscowości, przejść granicznych i dróg szybkiego ruchu obsługiwanych przez pomoc drogową CarBoss 24/7.",
        }),
        {
          "@type": "ItemList",
          name: "Lokalizacje obsługiwane przez CarBoss Tomaszewski",
          numberOfItems: LOCAL_AREAS.length,
          itemListElement: LOCAL_AREAS.map((a, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: `Pomoc drogowa ${a.city}`,
            url: `${SITE}/${a.slug}`,
          })),
        },
        breadcrumbNode([
          { name: "Strona główna", path: "/" },
          { name: "Obszar działania", path: "/obszar-dzialania" },
        ]),
      ],
    }),
  component: ObszarDzialaniaPage,
});

const FILTERS = [
  { id: "all", label: "Wszystkie (16)" },
  { id: "miasto", label: "Miasta i gminy" },
  { id: "trasa", label: "Autostrady i S3" },
  { id: "granica", label: "Granica PL / DE" },
] as const;

function ObszarDzialaniaPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");

  const visible =
    filter === "all"
      ? LOCAL_AREAS
      : LOCAL_AREAS.filter((a) =>
          filter === "miasto" ? a.category === "miasto" || a.category === "baza" : a.category === filter,
        );

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader ctaSource="obszar" />

      <main>
        <section className="relative overflow-hidden border-b border-border/60 py-14 md:py-20">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="relative mx-auto max-w-7xl px-4 md:px-8">
            <nav aria-label="Ścieżka nawigacji" className="mb-5 text-xs text-muted-foreground">
              <Link to="/" className="hover:text-primary">
                Strona główna
              </Link>
              <span className="mx-2">/</span>
              <span className="text-foreground">Obszar działania</span>
            </nav>

            <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Zasięg ~85 km od bazy w Cychrach · Polska i Niemcy
            </div>
            <h1 className="max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">
              Gdzie dojeżdża <span className="text-gradient-red">CarBoss 24/7</span>?
            </h1>
            <p
              data-speakable="true"
              className="mt-5 max-w-3xl text-base text-muted-foreground md:text-lg"
            >
              Wyjeżdżamy bezpośrednio z naszej bazy przy ul. Słonecznej 3A w Cychrach. Dzięki
              strategicznemu położeniu na styku województw zachodniopomorskiego, lubuskiego i
              granicy niemieckiej docieramy błyskawicznie na S3, A2, A12 oraz do 16 kluczowych miast
              i przejść granicznych.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`rounded-md border px-4 py-2 text-sm font-semibold transition-colors ${
                    filter === f.id
                      ? "border-primary bg-primary/15 text-primary"
                      : "border-border bg-surface text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((a) => (
                <Link
                  key={a.slug}
                  to={`/${a.slug}` as string}
                  className="group flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-[var(--shadow-red)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="rounded bg-primary/10 px-2.5 py-1 font-semibold text-primary">
                        {a.voivodeship}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                        <Clock className="h-3.5 w-3.5 text-primary" />
                        {a.etaMinutes}
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-2xl font-bold text-foreground group-hover:text-primary">
                      Pomoc drogowa {a.city}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {a.intro}
                    </p>
                    <div className="mt-4 flex items-start gap-2 border-t border-border/70 pt-4 text-xs text-muted-foreground">
                      <Navigation className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{a.routes}</span>
                    </div>
                  </div>
                  <div className="mt-5 flex items-center justify-between text-sm font-semibold text-primary">
                    <span>Zobacz szczegóły i czas dojazdu</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>

            {/* German Cross-border Highlight */}
            <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-xl border border-primary/40 bg-surface p-8 md:flex-row md:items-center">
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-primary">
                  🇩🇪 Deutsch / Cross-Border 24/7
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
                  Pannenhilfe &amp; Abschleppdienst — Küstrin, Frankfurt (Oder), A12, A10, S3
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                  Niemieckojęzyczna strona alarmowa dla kierowców z Niemiec i polskich firm
                  operujących w Brandenburgii i na obwodnicy Berlina.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/de/pannenhilfe-kuestrin-frankfurt-oder-a12-s3"
                  hrefLang="de"
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-surface-elevated px-5 py-3 text-sm font-bold text-foreground hover:border-primary hover:text-primary"
                >
                  Zur deutschen Seite <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={TEL}
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--gradient-red)] px-5 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-red)]"
                >
                  <Phone className="h-4 w-4" />
                  +48 {PHONE}
                </a>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-2 text-xs text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" />
              Nie widzisz swojej miejscowości? Zadzwoń 789 225 792 — realizujemy także holowania długodystansowe na terenie całej Polski i Niemiec.
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
