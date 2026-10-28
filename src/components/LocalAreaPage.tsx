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
            <img src="/logo.png" alt="CarBoss Tomaszewski — pomoc drogowa 24/7" className="h-20 w-auto" />
          </Link>
          <a
            href={TEL}
            className="inline-flex items-center gap-2 rounded-md bg-[var(--gradient-red)] px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-red)] transition-transform hover:scale-[1.03]"
          >
            <Phone className="h-4 w-4" />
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

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Dostępni 24/7 — {area.city}
          </div>

          <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            {area.heading}
          </h1>
          <p className="mt-6 max-w-2xl text-base text-muted-foreground md:text-lg">{area.intro}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={TEL}
              className="pulse-red inline-flex items-center justify-center gap-3 rounded-md bg-[var(--gradient-red)] px-6 py-4 text-base font-bold tracking-wide text-primary-foreground shadow-[var(--shadow-red-lg)] transition-transform hover:scale-[1.02]"
            >
              <Phone className="h-5 w-5" />
              WEZWIJ POMOC 24/7
            </a>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-border bg-surface/50 px-6 py-4 text-base font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Zobacz wszystkie usługi
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border/60 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Co robimy {area.cityIn}
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {area.bullets.map((b) => (
              <div
                key={b}
                className="flex items-start gap-4 rounded-lg border border-border bg-surface p-6 transition-colors hover:border-primary/60"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-[var(--gradient-red)] shadow-[var(--shadow-red)]">
                  <ArrowRight className="h-5 w-5 text-primary-foreground" />
                </div>
                <p className="text-base font-semibold">{b}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-lg border border-border bg-surface p-6">
              <Navigation className="h-6 w-6 text-primary" />
              <div className="mt-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Czas dojazdu
              </div>
              <p className="mt-1 text-sm">{area.distance}</p>
            </div>
            <div className="rounded-lg border border-border bg-surface p-6">
              <MapPin className="h-6 w-6 text-primary" />
              <div className="mt-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Obsługiwane trasy
              </div>
              <p className="mt-1 text-sm">{area.routes}</p>
            </div>
            <div className="rounded-lg border border-border bg-surface p-6">
              <Clock className="h-6 w-6 text-primary" />
              <div className="mt-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Dostępność
              </div>
              <p className="mt-1 text-sm">Całą dobę, 7 dni w tygodniu — również w święta.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border/60 bg-surface/40 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 md:px-8 lg:grid-cols-2">
          <div className="rounded-lg border border-border bg-surface p-8">
            <h2 className="font-display text-2xl font-bold tracking-tight">Kontakt i baza</h2>
            <a
              href={TEL}
              className="group mt-6 flex items-start gap-4 rounded-md border border-border bg-surface-elevated p-5 transition-colors hover:border-primary"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[var(--gradient-red)] shadow-[var(--shadow-red)]">
                <Phone className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Telefon — 24/7
                </div>
                <div className="font-display text-2xl font-bold transition-colors group-hover:text-primary">
                  +48 {PHONE}
                </div>
              </div>
            </a>
            <div className="mt-6 flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md border border-border bg-surface-elevated">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Warsztat
                </div>
                <div className="text-base font-semibold">Słoneczna 3A</div>
                <div className="text-muted-foreground">74-404 Cychry, Polska</div>
              </div>
            </div>
            <div className="mt-6 flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md border border-border bg-surface-elevated">
                <ShieldCheck className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Zakres
                </div>
                <div className="text-sm text-muted-foreground">
                  Pomoc drogowa, warsztat mechaniczny, wulkanizacja, serwis mobilny TIR.
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-surface p-8">
            <h2 className="font-display text-2xl font-bold tracking-tight">Inne obsługiwane obszary</h2>
            <ul className="mt-6 space-y-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    to={`/${o.slug}` as string}
                    className="flex items-center justify-between gap-4 rounded-md border border-border bg-surface-elevated px-5 py-4 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                  >
                    <span>Pomoc drogowa {o.city}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer className="py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 text-center text-sm text-muted-foreground md:px-8">
          <img src="/logo.png" alt="CarBoss Tomaszewski" className="h-10 w-auto" />
          <p>Słoneczna 3A, 74-404 Cychry · +48 {PHONE} · pomoc drogowa 24/7</p>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link to="/regulamin" className="transition-colors hover:text-primary">
              Regulamin
            </Link>
            <Link to="/polityka-prywatnosci" className="transition-colors hover:text-primary">
              Polityka prywatności
            </Link>
          </nav>
        </div>
      </footer>

      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        <a
          href={TEL}
          className="flex items-center justify-center gap-3 bg-[var(--gradient-red)] px-4 py-4 text-sm font-bold uppercase tracking-wide text-primary-foreground"
        >
          <Phone className="h-5 w-5" />
          Wezwij CarBoss 24/7: {PHONE}
        </a>
      </div>
    </div>
  );
}
