import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { PHONE, PRICE_LIST, SITE, TEL } from "@/lib/site-data";
import { LOCAL_AREAS } from "@/lib/local-seo";
import {
  breadcrumbNode,
  buildPageHead,
  businessEntityNode,
  faqNode,
  founderNode,
  webPageNode,
  websiteNode,
} from "@/lib/seo-schema";
import { buildWhatsAppHref } from "@/lib/tracking";
import { CrawlableFaq, SiteFooter, SiteHeader } from "@/components/SiteChrome";

const CENNIK_FAQS = [
  {
    q: "Czy cena ustalona przez telefon przed wyjazdem lawety jest wiążąca?",
    a: "Tak — zawsze podajemy jasną wycenę przed wyjazdem kierowcy, na podstawie typu pojazdu, lokalizacji i dystansu holowania. Zero ukrytych dopłat za sam fakt wezwania lawety.",
  },
  {
    q: "Kiedy holowanie jest dla mnie całkowicie darmowe (0 zł)?",
    a: "Gdy uczestniczyłeś w kolizji lub wypadku drogowym z winy innego kierowcy. Wtedy cały koszt holowania pokrywany jest bezgotówkowo z polisy OC sprawcy.",
  },
  {
    q: "Czy wystawiacie fakturę VAT i przyjmujecie płatność kartą lub BLIK?",
    a: "Tak — akceptujemy gotówkę (PLN i EUR), kartę płatniczą, BLIK, przelew oraz wystawiamy faktury VAT dla firm i do zwrotu z assistance / ADAC.",
  },
  {
    q: "Czy w nocy i w niedziele obowiązuje inna stawka?",
    a: "W godzinach nocnych (22:00–06:00) oraz w niedziele i święta ceny mogą być wyższe o ok. 20–30%. Zawsze informujemy o ostatecznej kwocie przed wyruszeniem lawety.",
  },
];

export const Route = createFileRoute("/cennik")({
  head: () =>
    buildPageHead({
      path: "/cennik",
      title: "Cennik Pomocy Drogowej, Lawety i Wulkanizacji 2026 | CarBoss",
      description:
        "Przejrzysty cennik 2026: holowanie od 200 zł (od 3 zł/km), mobilna wulkanizacja od 150 zł, odpalanie od 120 zł, wyciąganie z rowu od 250 zł, OC sprawcy 0 zł + kalkulator.",
      graph: [
        businessEntityNode(),
        founderNode(),
        websiteNode(),
        webPageNode({
          path: "/cennik",
          name: "Cennik Pomocy Drogowej, Lawety i Mobilnej Wulkanizacji 2026 — CarBoss",
          description:
            "Transparentne ceny holowania, mobilnej wulkanizacji, wyciągania z rowu, awaryjnego odpalania i warsztatu CarBoss Tomaszewski.",
        }),
        breadcrumbNode([
          { name: "Strona główna", path: "/" },
          { name: "Cennik 2026", path: "/cennik" },
        ]),
        faqNode(CENNIK_FAQS, "/cennik"),
      ],
    }),
  component: CennikPage,
});

const VEHICLE_RATES = {
  osobowe: { label: "Auto osobowe / SUV", base: 180, perKm: 3.5 },
  bus: { label: "Bus / Dostawczy (do 3,5 t)", base: 260, perKm: 4.5 },
  maszyna: { label: "Maszyna budowlana / Łódź / 2 auta", base: 350, perKm: 5.5 },
} as const;

type VehicleKey = keyof typeof VEHICLE_RATES;
type PriceCat = "all" | "laweta" | "wulkanizacja" | "drogowa" | "warsztat";

