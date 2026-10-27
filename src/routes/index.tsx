import { createFileRoute, Link } from "@tanstack/react-router";
import { LOCAL_AREAS } from "@/lib/local-seo";

import { useState, useRef, useEffect } from "react";
import {
  Phone, Wrench, Truck, CircleDot, Star, MapPin, Clock, ShieldCheck,
  Zap, Banknote, Layers, Calendar, ArrowRight, Navigation, ChevronLeft, ChevronRight, X,
} from "lucide-react";
import heroTow from "@/assets/hero-tow.jpg";
import carBossLogo from "@/assets/carbosslogoo.png.asset.json";
import z1 from "@/assets/z1.jpg.asset.json";
import z2 from "@/assets/z2.jpg.asset.json";
import z3 from "@/assets/z3.jpg.asset.json";
import z4 from "@/assets/z4.jpg.asset.json";
import z5 from "@/assets/z5.jpg.asset.json";
import z6 from "@/assets/z6.jpg.asset.json";
import z7 from "@/assets/z7.jpg.asset.json";
import z8 from "@/assets/z8.jpg.asset.json";
import z9 from "@/assets/z9.jpg.asset.json";

export const Route = createFileRoute("/")( {
  head: () => ({
    meta: [
      { title: "CarBoss Tomaszewski — Pomoc Drogowa 24/7 | Cychry, Dębno, Kostrzyn" },
      { name: "description", content: "Całodobowa pomoc drogowa w Cychrach, Dębnie, Kostrzynie i na autostradzie S3. Holowanie, warsztat, wulkanizacja 24 godziny. Szybki dojazd. ☎ 789 225 792." },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { name: "theme-color", content: "#dc2626" },
      { property: "og:title", content: "CarBoss Tomaszewski — Pomoc Drogowa 24/7 w Cychrach" },
      { property: "og:description", content: "Awaria na trasie? Profesjonalny serwis, holowanie i wulkanizacja dostępne 24 godziny na dobę. Dojazd do 30 minut." },
      { property: "og:url", content: "https://carboss24.lovable.app/" },
      { property: "og:type", content: "business.business" },
      { property: "og:image", content: "https://carboss24.lovable.app/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CarBoss Tomaszewski — Pomoc Drogowa 24/7" },
      { name: "twitter:description", content: "Całodobowa pomoc drogowa, warsztat i wulkanizacja w Cychrach, Dębnie, Kostrzynie." },
      { name: "keywords", content: "pomoc drogowa, holowanie, wulkanizacja, warsztat, Cychry, Dębno, Kostrzyn" },
      { name: "robots", content: "index, follow" },
      { name: "canonical", content: "https://carboss24.lovable.app/" },
    ],
  }),
  component: IndexComponent,
});

