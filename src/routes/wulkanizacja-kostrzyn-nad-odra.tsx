import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  CircleDot,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  PhoneCall,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import { ADDRESS, MAPS_URL, PHONE, PHONE_SCHEMA, SITE, TEL } from "@/lib/site-data";
import {
  breadcrumbNode,
  buildPageHead,
  businessEntityNode,
  faqNode,
  founderNode,
  howToNode,
  webPageNode,
  websiteNode,
} from "@/lib/seo-schema";
import { buildWhatsAppHref } from "@/lib/tracking";
import { openCallbackModal } from "@/components/EmergencyLeadTools";
import { CrawlableFaq, SiteFooter, SiteHeader } from "@/components/SiteChrome";

const PAGE_PATH = "/wulkanizacja-kostrzyn-nad-odra";
const PAGE_URL = `${SITE}${PAGE_PATH}`;
const PAGE_TITLE = "Wulkanizacja Kostrzyn nad Odrą 24/7 — Mobilna, Opony, TIR";
const PAGE_DESC =
  "Wulkanizacja Kostrzyn nad Odrą 24/7 — mobilna naprawa i wymiana opon z dojazdem w 20 min (osobowe, busy, TIR, KSSSE, granica Küstrin, DK22/DK31). Tel. 789 225 792.";

const KOSTRZYN_TIERS = [
  {
    name: "Naprawa przebitej opony z dojazdem (osobowe / SUV)",
    price: "od 150 zł",
    unit: "na miejscu w Kostrzynie",
    desc: "Łatanie przebić po gwoździach/wkrętach kołkiem lub łatą wulkanizacyjną pod domem, firmą lub na poboczu.",
  },
  {
    name: "Awaryjna wymiana koła na zapasowe / dojazdówkę",
    price: "od 140 zł",
    unit: "z dojazdem 24/7",
    desc: "Odkręcanie zapieczonych i obrobionych śrub, szybki montaż koła zapasowego i kontrola ciśnienia.",
  },
  {
    name: "Mobilna wulkanizacja busów i dostawczych (opony C)",
    price: "od 200 zł",
    unit: "Sprinter, Transit, Master",
    desc: "Obsługa ciężkich busów i kamperów na DK22, DK31, przejściu granicznym oraz w strefie KSSSE.",
  },
  {
    name: "Mobilna wulkanizacja TIR i naczep (Kostrzyn / KSSSE / B1)",
    price: "od 350 zł",
    unit: "22.5\" / 19.5\" / 17.5\"",
    desc: "Wymiana i naprawa opon ciężarowych bezpośrednio na parkingu firmowym, placu załadunkowym lub trasie.",
  },
  {
    name: "Sezonowa wymiana opon z wyważaniem (warsztat Cychry — 20 min DK31)",
    price: "od 120 zł",
    unit: "komplet 4 kół",
    desc: "Felgi stalowe i aluminiowe, obsługa czujników TPMS, precyzyjne wyważanie w naszym warsztacie przy ul. Słonecznej 3A.",
  },
] as const;

const KOSTRZYN_STEPS = [
  {
    name: "Zadzwoń lub wyślij zdjęcie opony z Kostrzyna",
    text: "Zadzwoń pod 789 225 792 lub kliknij WhatsApp + pinezka GPS — podaj dzielnicę/ulicę w Kostrzynie nad Odrą i rozmiar z boku opony (np. 205/55 R16 lub 315/70 R22.5).",
  },
  {
    name: "Szybki wyjazd trasą DK31 (20–25 minut)",
    text: "Z naszej bazy przy DK31 w Cychrach mamy do Kostrzyna nad Odrą zaledwie 23 km prostą drogą — wyjeżdżamy wozem serwisowym natychmiast, również w nocy i w niedziele.",
  },
  {
    name: "Naprawa lub wymiana koła bezpośrednio na miejscu",
    text: "Zabezpieczamy strefę pracy, naprawiamy przebicie, odkręcamy zapieczone śruby lub wymieniamy oponę na sprawną bez konieczności wzywania lawety.",
  },
  {
    name: "Dokręcenie dynamometryczne i powrót w trasę",
    text: "Sprawdzamy ciśnienie, dokręcamy śruby właściwym momentem, wystawiamy paragon lub fakturę VAT (PLN/EUR, karta, BLIK) i jedziesz dalej.",
  },
];