function CennikPage() {
  const [vehicle, setVehicle] = useState<VehicleKey>("osobowe");
  const [areaSlug, setAreaSlug] = useState<string>(LOCAL_AREAS[0].slug);
  const [towKm, setTowKm] = useState<number>(20);
  const [isNight, setIsNight] = useState<boolean>(false);
  const [isOcSprawcy, setIsOcSprawcy] = useState<boolean>(false);
  const [catFilter, setCatFilter] = useState<PriceCat>("all");

  const selectedArea =
    LOCAL_AREAS.find((a) => a.slug === areaSlug) ?? LOCAL_AREAS[0];
  const vSpec = VEHICLE_RATES[vehicle];
  const approachCost = Math.round(selectedArea.distanceKm * (vSpec.perKm * 0.65));
  const rawMin = Math.round((vSpec.base + approachCost + towKm * vSpec.perKm) * (isNight ? 1.2 : 1));
  const estLow = Math.max(200, Math.round(rawMin / 10) * 10);
  const estHigh = Math.round((estLow * 1.18) / 10) * 10;

  const waEstimateSummary = isOcSprawcy
    ? `Holowanie z OC sprawcy — ${vSpec.label}, miejsce: ${selectedArea.city}, dystans ok. ${towKm} km`
    : `Wycena lawety: ${vSpec.label}, miejsce: ${selectedArea.city}, holowanie ok. ${towKm} km${isNight ? " (noc/święto)" : ""} (kalkulator: ${estLow}–${estHigh} zł)`;

  const filteredPrices =
    catFilter === "all"
      ? PRICE_LIST
      : PRICE_LIST.filter((p) => p.category === catFilter);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader ctaSource="cennik" />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border/60 py-14 md:py-20">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="relative mx-auto max-w-7xl px-4 md:px-8">
            <nav aria-label="Ścieżka nawigacji" className="mb-5 text-xs text-muted-foreground">
              <Link to="/" className="hover:text-primary">
                Strona główna
              </Link>
              <span className="mx-2">/</span>
              <span className="text-foreground">Cennik 2026</span>
            </nav>

            <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Uczciwe stawki bez pośredników · Cennik 2026
            </div>
            <h1 className="max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">
              Przejrzysty <span className="text-gradient-red">Cennik Pomocy Drogowej</span> i
              Wulkanizacji
            </h1>
            <p
              data-speakable="true"
              className="mt-5 max-w-3xl text-base text-muted-foreground md:text-lg"
            >
              W CarBoss zawsze znasz cenę jeszcze przed wyjazdem lawety. Poniżej sprawdzisz realne
              stawki za holowanie, mobilną wulkanizację, odpalanie i warsztat oraz szybko oszacujesz
              koszt i czas dojazdu w naszym kalkulatorze.
            </p>
          </div>
        </section>

        {/* Interactive Cost & ETA Estimator */}
        <section className="border-b border-border/60 bg-surface/30 py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="rounded-2xl border border-primary/35 bg-surface p-6 shadow-xl md:p-10">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                <Calculator className="h-4 w-4" />
                Kalkulator szacunkowy 2026
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold md:text-4xl">
                Oszacuj koszt lawety i czas dojazdu w 10 sekund
              </h2>

              <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
                <div className="space-y-6">
                  {/* Vehicle type */}
                  <div>
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      1. Rodzaj pojazdu / ładunku
                    </div>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {(Object.keys(VEHICLE_RATES) as VehicleKey[]).map((k) => (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setVehicle(k)}
                          className={`rounded-lg border px-3.5 py-3 text-left text-xs font-semibold transition-colors ${
                            vehicle === k
                              ? "border-primary bg-primary/15 text-foreground"
                              : "border-border bg-surface-elevated text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {VEHICLE_RATES[k].label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <label
                      htmlFor="calc-area"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      2. Gdzie doszło do awarii? (wyjazd z bazy w Cychrach)
                    </label>
                    <select
                      id="calc-area"
                      value={areaSlug}
                      onChange={(e) => setAreaSlug(e.target.value)}
                      className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground focus:border-primary focus:outline-none"
                    >
                      {LOCAL_AREAS.map((a) => (
                        <option key={a.slug} value={a.slug}>
                          {a.city} ({a.distanceKm} km od Cychr · dojazd {a.etaMinutes})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Tow distance slider */}
                  <div>
                    <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      <label htmlFor="calc-km">3. Dystans holowania z miejsca awarii</label>
                      <span className="font-display text-base font-bold text-primary">
                        {towKm} km
                      </span>
                    </div>
                    <input
                      id="calc-km"
                      type="range"
                      min={5}
                      max={200}
                      step={5}
                      value={towKm}
                      onChange={(e) => setTowKm(Number(e.target.value))}
                      className="h-2 w-full cursor-pointer accent-primary"
                    />
                    <div className="mt-1 flex justify-between text-[11px] text-muted-foreground">
                      <span>5 km (lokalnie)</span>
                      <span>50 km</span>
                      <span>100 km</span>
                      <span>200 km</span>
                    </div>
                  </div>

                  {/* Modifiers */}
                  <div className="flex flex-wrap gap-4 pt-1">
                    <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium">
                      <input
                        type="checkbox"
                        checked={isNight}
                        onChange={(e) => setIsNight(e.target.checked)}
                        className="h-4 w-4 accent-primary"
                      />
                      <span>Godziny nocne (22:00–06:00) lub święto</span>
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-emerald-400">
                      <input
                        type="checkbox"
                        checked={isOcSprawcy}
                        onChange={(e) => setIsOcSprawcy(e.target.checked)}
                        className="h-4 w-4 accent-emerald-500"
                      />
                      <span>Kolizja nie z mojej winy (OC sprawcy)</span>
                    </label>
                  </div>
                </div>

                {/* Result card */}
                <div className="flex flex-col justify-between rounded-xl border border-border bg-background p-6">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Szacunkowa wycena
                    </div>
                    {isOcSprawcy ? (
                      <div className="mt-2">
                        <div className="font-display text-4xl font-bold text-emerald-400">
                          0 zł dla Ciebie
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">
                          Rozliczenie bezgotówkowe bezpośrednio z polisy OC sprawcy kolizji.
                        </p>
                      </div>
                    ) : (
                      <div className="mt-2">
                        <div className="font-display text-4xl font-bold text-foreground">
                          {estLow} – {estHigh} zł
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Orientacyjny przedział (dojazd z Cychr + załadunek + {towKm} km przewozu).
                          Ostateczną cenę potwierdzamy telefonicznie przed wyjazdem.
                        </p>
                      </div>
                    )}

                    <div className="mt-5 space-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-primary" />
                          Szacowany czas dojazdu:
                        </span>
                        <strong className="text-foreground">{selectedArea.etaMinutes}</strong>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5">
                          <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                          Faktura VAT / Karta / BLIK:
                        </span>
                        <strong className="text-foreground">Tak (PLN &amp; EUR)</strong>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2.5">
                    <a
                      href={TEL}
                      data-cta="cennik_calc_call"
                      className="flex w-full items-center justify-center gap-2 rounded-md bg-[var(--gradient-red)] px-5 py-3.5 font-display text-base font-bold text-primary-foreground shadow-[var(--shadow-red)] transition-transform hover:scale-[1.01]"
                    >
                      <Phone className="h-4 w-4" />
                      Potwierdź cenę: {PHONE}
                    </a>
                    <a
                      href={buildWhatsAppHref(undefined, waEstimateSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cta="cennik_calc_whatsapp"
                      className="flex w-full items-center justify-center gap-2 rounded-md border border-emerald-500/45 bg-emerald-600/15 px-4 py-3 text-sm font-bold text-emerald-400 hover:bg-emerald-600/25"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Wyślij tę wycenę na WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full Price Table */}
        <section className="py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h2 className="font-display text-3xl font-bold md:text-4xl">
                  Tabela cen usług CarBoss (2026)
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Ceny orientacyjne brutto — zawsze podajemy konkretną kwotę przed realizacją.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ["all", "Wszystkie"],
                    ["laweta", "Laweta i Holowanie"],
                    ["wulkanizacja", "Mobilna Wulkanizacja"],
                    ["drogowa", "Pomoc na drodze"],
                    ["warsztat", "Warsztat Cychry"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCatFilter(key)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      catFilter === key
                        ? "border-primary bg-primary/15 text-primary"
                        : "border-border bg-surface text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-border bg-surface">
              <div className="divide-y divide-border">
                {filteredPrices.map((row) => (
                  <div
                    key={row.service}
                    className="grid gap-3 p-5 transition-colors hover:bg-surface-elevated/60 md:grid-cols-[1.8fr_0.9fr] md:items-center md:px-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg font-bold text-foreground">
                          {row.service}
                        </h3>
                        {row.ocCovered && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                            <CheckCircle2 className="h-3 w-3" />
                            Możliwe z OC sprawcy
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground md:text-sm">
                        {row.details}
                      </p>
                    </div>
                    <div className="flex items-baseline justify-between md:flex-col md:items-end">
                      <span className="font-display text-2xl font-bold text-primary">
                        {row.priceFrom}
                      </span>
                      <span className="text-xs text-muted-foreground">{row.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface p-6 text-sm">
              <p className="text-muted-foreground">
                Chcesz dowiedzieć się więcej o rozliczaniu bezgotówkowym po kolizji?
              </p>
              <Link
                to="/holowanie-z-oc-sprawcy"
                className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
              >
                Przeczytaj: Holowanie z OC sprawcy krok po kroku <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <CrawlableFaq
          items={CENNIK_FAQS}
          eyebrow="FAQ — Cennik i płatności"
          title="Pytania o ceny"
          titleMuted="i rozliczenia"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
