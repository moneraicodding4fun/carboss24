import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { ADDRESS, PHONE, PHONE_INTL, SITE, TEL } from "@/lib/site-data";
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

const DE_FAQS = [
  {
    q: "Wie schnell kommt der Abschleppdienst nach Küstrin-Kietz, Frankfurt (Oder) oder auf die A12?",
    a: "Unser Standort in Cychry (Polen) liegt nur 23 km vom Grenzübergang Küstrin-Kietz entfernt. Nach Küstrin und Seelow (B1) benötigen wir ca. 20–30 Minuten, nach Frankfurt (Oder) und auf die A12 ca. 35–45 Minuten, zum Berliner Ring (A10) ca. 55–70 Minuten.",
  },
  {
    q: "Erhalte ich eine Rechnung für ADAC, Schutzbrief oder Versicherung?",
    a: "Ja — wir stellen eine ordnungsgemäße Rechnung mit ausgewiesener MwSt. (in EUR oder PLN) aus, die bei deutschen Versicherungen, Automobilclubs und Schutzbriefen eingereicht werden kann.",
  },
  {
    q: "Welche Fahrzeuge schleppt CarBoss ab?",
    a: "Wir transportieren PKW (auch Automatik, Elektro und tiefgelegte Fahrzeuge), SUVs, Transporter und Wohnmobile (z. B. Mercedes Sprinter, Ford Transit), sogar 2 Fahrzeuge gleichzeitig, sowie Baumaschinen und Boote. Zusätzlich bieten wir mobilen Reifenservice für PKW und LKW.",
  },
  {
    q: "Wie kann ich meinen genauen Standort auf der A12, A2 oder S3 senden?",
    a: "Klicken Sie auf dieser Seite einfach auf „WhatsApp + GPS-Standort“ oder rufen Sie uns direkt 24/7 unter +48 789 225 792 an und nennen Sie Autobahn, Kilometerstein und Fahrtrichtung.",
  },
];

export const Route = createFileRoute("/de/pannenhilfe-kuestrin-frankfurt-oder-a12-s3")({
  head: () =>
    buildPageHead({
      path: "/de/pannenhilfe-kuestrin-frankfurt-oder-a12-s3",
      title: "Pannenhilfe & Abschleppdienst 24/7 — A12, Küstrin, Frankfurt (Oder), S3, A2",
      description:
        "24/7 Abschleppdienst, Pannenhilfe & mobiler Reifenservice an der deutsch-polnischen Grenze: Küstrin-Kietz, Frankfurt (Oder), A12, A10, B1, A2 Świecko & S3. Notruf: +48 789 225 792.",
      locale: "de_DE",
      geoRegion: "DE-BB",
      geoPlacename: "Frankfurt (Oder), Küstrin-Kietz, A12, A10",
      geoPosition: "52.3471;14.5506",
      alternates: [
        {
          hrefLang: "de-DE",
          href: `${SITE}/de/pannenhilfe-kuestrin-frankfurt-oder-a12-s3`,
        },
        {
          hrefLang: "pl-PL",
          href: `${SITE}/pomoc-drogowa-niemcy-a12-a10`,
        },
        {
          hrefLang: "x-default",
          href: `${SITE}/pomoc-drogowa-niemcy-a12-a10`,
        },
      ],
      graph: [
        businessEntityNode(),
        founderNode(),
        websiteNode(),
        webPageNode({
          path: "/de/pannenhilfe-kuestrin-frankfurt-oder-a12-s3",
          name: "Pannenhilfe & Abschleppdienst 24/7 — A12, Küstrin, Frankfurt (Oder), S3, A2",
          description:
            "24/7 Abschleppdienst, Pannenhilfe, mobiler Reifenservice (PKW & LKW) und Werkstatt direkt an der deutsch-polnischen Grenze.",
          inLanguage: "de-DE",
        }),
        {
          "@type": "Service",
          name: "24/7 Abschleppdienst & Pannenhilfe — A12, A10, Küstrin, Frankfurt (Oder), S3, A2",
          serviceType: "Abschleppdienst, Pannenhilfe, Mobiler Reifenservice, LKW Pannenservice",
          provider: { "@id": `${SITE}/#business` },
          areaServed: [
            { "@type": "Place", name: "Küstrin-Kietz" },
            { "@type": "Place", name: "Frankfurt (Oder)" },
            { "@type": "Place", name: "Autobahn A12" },
            { "@type": "Place", name: "Berliner Ring A10" },
            { "@type": "Place", name: "Seelow / B1" },
            { "@type": "Place", name: "Świecko / A2" },
            { "@type": "Place", name: "Schnellstraße S3 Polen" },
          ],
          url: `${SITE}/de/pannenhilfe-kuestrin-frankfurt-oder-a12-s3`,
        },
        breadcrumbNode([
          { name: "Startseite (PL)", path: "/" },
          { name: "Pannenhilfe 24/7 (DE)", path: "/de/pannenhilfe-kuestrin-frankfurt-oder-a12-s3" },
        ]),
        faqNode(DE_FAQS, "/de/pannenhilfe-kuestrin-frankfurt-oder-a12-s3"),
      ],
    }),
  component: GermanPannenhilfePage,
});

