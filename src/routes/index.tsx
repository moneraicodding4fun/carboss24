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
      { title: "Pomoc Drogowa 24/7 Cychry, Dębno, Gorzów Wielkopolski | Holowanie, Laweta, Wyciąganie z Rowu | CarBoss" },
      { name: "description", content: "Pomoc drogowa 24/7 Cychry, Dębno, Kostrzyn, Gorzów Wielkopolski. Holowanie pojazdów, laweta, wyciąganie z rowu, dowóz paliwa, odpalanie z kabli, wulkanizacja mobilna. Dojazd ~30min. ☎ 789 225 792" },
      { name: "keywords", content: "pomoc drogowa cychry, pomoc drogowa gorzów wielkopolski, holowanie pojazdów, laweta 24/7, wyciąganie z rowu, dowóz paliwa, odpalanie z kabli, wulkanizacja mobilna, pomoc drogowa dębno, pomoc drogowa kostrzyn" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "Pomoc Drogowa 24/7 Cychry, Gorzów Wielkopolski | Holowanie, Wyciąganie z Rowu | CarBoss" },
      { property: "og:description", content: "Holowanie pojazdów, laweta, wyciąganie z rowu, dowóz paliwa 24/7. Cychry, Dębno, Kostrzyn, Gorzów Wielkopolski. Szybki dojazd ~30min. Zadzwoń: 789 225 792" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.wulkanizacjalaweta24.pl/" },
      { property: "og:image", content: "https://www.wulkanizacjalaweta24.pl/cb1.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:locale", content: "pl_PL" },
      { name: "geo.region", content: "PL-32" },
      { name: "geo.placename", content: "Cychry, Gorzów Wielkopolski" },
      { name: "geo.position", content: "52.7475;14.7297" },
    ],
    links: [
      { rel: "canonical", href: "https://www.wulkanizacjalaweta24.pl/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["AutomotiveBusiness", "LocalBusiness"],
          name: "CarBoss Tomaszewski - Pomoc Drogowa 24/7",
          alternateName: "CarBoss Cychry",
          description: "Całodobowa pomoc drogowa, holowanie pojazdów, wyciąganie z rowu, dowóz paliwa, odpalanie z kabli, warsztat samochodowy i wulkanizacja w Cychrach, Dębnie, Kostrzynie i Gorzowie Wielkopolskim.",
          telephone: "+48789225792",
          url: "https://www.wulkanizacjalaweta24.pl/",
          logo: "https://www.wulkanizacjalaweta24.pl/logo.png",
          image: ["https://www.wulkanizacjalaweta24.pl/cb1.jpg", "https://www.wulkanizacjalaweta24.pl/z1.jpg", "https://www.wulkanizacjalaweta24.pl/z2.jpg"],
          priceRange: "$$",
          paymentAccepted: "Cash, Card, BLIK",
          currenciesAccepted: "PLN",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Słoneczna 3A",
            postalCode: "74-404",
            addressLocality: "Cychry",
            addressRegion: "Lubuskie",
            addressCountry: "PL",
          },
          geo: { "@type": "GeoCoordinates", latitude: 52.7475, longitude: 14.7297 },
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "00:00",
            closes: "23:59"
          },
          areaServed: [
            { "@type": "City", "name": "Cychry", "geo": { "@type": "GeoCoordinates", "latitude": 52.7475, "longitude": 14.7297 } },
            { "@type": "City", "name": "Dębno", "geo": { "@type": "GeoCoordinates", "latitude": 52.7397, "longitude": 14.6931 } },
            { "@type": "City", "name": "Kostrzyn nad Odrą", "geo": { "@type": "GeoCoordinates", "latitude": 52.5876, "longitude": 14.6486 } },
            { "@type": "City", "name": "Gorzów Wielkopolski", "geo": { "@type": "GeoCoordinates", "latitude": 52.7325, "longitude": 15.2369 } }
          ],
          hasMap: "https://www.openstreetmap.org/?mlat=52.7475&mlon=14.7297#map=13/52.7475/14.7297",
          sameAs: ["https://www.google.com/maps/place/CarBoss+Tomaszewski"]
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Pomoc Drogowa 24/7",
          provider: { "@type": "AutomotiveBusiness", name: "CarBoss Tomaszewski" },
          areaServed: [
            { "@type": "City", name: "Cychry" },
            { "@type": "City", name: "Dębno" },
            { "@type": "City", name: "Kostrzyn nad Odrą" },
            { "@type": "City", name: "Gorzów Wielkopolski" }
          ],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Usługi Pomocy Drogowej",
            itemListElement: [
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Holowanie pojazdów", description: "Holowanie samochodów osobowych, dostawczych i ciężarowych 24/7" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wyciąganie z rowu", description: "Profesjonalne wyciąganie pojazdów z rowu, wykopów i trudnego terenu" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Dowóz paliwa", description: "Awaryjny dowóz paliwa na trasie 24 godziny na dobę" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Odpalanie z kabli", description: "Uruchamianie pojazdu, odpalanie z kabli, wymiana akumulatora" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobilna wulkanizacja", description: "Naprawa i wymiana opon na miejscu awarii" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Warsztat mechaniczny", description: "Diagnostyka, naprawy silnika, zawieszenia i układu hamulcowego" } }
            ]
          },
          availableChannel: {
            "@type": "ServiceChannel",
            servicePhone: {
              "@type": "ContactPoint",
              telephone: "+48789225792",
              contactType: "Emergency Roadside Assistance",
              availableLanguage: "Polish",
              areaServed: "PL",
              hoursAvailable: "Mo-Su 00:00-24:00"
            }
          }
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Strona główna", item: "https://www.wulkanizacjalaweta24.pl/" },
            { "@type": "ListItem", position: 2, name: "Pomoc Drogowa", item: "https://www.wulkanizacjalaweta24.pl/#pomoc" },
            { "@type": "ListItem", position: 3, name: "Warsztat", item: "https://www.wulkanizacjalaweta24.pl/#warsztat" },
            { "@type": "ListItem", position: 4, name: "Wulkanizacja", item: "https://www.wulkanizacjalaweta24.pl/#opony" }
          ]
        }),
      },
    ],
  }),
  component: Index,
});

