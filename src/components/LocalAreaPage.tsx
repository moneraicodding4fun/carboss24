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
            <span className="text-foreground font-medium">{area?.name}</span>
          </nav>
          
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Pomoc Drogowa {area?.name} — CarBoss Tomaszewski 24/7
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-2xl mb-8">
            Profesjonalna, całodobowa pomoc drogowa w {area?.name}. Holowanie, uruchomienie auta, transport lawetą i wiele więcej. Szybki dojazd w ciągu 20-30 minut.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={TEL}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-all hover:scale-105 w-fit"
              aria-label="Zadzwoń teraz do CarBoss pomoc drogowa"
            >
              <Phone className="h-5 w-5" />
              Zadzwoń Teraz
            </a>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg border border-input px-6 py-3 font-semibold text-foreground transition-all hover:bg-accent w-fit"
            >
              <ArrowRight className="h-5 w-5" />
              Wróć na główną
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border/60 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12">Nasze Usługi</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg border border-border/60 bg-card hover:shadow-md transition-shadow">
              <MapPin className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Szybki Dojazd</h3>
              <p className="text-muted-foreground">Dojazd do {area?.name} w ciągu 20-30 minut, niezależnie od pory dnia i nocy.</p>
            </div>
            
            <div className="p-6 rounded-lg border border-border/60 bg-card hover:shadow-md transition-shadow">
              <Clock className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Dostępne 24/7</h3>
              <p className="text-muted-foreground">Całodobowa dostępność — dzwonisz w dowolnej godzinie, my jesteśmy gotowi do pomocy.</p>
            </div>
            
            <div className="p-6 rounded-lg border border-border/60 bg-card hover:shadow-md transition-shadow">
              <ShieldCheck className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Profesjonalizm</h3>
              <p className="text-muted-foreground">Doświadczeni mechanicy i operatorzy lawety z certyfikatami branżowymi.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12">Inne Lokalizacje</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {others.map((other) => (
              <Link
                key={other.slug}
                to={`/${other.slug}`}
                className="p-4 rounded-lg border border-border/60 bg-card hover:bg-accent transition-colors text-center group"
              >
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {other.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">Pomoc drogowa 24/7</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border/60 py-8 bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 md:px-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 CarBoss Tomaszewski. Całodobowa pomoc drogowa w {area?.name}. Tel: {PHONE}
          </p>
        </div>
      </footer>
    </div>
  );
}