import { Link } from "@tanstack/react-router";
import { Phone, MapPin, Clock, ArrowRight, Navigation, ShieldCheck } from "lucide-react";
import { LOCAL_AREAS, PHONE, TEL, areaBySlug } from "@/lib/local-seo";

export function LocalAreaPage({ slug }: { slug: string }) {
  const area = areaBySlug(slug);
  const others = LOCAL_AREAS.filter((a) => a.slug !== slug);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans pb-20 md:pb-0">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-4 md:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="CarBoss Tomaszewski — pomoc drogowa 24/7, warsztat samochodowy, holowanie"
              className="h-20 w-auto"
              width={80}
              height={80}
            />
          </Link>
          <a
            href={TEL}
            className="inline-flex items-center gap-2 rounded-md bg-[var(--gradient-red)] px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-red)] transition-transform hover:scale-[1.03]"
            aria-label="Zadzwoń do CarBoss Tomaszewski - pomoc drogowa 24/7"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Zadzwoń 24/7</span>
            <span className="sm:hidden">24/7</span>
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <nav aria-label="Ścieżka nawigacji" className="mb-6 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Strona główna
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{area.city}</span>
          </nav>

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/40 bg-muted/40 px-4 py-2">
            <Navigation className="h-3 w-3 text-red-500" aria-hidden="true" />
            <span className="text-xs font-medium text-muted-foreground">{area.city}</span>
          </div>

          <h1 className="mb-4 max-w-2xl text-4xl font-bold tracking-tight md:text-5xl">
            {area.title}
          </h1>
          <p className="mb-8 max-w-xl text-lg text-muted-foreground md:text-xl">
            {area.description}
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={TEL}
              className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition-all hover:bg-red-700 active:scale-95"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Zadzwoń teraz
            </a>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(area.city)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-6 py-3 font-semibold transition-all hover:bg-muted"
            >
              <MapPin className="h-5 w-5" aria-hidden="true" />
              Mapa
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="mb-6 text-3xl font-bold tracking-tight">Dlaczego warto nas wybrać?</h2>
              <ul className="space-y-4">
                <li className="flex gap-4">
                  <Clock className="h-6 w-6 shrink-0 text-red-500" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold">Szybki dojazd w {area.city}</h3>
                    <p className="text-sm text-muted-foreground">Średnio 15-20 minut od zgłoszenia</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <ShieldCheck className="h-6 w-6 shrink-0 text-red-500" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold">Profesjonalna obsługa</h3>
                    <p className="text-sm text-muted-foreground">Zespół certyfikowanych mechaników</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <MapPin className="h-6 w-6 shrink-0 text-red-500" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold">Lokalna obecność</h3>
                    <p className="text-sm text-muted-foreground">Doskonale znamy drogi i rejon {area.city}</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="rounded-xl border border-border/40 bg-muted/40 p-8">
              <h3 className="mb-6 font-semibold">Kontakt</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Telefon:</p>
                  <a href={TEL} className="text-xl font-bold text-red-600 hover:text-red-700">
                    {PHONE}
                  </a>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Dostępność:</p>
                  <p className="text-lg font-semibold">24 godziny na dobę</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Rejon obsługi:</p>
                  <p className="text-lg font-semibold">{area.city} i okolice</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border/60 bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <h2 className="mb-4 text-center text-3xl font-bold tracking-tight">Usługi w {area.city}</h2>
          <p className="mb-12 text-center text-muted-foreground">
            Kompleksowe rozwiązania dla kierowców w rejonie {area.city}
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-border/40 bg-background p-6 transition-all hover:border-red-500/50 hover:shadow-lg">
              <div className="mb-4 h-8 w-8 rounded bg-red-500/10 flex items-center justify-center">
                <span className="text-2xl">🚗</span>
              </div>
              <h3 className="mb-2 font-semibold">Holowanie</h3>
              <p className="text-sm text-muted-foreground">
                Szybkie holowanie i transport w rejonie {area.city} i autostrad
              </p>
            </div>
            <div className="rounded-xl border border-border/40 bg-background p-6 transition-all hover:border-red-500/50 hover:shadow-lg">
              <div className="mb-4 h-8 w-8 rounded bg-red-500/10 flex items-center justify-center">
                <span className="text-2xl">🔧</span>
              </div>
              <h3 className="mb-2 font-semibold">Naprawa</h3>
              <p className="text-sm text-muted-foreground">
                Naprawy elektryczne i mechaniczne bezpośrednio na miejscu lub w warsztacie
              </p>
            </div>
            <div className="rounded-xl border border-border/40 bg-background p-6 transition-all hover:border-red-500/50 hover:shadow-lg">
              <div className="mb-4 h-8 w-8 rounded bg-red-500/10 flex items-center justify-center">
                <span className="text-2xl">⭕</span>
              </div>
              <h3 className="mb-2 font-semibold">Wulkanizacja</h3>
              <p className="text-sm text-muted-foreground">
                Wymiana opon, naprawa kół, centowanie w dogodnym dla Ciebie miejscu
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight">Inne regiony obsługi</h2>

          <div className="grid gap-4 md:grid-cols-2">
            {others.map((otherArea) => (
              <Link
                key={otherArea.slug}
                to={`/${otherArea.slug}`}
                className="group rounded-xl border border-border/40 bg-background p-6 transition-all hover:border-red-500/50 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold group-hover:text-red-500">{otherArea.city}</h3>
                    <p className="text-sm text-muted-foreground">{otherArea.description}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground transition-all group-hover:text-red-500 group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border/60 bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <h3 className="mb-4 font-semibold">CarBoss Tomaszewski</h3>
              <p className="text-sm text-muted-foreground">
                Pomoc drogowa, warsztat i wulkanizacja w {area.city}
              </p>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Nawigacja</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/" className="text-muted-foreground transition-colors hover:text-foreground">
                    Strona główna
                  </Link>
                </li>
                {others.map((otherArea) => (
                  <li key={otherArea.slug}>
                    <Link
                      to={`/${otherArea.slug}`}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {otherArea.city}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Kontakt</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href={TEL} className="text-muted-foreground transition-colors hover:text-foreground">
                    {PHONE}
                  </a>
                </li>
                <li>
                  <a href="mailto:kontakt@carboss24.pl" className="text-muted-foreground transition-colors hover:text-foreground">
                    kontakt@carboss24.pl
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Godziny pracy</h4>
              <p className="text-sm text-muted-foreground">
                Dostępni 24/7<br />
Ponied. - Niedziela
              </p>
            </div>
          </div>
          <div className="border-t border-border/60 mt-8 pt-8">
            <p className="text-center text-sm text-muted-foreground">
              © 2025 CarBoss Tomaszewski. Wszelkie prawa zastrzeżone. Pomoc drogowa, warsztat i wulkanizacja w {area.city}.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}