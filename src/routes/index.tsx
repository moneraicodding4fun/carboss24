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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CarBoss Tomaszewski — Pomoc Drogowa 24/7 | Cychry, Dębno, Kostrzyn" },
      { name: "description", content: "Całodobowa pomoc drogowa w Cychrach, Dębnie i Kostrzynie. Holowanie, warsztat, wulkanizacja. Szybki dojazd 24/7. Zadzwoń: 789 225 792." },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { name: "theme-color", content: "#dc2626" },
      { property: "og:title", content: "CarBoss Tomaszewski — Pomoc Drogowa 24/7 w Cychrach" },
      { property: "og:description", content: "Awaria na trasie? Profesjonalny serwis, holowanie i wulkanizacja dostępne 24 godziny na dobę. Dojazd do 30 minut." },
      { property: "og:url", content: "https://carboss24.lovable.app/" },
      { property: "og:type", content: "business.business" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CarBoss Tomaszewski — Pomoc Drogowa 24/7" },
      { name: "twitter:description", content: "Całodobowa pomoc drogowa, warsztat i wulkanizacja w Cychrach, Dębnie, Kostrzynie." },
    ],
    links: [
      { rel: "canonical", href: "https://carboss24.lovable.app/" },
      { rel: "alternate", hrefLang: "pl", href: "https://carboss24.lovable.app/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AutomotiveRepair",
          name: "CarBoss Tomaszewski",
          image: "https://carboss24.lovable.app/logo.png",
          description: "Całodobowa pomoc drogowa, warsztat samochodowy i wulkanizacja w Cychrach, Dębnie i Kostrzynie nad Odrą.",
          telephone: "+48789225792",
          email: "kontakt@carboss24.pl",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Cychry",
            addressLocality: "Cychry",
            postalCode: "65-300",
            addressCountry: "PL",
          },
          areaServed: [
            {
              "@type": "City",
              name: "Cychry",
            },
            {
              "@type": "City",
              name: "Dębno",
            },
            {
              "@type": "City",
              name: "Kostrzyn nad Odrą",
            },
            {
              "@type": "Thing",
              name: "Autostrada A3",
            },
          ],
          openingHours: "Mo-Su 00:00-23:59",
          priceRange: "$$",
          serviceType: ["Roadside Assistance", "Auto Repair", "Tire Service", "Towing"],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Strona główna",
              item: "https://carboss24.lovable.app/",
            },
          ],
        }),
      },
    ],
  }),
  component: IndexComponent,
});