function GermanPannenhilfePage() {
  return (
    <div lang="de" className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader ctaSource="de_pannenhilfe" />

      <main>
        <section className="relative overflow-hidden border-b border-border/60 py-14 md:py-24">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="relative mx-auto max-w-7xl px-4 md:px-8">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              🇩🇪 24/7 Notruf · Grenze Deutschland / Polen · EUR &amp; PLN
            </div>

            <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.06] md:text-6xl">
              Abschleppdienst &amp; <span className="text-gradient-red">Pannenhilfe 24/7</span>
              <br />
              Küstrin, Frankfurt (Oder), A12, A10, A2 &amp; S3
            </h1>

            <p
              data-speakable="true"
              className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              Panne oder Unfall an der deutsch-polnischen Grenze, auf der Autobahn A12, dem
              Berliner Ring (A10), der B1 bei Küstrin-Kietz / Seelow oder in Polen (A2 Świecko, S3
              Gorzów – Stettin)? CarBoss Tomaszewski hilft rund um die Uhr mit modernen
              Abschleppwagen, mobilem Reifenservice für PKW &amp; LKW und eigener Werkstatt —
              schnell, fair und deutlich günstiger als teure Vermittlungszentralen.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={TEL}
                data-cta="de_hero_call"
                className="pulse-red inline-flex items-center justify-center gap-3 rounded-md bg-[var(--gradient-red)] px-6 py-4 text-base font-bold text-primary-foreground shadow-[var(--shadow-red-lg)] transition-transform hover:scale-[1.02]"
              >
                <Phone className="h-5 w-5" />
                24/7 NOTRUF: {PHONE_INTL}
              </a>
              <a
                href={buildWhatsAppHref(undefined, "Pannenhilfe DE (A12 / Küstrin / A2 / S3)")}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="de_hero_whatsapp"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-emerald-500/50 bg-emerald-600/15 px-5 py-4 text-base font-bold text-emerald-400 hover:bg-emerald-600/25"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp + GPS-Standort senden
              </a>
            </div>

            <div className="mt-10 grid gap-4 border-t border-border/70 pt-6 sm:grid-cols-3">
              <div className="rounded-lg border border-border bg-surface p-4">
                <Clock className="h-5 w-5 text-primary" />
                <div className="mt-2 font-display text-xl font-bold">20–45 Min. Anfahrt</div>
                <p className="text-xs text-muted-foreground">
                  Standort nur 23 km von Küstrin-Kietz &amp; direkt am Korridor A12 / A2 / S3
                </p>
              </div>
              <div className="rounded-lg border border-border bg-surface p-4">
                <ShieldCheck className="h-5 w-5 text-primary" />
                <div className="mt-2 font-display text-xl font-bold">Rechnung für ADAC / Schutzbrief</div>
                <p className="text-xs text-muted-foreground">
                  Zahlung in EUR, PLN, Karte oder Überweisung — ordentliche MwSt.-Rechnung
                </p>
              </div>
              <div className="rounded-lg border border-border bg-surface p-4">
                <MapPin className="h-5 w-5 text-primary" />
                <div className="mt-2 font-display text-xl font-bold">Eigene KFZ-Werkstatt</div>
                <p className="text-xs text-muted-foreground">
                  Sofortige Diagnose &amp; Reparatur zu fairen polnischen Preisen in {ADDRESS.city}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border/60 py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              Unsere Leistungen 24/7 in Deutschland &amp; Polen
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  t: "Abschleppdienst PKW, SUV & Transporter",
                  d: "Schonendes Verladen auf hydraulischem Plateau — auch Automatik, E-Autos, Wohnmobile und 2 Fahrzeuge gleichzeitig.",
                },
                {
                  t: "Mobiler Reifenservice (PKW, Bus & LKW)",
                  d: "Reifenreparatur und Radwechsel direkt auf dem Rastplatz, Parkplatz oder an der Grenze ohne Abschleppen.",
                },
                {
                  t: "Bergung aus dem Graben & Unfallhilfe",
                  d: "Kraftvolle hydraulische Seilwinde für sichere Bergung aus Graben, Schlamm oder Schnee.",
                },
                {
                  t: "Starthilfe 12V / 24V & Kraftstofflieferung",
                  d: "Elektroniksichere Booster-Starthilfe für PKW und LKW sowie Notbetankung (Benzin / Diesel).",
                },
                {
                  t: "Fahrzeugrückholung Deutschland ↔ Polen",
                  d: "Abholung von deutschen Verwahrstellen (Abschleppdienst) oder Überführung nach ganz Polen und Deutschland.",
                },
                {
                  t: "KFZ-Werkstatt & Computerdiagnose",
                  d: "Komplette Reparatur (Bremsen, Motor, Kupplung, Klimaanlage, Reifen) direkt an unserer Basis in Cychry.",
                },
              ].map((item) => (
                <article key={item.t} className="rounded-lg border border-border bg-surface p-6">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <h3 className="mt-3 font-display text-xl font-bold">{item.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.d}</p>
                </article>
              ))}
            </div>

            <div className="mt-10 rounded-xl border border-border bg-surface p-6 text-sm text-muted-foreground">
              <strong className="text-foreground">Einsatzgebiet:</strong> Küstrin-Kietz (B1),
              Seelow, Manschnow, Müncheberg, Frankfurt (Oder), Autobahn A12 (Frankfurt/Oder –
              Fürstenwalde – Dreieck Spreeau), A10 Berliner Ring, Hohenwutzen / Bad Freienwalde
              (B158), Schwedt/Oder sowie Polen: Kostrzyn nad Odrą, Słubice, Świecko (A2), Rzepin,
              Dębno, Cychry, Myślibórz, Gorzów Wielkopolski und Schnellstraße S3.
            </div>

            <div className="mt-6">
              <Link
                to="/pomoc-drogowa-niemcy-a12-a10"
                hrefLang="pl"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                🇵🇱 Wersja polska: Pomoc drogowa Niemcy A12, A10 i holowanie do Polski{" "}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <CrawlableFaq
          items={DE_FAQS}
          eyebrow="Häufige Fragen (FAQ)"
          title="Fragen zur Pannenhilfe"
          titleMuted="an der Grenze A12 / S3 / A2"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
