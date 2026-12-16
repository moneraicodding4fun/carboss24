import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  Banknote,
  BookOpen,
  Calculator,
  Calendar,
  CircleDot,
  Clock,
  Layers,
  MapPin,
  MessageCircle,
  MessageSquare,
  Navigation,
  Phone,
  PhoneCall,
  ShieldCheck,
  Truck,
  Wrench,
  Zap,
} from "lucide-react";
import {
  ADDRESS,
  HERO_IMAGE,
  HOME_FAQS,
  MAPS_URL,
  PHONE,
  TEL,
} from "@/lib/site-data";
import { LOCAL_AREAS } from "@/lib/local-seo";
import { SERVICE_PILLARS } from "@/lib/services-seo";
import { DRIVER_GUIDES } from "@/lib/guides-seo";
import {
  buildPageHead,
  businessEntityNode,
  faqNode,
  founderNode,
  imageGalleryNode,
  webPageNode,
  websiteNode,
} from "@/lib/seo-schema";
import {
  buildSmsHref,
  buildWhatsAppHref,
  requestDriverGps,
  trackCarbossLead,
} from "@/lib/tracking";
import { openCallbackModal } from "@/components/EmergencyLeadTools";
import { CrawlableFaq, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { FleetGallery } from "@/components/FleetGallery";

const HOME_TITLE = "Pomoc Drogowa 24/7 Cychry, Dębno, Gorzów, S3 | CarBoss";
const HOME_DESC =
  "Całodobowa pomoc drogowa, laweta, mobilna wulkanizacja (osobowe i TIR), wyciąganie z rowu i warsztat. Cychry, Dębno, Kostrzyn, Gorzów, S3, A2. ☎ 789 225 792.";

export const Route = createFileRoute("/")({
  head: () =>
    buildPageHead({
      path: "/",
      title: HOME_TITLE,
      description: HOME_DESC,
      preloadImages: [
        {
          href: HERO_IMAGE.mobileWebp,
          media: "(max-width: 767px)",
          type: "image/webp",
        },
        {
          href: HERO_IMAGE.desktopWebp,
          media: "(min-width: 768px)",
          type: "image/webp",
        },
      ],
      graph: [
        businessEntityNode(),
        founderNode(),
        websiteNode(),
        webPageNode({
          path: "/",
          name: HOME_TITLE,
          description: HOME_DESC,
        }),
        imageGalleryNode(),
        faqNode(HOME_FAQS, "/"),
      ],
    }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader ctaSource="home_header" />
      <main>
        <Hero />
        <Pillars />
        <AllServicesHub />
        <Why />
        <FleetGallery />
        <AreaLinks />
        <GuidesSpotlight />
        <CrawlableFaq items={HOME_FAQS} />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <picture>
          <source
            type="image/webp"
            media="(max-width: 767px)"
            srcSet={HERO_IMAGE.mobileWebp}
          />
          <source
            type="image/webp"
            media="(min-width: 768px)"
            srcSet={HERO_IMAGE.desktopWebp}
          />
          <img
            src={HERO_IMAGE.desktopWebp}
            alt={HERO_IMAGE.alt}
            width={HERO_IMAGE.width}
            height={HERO_IMAGE.height}
            fetchPriority="high"
            decoding="sync"
            className="h-full w-full object-cover opacity-45"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/35 via-transparent to-background" />
        <div className="absolute inset-0 bg-grid opacity-35" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-28 lg:py-36">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Dostępni 24/7 — Cychry, Dębno, Kostrzyn, Gorzów, S3, A2, A12
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            <span className="text-gradient-red">Pomoc Drogowa, Laweta &amp; Wulkanizacja</span>{" "}
            24/7
          </h1>

          <p className="mt-5 max-w-2xl text-lg font-semibold text-foreground md:text-xl">
            Holowanie, Mobilna Wulkanizacja (Osobowe i TIR), Wyciąganie z Rowu i Warsztat — bez
            pośredników
          </p>
          <p
            data-speakable="true"
            className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            Wyjeżdżamy natychmiast z własnej bazy przy ul. Słonecznej 3A w Cychrach. Obsługujemy
            Dębno, Kostrzyn nad Odrą, Gorzów Wielkopolski, Myślibórz, Słubice, Świecko, drogę
            ekspresową S3, autostradę A2 oraz niemieckie trasy A12 i A10. Bezgotówkowe holowanie z
            OC sprawcy oraz uczciwa wycena z góry.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={TEL}
              data-cta="hero_primary_call"
              className="pulse-red group inline-flex items-center justify-center gap-3 rounded-md bg-[var(--gradient-red)] px-6 py-4 text-base font-bold tracking-wide text-primary-foreground shadow-[var(--shadow-red-lg)] transition-transform hover:scale-[1.02]"
            >
              <Phone className="h-5 w-5" />
              <span>ZADZWOŃ 24/7: {PHONE}</span>
            </a>
            <a
              href={buildWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="hero_whatsapp"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-emerald-500/50 bg-emerald-600/15 px-5 py-4 text-base font-bold text-emerald-400 backdrop-blur transition-colors hover:bg-emerald-600/25"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp + Pinezka GPS
            </a>
            <button
              type="button"
              onClick={openCallbackModal}
              className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-border bg-surface/60 px-5 py-4 text-base font-semibold text-foreground backdrop-blur transition-colors hover:border-primary hover:text-primary"
            >
              <PhoneCall className="h-5 w-5 text-primary" />
              Oddzwonimy w 2 min
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground">
            <Link
              to="/cennik"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
            >
              <Calculator className="h-3.5 w-3.5 text-primary" />
              Sprawdź cennik i kalkulator lawety 2026 →
            </Link>
            <Link
              to="/kontakt"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
            >
              <Calendar className="h-3.5 w-3.5 text-primary" />
              Baza i warsztat: {ADDRESS.full} →
            </Link>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-4 border-t border-border pt-6 sm:grid-cols-4">
            {[
              ["24/7", "Dyżur cały rok"],
              ["10–30 min", "Dojazd w regionie"],
              ["0 zł", "Z OC sprawcy"],
              ["16 stref", "PL + S3/A2/DE"],
            ].map(([v, l]) => (
              <div key={l}>
                <div className="font-display text-2xl font-bold text-foreground md:text-3xl">
                  {v}
                </div>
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
    tag: "01 / Laweta",
    title: "Pomoc Drogowa i Laweta 24/7",
    to: "/holowanie-laweta",
    desc: "Holowanie aut osobowych, SUV-ów, busów dostawczych oraz bezgotówkowe holowanie z OC sprawcy. Szybki wyjazd z Cychr na S3, A2, A12 i drogi regionu.",
    bullets: [
      "Holowanie osobówek, SUV i busów (Sprinter, Transit)",
      "Bezgotówkowe holowanie z OC sprawcy kolizji",
      "Wyciąganie z rowu, błota i zasp wyciągarką hydrauliczną",
      "Awaryjne odpalanie 12V/24V i dowóz paliwa",
    ],
  },
  {
    id: "opony",
    icon: CircleDot,
    tag: "02 / Opony 24/7",
    title: "Mobilna Wulkanizacja",
    to: "/mobilna-wulkanizacja",
    desc: "Naprawa przebitych opon i wymiana kół bezpośrednio na poboczu, MOP-ie przy S3/A2 lub pod domem — dla osobówek, busów oraz ciężarówek TIR.",
    bullets: [
      "Naprawa przebitych opon bez kosztów holowania",
      "Mobilna wulkanizacja TIR i naczep na S3, A2 i Świecku",
      "Wymiana kół i odkręcanie zapieczonych śrub",
      "Stacjonarna wulkanizacja i wyważanie w Cychrach",
    ],
  },
  {
    id: "warsztat",
    icon: Wrench,
    tag: "03 / Warsztat",
    title: "Warsztat Mechaniczny Cychry",
    to: "/warsztat-mechaniczny-cychry",
    desc: "Kompleksowa mechanika pojazdowa przy ul. Słonecznej 3A w Cychrach: po holowaniu od razu diagnozujemy i naprawiamy Twój samochód pod jednym dachem.",
    bullets: [
      "Diagnostyka komputerowa OBD silnika i elektroniki",
      "Naprawy silnika, rozrządu, sprzęgła i dwumasy",
      "Serwis układu hamulcowego i zawieszenia",
      "Przeglądy olejowe i serwis klimatyzacji",
    ],
  },
] as const;

function Pillars() {
  return (
    <section className="relative border-t border-border/60 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Trzy filary CarBoss
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
              Wszystko, czego potrzebuje Twój samochód —
              <br className="hidden md:block" />
              <span className="text-muted-foreground">w jednym miejscu.</span>
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Od nagłej awarii na trasie S3/A2 po naprawę w naszym warsztacie w Cychrach. Bez
            pośredników, bez ukrytych kosztów.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {PILLARS.map(({ id, icon: Icon, tag, title, to, desc, bullets }) => (
            <article
              key={id}
              id={id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-border bg-surface p-8 transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-[var(--shadow-red)]"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <div className="grid h-14 w-14 place-items-center rounded-md bg-[var(--gradient-red)] shadow-[var(--shadow-red)]">
                    <Icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <span className="font-display text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {tag}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold tracking-tight">
                  <Link to={to} className="transition-colors hover:text-primary">
                    {title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                <ul className="mt-6 space-y-2.5 border-t border-border pt-6">
                  {bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2.5 text-sm">
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7 flex items-center justify-between border-t border-border/60 pt-5">
                <Link
                  to={to}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-glow"
                >
                  Szczegóły usługi <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a href={TEL} className="text-xs font-bold text-foreground hover:text-primary">
                  {PHONE}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AllServicesHub() {
  return (
    <section className="relative border-t border-border/60 bg-surface/20 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Pełen katalog usług (8 specjalizacji)
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
              Dedykowana pomoc na każdą{" "}
              <span className="text-muted-foreground">sytuację drogową.</span>
            </h2>
          </div>
          <Link
            to="/cennik"
            className="inline-flex items-center gap-2 rounded-md border border-primary/40 bg-primary/10 px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/20"
          >
            <Calculator className="h-4 w-4" />
            Cennik 2026 i kalkulator lawety
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_PILLARS.map((s) => (
            <Link
              key={s.slug}
              to={`/${s.slug}` as string}
              className="group flex flex-col justify-between rounded-lg border border-border bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-[var(--shadow-red)]"
            >
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                  {s.etaHint}
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground group-hover:text-primary">
                  {s.shortName}
                </h3>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                  {s.intro}
                </p>
              </div>
              <div className="mt-5 border-t border-border/60 pt-3">
                <div className="text-xs font-semibold text-foreground">{s.priceHint}</div>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  Zobacz ofertę <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const WHY = [
  {
    icon: Zap,
    title: "Ekspresowy wyjazd z Cychr",
    desc: "Własna baza przy DK31 (Słoneczna 3A) — bez pośredników i wielogodzinnego czekania na zlecenie z infolinii.",
  },
  {
    icon: Banknote,
    title: "Uczciwa cena przed wyjazdem",
    desc: "Konkretną kwotę podajemy przez telefon przed przyjazdem. Płatność PLN/EUR, kartą, BLIK lub 0 zł z OC sprawcy.",
  },
  {
    icon: Layers,
    title: "Laweta + Wulkanizacja + Warsztat",
    desc: "Jeśli da się naprawić oponę lub odpalić auto na miejscu — unikasz lawety. Jeśli nie — naprawiamy w naszym warsztacie.",
  },
  {
    icon: Clock,
    title: "Gotowość 24/7 (Polska i Niemcy)",
    desc: "Pracujemy w noce, weekendy i święta na S3, A2, drogach lokalnych oraz przygranicznych trasach w Niemczech (A12, A10, B1).",
  },
];

function Why() {
  return (
    <section className="relative border-t border-border/60 bg-surface/40 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Nasze atuty
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
              Dlaczego kierowcy wybierają <span className="text-gradient-red">CarBoss</span>?
            </h2>
          </div>
          <Link
            to="/o-nas"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            Poznaj naszą firmę i bazę w Cychrach <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group bg-surface p-8 transition-colors hover:bg-surface-elevated"
            >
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

function AreaLinks() {
  return (
    <section className="border-t border-border/60 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Obszar działania (16 lokalizacji + Niemcy)
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Gdzie dojeżdżamy 24/7?
            </h2>
            <p className="mt-3 text-muted-foreground">
              Wybierz miejscowość, przejście graniczne lub trasę szybkiego ruchu, aby sprawdzić
              dokładny czas dojazdu, obsługiwane węzły i lokalny cennik.
            </p>
          </div>
          <Link
            to="/obszar-dzialania"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            Pełna mapa zasięgu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {LOCAL_AREAS.map((a) => (
            <Link
              key={a.slug}
              to={`/${a.slug}` as string}
              className="group flex items-center justify-between gap-3 rounded-lg border border-border bg-surface px-4 py-4 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary"
            >
              <div>
                <div>{a.city}</div>
                <div className="text-[11px] font-normal text-muted-foreground">
                  Dojazd: {a.etaMinutes}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <div className="rounded-lg border border-primary/40 bg-surface px-5 py-4 text-sm text-muted-foreground">
            🛞 <strong className="text-foreground">Szukasz serwisu opon w Kostrzynie?</strong>{" "}
            <Link
              to="/wulkanizacja-kostrzyn-nad-odra"
              className="font-semibold text-primary hover:underline"
            >
              Wulkanizacja Kostrzyn nad Odrą 24/7 — mobilna wymiana i naprawa opon (osobowe, KSSSE, TIR) →
            </Link>
          </div>
          <div className="rounded-lg border border-border bg-surface px-5 py-4 text-sm text-muted-foreground">
            🇩🇪 <strong className="text-foreground">Panne an der Grenze oder in Polen?</strong>{" "}
            <Link
              to="/de/pannenhilfe-kuestrin-frankfurt-oder-a12-s3"
              hrefLang="de"
              className="font-semibold text-primary hover:underline"
            >
              24/7 Pannenhilfe &amp; Abschleppdienst auf Deutsch (Küstrin, Frankfurt/Oder, A12, A10,
              A2, S3) →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function GuidesSpotlight() {
  const featured = DRIVER_GUIDES.slice(0, 6);
  return (
    <section className="border-t border-border/60 bg-surface/20 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <BookOpen className="h-4 w-4" />
              Poradnik Kierowcy
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Praktyczna wiedza w sytuacjach awaryjnych
            </h2>
          </div>
          <Link
            to="/poradnik"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            Wszystkie {DRIVER_GUIDES.length} poradników <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((g) => (
            <article
              key={g.slug}
              className="group flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-primary/60"
            >
              <div>
                <span className="rounded bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
                  {g.category}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-foreground group-hover:text-primary">
                  <Link to="/poradnik/$slug" params={{ slug: g.slug }}>
                    {g.title}
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                  {g.excerpt}
                </p>
              </div>
              <Link
                to="/poradnik/$slug"
                params={{ slug: g.slug }}
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary"
              >
                Czytaj poradnik ({g.readTimeMin} min) <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [gpsBusy, setGpsBusy] = useState<"sms" | "wa" | null>(null);

  const handleContactGps = async (channel: "sms" | "wa") => {
    setGpsBusy(channel);
    const loc = await requestDriverGps(4500);
    setGpsBusy(null);
    if (channel === "wa") {
      trackCarbossLead({
        eventType: "whatsapp_click",
        ctaLabel: "contact_whatsapp_gps",
        gpsCoords: loc?.coordsText,
        gpsMapsUrl: loc?.mapsUrl,
      });
      window.open(buildWhatsAppHref(loc?.mapsUrl), "_blank", "noopener,noreferrer");
    } else {
      trackCarbossLead({
        eventType: "sms_gps",
        ctaLabel: "contact_sms_gps",
        gpsCoords: loc?.coordsText,
        gpsMapsUrl: loc?.mapsUrl,
      });
      window.location.href = buildSmsHref(loc?.mapsUrl);
    }
  };

  return (
    <section id="kontakt" className="relative border-t border-border/60 bg-surface/40 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Kontakt 24/7
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Jesteśmy zawsze pod ręką
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-border bg-surface p-8 md:p-10">
            <h3 className="font-display text-xl font-bold uppercase tracking-wider text-muted-foreground">
              Pomoc Drogowa CarBoss
            </h3>
            <p className="font-display text-2xl font-bold">Natan Tomaszewski</p>

            <div className="mt-8 space-y-5">
              <a
                href={TEL}
                data-cta="contact_direct_phone"
                className="pulse-red group flex items-start gap-4 rounded-md border border-primary/60 bg-surface-elevated p-5 transition-colors hover:border-primary"
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[var(--gradient-red)] shadow-[var(--shadow-red)]">
                  <Phone className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-primary">
                    Telefon alarmowy — 24/7
                  </div>
                  <div className="font-display text-2xl font-bold text-foreground transition-colors group-hover:text-primary md:text-3xl">
                    +48 {PHONE}
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    Kliknij, aby zadzwonić od razu — odbieramy całą dobę
                  </div>
                </div>
              </a>

              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={gpsBusy !== null}
                  onClick={() => void handleContactGps("wa")}
                  className="flex items-center justify-center gap-2 rounded-md border border-emerald-500/45 bg-emerald-600/15 px-4 py-3.5 text-sm font-bold text-emerald-400 transition-colors hover:bg-emerald-600/25 disabled:opacity-70"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  {gpsBusy === "wa" ? "Łapię GPS..." : "WhatsApp + Pinezka GPS"}
                </button>
                <button
                  type="button"
                  disabled={gpsBusy !== null}
                  onClick={() => void handleContactGps("sms")}
                  className="flex items-center justify-center gap-2 rounded-md border border-sky-500/45 bg-sky-500/15 px-4 py-3.5 text-sm font-bold text-sky-400 transition-colors hover:bg-sky-500/25 disabled:opacity-70"
                >
                  <MessageSquare className="h-4 w-4 shrink-0" />
                  {gpsBusy === "sms" ? "Łapię GPS..." : "Wyślij pinezkę SMS"}
                </button>
              </div>

              <button
                type="button"
                onClick={openCallbackModal}
                className="flex w-full items-center justify-center gap-2 rounded-md border border-border bg-surface-elevated px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <PhoneCall className="h-4 w-4 text-primary" />
                Nie możesz rozmawiać? Zostaw numer — oddzwonimy w 2 min
              </button>

              <div className="flex items-start gap-4 p-1">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md border border-border bg-surface-elevated">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Baza lawet i warsztat
                  </div>
                  <div className="text-base font-semibold">{ADDRESS.street}</div>
                  <div className="text-muted-foreground">
                    {ADDRESS.postalCode} {ADDRESS.city}, woj. {ADDRESS.region} ·{" "}
                    <a
                      href={MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      Google Maps
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-1">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md border border-border bg-surface-elevated">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Płatności i rozliczenia
                  </div>
                  <div className="text-base font-semibold">
                    Gotówka (PLN/EUR), Karta, BLIK, Faktura VAT, OC sprawcy
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Czynne 24/7 — pomoc drogowa, mobilna wulkanizacja i serwis TIR
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-lg border border-border bg-surface">
            <iframe
              title="Mapa — CarBoss Cychry, ul. Słoneczna 3A"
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
                  <div className="text-xs font-semibold uppercase tracking-widest text-primary">
                    Obszar działania
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Strategicznie pokrywamy{" "}
                  <span className="font-semibold text-foreground">Cychry</span>,{" "}
                  <span className="font-semibold text-foreground">Dębno</span>,{" "}
                  <span className="font-semibold text-foreground">Kostrzyn nad Odrą</span>,{" "}
                  <span className="font-semibold text-foreground">Gorzów Wielkopolski</span>,{" "}
                  <span className="font-semibold text-foreground">Myślibórz</span>,{" "}
                  <span className="font-semibold text-foreground">Słubice / Świecko</span>,{" "}
                  <span className="font-semibold text-foreground">Chojnę</span> oraz trasy{" "}
                  <span className="font-semibold text-foreground">S3, A2, A12 i A10</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