function IndexComponent() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const autoScrollRef = useRef<NodeJS.Timeout | null>(null);

  const galleryImages = [z1, z2, z3, z4, z5, z6, z7, z8, z9];

  useEffect(() => {
    autoScrollRef.current = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
    }, 5000);

    return () => {
      if (autoScrollRef.current) clearInterval(autoScrollRef.current);
    };
  }, [galleryImages.length]);

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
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
            href="tel:+48789225792"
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
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border/40 bg-muted/40 px-4 py-2">
            <CircleDot className="h-3 w-3 fill-red-500 text-red-500" aria-hidden="true" />
            <span className="text-xs font-medium text-muted-foreground">Dostępne 24/7</span>
          </div>

          <h1 className="mb-4 max-w-2xl text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            Pomoc Drogowa Cychry, Dębno i Kostrzyn
          </h1>
          <p className="mb-8 max-w-xl text-lg text-muted-foreground md:text-xl">
            Całodobowa pomoc drogowa, profesjonalny warsztat samochodowy i usługi wulkanizacji. Szybki dojazd, rzetelna obsługa, sprawdzone rozwiązania.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="tel:+48789225792"
              className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition-all hover:bg-red-700 active:scale-95"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Zadzwoń teraz
            </a>
            <Link
              to="/pomoc-drogowa-cychry"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-6 py-3 font-semibold transition-all hover:bg-muted"
            >
              <MapPin className="h-5 w-5" aria-hidden="true" />
              Nasza lokalizacja
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="flex flex-col justify-center">
              <h2 className="mb-6 text-3xl font-bold tracking-tight">
                Dlaczego warto wybrać CarBoss?
              </h2>
              <ul className="space-y-4">
                <li className="flex gap-4">
                  <Zap className="h-6 w-6 shrink-0 text-red-500" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold">Szybki dojazd</h3>
                    <p className="text-sm text-muted-foreground">Maksymalnie do 30 minut na terenie obsługi</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Wrench className="h-6 w-6 shrink-0 text-red-500" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold">Profesjonalne naprawy</h3>
                    <p className="text-sm text-muted-foreground">Doświadczona załoga, nowoczesny sprzęt</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Banknote className="h-6 w-6 shrink-0 text-red-500" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold">Przejrzyste ceny</h3>
                    <p className="text-sm text-muted-foreground">Bez ukrytych opłat, wycena przed pracą</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative flex items-center justify-center overflow-hidden rounded-xl bg-muted">
              <img
                src={heroTow}
                alt="Holowanie samochodu — pomoc drogowa CarBoss Tomaszewski"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border/60 bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <h2 className="mb-4 text-center text-3xl font-bold tracking-tight">Nasze usługi</h2>
          <p className="mb-12 text-center text-muted-foreground">
            Kompleksowa oferta wsparcia dla kierowców i właścicieli pojazdów
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-border/40 bg-background p-6 transition-all hover:border-red-500/50 hover:shadow-lg">
              <Truck className="mb-4 h-8 w-8 text-red-500" aria-hidden="true" />
              <h3 className="mb-2 font-semibold">Holowanie</h3>
              <p className="text-sm text-muted-foreground">
                Transport pojazdów uszkodzonych, wypadnięte systemy hamulcowe, przebitych opon
              </p>
            </div>
            <div className="rounded-xl border border-border/40 bg-background p-6 transition-all hover:border-red-500/50 hover:shadow-lg">
              <Wrench className="mb-4 h-8 w-8 text-red-500" aria-hidden="true" />
              <h3 className="mb-2 font-semibold">Warsztat samochodowy</h3>
              <p className="text-sm text-muted-foreground">
                Naprawy elektryczne, mechaniczne, diagnostyka komputerowa, wymiana olejów
              </p>
            </div>
            <div className="rounded-xl border border-border/40 bg-background p-6 transition-all hover:border-red-500/50 hover:shadow-lg">
              <CircleDot className="mb-4 h-8 w-8 text-red-500" aria-hidden="true" />
              <h3 className="mb-2 font-semibold">Wulkanizacja</h3>
              <p className="text-sm text-muted-foreground">
                Wymiana opon, centowanie, naprawa, montaż felg i czujników ciśnienia
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight">Nasza galeria</h2>

          <div className="relative mb-8 overflow-hidden rounded-xl bg-muted">
            <div className="relative h-96 w-full overflow-hidden">
              <img
                src={galleryImages[currentImageIndex]}
                alt={`Galeria CarBoss — zdjęcie ${currentImageIndex + 1} z ${galleryImages.length}`}
                className="h-full w-full object-cover transition-opacity duration-500"
                loading="lazy"
              />
            </div>

            <button
              onClick={handlePrevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white transition-all hover:bg-black/70"
              aria-label="Poprzednie zdjęcie"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white transition-all hover:bg-black/70"
              aria-label="Następne zdjęcie"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="flex justify-center gap-2">
            {galleryImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`h-2 w-2 rounded-full transition-all ${
                  idx === currentImageIndex ? "bg-red-500 w-6" : "bg-muted-foreground/30"
                }`}
                aria-label={`Przejdź do zdjęcia ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border/60 bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <h2 className="mb-4 text-center text-3xl font-bold tracking-tight">Obsługiwane obszary</h2>
          <p className="mb-12 text-center text-muted-foreground">
            Szybki dojazd i profesjonalna obsługa na terenie całego regionu
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            {LOCAL_AREAS.map((area) => (
              <Link
                key={area.slug}
                to={`/${area.slug}`}
                className="group rounded-xl border border-border/40 bg-background p-6 transition-all hover:border-red-500/50 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold group-hover:text-red-500">{area.city}</h3>
                    <p className="text-sm text-muted-foreground">{area.description}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground transition-all group-hover:text-red-500 group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <h2 className="mb-4 text-center text-3xl font-bold tracking-tight">O nas</h2>
          <p className="mx-auto mb-8 max-w-2xl text-center text-muted-foreground">
            CarBoss Tomaszewski to zespół doświadczonych specjalistów poświęconych zapewnieniu najwyższej jakości usług. Pracujemy 24 godziny na dobę, aby w każdej sytuacji zapewnić bezpieczeństwo naszych klientów.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border/40 bg-muted/40 p-6">
              <ShieldCheck className="mb-4 h-8 w-8 text-red-500" aria-hidden="true" />
              <h3 className="mb-2 font-semibold">Gwarancja jakości</h3>
              <p className="text-sm text-muted-foreground">
                Wszystkie prace wykonujemy z najwyższymi standardami bezpieczeństwa i jakości
              </p>
            </div>
            <div className="rounded-xl border border-border/40 bg-muted/40 p-6">
              <Calendar className="mb-4 h-8 w-8 text-red-500" aria-hidden="true" />
              <h3 className="mb-2 font-semibold">Dostępność</h3>
              <p className="text-sm text-muted-foreground">
                Jesteśmy zawsze dostępni — dzień, noc, weekendy, święta. Bez przerwy.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/60 bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <h3 className="mb-4 font-semibold">CarBoss Tomaszewski</h3>
              <p className="text-sm text-muted-foreground">
                Całodobowa pomoc drogowa, warsztat samochodowy i wulkanizacja
              </p>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Strony</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/" className="text-muted-foreground transition-colors hover:text-foreground">
                    Strona główna
                  </Link>
                </li>
                {LOCAL_AREAS.map((area) => (
                  <li key={area.slug}>
                    <Link
                      to={`/${area.slug}`}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {area.city}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Kontakt</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="tel:+48789225792" className="text-muted-foreground transition-colors hover:text-foreground">
                    +48 789 225 792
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
              <h4 className="mb-4 font-semibold">Godziny</h4>
              <p className="text-sm text-muted-foreground">
                Poniedziałek - Niedziela<br />
                00:00 - 23:59
              </p>
            </div>
          </div>
          <div className="border-t border-border/60 mt-8 pt-8">
            <p className="text-center text-sm text-muted-foreground">
              © 2025 CarBoss Tomaszewski. Wszelkie prawa zastrzeżone.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}