function IndexComponent() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const galleryImages = [z1, z2, z3, z4, z5, z6, z7, z8, z9];
  const autoplayRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    autoplayRef.current = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
    }, 4000);
    return () => clearInterval(autoplayRef.current);
  }, []);

  const handlePrev = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
    if (autoplayRef.current) clearInterval(autoplayRef.current);
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
    if (autoplayRef.current) clearInterval(autoplayRef.current);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-4 md:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src={carBossLogo}
              alt="CarBoss Tomaszewski - logo pomoc drogowa, holowanie, warsztat samochodowy"
              className="h-20 w-auto"
              width={80}
              height={80}
            />
          </Link>
          <a
            href="tel:+48789225792"
            className="inline-flex items-center gap-2 rounded-md bg-[var(--gradient-red)] px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-red)] transition-transform hover:scale-[1.03] active:scale-95"
            aria-label="Zadzwoń do CarBoss Tomaszewski pomoc drogowa 24/7: 789 225 792"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">789 225 792</span>
            <span className="sm:hidden">Zadzwoń</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/60 pt-16 md:pt-24">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <div className="flex flex-col justify-center">
            <h1 className="mb-4 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Pomoc Drogowa <span className="text-primary">CarBoss</span> 24/7
            </h1>
            <p className="mb-6 text-lg text-muted-foreground">
              Profesjonalna, całodobowa pomoc drogowa w Cychrach, Dębnie, Kostrzynie i na autostradzie S3. Holowanie, warsztat, wulkanizacja — zawsze gotowi do pomocy.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <a
                href="tel:+48789225792"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-all hover:scale-105 active:scale-95 w-fit"
                aria-label="Zadzwoń teraz do CarBoss pomoc drogowa: 789 225 792"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Zadzwoń Teraz
              </a>
              <Link
                to="/pomoc-drogowa-cychry"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-input px-6 py-3 font-semibold text-foreground transition-all hover:bg-accent w-fit"
              >
                <Navigation className="h-5 w-5" aria-hidden="true" />
                Nasze Lokalizacje
              </Link>
            </div>
            <div className="mt-8 flex gap-8 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" aria-hidden="true" />
                <span>Dostępne 24/7</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
                <span>Dojazd 20-30 min</span>
              </div>
            </div>
          </div>
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-border/60 shadow-xl">
            <img
              src={heroTow}
              alt="Holowanie samochodu - CarBoss pomoc drogowa Cychry"
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="border-b border-border/60 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">Nasze Usługi</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Truck,
                title: "Holowanie",
                description: "Transport awaryjnych pojaz dów lawetą na dowolną odległość w Cychrach, Dębnie i Kostrzynie.",
              },
              {
                icon: Wrench,
                title: "Serwis & Warsztat",
                description: "Profesjonalny serwis samochodowy, przeglądy techniczne, naprawa silnika i skrzyni biegów.",
              },
              {
                icon: Zap,
                title: "Uruchomienie Auta",
                description: "Szybkie uruchomienie pojazdu przy rozładowanej baterii lub problemach elektrycznych.",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-border/60 bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50"
              >
                <service.icon className="mb-4 h-8 w-8 text-primary" aria-hidden="true" />
                <h3 className="mb-2 text-xl font-semibold">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Areas Section */}
      <section className="border-b border-border/60 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">Obsługiwane Lokalizacje</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {LOCAL_AREAS.map((area) => (
              <Link
                key={area.slug}
                to={`/${area.slug}`}
                className="group rounded-lg border border-border/60 bg-card p-4 shadow-sm transition-all hover:shadow-md hover:border-primary/50 text-center"
              >
                <MapPin className="mx-auto mb-2 h-6 w-6 text-primary group-hover:scale-110 transition-transform" aria-hidden="true" />
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {area.name}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">Pomoc drogowa 24/7</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="border-b border-border/60 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">Nasze Pojazdy i Sprzęt</h2>
          <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-muted">
            <div className="aspect-video relative w-full overflow-hidden bg-black">
              <img
                src={galleryImages[currentImageIndex]}
                alt={`Pojazd CarBoss pomoc drogowa - zdjęcie ${currentImageIndex + 1} z ${galleryImages.length}`}
                className="h-full w-full object-cover transition-opacity duration-500"
              />
            </div>
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/50 to-transparent p-4 md:p-6">
              <button
                onClick={handlePrev}
                aria-label="Poprzednie zdjęcie"
                className="rounded-full bg-white/20 p-2 transition-all hover:bg-white/40 active:scale-95"
              >
                <ChevronLeft className="h-6 w-6 text-white" aria-hidden="true" />
              </button>
              <div className="flex gap-2">
                {galleryImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    aria-label={`Przejdź do zdjęcia ${idx + 1}`}
                    className={`h-2 w-2 rounded-full transition-all ${
                      idx === currentImageIndex ? "w-8 bg-white" : "bg-white/50 hover:bg-white/75"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={handleNext}
                aria-label="Następne zdjęcie"
                className="rounded-full bg-white/20 p-2 transition-all hover:bg-white/40 active:scale-95"
              >
                <ChevronRight className="h-6 w-6 text-white" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 text-center text-sm text-muted-foreground md:p-6">
              {currentImageIndex + 1} / {galleryImages.length}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="border-b border-border/60 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">Dlaczego My?</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Star,
                title: "Profesjonalizm",
                description: "Doświadczeni mechanicy i operatorzy lawety z certyfikatami branżowymi.",
              },
              {
                icon: Clock,
                title: "Szybki Dojazd",
                description: "Średni czas odpowiedzi 20-30 minut na wszystkie lokalizacje.",
              },
              {
                icon: ShieldCheck,
                title: "Bezpieczeństwo",
                description: "Ubezpieczenie pojazdu i odpowiedzialność cywilna na pełnym poziomie.",
              },
              {
                icon: Banknote,
                title: "Konkurencyjne Ceny",
                description: "Przejrzyste cenowanie bez ukrytych opłat. Faktury VAT na każde zlecenie.",
              },
              {
                icon: Layers,
                title: "Dostępność",
                description: "Całodobowa dostępność 365 dni w roku. Szybki kontakt przez telefon.",
              },
              {
                icon: Navigation,
                title: "Różne Lokalizacje",
                description: "Obsługujemy Cychry, Dębno, Kostrzyn i autostradę S3. Flota pojazdów.",
              },
            ].map((item, idx) => (
              <div key={idx} className="rounded-lg border border-border/60 bg-card p-6 shadow-sm hover:shadow-md transition-shadow">
                <item.icon className="mb-4 h-8 w-8 text-primary" aria-hidden="true" />
                <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-b border-border/60 bg-gradient-to-br from-primary/10 via-background to-primary/10 py-16 md:py-24">
        <div className="mx-auto max-w-2xl px-4 text-center md:px-8">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Awaria na Trasie?
          </h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Zadzwoń teraz i otrzymaj profesjonalną pomoc w ciągu 20-30 minut. Dostępni 24 godziny na dobę, 7 dni w tygodniu.
          </p>
          <a
            href="tel:+48789225792"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground transition-all hover:scale-105 active:scale-95"
            aria-label="Zadzwoń do CarBoss pomoc drogowa: 789 225 792"
          >
            <Phone className="h-6 w-6" aria-hidden="true" />
            Zadzwoń: 789 225 792
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 py-8">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-8 md:grid-cols-3 mb-8">
            <div>
              <h3 className="font-semibold text-foreground mb-3">CarBoss Tomaszewski</h3>
              <p className="text-sm text-muted-foreground">Całodobowa pomoc drogowa, holowanie i serwis samochodowy w Cykhrach, Dębnie i Kostrzynie.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-3">Lokalizacje</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {LOCAL_AREAS.map((area) => (
                  <li key={area.slug}>
                    <Link to={`/${area.slug}`} className="hover:text-primary transition-colors">
                      {area.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-3">Kontakt</h3>
              <p className="text-sm text-muted-foreground mb-2">
                <a href="tel:+48789225792" className="hover:text-primary transition-colors">
                  ☎ 789 225 792
                </a>
              </p>
              <p className="text-sm text-muted-foreground">Dostępne 24/7</p>
            </div>
          </div>
          <div className="border-t border-border/60 pt-8 text-center text-sm text-muted-foreground">
            <p>© 2024 CarBoss Tomaszewski. Wszystkie prawa zastrzeżone. | Pomoc drogowa, holowanie, warsztat, wulkanizacja 24/7</p>
            <div className="mt-4 flex justify-center gap-4">
              <Link to="/regulamin" className="hover:text-primary transition-colors">
                Regulamin
              </Link>
              <span>•</span>
              <Link to="/polityka-prywatnosci" className="hover:text-primary transition-colors">
                Polityka Prywatności
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Structured Data (JSON-LD) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": "https://carboss24.lovable.app/#business",
          "name": "CarBoss Tomaszewski",
          "image": "https://carboss24.lovable.app/logo.png",
          "description": "Całodobowa pomoc drogowa, holowanie i serwis samochodowy w Cychrach, Dębnie, Kostrzynie i na autostradzie S3.",
          "telephone": "+48789225792",
          "url": "https://carboss24.lovable.app/",
          "areaServed": [
            {
              "@type": "City",
              "name": "Cychry"
            },
            {
              "@type": "City",
              "name": "Dębno"
            },
            {
              "@type": "City",
              "name": "Kostrzyn"
            }
          ],
          "serviceType": ["Pomoc drogowa", "Holowanie", "Serwis samochodowy", "Wulkanizacja"],
          "hoursOfOperation": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            "opens": "00:00",
            "closes": "23:59"
          }
        })}
      </script>
    </div>
  );
}