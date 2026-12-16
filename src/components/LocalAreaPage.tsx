import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  PhoneCall,
  Route as RouteIcon,
  ShieldCheck,
} from "lucide-react";
import { LOCAL_AREAS, PHONE, TEL, areaBySlug } from "@/lib/local-seo";
import { ADDRESS, MAPS_URL } from "@/lib/site-data";
import { SERVICE_PILLARS } from "@/lib/services-seo";
import { buildWhatsAppHref } from "@/lib/tracking";
import { openCallbackModal } from "@/components/EmergencyLeadTools";
import { CrawlableFaq, SiteFooter, SiteHeader } from "@/components/SiteChrome";

export function LocalAreaPage({ slug }: { slug: string }) {
  const area = areaBySlug(slug);
  const related = area.relatedSlugs
    .map((s) => LOCAL_AREAS.find((a) => a.slug === s))
    .filter((a): a is (typeof LOCAL_AREAS)[number] => Boolean(a));
  const otherAreas = LOCAL_AREAS.filter(
    (a) => a.slug !== slug && !area.relatedSlugs.includes(a.slug),
  ).slice(0, 6);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader ctaSource={`local_${slug}`} />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border/60">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-24">
            <nav
              aria-label="Ścieżka nawigacji"
              className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
            >
              <Link to="/" className="hover:text-primary">
                Strona główna
              </Link>
              <span>/</span>
              <Link to="/obszar-dzialania" className="hover:text-primary">
                Obszar działania
              </Link>
              <span>/</span>
              <span className="text-foreground">Pomoc drogowa {area.city}</span>
            </nav>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Dostępni 24/7 · Dojazd {area.etaMinutes} · {area.voivodeship}
            </div>

            <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-tight md:text-6xl">
              {area.heading}
            </h1>
            <p
              data-speakable="true"
              className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              {area.intro}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={TEL}
                data-cta={`local_hero_call_${slug}`}
                className="pulse-red inline-flex items-center justify-center gap-3 rounded-md bg-[var(--gradient-red)] px-6 py-4 text-base font-bold tracking-wide text-primary-foreground shadow-[var(--shadow-red-lg)] transition-transform hover:scale-[1.02]"
              >
                <Phone className="h-5 w-5" />
                ZADZWOŃ 24/7: {PHONE}
              </a>
              <a
                href={buildWhatsAppHref(undefined, `Pomoc drogowa ${area.city}`)}
                target="_blank"
                rel="noopener noreferrer"
                data-cta={`local_hero_wa_${slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-emerald-500/50 bg-emerald-600/15 px-5 py-4 text-base font-bold text-emerald-400 transition-colors hover:bg-emerald-600/25"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp + pinezka GPS
              </a>
              <button
                type="button"
                onClick={openCallbackModal}
                className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-border bg-surface/50 px-5 py-4 text-base font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <PhoneCall className="h-5 w-5 text-primary" />
                Oddzwonimy w 2 min
              </button>
            </div>

            {/* Key stats strip */}
            <div className="mt-10 grid gap-4 border-t border-border/70 pt-6 sm:grid-cols-3">
              <div className="rounded-lg border border-border bg-surface/70 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <Navigation className="h-4 w-4" />
                  Szacowany czas dojazdu
                </div>
                <div className="mt-1 font-display text-2xl font-bold">{area.etaMinutes}</div>
                <div className="text-xs text-muted-foreground">{area.distance}</div>
              </div>
              <div className="rounded-lg border border-border bg-surface/70 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <Clock className="h-4 w-4" />
                  Dyspozycyjność
                </div>
                <div className="mt-1 font-display text-2xl font-bold">24/7 / 365</div>
                <div className="text-xs text-muted-foreground">
                  Noce, weekendy i święta — własna flota
                </div>
              </div>
              <div className="rounded-lg border border-border bg-surface/70 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <ShieldCheck className="h-4 w-4" />
                  Rozliczenie
                </div>
                <div className="mt-1 font-display text-2xl font-bold">OC / VAT / BLIK</div>
                <div className="text-xs text-muted-foreground">
                  Bezgotówkowo z OC sprawcy, karta, PLN/EUR
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Local Context + Capabilities */}
        <section className="border-b border-border/60 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr]">
              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Obsługa lokalna — {area.city}
                </div>
                <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                  Zakres pomocy drogowej {area.cityIn}
                </h2>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
                  {area.localContext.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {area.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 rounded-lg border border-border bg-surface p-4 text-sm font-medium"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Routes, Junctions & Nearby Villages */}
              <div className="space-y-6">
                <div className="rounded-xl border border-border bg-surface p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                    <RouteIcon className="h-4 w-4" />
                    Kluczowe węzły, MOP-y i trasy
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{area.routes}</p>
                  <ul className="mt-4 space-y-2 border-t border-border pt-4">
                    {area.junctions.map((j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-foreground">
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-primary" />
                        <span>{j}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-border bg-surface p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                    <MapPin className="h-4 w-4" />
                    Obsługiwane pobliskie miejscowości
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {area.nearbyVillages.map((v) => (
                      <span
                        key={v}
                        className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 text-xs font-medium text-foreground"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Typical local breakdown scenarios */}
            <div className="mt-16">
              <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
                Najczęstsze interwencje {area.cityIn}
              </h2>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {area.scenarios.map((sc) => (
                  <article
                    key={sc.title}
                    className="rounded-lg border border-border bg-surface p-6 transition-colors hover:border-primary/50"
                  >
                    <h3 className="font-display text-lg font-bold text-foreground">{sc.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {sc.desc}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Cross-link to dedicated service pillars */}
        <section className="border-b border-border/60 bg-surface/30 py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Dedykowane usługi
                </div>
                <h2 className="font-display text-2xl font-bold md:text-3xl">
                  Sprawdź konkretne usługi dostępne {area.cityIn}
                </h2>
              </div>
              <Link
                to="/cennik"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                Zobacz cennik i kalkulator lawety
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICE_PILLARS.map((s) => (
                <Link
                  key={s.slug}
                  to={`/${s.slug}` as string}
                  className="group flex flex-col justify-between rounded-lg border border-border bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-primary/60"
                >
                  <div>
                    <div className="font-display text-base font-bold text-foreground group-hover:text-primary">
                      {s.shortName}
                    </div>
                    <p className="mt-1.5 text-xs text-muted-foreground">{s.priceHint}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    Szczegóły <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Location-specific Crawlable FAQ */}
        <CrawlableFaq
          items={area.faqs}
          eyebrow={`FAQ — ${area.city}`}
          title={`Pytania o pomoc drogową`}
          titleMuted={area.cityIn}
        />

        {/* Contact Base + Related Nearby Cities */}
        <section className="border-t border-border/60 bg-surface/40 py-16 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 md:px-8 lg:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface p-8">
              <h2 className="font-display text-2xl font-bold tracking-tight">
                Baza CarBoss Tomaszewski — wyjazd do {area.cityGen}
              </h2>
              <a
                href={TEL}
                data-cta={`local_bottom_call_${slug}`}
                className="group mt-6 flex items-start gap-4 rounded-md border border-primary/50 bg-surface-elevated p-5 transition-colors hover:border-primary"
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[var(--gradient-red)] shadow-[var(--shadow-red)]">
                  <Phone className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-primary">
                    Telefon alarmowy — 24/7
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
                    Baza lawet i warsztat stacjonarny
                  </div>
                  <div className="text-base font-semibold">{ADDRESS.full}</div>
                  <div className="text-sm text-muted-foreground">
                    woj. {ADDRESS.region} ·{" "}
                    <a
                      href={MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      Otwórz w Google Maps
                    </a>
                  </div>
                </div>
              </div>
              {area.slug === "pomoc-drogowa-kostrzyn-nad-odra" && (
                <div className="mt-6 rounded-lg border border-primary/40 bg-primary/10 p-4 text-sm">
                  Szukasz samej naprawy lub wymiany opon? Zobacz dedykowaną stronę:{" "}
                  <Link
                    to="/wulkanizacja-kostrzyn-nad-odra"
                    className="font-bold text-primary hover:underline"
                  >
                    Wulkanizacja Kostrzyn nad Odrą 24/7 (Mobilna, KSSSE, TIR, cennik) →
                  </Link>
                </div>
              )}
              {area.slug === "pomoc-drogowa-niemcy-a12-a10" && (
                <div className="mt-6 rounded-lg border border-border bg-surface-elevated p-4 text-sm">
                  🇩🇪 Sie sprechen Deutsch?{" "}
                  <Link
                    to="/de/pannenhilfe-kuestrin-frankfurt-oder-a12-s3"
                    hrefLang="de"
                    className="font-semibold text-primary hover:underline"
                  >
                    Hier geht es zu unserer deutschen Seite (Pannenhilfe A12 / Küstrin / S3) →
                  </Link>
                </div>
              )}
            </div>

            <div className="rounded-xl border border-border bg-surface p-8">
              <h2 className="font-display text-2xl font-bold tracking-tight">
                Pobliskie lokalizacje i trasy
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {related.map((o) => (
                  <li key={o.slug}>
                    <Link
                      to={`/${o.slug}` as string}
                      className="flex items-center justify-between gap-3 rounded-md border border-primary/30 bg-surface-elevated px-4 py-3.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                    >
                      <span>{o.city}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-primary" />
                    </Link>
                  </li>
                ))}
                {otherAreas.map((o) => (
                  <li key={o.slug}>
                    <Link
                      to={`/${o.slug}` as string}
                      className="flex items-center justify-between gap-3 rounded-md border border-border bg-surface-elevated/60 px-4 py-3 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                    >
                      <span>Pomoc drogowa {o.city}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <Link
                  to="/obszar-dzialania"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  Zobacz pełną mapę 16 obszarów działania <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
