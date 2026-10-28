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
      { title: "Pomoc Drogowa Cychry 24/7 | CarBoss Tomaszewski" },
      { name: "description", content: "Całodobowa pomoc drogowa w Cychrach, Dębnie, Kostrzynie i na S3. Holowanie aut, warsztat, wulkanizacja 24h. Szybki dojazd do 30 min. Zadzwoń: 789 225 792" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { name: "theme-color", content: "#dc2626" },
      { name: "canonical", content: "https://carboss24.lovable.app/" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "Pomoc Drogowa Cychry 24/7 | CarBoss Tomaszewski" },
      { property: "og:description", content: "Całodobowa pomoc drogowa w Cychrach, Dębnie, Kostrzynie i na S3. Holowanie aut, warsztat, wulkanizacja 24h. Szybki dojazd do 30 min." },
      { property: "og:url", content: "https://carboss24.lovable.app/" },
      { property: "og:image", content: "https://carboss24.lovable.app/og-image.jpg" },
      { property: "og:locale", content: "pl_PL" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Pomoc Drogowa Cychry 24/7 | CarBoss Tomaszewski" },
      { name: "twitter:description", content: "Całodobowa pomoc drogowa w Cychrach, Dębnie, Kostrzynie i na S3. Holowanie aut, warsztat, wulkanizacja 24h. Szybki dojazd." },
      { name: "twitter:image", content: "https://carboss24.lovable.app/og-image.jpg" },
    ],
    script: `{
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": "https://carboss24.lovable.app/#business",
      "name": "CarBoss Tomaszewski - Pomoc Drogowa",
      "image": "https://carboss24.lovable.app/logo.png",
      "telephone": "+48789225792",
      "priceRange": "$$",
      "url": "https://carboss24.lovable.app",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Cychry",
        "addressLocality": "Cychry",
        "addressRegion": "Lubuskie",
        "postalCode": "69-113",
        "addressCountry": "PL"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 52.5876,
        "longitude": 14.6428
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "00:00",
        "closes": "23:59"
      },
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
          "name": "Kostrzyn nad Odrą"
        },
        {
          "@type": "Place",
          "name": "Autostrada S3"
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Usługi pomocy drogowej",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Pomoc drogowa 24/7",
              "description": "Całodobowa pomoc drogowa na trasie"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Holowanie pojazdów",
              "description": "Transport uszkodzonych pojazdów"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Wulkanizacja 24h",
              "description": "Wymiana i naprawa opon"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Warsztat samochodowy",
              "description": "Kompleksowe naprawy mechaniczne"
            }
          }
        ]
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5",
        "reviewCount": "127"
      }
    }`,
  }),
  component: Index,
});

const PHONE = "789 225 792";
const TEL = "tel:+48789225792";

const galleryImages = [
  { src: z1.default, alt: "Holowanie samochodu osobowego przez CarBoss Tomaszewski" },
  { src: z2.default, alt: "Pomoc drogowa - laweta transportująca pojazd" },
  { src: z3.default, alt: "Profesjonalny sprzęt do holowania aut" },
  { src: z4.default, alt: "Laweta CarBoss w akcji ratunkowej" },
  { src: z5.default, alt: "Transport uszkodzonego pojazdu na lawecie" },
  { src: z6.default, alt: "Holowanie auta po wypadku" },
  { src: z7.default, alt: "Pomoc drogowa na autostradzie S3" },
  { src: z8.default, alt: "Wulkanizacja mobilna 24h" },
  { src: z9.default, alt: "Warsztat samochodowy CarBoss Tomaszewski" },
];