const KOSTRZYN_FAQS = [
  {
    q: "Czy wulkanizacja w Kostrzynie nad Odrą działa w nocy, w sobotę wieczorem i w niedzielę?",
    a: "Tak — w przeciwieństwie do stacjonarnych zakładów czynnych do 17:00, nasza mobilna wulkanizacja CarBoss obsługuje Kostrzyn nad Odrą całodobowo 24/7, w noce, weekendy i wszystkie święta. Zadzwoń 789 225 792.",
  },
  {
    q: "Jak szybko dojeżdżacie z mobilną wulkanizacją do Kostrzyna nad Odrą?",
    a: "Nasza baza przy ul. Słonecznej 3A w Cychrach leży bezpośrednio przy trasie DK31, zaledwie 23 km od Kostrzyna nad Odrą. Standardowy czas dojazdu do centrum, na Osiedle Leśne, Drzewice, Warniki czy do strefy KSSSE wynosi 20–25 minut.",
  },
  {
    q: "Ile kosztuje mobilna wulkanizacja w Kostrzynie nad Odrą?",
    a: "Naprawa przebitej opony lub wymiana koła w aucie osobowym w Kostrzynie zaczyna się od 140–150 zł z dojazdem, dla busa dostawczego od 200 zł, a dla ciężarówek TIR od 350 zł. Dokładną cenę zawsze podajemy z góry przez telefon przed wyjazdem.",
  },
  {
    q: "Czy dojeżdżacie do Kostrzyńsko-Słubickiej Specjalnej Strefy Ekonomicznej (KSSSE) do ciężarówek TIR?",
    a: "Tak — regularnie obsługujemy ciężarówki TIR, naczepy i busy dostawcze na parkingach i placach załadunkowych w strefie KSSSE (ul. Północna, Przemysłowa, Fabryczna, Włoska). Wystawiamy faktury VAT i akceptujemy płatności w PLN, EUR, kartą oraz BLIK-iem.",
  },
  {
    q: "Czy przyjeżdżacie zmienić lub naprawić oponę po niemieckiej stronie (Küstrin-Kietz / B1)?",
    a: "Tak — przekraczamy most graniczny w Kostrzynie i wykonujemy mobilną wulkanizację także w Küstrin-Kietz, Manschnow, Seelow oraz na trasie B1 i B112 w Brandenburgii, znacznie taniej niż niemiecki serwis opon.",
  },
  {
    q: "Co jeśli opona w Kostrzynie jest rozcięta z boku i nie nadaje się do załatania?",
    a: "Jeśli masz koło zapasowe lub dojazdówkę, montujemy je od ręki. Gdy nie masz zapasu, sprawdzamy dostępność pasującego rozmiaru opony z naszego zaplecza albo natychmiast zabieramy auto własną lawetą do naszego warsztatu w Cychrach.",
  },
  {
    q: "Czy naprawiacie opony w autach z czujnikami TPMS i oponami Run-Flat?",
    a: "Tak — obsługujemy felgi aluminiowe i stalowe, opony niskoprofilowe, wzmacniane XL, Run-Flat oraz koła wyposażone w czujniki ciśnienia TPMS bez ryzyka ich uszkodzenia.",
  },
  {
    q: "Czy to na pewno Kostrzyn nad Odrą (woj. lubuskie), a nie Kostrzyn Wielkopolski?",
    a: "Tak — obsługujemy Kostrzyn nad Odrą (66-470, woj. lubuskie, granica z Niemcami, DK22 / DK31 / DW132) oraz wszystkie okoliczne miejscowości: Dąbroszyn, Drzewice, Szumiłowo, Warniki, Słońsk, Górzycę, Kaleńsko, Witnicę, Cychry i Dębno.",
  },
];

