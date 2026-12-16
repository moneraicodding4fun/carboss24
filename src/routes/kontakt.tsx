import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Clock,
  MapPin,
  MessageCircle,
  MessageSquare,
  Navigation,
  Phone,
  PhoneCall,
} from "lucide-react";
import { ADDRESS, LEGAL_NAME, MAPS_URL, PHONE, TEL } from "@/lib/site-data";
import {
  breadcrumbNode,
  buildPageHead,
  businessEntityNode,
  founderNode,
  webPageNode,
  websiteNode,
} from "@/lib/seo-schema";
import { buildSmsHref, buildWhatsAppHref, requestDriverGps, trackCarbossLead } from "@/lib/tracking";
import { openCallbackModal } from "@/components/EmergencyLeadTools";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const Route = createFileRoute("/kontakt")({
  head: () =>
    buildPageHead({
      path: "/kontakt",
      title: "Kontakt 24/7 — Pomoc Drogowa CarBoss Cychry | Tel. 789 225 792",
      description:
        "Całodobowy kontakt z pomocą drogową CarBoss Tomaszewski: tel. +48 789 225 792, WhatsApp i SMS z pinezką GPS, oddzwonienie w 2 min. Baza i warsztat: ul. Słoneczna 3A, 74-404 Cychry.",
      graph: [
        businessEntityNode(),
        founderNode(),
        websiteNode(),
        webPageNode({
          path: "/kontakt",
          type: "ContactPage",
          name: "Kontakt 24/7 — CarBoss Tomaszewski (Cychry)",
          description:
            "Telefon alarmowy 24/7 (+48 789 225 792), WhatsApp + GPS, SMS + GPS oraz adres bazy i warsztatu przy ul. Słonecznej 3A w Cychrach.",
        }),
        breadcrumbNode([
          { name: "Strona główna", path: "/" },
          { name: "Kontakt 24/7", path: "/kontakt" },
        ]),
      ],
    }),
  component: KontaktPage,
});

