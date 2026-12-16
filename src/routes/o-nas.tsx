import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import {
  ADDRESS,
  BRAND_NAME,
  FOUNDER_NAME,
  LEGAL_NAME,
  MAPS_URL,
  PHONE,
  TEL,
} from "@/lib/site-data";
import {
  breadcrumbNode,
  buildPageHead,
  businessEntityNode,
  founderNode,
  imageGalleryNode,
  webPageNode,
  websiteNode,
} from "@/lib/seo-schema";
import { FleetGallery } from "@/components/FleetGallery";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const Route = createFileRoute("/o-nas")({
  head: () =>
    buildPageHead({
      path: "/o-nas",
      title: "O nas — CarBoss Natan Tomaszewski | Flota Lawet i Baza Cychry",
      description:
        "Poznaj CarBoss Natan Tomaszewski: własna flota lawet 24/7, mobilna wulkanizacja (osobowe i TIR) oraz stacjonarny warsztat samochodowy przy ul. Słonecznej 3A w Cychrach.",
      graph: [
        businessEntityNode(),
        founderNode(),
        websiteNode(),
        webPageNode({
          path: "/o-nas",
          type: "AboutPage",
          name: "O firmie CarBoss Natan Tomaszewski — Cychry",
          description:
            "Własna flota lawet, zaplecze wulkanizacyjne i warsztat mechaniczny CarBoss przy ul. Słonecznej 3A w Cychrach.",
        }),
        imageGalleryNode(),
        breadcrumbNode([
          { name: "Strona główna", path: "/" },
          { name: "O nas", path: "/o-nas" },
        ]),
      ],
    }),
  component: ONasPage,
});

function ONasPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader ctaSource="onas" />

      <main>
        <section className="relative overflow-hidden border-b border-border/60 py-14 md:py-24">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="relative mx-auto max-w-7xl px-4 md:px-8">
            <nav aria-label="Ścieżka nawigacji" className="mb-5 text-xs text-muted-foreground">
              <Link to="/" className="hover:text-primary">
                Strona główna
              </Link>
              <span className="mx-2">/</span>
              <span className="text-foreground">O nas</span>
            </nav>

            <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {LEGAL_NAME} · Baza: {ADDRESS.full}
            </div>
            <h1 className="max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">
              Własna flota, prawdziwy warsztat i <span className="text-gradient-red">zero pośredników</span>
            </h1>
            <p
              data-speakable="true"
              className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              {BRAND_NAME} (prowadzony przez {FOUNDER_NAME}) to lokalna, sprawdzona firma pomocy
              drogowej, mobilnej wulkanizacji i mechaniki pojazdowej z siedzibą przy ul. Słonecznej
              3A w Cychrach (gm. Dębno, woj. zachodniopomorskie). Nie jesteśmy infolinią
              pośredniczącą — kiedy dzwonisz pod 789 225 792, rozmawiasz bezpośrednio z zespołem,
              który za chwilę wyjeżdża do Ciebie lawetą lub wozem serwisowym.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Truck,
                  title: "Własna flota lawet",
                  desc: "Obsługa osobówek, SUV-ów, busów dostawczych, maszyn budowlanych, łodzi i zestawów 2-autowych.",
                },
                {
                  icon: Wrench,
                  title: "Warsztat na miejscu",
                  desc: "Po holowaniu możemy od razu zdiagnozować i naprawić auto na podnośniku w Cychrach.",
                },
                {
                  icon: Clock,
                  title: "Dyżur 24/7 / 365",
                  desc: "Wyjeżdżamy w nocy, w niedziele i w święta — na lokalne drogi oraz S3, A2 i A12.",
                },
                {
                  icon: ShieldCheck,
                  title: "Uczciwe zasady",
                  desc: "Cena zawsze przed wyjazdem, faktura VAT, płatność PLN/EUR/BLIK oraz bezgotówkowo z OC sprawcy.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-surface p-6"
                >
                  <item.icon className="h-7 w-7 text-primary" />
                  <h2 className="mt-4 font-display text-xl font-bold">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why direct local company matters */}
        <section className="border-b border-border/60 bg-surface/25 py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-8 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-bold md:text-4xl">
                Dlaczego bezpośredni kontakt z lokalną bazą ma znaczenie?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                W internecie działa wiele ogólnopolskich central telefonicznych, które nie mają
                ani jednej własnej lawety. Po przyjęciu zgłoszenia szukają podwykonawcy i doliczają
                wysoką marżę. W CarBoss wyjeżdżamy prosto z bazy przy ul. Słonecznej 3A w Cychrach
                — w samym sercu trójkąta Dębno – Kostrzyn nad Odrą – Myślibórz – Gorzów Wielkopolski.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {[
                  "Błyskawiczny dojazd: 5–15 min w rejonie Cychr i Dębna, 20–35 min na S3, w Kostrzynie i Gorzowie.",
                  "Jeden wykonawca od A do Z: laweta + mobilna wulkanizacja + stacjonarny warsztat mechaniczny.",
                  "Doświadczenie transgraniczne: stała obsługa A12, A10, Küstrin-Kietz, Frankfurtu nad Odrą i Świecka.",
                  "Prawdziwe zdjęcia floty i realizacji — dokładnie taki sprzęt przyjedzie do Ciebie.",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-surface p-8">
              <h3 className="font-display text-2xl font-bold">Dane rejestrowe i lokalizacja bazy</h3>
              <dl className="mt-6 space-y-4 text-sm">
                <div className="border-b border-border/70 pb-3">
                  <dt className="text-xs uppercase tracking-wider text-muted-foreground">Firma</dt>
                  <dd className="mt-1 font-semibold text-foreground">{LEGAL_NAME}</dd>
                </div>
                <div className="border-b border-border/70 pb-3">
                  <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                    Adres bazy i warsztatu
                  </dt>
                  <dd className="mt-1 font-semibold text-foreground">
                    {ADDRESS.full}, gm. {ADDRESS.municipality}, pow. {ADDRESS.county}, woj.{" "}
                    {ADDRESS.region}
                  </dd>
                </div>
                <div className="border-b border-border/70 pb-3">
                  <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                    Telefon alarmowy 24/7
                  </dt>
                  <dd className="mt-1">
                    <a href={TEL} className="font-display text-xl font-bold text-primary">
                      +48 {PHONE}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                    Nawigacja GPS
                  </dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs text-muted-foreground">
                      {ADDRESS.lat}, {ADDRESS.lng}
                    </span>
                    <a
                      href={MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      Otwórz w Google Maps
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={TEL}
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--gradient-red)] px-5 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-red)]"
                >
                  <Phone className="h-4 w-4" />
                  Zadzwoń: {PHONE}
                </a>
                <Link
                  to="/kontakt"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-elevated px-4 py-3 text-sm font-semibold hover:border-primary"
                >
                  Pełny kontakt i mapa <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <FleetGallery />
      </main>

      <SiteFooter />
    </div>
  );
}