const KOSTRZYN_ZONES = [
  "Centrum / Nowe Miasto",
  "Strefa przemysłowa KSSSE",
  "Przejście graniczne / Most na Odrze",
  "Osiedle Leśne / Drzewice",
  "Osiedle Warniki / Szumiłowo",
  "DK22 (Kostrzyn – Słońsk / Granica)",
  "DK31 (Kostrzyn – Sarbinowo / Górzyca)",
  "DW132 (Dąbroszyn – Witnica)",
  "Küstrin-Kietz / Seelow (DE – B1)",
] as const;

const VEHICLE_TYPES = [
  "Auto osobowe / SUV",
  "Bus / Dostawczy (opony C)",
  "Ciężarówka TIR / Naczepa",
] as const;

export const Route = createFileRoute("/wulkanizacja-kostrzyn-nad-odra")({
  head: () =>
    buildPageHead({
      path: PAGE_PATH,
      title: PAGE_TITLE,
      description: PAGE_DESC,
      geoRegion: "PL-08",
      geoPlacename: "Kostrzyn nad Odrą",
      geoPosition: "52.5876;14.6486",
      alternates: [
        { hrefLang: "pl-PL", href: PAGE_URL },
        {
          hrefLang: "de-DE",
          href: `${SITE}/de/pannenhilfe-kuestrin-frankfurt-oder-a12-s3`,
        },
        { hrefLang: "x-default", href: PAGE_URL },
      ],
      graph: [
        businessEntityNode(),
        founderNode(),
        websiteNode(),
        webPageNode({
          path: PAGE_PATH,
          name: PAGE_TITLE,
          description: PAGE_DESC,
        }),
        {
          "@type": ["TireShop", "AutoRepair"],
          "@id": `${PAGE_URL}#tireshop`,
          name: "CarBoss — Wulkanizacja Kostrzyn nad Odrą 24/7",
          url: PAGE_URL,
          telephone: PHONE_SCHEMA,
          priceRange: "$$",
          currenciesAccepted: "PLN, EUR",
          paymentAccepted: "Cash, Credit Card, BLIK, VAT Invoice",
          parentOrganization: { "@id": `${SITE}/#business` },
          address: {
            "@type": "PostalAddress",
            streetAddress: ADDRESS.street,
            postalCode: ADDRESS.postalCode,
            addressLocality: ADDRESS.city,
            addressRegion: ADDRESS.region,
            addressCountry: ADDRESS.country,
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 52.5876,
            longitude: 14.6486,
          },
          areaServed: [
            { "@type": "City", name: "Kostrzyn nad Odrą" },
            { "@type": "Place", name: "Kostrzyńsko-Słubicka Specjalna Strefa Ekonomiczna (KSSSE)" },
            { "@type": "Place", name: "Drzewice" },
            { "@type": "Place", name: "Warniki" },
            { "@type": "Place", name: "Szumiłowo" },
            { "@type": "Place", name: "Dąbroszyn" },
            { "@type": "Place", name: "Słońsk" },
            { "@type": "Place", name: "Górzyca" },
            { "@type": "Place", name: "Küstrin-Kietz" },
          ],
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ],
              opens: "00:00",
              closes: "23:59",
            },
          ],
        },
        {
          "@type": "Service",
          "@id": `${PAGE_URL}#service`,
          name: "Wulkanizacja i Mobilny Serwis Opon Kostrzyn nad Odrą 24/7",
          serviceType:
            "Wulkanizacja Kostrzyn nad Odrą, mobilna wulkanizacja 24/7, wymiana opon, naprawa przebitych opon, wulkanizacja TIR KSSSE",
          description: PAGE_DESC,
          provider: { "@id": `${SITE}/#business` },
          areaServed: { "@type": "City", name: "Kostrzyn nad Odrą" },
          url: PAGE_URL,
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Cennik wulkanizacji w Kostrzynie nad Odrą",
            itemListElement: KOSTRZYN_TIERS.map((tier) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: tier.name,
                description: tier.desc,
              },
            })),
          },
          availableChannel: {
            "@type": "ServiceChannel",
            servicePhone: {
              "@type": "ContactPoint",
              telephone: PHONE_SCHEMA,
              contactType: "emergency",
              availableLanguage: ["Polish", "German"],
            },
            serviceUrl: PAGE_URL,
          },
        },
        howToNode({
          path: PAGE_PATH,
          name: "Jak zamówić mobilną wulkanizację w Kostrzynie nad Odrą 24/7?",
          description: PAGE_DESC,
          totalTime: "PT25M",
          steps: KOSTRZYN_STEPS,
        }),
        breadcrumbNode([
          { name: "Strona główna", path: "/" },
          { name: "Mobilna wulkanizacja", path: "/mobilna-wulkanizacja" },
          { name: "Wulkanizacja Kostrzyn nad Odrą", path: PAGE_PATH },
        ]),
        faqNode(KOSTRZYN_FAQS, PAGE_PATH),
      ],
    }),
  component: WulkanizacjaKostrzynPage,
});