const PHONE = "789 225 792";
const TEL = "tel:+48789225792";

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans pb-20 md:pb-0">
      <Header />
      <Hero />
      <Pillars />
      <Services />
      <Why />
      <Gallery />
      <FAQ />
      <AreaLinks />
      <Contact />
      <Footer />
      <MobileCallBar />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-4 md:px-8">
        <a href="#top" className="flex items-center gap-2.5">
  <img src="/logo.png" alt="CarBoss Tomaszewski - Pomoc Drogowa 24/7 Cychry" className="h-20 w-auto" />
</a>
        <nav className="hidden items-center gap-8 lg:flex">
          {[
            ["Pomoc Drogowa", "#pomoc"],
            ["Warsztat", "#warsztat"],
            ["Wulkanizacja", "#opony"],
            ["Kontakt", "#kontakt"],
          ].map(([label, href]) => (
            <a key={href} href={href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              {label}
            </a>
          ))}
        </nav>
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
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroTow}
          alt="Pomoc drogowa CarBoss — laweta załadunek pojazdu"
          width={1920}
          height={1280}
          fetchPriority="high"
          className="h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background" />
        <div className="absolute inset-0 bg-grid opacity-40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-32 lg:py-40">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Dostępni 24/7 — Cychry, Dębno
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            <span className="text-gradient-red">Pomoc Drogowa, Laweta & Wulkanizacja</span> 24/7
            <br />— Holowanie, Wyciąganie z Rowu, Dowóz Paliwa
          </h1>

          <h2 className="mt-6 max-w-2xl text-lg font-semibold text-foreground md:text-xl">
            Laweta, Wulkanizacja i Warsztat w Cychrach, Dębnie, Kostrzynie nad Odrą i Gorzowie Wielkopolskim
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
            Awaria na trasie? Holowanie pojazdów, odpalanie z kabli, wyciąganie z rowu, dowóz paliwa. Szybki dojazd w okolicy Cychr, Dębna, Kostrzyna nad Odrą i Gorzowa Wielkopolskiego - profesjonalny warsztat oraz mobilna wulkanizacja. Pomożemy w każdej sytuacji, 24 godziny na dobę.
          </p>

          <div className="mt-6 inline-flex items-center gap-3 rounded-md border border-border bg-surface/70 px-4 py-2.5 backdrop-blur">
            <div className="flex">
              {[0,1,2,3,4].map(i => <Star key={i} className="h-4 w-4 fill-primary text-primary" />)}
            </div>
            <span className="text-sm font-semibold">5.0</span>
            <span className="text-sm text-muted-foreground">— Idealna ocena na Google Maps</span>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={TEL}
              className="pulse-red group inline-flex items-center justify-center gap-3 rounded-md bg-[var(--gradient-red)] px-6 py-4 text-base font-bold tracking-wide text-primary-foreground shadow-[var(--shadow-red-lg)] transition-transform hover:scale-[1.02]"
            >
              <Phone className="h-5 w-5" />
              <span>WEZWIJ POMOC 24/7</span>
            </a>
            <a
              href="#kontakt"
              className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-border bg-surface/50 px-6 py-4 text-base font-semibold text-foreground backdrop-blur transition-colors hover:border-primary hover:text-primary"
            >
              <Calendar className="h-5 w-5" />
              Umów się do warsztatu
            </a>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-border pt-6">
            {[
              ["24/7", "Dostępność"],
              ["5.0★", "Google Maps"],
              ["~30min", "Średni dojazd"],
            ].map(([v, l]) => (
              <div key={l}>
                <div className="font-display text-2xl font-bold text-foreground md:text-3xl">{v}</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const PILLARS = [
  {
    id: "pomoc",
    icon: Truck,
    tag: "01 / Pomoc",
    title: "Pomoc Drogowa 24/7",
    desc: "Holowanie samochodów osobowych i dostawczych na terenie Cychr, Dębna, Kostrzyna i Gorzowa Wielkopolskiego. Uruchamianie pojazdów, odpalanie z kabli, wyciąganie z rowu, wymiana koła na trasie, awaryjny dowóz paliwa, drobne naprawy na miejscu awarii. Szybki czas reakcji 24/7!",
    bullets: ["Holowanie pojazdów osobowych & dostawczych", "Uruchamianie i odpalanie z kabli", "Wyciąganie z rowu i wykopów", "Dowóz paliwa na trasie", "Wymiana koła w terenie"],
  },
  {
    id: "warsztat",
    icon: Wrench,
    tag: "02 / Warsztat",
    title: "Warsztat Mechaniczny",
    desc: "Pełna diagnostyka komputerowa, profesjonalne naprawy silnika, zaawansowany serwis zawieszenia i układu hamulcowego, okresowa wymiana oleju oraz filtrów, pełny serwis klimatyzacji.",
    bullets: ["Diagnostyka komputerowa", "Naprawy silnika", "Zawieszenie & hamulce", "Serwis klimatyzacji"],
  },
  {
    id: "opony",
    icon: CircleDot,
    tag: "03 / Opony",
    title: "Wulkanizacja & Opony",
    desc: "Sezonowa wymiana opon, precyzyjne wyważanie kół, profesjonalna naprawa uszkodzonego ogumienia. Działamy sprawnie i na profesjonalnym sprzęcie.",
    bullets: ["Sezonowa wymiana opon", "Wyważanie kół", "Naprawa ogumienia", "Profesjonalny sprzęt"],
  },
];

function Pillars() {
  return (
    <section className="relative border-t border-border/60 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Trzy filary</div>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
              Wszystko, czego potrzebuje Twój samochód —<br className="hidden md:block" />
              <span className="text-muted-foreground">w jednym miejscu.</span>
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Od awarii na drodze po pełny serwis i wymianę opon. Bez podwykonawców, bez ukrytych kosztów.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {PILLARS.map(({ id, icon: Icon, tag, title, desc, bullets }) => (
            <article
              key={id}
              id={id}
              className="group relative overflow-hidden rounded-lg border border-border bg-surface p-8 transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-[var(--shadow-red)]"
            >
              <div className="absolute right-0 top-0 h-32 w-32 translate-x-12 -translate-y-12 rounded-full bg-primary/15 blur-3xl transition-opacity group-hover:opacity-100 opacity-0" />
              <div className="relative">
                <div className="mb-6 flex items-center justify-between">
                  <div className="grid h-14 w-14 place-items-center rounded-md bg-[var(--gradient-red)] shadow-[var(--shadow-red)]">
                    <Icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <span className="font-display text-xs font-semibold uppercase tracking-widest text-muted-foreground">{tag}</span>
                </div>
                <h3 className="font-display text-2xl font-bold tracking-tight">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                <ul className="mt-6 space-y-2.5 border-t border-border pt-6">
                  {bullets.map(b => (
                    <li key={b} className="flex items-center gap-2.5 text-sm">
                      <ArrowRight className="h-3.5 w-3.5 text-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={TEL}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-glow"
                >
                  Zadzwoń teraz <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const SERVICES = [
  {
    id: "mobilna-wulkanizacja",
    icon: CircleDot,
    tag: "Mobilnie",
    title: "Mobilna wulkanizacja",
    desc: "Naprawy ogumienia i wymiana opon bez konieczności odwozu pojazdu do stacjonarnego serwisu. Docieramy na miejsce awarii z pełnym sprzętem wulkanizacyjnym.",
    bullets: ["Naprawa przebitych opon", "Wymiana koła w trasie", "Mobilny sprzęt wulkanizacyjny", "Szybki dojazd do klienta"],
  },
  {
    id: "mobilny-mechanik",
    icon: Wrench,
    tag: "Mobilnie",
    title: "Mobilny mechanik",
    desc: "Diagnostyka i drobne naprawy na miejscu awarii. Oszczędzasz czas i koszt holowania — wiele usterek likwidujemy bezpośrednio u klienta lub na drodze.",
    bullets: ["Diagnostyka komputerowa", "Uruchamianie i drobne naprawy", "Wymiana akumulatorów", "Usługa w terenie"],
  },
  {
    id: "serwis-tir",
    icon: Truck,
    tag: "TIR",
    title: "Serwis mobilny TIR",
    desc: "Pomoc drogowa i serwis dla pojazdów ciężarowych, autobusów oraz przyczep. Odpowiedni sprzęt i doświadczenie pozwalają nam obsługiwać także duże samochody dostawcze.",
    bullets: ["Holowanie ciężarowe", "Naprawy TIR i busów", "Pomoc na trasie", "Autostrady i drogi krajowe"],
  },
  {
    id: "autostrady",
    icon: Navigation,
    tag: "Autostrady",
    title: "Obsługujemy autostrady",
    desc: "Szybka reakcja na głównych polskich trasach szybkiego ruchu. Bez względu na to, gdzie staniesz — jesteśmy w zasięgu i dojedziemy możliwie najszybciej.",
    bullets: ["Autostrada S3", "Autostrada A2", "Autostrada A12", "Autostrada A10"],
  },
];

function Services() {
  return (
    <section className="relative border-t border-border/60 bg-surface/20 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Co jeszcze robimy</div>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
              Mobilne usługi i obsługa <span className="text-muted-foreground">dużych tras.</span>
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Wulkanizacja, mechanik oraz serwis TIR w wariancie mobilnym — dojeżdżamy tam, gdzie jesteś potrzebny, również na autostradach S3, A2, A12 i A10.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {SERVICES.map(({ id, icon: Icon, tag, title, desc, bullets }) => (
            <article
              key={id}
              id={id}
              className="group relative overflow-hidden rounded-lg border border-border bg-surface p-8 transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-[var(--shadow-red)]"
            >
              <div className="absolute right-0 top-0 h-32 w-32 translate-x-12 -translate-y-12 rounded-full bg-primary/15 blur-3xl transition-opacity group-hover:opacity-100 opacity-0" />
              <div className="relative">
                <div className="mb-6 flex items-center justify-between">
                  <div className="grid h-14 w-14 place-items-center rounded-md bg-[var(--gradient-red)] shadow-[var(--shadow-red)]">
                    <Icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <span className="font-display text-xs font-semibold uppercase tracking-widest text-muted-foreground">{tag}</span>
                </div>
                <h3 className="font-display text-2xl font-bold tracking-tight">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                <ul className="mt-6 space-y-2.5 border-t border-border pt-6">
                  {bullets.map(b => (
                    <li key={b} className="flex items-center gap-2.5 text-sm">
                      <ArrowRight className="h-3.5 w-3.5 text-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={TEL}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-glow"
                >
                  Zadzwoń teraz <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const WHY = [
  { icon: Zap, title: "Szybki dojazd", desc: "Gwarantujemy ekspresowy czas reakcji na każde zgłoszenie." },
  { icon: Banknote, title: "Uczciwe ceny", desc: "Jasne warunki i fachowa obsługa bez ukrytych kosztów." },
  { icon: Layers, title: "Kompleksowość", desc: "Holujemy i naprawiamy w jednym miejscu — od A do Z." },
  { icon: Clock, title: "Dostępność 24/7", desc: "Pracujemy całą dobę, 7 dni w tygodniu, również w święta." },
];

function Why() {
  return (
    <section className="relative border-t border-border/60 bg-surface/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-14 max-w-2xl">
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Nasze atuty</div>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Dlaczego <span className="text-gradient-red">CarBoss</span>?
          </h2>
        </div>
        <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group bg-surface p-8 transition-colors hover:bg-surface-elevated">
              <Icon className="h-9 w-9 text-primary transition-transform group-hover:scale-110" />
              <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const images = [
    { src: "/z1.jpg", alt: "Transport Ford Mondeo na lawecie CarBoss" },
    { src: "/z2.jpg", alt: "Laweta CarBoss z Mercedesem Sprinter" },
    { src: "/z3.jpg", alt: "Transport Forda Explorera i Kugi" },
    { src: "/z4.jpg", alt: "Transport jachtu na lawecie" },
    { src: "/z5.jpg", alt: "Transport łodzi żaglowej" },
    { src: "/z6.jpg", alt: "Flota lawet CarBoss K09" },
    { src: "/z7.jpg", alt: "Transport busa Renault Trafic" },
    { src: "/z8.jpg", alt: "Transport Forda Transita" },
    { src: "/z9.jpg", alt: "Transport maszyn budowlanych" },
  ];
  const [lightbox, setLightbox] = useState<number | null>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const next = () => setLightbox((i) => (i === null ? null : (i + 1) % images.length));
  const prev = () => setLightbox((i) => (i === null ? null : (i - 1 + images.length) % images.length));

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <section className="relative border-t border-border/60 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Galeria</div>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">Nasza Flota i Realizacje</h2>
            <p className="mt-4 text-muted-foreground">Przewiń galerię i kliknij zdjęcie, aby zobaczyć w pełnym rozmiarze.</p>
          </div>
          <div className="hidden gap-2 md:flex">
            <button onClick={() => scrollBy(-1)} aria-label="Poprzednie" className="grid h-11 w-11 place-items-center rounded-md border border-border bg-surface transition-colors hover:border-primary hover:text-primary">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={() => scrollBy(1)} aria-label="Następne" className="grid h-11 w-11 place-items-center rounded-md border border-border bg-surface transition-colors hover:border-primary hover:text-primary">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]"
        >
          {images.map(({ src, alt }, i) => (
            <button
              key={src}
              onClick={() => setLightbox(i)}
              className="group relative aspect-[4/3] w-[85%] shrink-0 snap-start overflow-hidden rounded-lg border border-border bg-surface sm:w-[60%] md:w-[42%] lg:w-[32%]"
            >
              <img
                src={src}
                alt={alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-left text-xs font-medium text-foreground/90 opacity-0 transition-opacity group-hover:opacity-100">
                {alt}
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            aria-label="Zamknij"
            onClick={() => setLightbox(null)}
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-md border border-white/20 bg-black/60 text-white hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            aria-label="Poprzednie"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 grid h-12 w-12 place-items-center rounded-md border border-white/20 bg-black/60 text-white hover:bg-white/10"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <img
            src={images[lightbox].src}
            alt={images[lightbox].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
          />
          <button
            aria-label="Następne"
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 grid h-12 w-12 place-items-center rounded-md border border-white/20 bg-black/60 text-white hover:bg-white/10"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-4 py-1.5 text-xs font-semibold text-white">
            {lightbox + 1} / {images.length}
          </div>
        </div>
      )}
    </section>
  );
}

function Contact() {
  const [revealPhone, setRevealPhone] = useState(false);
  return (
    <section id="kontakt" className="relative border-t border-border/60 bg-surface/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-14 max-w-2xl">
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Kontakt</div>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">Jesteśmy zawsze pod ręką</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-border bg-surface p-8 md:p-10">
            <h3 className="font-display text-xl font-bold uppercase tracking-wider text-muted-foreground">Pomoc Drogowa CarBoss</h3>
            <p className="font-display text-2xl font-bold">Tomaszewski</p>

            <div className="mt-8 space-y-6">
              {revealPhone ? (
                <a href={TEL} className="group flex items-start gap-4 rounded-md border border-border bg-surface-elevated p-5 transition-colors hover:border-primary">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[var(--gradient-red)] shadow-[var(--shadow-red)]">
                    <Phone className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Telefon — 24/7</div>
                    <div className="font-display text-2xl font-bold text-foreground transition-colors group-hover:text-primary">+48 {PHONE}</div>
                  </div>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setRevealPhone(true)}
                  className="group flex w-full items-start gap-4 rounded-md border border-border bg-surface-elevated p-5 text-left transition-colors hover:border-primary"
                >
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[var(--gradient-red)] shadow-[var(--shadow-red)]">
                    <Phone className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Telefon — 24/7</div>
                    <div className="font-display text-2xl font-bold text-foreground transition-colors group-hover:text-primary">Odkryj numer</div>
                  </div>
                </button>
              )}

              <div className="flex items-start gap-4 p-1">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md border border-border bg-surface-elevated">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Adres warsztatu</div>
                  <div className="text-base font-semibold">Słoneczna 3A</div>
                  <div className="text-muted-foreground">74-404 Cychry, Polska</div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-1">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md border border-border bg-surface-elevated">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Godziny otwarcia</div>
                  <div className="text-base font-semibold">Czynne całą dobę</div>
                  <div className="text-muted-foreground">24/7 — pomoc drogowa</div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-1">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md border border-border bg-surface-elevated">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Ocena Google</div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-lg font-bold">5.0</span>
                    <div className="flex">{[0,1,2,3,4].map(i => <Star key={i} className="h-4 w-4 fill-primary text-primary" />)}</div>
                  </div>
                  <div className="text-sm text-muted-foreground">na podstawie opinii w Google Maps</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-lg border border-border bg-surface">
            <iframe
              title="Mapa — CarBoss Cychry"
              src="https://www.openstreetmap.org/export/embed.html?bbox=14.50%2C52.66%2C14.95%2C52.85&layer=mapnik&marker=52.7475%2C14.7297"
              className="h-[360px] w-full grayscale-[0.6] contrast-125 lg:h-full lg:min-h-[520px]"
              style={{ filter: "invert(0.92) hue-rotate(180deg)" }}
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <div className="rounded-lg border border-border bg-background/95 p-5 backdrop-blur">
                <div className="mb-3 flex items-center gap-2">
                  <Navigation className="h-4 w-4 text-primary" />
                  <div className="text-xs font-semibold uppercase tracking-widest text-primary">Obszar działania</div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Strategicznie pokrywamy <span className="font-semibold text-foreground">Cychry</span>,{" "}
                  <span className="font-semibold text-foreground">Dębno</span>,{" "}
                  <span className="font-semibold text-foreground">Kostrzyn nad Odrą</span>,{" "}
                  <span className="font-semibold text-foreground">Gorzów Wielkopolski</span> oraz okoliczne drogi regionalne, krajowe i autostrady S3, A2.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AreaLinks() {
  return (
    <section className="border-t border-border/60 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-8 max-w-2xl">
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Obszar działania</div>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Gdzie dojeżdżamy</h2>
          <p className="mt-4 text-muted-foreground">
            Sprawdź szczegóły usług w swojej okolicy — pomoc drogowa, warsztat i wulkanizacja 24/7.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {LOCAL_AREAS.map((a) => (
            <Link
              key={a.slug}
              to={`/${a.slug}` as string}
              className="group flex items-center justify-between gap-3 rounded-lg border border-border bg-surface px-5 py-5 text-sm font-semibold transition-all hover:-translate-y-1 hover:border-primary/60 hover:text-primary hover:shadow-[var(--shadow-red)]"
            >
              <span>Pomoc drogowa {a.city}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const FAQ_ITEMS = [
  {
    q: "Ile kosztuje pomoc drogowa w Cychrach?",
    a: "Ceny zależą od rodzaju usługi i odległości. Holowanie pojazdów w okolicy Cychr, Dębna i Gorzowa Wielkopolskiego zaczyna się od przystępnych stawek. Wyciąganie z rowu, dowóz paliwa, odpalanie z kabli - zawsze informujemy o koszcie przed przyjazdem. Zadzwoń 789 225 792 po dokładną wycenę."
  },
  {
    q: "Jak szybko dojedziecie na pomoc drogową?",
    a: "Z naszej bazy w Cychrach przy ul. Słonecznej 3A dojeżdżamy do większości miejscowości w okolicy w 15-30 minut. Czas dojazdu zależy od Twojej lokalizacji i warunków drogowych."
  },
  {
    q: "Czy oferujecie pomoc drogową na autostradzie S3?",
    a: "Tak, obsługujemy autostradę S3, A2, A12 oraz A10. Mamy odpowiedni sprzęt i doświadczenie do pomocy na drogach szybkiego ruchu, włączając holowanie, mobilną wulkanizację i drobne naprawy."
  },
  {
    q: "Czy pomoc drogowa jest dostępna w nocy i w weekendy?",
    a: "Tak, pracujemy 24 godziny na dobę, 7 dni w tygodniu, również w święta. Awaria nie wybiera pory - my również. Zawsze możesz zadzwonić pod numer 789 225 792."
  },
  {
    q: "Czy naprawiacie opony na miejscu awarii?",
    a: "Tak, oferujemy mobilną wulkanizację. Dojeżdżamy z pełnym sprzętem do naprawy i wymiany opon bezpośrednio na miejscu awarii, co często pozwala uniknąć kosztów holowania."
  },
  {
    q: "Jakie pojazdy holujecie?",
    a: "Holujemy samochody osobowe, dostawcze, busy oraz pojazdy ciężarowe. Posiadamy odpowiedni sprzęt do transportu różnych typów pojazdów, od małych aut osobowych po duże vany i TIR-y."
  },
  {
    q: "Czy macie warsztat stacjonarny?",
    a: "Tak, nasz warsztat znajduje się w Cychrach przy ul. Słonecznej 3A. Oferujemy pełen zakres napraw mechanicznych, diagnostykę komputerową, serwis zawieszenia, hamulców i klimatyzacji oraz wymianę opon."
  },
  {
    q: "Co zrobić gdy mam awarię na drodze?",
    a: "Przede wszystkim zachowaj bezpieczeństwo - włącz światła awaryjne i postaw trójkąt. Następnie zadzwoń do nas 789 225 792, podaj swoją lokalizację i rodzaj problemu. Dojedziemy najszybciej jak to możliwe."
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative border-t border-border/60 bg-surface/20 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <div className="mb-14 text-center">
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Najczęściej zadawane pytania</div>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Masz pytania? <span className="text-muted-foreground">Mamy odpowiedzi.</span>
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => (
            <article
              key={idx}
              className="overflow-hidden rounded-lg border border-border bg-surface transition-colors hover:border-primary/40"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="flex w-full items-center justify-between gap-4 p-6 text-left transition-colors"
              >
                <h3 className="font-display text-lg font-bold">{item.q}</h3>
                <ArrowRight
                  className={`h-5 w-5 shrink-0 text-primary transition-transform ${
                    openIndex === idx ? 'rotate-90' : ''
                  }`}
                />
              </button>
              {openIndex === idx && (
                <div className="border-t border-border px-6 pb-6 pt-4">
                  <p className="text-muted-foreground leading-relaxed">{item.a}</p>
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Nie znalazłeś odpowiedzi na swoje pytanie?</p>
          <a
            href={TEL}
            className="inline-flex items-center gap-2 rounded-md bg-[var(--gradient-red)] px-6 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-red)] transition-transform hover:scale-[1.02]"
          >
            <Phone className="h-5 w-5" />
            Zadzwoń 789 225 792
          </a>
        </div>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": FAQ_ITEMS.map(item => ({
            "@type": "Question",
            "name": item.q,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": item.a
            }
          }))
        })
      }} />
    </section>
  );
}

function Footer() {

  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
          <img src="/logoo.png" alt="CarBoss Tomaszewski – pomoc drogowa 24/7 i warsztat w Cychrach" className="h-10 w-auto" />
          <div>© {new Date().getFullYear()} Pomoc Drogowa CarBoss — Cychry, Polska. Wszelkie prawa zastrzeżone.</div>
        </div>
        <nav className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
          <Link to="/pomoc-drogowa-cychry" className="hover:text-primary transition-colors">Pomoc Drogowa Cychry</Link>
          <Link to="/pomoc-drogowa-debno" className="hover:text-primary transition-colors">Pomoc Drogowa Dębno</Link>
          <Link to="/pomoc-drogowa-kostrzyn-nad-odra" className="hover:text-primary transition-colors">Pomoc Drogowa Kostrzyn</Link>
          <Link to="/pomoc-drogowa-autostrada-s3" className="hover:text-primary transition-colors">Autostrada S3</Link>
          <Link to="/polityka-prywatnosci" className="hover:text-primary transition-colors">Polityka Prywatności</Link>
          <Link to="/regulamin" className="hover:text-primary transition-colors">Regulamin</Link>
        </nav>
      </div>
    </footer>
  );
}

function MobileCallBar() {
  return (
    <a
      href={TEL}
      className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-center gap-2 bg-[var(--gradient-red)] px-4 py-4 text-center font-display text-base font-bold tracking-wide text-primary-foreground shadow-[var(--shadow-red-lg)] md:hidden"
    >
      <Phone className="h-5 w-5 animate-pulse" />
      WEZWIJ CARBOSS 24/7: {PHONE}
    </a>
  );
}