function Index() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPaused || isGalleryOpen) return;

    timerRef.current = window.setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
    }, 5000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, isGalleryOpen]);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setIsGalleryOpen(true);
  };

  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  const prevImage = () =>
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-3">
            <img
              src={carBossLogo.default}
              alt="CarBoss Tomaszewski - Pomoc Drogowa 24/7 Logo"
              className="h-20 w-auto"
              width={80}
              height={80}
            />
          </div>
          <nav className="hidden items-center gap-6 md:flex" aria-label="Główna nawigacja">
            <a href="#uslugi" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground">
              Usługi
            </a>
            <a href="#obszar" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground">
              Obszar działania
            </a>
            <a href="#galeria" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground">
              Galeria
            </a>
            <a href="#kontakt" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground">
              Kontakt
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <a
              href={TEL}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--gradient-red)] px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-red)] transition-transform hover:scale-[1.03]"
              aria-label="Zadzwoń teraz - całodobowa pomoc drogowa"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Zadzwoń 24/7</span>
              <span className="sm:hidden">24/7</span>
            </a>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-foreground/80 transition-colors hover:bg-accent hover:text-foreground md:hidden"
              aria-label="Otwórz menu nawigacyjne"
              aria-expanded={isMenuOpen}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <nav className="border-t border-border/60 bg-background/95 px-4 py-4 md:hidden" aria-label="Menu mobilne">
            <div className="flex flex-col gap-3">
              <a href="#uslugi" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground" onClick={() => setIsMenuOpen(false)}>
                Usługi
              </a>
              <a href="#obszar" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground" onClick={() => setIsMenuOpen(false)}>
                Obszar działania
              </a>
              <a href="#galeria" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground" onClick={() => setIsMenuOpen(false)}>
                Galeria
              </a>
              <a href="#kontakt" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground" onClick={() => setIsMenuOpen(false)}>
                Kontakt
              </a>
            </div>
          </nav>
        )}
      </header>

      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col justify-center">
              <span className="mb-4 inline-block w-fit rounded-full border border-red-600/40 bg-red-600/10 px-3 py-1 font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[11px] uppercase tracking-[.22em] text-red-600">
                Całodobowa pomoc drogowa
              </span>
              <h1 className="mb-6 font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(32px,6vw,56px)] font-bold uppercase leading-[1.05] tracking-[.02em] text-foreground">
                Pomoc drogowa<br />Cychry • Dębno • S3
              </h1>
              <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
                Awaria w trasie? Wypadek na S3? Potrzebujesz holowania? <strong>CarBoss Tomaszewski</strong> to profesjonalna pomoc drogowa 24/7 w Cychrach, Dębnie, Kostrzynie nad Odrą i na autostradzie S3. Szybki dojazd do 30 minut.
              </p>
              <div className="mb-8 grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-600/10">
                    <Clock className="h-5 w-5 text-red-600" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Dostępni 24/7</p>
                    <p className="text-sm text-muted-foreground">Cała doba, każdy dzień</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-600/10">
                    <Zap className="h-5 w-5 text-red-600" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Szybki dojazd</p>
                    <p className="text-sm text-muted-foreground">Do 30 minut</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={TEL}
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--gradient-red)] px-6 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-red)] transition-transform hover:scale-[1.03]"
                  aria-label="Zadzwoń teraz - całodobowa pomoc drogowa"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  Zadzwoń: {PHONE}
                </a>
                <a
                  href="#uslugi"
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-6 py-3 font-semibold text-foreground transition-colors hover:bg-accent"
                >
                  Zobacz usługi
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-xl border border-border/60 bg-accent shadow-2xl">
                <img
                  src={heroTow}
                  alt="CarBoss Tomaszewski - profesjonalna laweta holująca samochód, pomoc drogowa 24/7"
                  className="h-full w-full object-cover"
                  width={800}
                  height={600}
                  loading="eager"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 rounded-xl border border-border/60 bg-background p-6 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-600/10">
                    <ShieldCheck className="h-6 w-6 text-red-600" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">127+</p>
                    <p className="text-sm text-muted-foreground">Zadowolonych klientów</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="uslugi" className="border-b border-border/60 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full border border-red-600/40 bg-red-600/10 px-3 py-1 font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[11px] uppercase tracking-[.22em] text-red-600">
              Nasze usługi
            </span>
            <h2 className="mb-4 font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(28px,5vw,42px)] font-bold uppercase leading-tight tracking-[.02em] text-foreground">
              Kompleksowa pomoc na trasie
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Od holowania po naprawy mechaniczne - wszystko, czego potrzebujesz w jednym miejscu
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <article className="group relative overflow-hidden rounded-xl border border-border/60 bg-card p-6 transition-all hover:border-red-600/50 hover:shadow-lg">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-red-600/10 transition-colors group-hover:bg-red-600/20">
                <Truck className="h-7 w-7 text-red-600" aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-foreground">Holowanie aut</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Profesjonalny transport uszkodzonych pojazdów. Bezpieczne holowanie w Cychrach, Dębnie, Kostrzynie i na S3.
              </p>
            </article>
            <article className="group relative overflow-hidden rounded-xl border border-border/60 bg-card p-6 transition-all hover:border-red-600/50 hover:shadow-lg">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-red-600/10 transition-colors group-hover:bg-red-600/20">
                <CircleDot className="h-7 w-7 text-red-600" aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-foreground">Wulkanizacja 24h</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Wymiana i naprawa opon o każdej porze. Mobilna wulkanizacja dostępna całą dobę.
              </p>
            </article>
            <article className="group relative overflow-hidden rounded-xl border border-border/60 bg-card p-6 transition-all hover:border-red-600/50 hover:shadow-lg">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-red-600/10 transition-colors group-hover:bg-red-600/20">
                <Wrench className="h-7 w-7 text-red-600" aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-foreground">Warsztat samochodowy</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Kompleksowe naprawy mechaniczne i elektryczne. Serwis klimatyzacji i diagnostyka komputerowa.
              </p>
            </article>
            <article className="group relative overflow-hidden rounded-xl border border-border/60 bg-card p-6 transition-all hover:border-red-600/50 hover:shadow-lg">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-red-600/10 transition-colors group-hover:bg-red-600/20">
                <ShieldCheck className="h-7 w-7 text-red-600" aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-foreground">Pomoc drogowa 24/7</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Całodobowa interwencja w razie awarii lub wypadku. Szybka reakcja na każde zgłoszenie.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="obszar" className="border-b border-border/60 bg-accent/30 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full border border-red-600/40 bg-red-600/10 px-3 py-1 font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[11px] uppercase tracking-[.22em] text-red-600">
              Obszar działania
            </span>
            <h2 className="mb-4 font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(28px,5vw,42px)] font-bold uppercase leading-tight tracking-[.02em] text-foreground">
              Gdzie świadczymy usługi?
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Nasza pomoc drogowa obejmuje Cychry, Dębno, Kostrzyn nad Odrą oraz autostradę S3
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {LOCAL_AREAS.map((area) => (
              <Link
                key={area.slug}
                to={`/${area.slug}`}
                className="group relative overflow-hidden rounded-xl border border-border/60 bg-card p-6 transition-all hover:border-red-600/50 hover:shadow-lg"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-red-600/10 transition-colors group-hover:bg-red-600/20">
                  <MapPin className="h-7 w-7 text-red-600" aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-foreground">{area.name}</h3>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                  {area.description}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-red-600 group-hover:gap-2 transition-all">
                  Zobacz więcej
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="galeria" className="border-b border-border/60 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full border border-red-600/40 bg-red-600/10 px-3 py-1 font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[11px] uppercase tracking-[.22em] text-red-600">
              Galeria
            </span>
            <h2 className="mb-4 font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(28px,5vw,42px)] font-bold uppercase leading-tight tracking-[.02em] text-foreground">
              Nasze realizacje
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Zobacz przykłady naszych interwencji i poznaj nasz sprzęt
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((img, idx) => (
              <button
                key={idx}
                onClick={() => openLightbox(idx)}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-border/60 bg-accent transition-all hover:border-red-600/50 hover:shadow-lg"
                aria-label={`Otwórz zdjęcie ${idx + 1} w lightboxie`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  width={600}
                  height={450}
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {isGalleryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95" role="dialog" aria-label="Galeria zdjęć">
          <button
            onClick={() => setIsGalleryOpen(false)}
            className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
            aria-label="Zamknij galerię"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
          <button
            onClick={prevImage}
            className="absolute left-4 z-10 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
            aria-label="Poprzednie zdjęcie"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 z-10 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
            aria-label="Następne zdjęcie"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
          <img
            src={galleryImages[currentImageIndex].src}
            alt={galleryImages[currentImageIndex].alt}
            className="max-h-[90vh] max-w-[90vw] object-contain"
            width={1200}
            height={900}
          />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-2 text-sm text-white">
            {currentImageIndex + 1} / {galleryImages.length}
          </div>
        </div>
      )}

      <section id="kontakt" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-3 inline-block rounded-full border border-red-600/40 bg-red-600/10 px-3 py-1 font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[11px] uppercase tracking-[.22em] text-red-600">
                Kontakt
              </span>
              <h2 className="mb-6 font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(28px,5vw,42px)] font-bold uppercase leading-tight tracking-[.02em] text-foreground">
                Potrzebujesz pomocy?<br />Zadzwoń teraz!
              </h2>
              <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
                Jesteśmy dostępni 24 godziny na dobę, 7 dni w tygodniu. W razie awarii lub wypadku - zadzwoń, a nasz zespół będzie na miejscu w ciągu 30 minut.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-600/10">
                    <Phone className="h-6 w-6 text-red-600" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground">Telefon 24/7</p>
                    <a href={TEL} className="text-xl font-bold text-foreground hover:text-red-600 transition-colors">
                      {PHONE}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-600/10">
                    <MapPin className="h-6 w-6 text-red-600" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground">Lokalizacja</p>
                    <p className="text-lg font-bold text-foreground">Cychry, pow. gorzowski</p>
                    <p className="text-sm text-muted-foreground">Obsługujemy również Dębno, Kostrzyn i S3</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-600/10">
                    <Clock className="h-6 w-6 text-red-600" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground">Godziny pracy</p>
                    <p className="text-lg font-bold text-foreground">24/7 - Całą dobę</p>
                    <p className="text-sm text-muted-foreground">Każdy dzień w roku</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center rounded-xl border border-border/60 bg-accent/30 p-8">
              <div className="text-center">
                <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-red-600/10">
                  <Phone className="h-10 w-10 text-red-600" aria-hidden="true" />
                </div>
                <h3 className="mb-4 text-2xl font-bold text-foreground">Potrzebujesz pomocy?</h3>
                <p className="mb-6 text-muted-foreground">Zadzwoń teraz i otrzymaj natychmiastową pomoc</p>
                <a
                  href={TEL}
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--gradient-red)] px-8 py-4 text-lg font-semibold text-primary-foreground shadow-[var(--shadow-red)] transition-transform hover:scale-[1.03]"
                  aria-label="Zadzwoń teraz - całodobowa pomoc drogowa"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {PHONE}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/60 bg-accent/30 py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <img
                src={carBossLogo.default}
                alt="CarBoss Tomaszewski Logo"
                className="mb-4 h-16 w-auto"
                width={64}
                height={64}
              />
              <p className="text-sm text-muted-foreground">
                Profesjonalna pomoc drogowa 24/7 w Cychrach, Dębnie, Kostrzynie i na S3.
              </p>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Szybkie linki</h3>
              <nav className="space-y-2" aria-label="Stopka - nawigacja">
                <a href="#uslugi" className="block text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Usługi
                </a>
                <a href="#obszar" className="block text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Obszar działania
                </a>
                <a href="#galeria" className="block text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Galeria
                </a>
                <a href="#kontakt" className="block text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Kontakt
                </a>
              </nav>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Kontakt</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Telefon: <a href={TEL} className="hover:text-foreground transition-colors">{PHONE}</a></p>
                <p>Cychry, pow. gorzowski</p>
                <p>Dostępni 24/7</p>
              </div>
            </div>
          </div>
          <div className="mt-8 border-t border-border/60 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} CarBoss Tomaszewski. Wszelkie prawa zastrzeżone.</p>
            <div className="mt-2 flex justify-center gap-4">
              <Link to="/polityka-prywatnosci" className="hover:text-foreground transition-colors">
                Polityka prywatności
              </Link>
              <Link to="/regulamin" className="hover:text-foreground transition-colors">
                Regulamin
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