function WulkanizacjaKostrzynPage() {
  const [selectedZone, setSelectedZone] = useState<string>(KOSTRZYN_ZONES[0]);
  const [selectedVehicle, setSelectedVehicle] = useState<string>(VEHICLE_TYPES[0]);

  const waMessage = `Wulkanizacja Kostrzyn nad Odrą — ${selectedVehicle}, lokalizacja: ${selectedZone}`;

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader ctaSource="wulkanizacja_kostrzyn" />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border/60 py-14 md:py-24">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="relative mx-auto max-w-7xl px-4 md:px-8">
            <nav
              aria-label="Ścieżka nawigacji"
              className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
            >
              <Link to="/" className="hover:text-primary">
                Strona główna
              </Link>
              <span>/</span>
              <Link to="/mobilna-wulkanizacja" className="hover:text-primary">
                Mobilna wulkanizacja
              </Link>
              <span>/</span>
              <span className="text-foreground">Wulkanizacja Kostrzyn nad Odrą</span>
            </nav>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Wulkanizacja 24/7 · Kostrzyn nad Odrą (66-470, lubuskie) · Dojazd 20–25 min
            </div>

            <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-tight md:text-6xl">
              Wulkanizacja <span className="text-gradient-red">Kostrzyn nad Odrą 24/7</span> —
              Mobilna Wymiana i Naprawa Opon
            </h1>

            <p
              data-speakable="true"
              className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              Przebita opona w Kostrzynie nad Odrą, na przejściu granicznym z Niemcami
              (Küstrin-Kietz), w strefie KSSSE albo na drodze krajowej DK22 / DK31? Nie czekaj do
              rana na otwarcie warsztatu — nasz mobilny serwis wulkanizacyjny CarBoss dojeżdża z
              Cychr (tylko 23 km prostą trasą DK31) w 20–25 minut i naprawia lub wymienia opony na
              miejscu w autach osobowych, busach oraz ciężarówkach TIR.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={TEL}
                data-cta="wulk_kostrzyn_hero_call"
                className="pulse-red inline-flex items-center justify-center gap-3 rounded-md bg-[var(--gradient-red)] px-6 py-4 text-base font-bold tracking-wide text-primary-foreground shadow-[var(--shadow-red-lg)] transition-transform hover:scale-[1.02]"
              >
                <Phone className="h-5 w-5" />
                ZADZWOŃ 24/7: {PHONE}
              </a>
              <a
                href={buildWhatsAppHref(undefined, waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="wulk_kostrzyn_hero_wa"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-emerald-500/50 bg-emerald-600/15 px-5 py-4 text-base font-bold text-emerald-400 hover:bg-emerald-600/25"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp + zdjęcie opony / GPS
              </a>
              <button
                type="button"
                onClick={openCallbackModal}
                className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-border bg-surface/50 px-5 py-4 text-base font-semibold text-foreground hover:border-primary hover:text-primary"
              >
                <PhoneCall className="h-5 w-5 text-primary" />
                Oddzwonimy w 2 min
              </button>
            </div>

            {/* Key stats strip */}
            <div className="mt-10 grid gap-4 border-t border-border/70 pt-6 sm:grid-cols-4">
              {[
                { icon: Clock, v: "20–25 min", l: "Dojazd do Kostrzyna DK31" },
                { icon: CircleDot, v: "24/7 / 365", l: "Noce, niedziele i święta" },
                { icon: Truck, v: "Osobowe + TIR", l: "Także strefa KSSSE i B1 (DE)" },
                { icon: ShieldCheck, v: "od 140 zł", l: "Cena z góry · Faktura VAT" },
              ].map((stat) => (
                <div
                  key={stat.l}
                  className="rounded-lg border border-border bg-surface/75 p-4"
                >
                  <stat.icon className="h-5 w-5 text-primary" />
                  <div className="mt-2 font-display text-2xl font-bold text-foreground">
                    {stat.v}
                  </div>
                  <div className="text-xs text-muted-foreground">{stat.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Quick Dispatch for Kostrzyn */}
        <section className="border-b border-border/60 bg-surface/30 py-14">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="rounded-2xl border border-primary/35 bg-surface p-6 md:p-8">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Szybkie wezwanie w Kostrzynie nad Odrą
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
                Wybierz pojazd i dzielnicę — wyślij gotowe zgłoszenie w 5 sekund
              </h2>

              <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
                <div className="space-y-5">
                  <div>
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      1. Rodzaj pojazdu
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {VEHICLE_TYPES.map((vt) => (
                        <button
                          key={vt}
                          type="button"
                          onClick={() => setSelectedVehicle(vt)}
                          className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
                            selectedVehicle === vt
                              ? "border-primary bg-primary/15 text-primary"
                              : "border-border bg-surface-elevated text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {vt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      2. Gdzie stoisz w Kostrzynie lub okolicy?
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {KOSTRZYN_ZONES.map((z) => (
                        <button
                          key={z}
                          type="button"
                          onClick={() => setSelectedZone(z)}
                          className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                            selectedZone === z
                              ? "border-primary bg-primary/15 text-foreground"
                              : "border-border bg-surface-elevated text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {z}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-border bg-background p-5">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Twoje zgłoszenie
                    </div>
                    <p className="mt-2 text-sm font-semibold text-foreground">{waMessage}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Szacowany dojazd z bazy Cychry (DK31): <strong>20–25 min</strong>. Płatność:
                      gotówka (PLN / EUR), karta, BLIK, faktura VAT.
                    </p>
                  </div>
                  <div className="mt-5 flex flex-col gap-2.5">
                    <a
                      href={TEL}
                      data-cta="wulk_kostrzyn_widget_call"
                      className="flex items-center justify-center gap-2 rounded-md bg-[var(--gradient-red)] px-4 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-red)]"
                    >
                      <Phone className="h-4 w-4" />
                      Zadzwoń od razu: {PHONE}
                    </a>
                    <a
                      href={buildWhatsAppHref(undefined, waMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cta="wulk_kostrzyn_widget_wa"
                      className="flex items-center justify-center gap-2 rounded-md border border-emerald-500/45 bg-emerald-600/15 px-4 py-2.5 text-xs font-bold text-emerald-400 hover:bg-emerald-600/25"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Wyślij to zgłoszenie na WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Deep Hyper-Local Kostrzyn Content */}
        <section className="border-b border-border/60 py-16 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-8 lg:grid-cols-[1.25fr_1fr]">
            <div className="space-y-5">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Serwis opon Kostrzyn nad Odrą · 24 godziny na dobę
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                Dlaczego mobilna wulkanizacja w Kostrzynie bije czekanie na warsztat?
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                Większość stacjonarnych wulkanizacji w Kostrzynie nad Odrą pracuje tylko od poniedziałku
                do piątku do godziny 17:00 i w soboty do południa. Tymczasem przebita opona na
                skrzyżowaniu DK22 z DK31, na moście granicznym w kierunku Küstrin-Kietz, w drodze na
                zmianę do zakładów w strefie KSSSE albo podczas powrotu z Niemiec zdarza się najczęściej
                wtedy, gdy bramy warsztatów są zamknięte.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                CarBoss Tomaszewski działa całodobowo — 7 dni w tygodniu. Z naszej bazy przy ul.
                Słonecznej 3A w Cychrach jedziemy prosto drogą krajową DK31 (zaledwie 23 km), dzięki
                czemu w 20–25 minut docieramy w każde miejsce Kostrzyna nad Odrą: na Nowe Miasto,
                Osiedle Leśne, Drzewice, Szumiłowo, Warniki, parkingi przy marketach, strefę
                ekonomiczną KSSSE (ul. Północna, Przemysłowa, Fabryczna, Włoska) oraz na drogę DW132
                przez Dąbroszyn. Naprawiamy oponę na miejscu — unikasz kosztu lawety i wracasz na
                drogę w pół godziny.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                Dla mieszkańców Kostrzyna nad Odrą i okolic prowadzimy także{" "}
                <strong className="text-foreground">stacjonarną wulkanizację i wymianę opon</strong>{" "}
                w naszym warsztacie w Cychrach (ok. 20 minut jazdy trasą DK31) — sezonowa wymiana
                kompletu 4 opon z wyważaniem zaczyna się od 120 zł, z pełną obsługą felg aluminiowych
                i czujników TPMS, bez wielodniowych kolejek.
              </p>

              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                {[
                  "Naprawa przebitych opon (gwóźdź, wkręt, uszkodzony zawór) na miejscu",
                  "Odkręcanie zapieczonych śrub i uszkodzonych śrub zabezpieczających",
                  "Obsługa opon osobowych, SUV, Run-Flat, XL oraz czujników TPMS",
                  "Mobilna wulkanizacja busów (opony C) i ciężarówek TIR w KSSSE",
                  "Interwencje za granicą: Küstrin-Kietz, Manschnow, Seelow (B1)",
                  "Własna laweta na miejscu, jeśli opona lub felga wymaga warsztatu",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-lg border border-border bg-surface p-4 text-sm font-medium"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Coverage Card */}
            <div className="space-y-6">
              <div className="rounded-xl border border-border bg-surface p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <MapPin className="h-4 w-4" />
                  Dzielnice Kostrzyna i drogi dojazdowe
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  Dojeżdżamy do każdego punktu miasta Kostrzyn nad Odrą (kod 66-470) oraz wzdłuż
                  głównych tras wylotowych:
                </p>
                <ul className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                  {[
                    "Strefa przemysłowa KSSSE (Północna, Przemysłowa, Fabryczna, Włoska)",
                    "Centrum, Nowe Miasto, Stare Miasto / Twierdza Kostrzyn",
                    "Drzewice, Szumiłowo, Osiedle Leśne, Osiedle Warniki",
                    "DK22 (most graniczny Küstrin-Kietz – Słońsk – Gorzów)",
                    "DK31 (Sarbinowo – Cychry – Kostrzyn – Górzyca – Słubice)",
                    "DW132 (Dąbroszyn – Mościce – Witnica)",
                  ].map((line) => (
                    <li key={line} className="flex items-center gap-2">
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-surface p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <Wrench className="h-4 w-4" />
                  Potrzebujesz także lawety albo mechanika w Kostrzynie?
                </div>
                <p className="mt-2.5 text-sm text-muted-foreground">
                  Jako pełna pomoc drogowa możemy od razu odholować auto po pęknięciu felgi, awarii
                  zawieszenia lub kolizji — także bezgotówkowo z OC sprawcy.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    to="/pomoc-drogowa-kostrzyn-nad-odra"
                    className="flex items-center justify-between rounded-md border border-primary/40 bg-surface-elevated px-4 py-3 text-sm font-semibold hover:border-primary hover:text-primary"
                  >
                    <span>Pomoc drogowa Kostrzyn nad Odrą 24/7</span>
                    <ArrowRight className="h-4 w-4 text-primary" />
                  </Link>
                  <Link
                    to="/serwis-mobilny-tir"
                    className="flex items-center justify-between rounded-md border border-border bg-surface-elevated px-4 py-3 text-sm font-semibold hover:border-primary hover:text-primary"
                  >
                    <span>Serwis mobilny TIR (KSSSE / A2 / S3)</span>
                    <ArrowRight className="h-4 w-4 text-primary" />
                  </Link>
                  <Link
                    to="/warsztat-mechaniczny-cychry"
                    className="flex items-center justify-between rounded-md border border-border bg-surface-elevated px-4 py-3 text-sm font-semibold hover:border-primary hover:text-primary"
                  >
                    <span>Warsztat i wulkanizacja stacjonarna (Cychry)</span>
                    <ArrowRight className="h-4 w-4 text-primary" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Transparent Pricing for Kostrzyn */}
        <section className="border-b border-border/60 bg-surface/20 py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Cennik 2026 — Kostrzyn nad Odrą
                </div>
                <h2 className="font-display text-3xl font-bold md:text-4xl">
                  Ile kosztuje wulkanizacja w Kostrzynie nad Odrą?
                </h2>
              </div>
              <Link
                to="/cennik"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                Zobacz pełny cennik i kalkulator lawety <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="overflow-hidden rounded-xl border border-border bg-surface">
              <div className="divide-y divide-border">
                {KOSTRZYN_TIERS.map((tier) => (
                  <div
                    key={tier.name}
                    className="grid gap-2 p-5 md:grid-cols-[1.8fr_0.8fr] md:items-center md:px-6"
                  >
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">
                        {tier.name}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">{tier.desc}</p>
                    </div>
                    <div className="flex items-baseline justify-between md:flex-col md:items-end">
                      <span className="font-display text-2xl font-bold text-primary">
                        {tier.price}
                      </span>
                      <span className="text-xs text-muted-foreground">{tier.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4 Steps */}
        <section className="border-b border-border/60 py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <h2 className="text-center font-display text-3xl font-bold md:text-4xl">
              Jak działa nasza wulkanizacja mobilna w Kostrzynie?
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {KOSTRZYN_STEPS.map((st, idx) => (
                <div
                  key={st.name}
                  className="rounded-xl border border-border bg-surface p-6 text-center"
                >
                  <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full border-2 border-primary font-display text-lg font-bold text-primary">
                    0{idx + 1}
                  </div>
                  <h3 className="font-display text-lg font-bold">{st.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{st.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Crawlable FAQ */}
        <CrawlableFaq
          items={KOSTRZYN_FAQS}
          eyebrow="FAQ — Wulkanizacja Kostrzyn nad Odrą"
          title="Najczęstsze pytania"
          titleMuted="o wymianę i naprawę opon w Kostrzynie"
        />

        {/* Bottom Base & Cross-links */}
        <section className="border-t border-border/60 bg-surface/40 py-14">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 md:flex-row md:items-center md:px-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
                <Navigation className="h-4 w-4" />
                Wyjazd bezpośrednio z bazy przy DK31 ({ADDRESS.full})
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
                Przebita opona w Kostrzynie nad Odrą? Działamy 24/7.
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Zobacz też nasz poradnik:{" "}
                <Link
                  to="/poradnik/$slug"
                  params={{ slug: "wulkanizacja-kostrzyn-nad-odra-kiedy-mobilna-kiedy-warsztat" }}
                  className="font-semibold text-primary hover:underline"
                >
                  Wulkanizacja w Kostrzynie nad Odrą — kiedy mobilna, a kiedy warsztat?
                </Link>{" "}
                ·{" "}
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Mapa bazy Google Maps
                </a>
              </p>
            </div>
            <a
              href={TEL}
              data-cta="wulk_kostrzyn_bottom_call"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[var(--gradient-red)] px-6 py-4 font-display text-base font-bold text-primary-foreground shadow-[var(--shadow-red)]"
            >
              <Phone className="h-5 w-5" />
              ZADZWOŃ 24/7: {PHONE}
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