function KontaktPage() {
  const [gpsBusy, setGpsBusy] = useState<"sms" | "wa" | null>(null);

  const handleGps = async (channel: "sms" | "wa") => {
    setGpsBusy(channel);
    const loc = await requestDriverGps(4500);
    setGpsBusy(null);
    if (channel === "wa") {
      trackCarbossLead({
        eventType: "whatsapp_click",
        ctaLabel: "kontakt_page_whatsapp_gps",
        gpsCoords: loc?.coordsText,
        gpsMapsUrl: loc?.mapsUrl,
      });
      window.open(buildWhatsAppHref(loc?.mapsUrl), "_blank", "noopener,noreferrer");
    } else {
      trackCarbossLead({
        eventType: "sms_gps",
        ctaLabel: "kontakt_page_sms_gps",
        gpsCoords: loc?.coordsText,
        gpsMapsUrl: loc?.mapsUrl,
      });
      window.location.href = buildSmsHref(loc?.mapsUrl);
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader ctaSource="kontakt" />

      <main>
        <section className="relative overflow-hidden border-b border-border/60 py-14 md:py-20">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="relative mx-auto max-w-7xl px-4 md:px-8">
            <nav aria-label="Ścieżka nawigacji" className="mb-5 text-xs text-muted-foreground">
              <Link to="/" className="hover:text-primary">
                Strona główna
              </Link>
              <span className="mx-2">/</span>
              <span className="text-foreground">Kontakt 24/7</span>
            </nav>

            <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Alarmowy telefon 24/7 · Odbieramy całą dobę
            </div>
            <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight md:text-6xl">
              Kontakt z <span className="text-gradient-red">CarBoss Tomaszewski</span>
            </h1>
            <p
              data-speakable="true"
              className="mt-4 max-w-2xl text-base text-muted-foreground md:text-lg"
            >
              Pilna awaria na trasie, przebita opona albo wizyta w warsztacie? Wybierz najwygodniejszy
              sposób kontaktu — odbieramy telefon 24 godziny na dobę i przyjmujemy pinezki GPS przez
              WhatsApp oraz SMS.
            </p>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 md:px-8 lg:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface p-6 md:p-10">
              <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {LEGAL_NAME}
              </div>
              <h2 className="mt-1 font-display text-3xl font-bold">Szybkie zgłoszenie 24/7</h2>

              <div className="mt-6 space-y-4">
                <a
                  href={TEL}
                  data-cta="kontakt_page_call"
                  className="pulse-red group flex items-start gap-4 rounded-lg border border-primary/60 bg-surface-elevated p-5 transition-colors hover:border-primary"
                >
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[var(--gradient-red)] shadow-[var(--shadow-red)]">
                    <Phone className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-widest text-primary">
                      Telefon alarmowy — 24/7
                    </div>
                    <div className="font-display text-3xl font-bold text-foreground group-hover:text-primary">
                      +48 {PHONE}
                    </div>
                    <div className="mt-0.5 text-xs text-muted-foreground">
                      Kliknij, aby zadzwonić bezpośrednio — zero infolinii
                    </div>
                  </div>
                </a>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    disabled={gpsBusy !== null}
                    onClick={() => void handleGps("wa")}
                    className="flex items-center justify-center gap-2 rounded-md border border-emerald-500/45 bg-emerald-600/15 px-4 py-3.5 text-sm font-bold text-emerald-400 hover:bg-emerald-600/25 disabled:opacity-70"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {gpsBusy === "wa" ? "Pobieram GPS..." : "WhatsApp + Pinezka GPS"}
                  </button>
                  <button
                    type="button"
                    disabled={gpsBusy !== null}
                    onClick={() => void handleGps("sms")}
                    className="flex items-center justify-center gap-2 rounded-md border border-sky-500/45 bg-sky-500/15 px-4 py-3.5 text-sm font-bold text-sky-400 hover:bg-sky-500/25 disabled:opacity-70"
                  >
                    <MessageSquare className="h-4 w-4" />
                    {gpsBusy === "sms" ? "Pobieram GPS..." : "SMS z pinezką GPS"}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={openCallbackModal}
                  className="flex w-full items-center justify-center gap-2 rounded-md border border-border bg-surface-elevated px-4 py-3.5 text-sm font-semibold text-foreground hover:border-primary hover:text-primary"
                >
                  <PhoneCall className="h-4 w-4 text-primary" />
                  Zostaw numer — oddzwonimy w 2 minuty
                </button>

                <div className="space-y-4 border-t border-border pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-muted-foreground">
                        Adres bazy i warsztatu
                      </div>
                      <div className="font-semibold text-foreground">{ADDRESS.full}</div>
                      <div className="text-xs text-muted-foreground">
                        gm. {ADDRESS.municipality}, pow. {ADDRESS.county}, woj. {ADDRESS.region} ·{" "}
                        <a
                          href={MAPS_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          Wyznacz trasę w Google Maps →
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-muted-foreground">
                        Godziny pracy
                      </div>
                      <div className="font-semibold text-foreground">
                        Pomoc drogowa i mobilna wulkanizacja: 24/7 (poniedziałek–niedziela, święta)
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Warsztat stacjonarny: umawianie wizyt telefonicznie pod 789 225 792
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-border bg-surface">
              <iframe
                title="Mapa dojazdu — CarBoss Tomaszewski, Słoneczna 3A, Cychry"
                src="https://www.openstreetmap.org/export/embed.html?bbox=14.48%2C52.64%2C14.98%2C52.86&layer=mapnik&marker=52.7475%2C14.7297"
                className="h-[380px] w-full grayscale-[0.55] contrast-125 lg:h-full lg:min-h-[540px]"
                style={{ filter: "invert(0.92) hue-rotate(180deg)" }}
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="rounded-lg border border-border bg-background/95 p-4 backdrop-blur">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
                    <Navigation className="h-4 w-4" />
                    Baza wyjazdowa: {ADDRESS.lat}, {ADDRESS.lng}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Szybki wyjazd na DK31, DK23, DK22, DW132, drogę ekspresową S3, autostradę A2
                    oraz niemieckie A12 / A10 / B1.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
