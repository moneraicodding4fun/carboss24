import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, CircleDot, ArrowRight, CheckCircle, Clock, MapPin, Wrench } from "lucide-react";

const PHONE = "789 225 792";
const TEL = "tel:+48789225792";

export const Route = createFileRoute("/mobilna-wulkanizacja")({
  head: () => ({
    meta: [
      { title: "Mobilna Wulkanizacja 24/7 | Naprawa Opon na Miejscu - Cychry, Dębno" },
      {
        name: "description",
        content: "Mobilna wulkanizacja 24/7 - naprawa i wymiana opon na miejscu awarii. Cychry, Dębno, Kostrzyn, S3. Szybki dojazd. Tel: 789 225 792"
      },
      { property: "og:title", content: "Mobilna Wulkanizacja 24/7 | CarBoss Tomaszewski" },
      { property: "og:description", content: "Profesjonalna mobilna wulkanizacja - dojeżdżamy i naprawiamy opony na miejscu" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.wulkanizacjalaweta24.pl/mobilna-wulkanizacja" },
      { property: "og:image", content: "https://www.wulkanizacjalaweta24.pl/z1.jpg" },
      { name: "geo.region", content: "PL-32" },
      { name: "geo.placename", content: "Cychry" },
    ],
    links: [
      { rel: "canonical", href: "https://www.wulkanizacjalaweta24.pl/mobilna-wulkanizacja" }
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Mobilna Wulkanizacja 24/7",
          "serviceType": "Wulkanizacja mobilna, naprawa opon, wymiana kół",
          "provider": {
            "@type": "AutomotiveBusiness",
            "name": "CarBoss Tomaszewski",
            "telephone": "+48789225792",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Słoneczna 3A",
              "addressLocality": "Cychry",
              "postalCode": "74-404",
              "addressCountry": "PL"
            }
          },
          "areaServed": [
            { "@type": "City", "name": "Cychry" },
            { "@type": "City", "name": "Dębno" },
            { "@type": "City", "name": "Kostrzyn nad Odrą" }
          ],
          "availableChannel": {
            "@type": "ServiceChannel",
            "servicePhone": {
              "@type": "ContactPoint",
              "telephone": "+48789225792",
              "contactType": "emergency",
              "availableLanguage": "Polish"
            }
          },
          "hoursAvailable": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            "opens": "00:00",
            "closes": "23:59"
          }
        })
      }
    ]
  }),
  component: MobilnaWulkanizacja,
});

function MobilnaWulkanizacja() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Features />
      <Services />
      <HowItWorks />
      <CTA />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-8">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="CarBoss" className="h-16 w-auto" />
        </Link>
        <a
          href={TEL}
          className="inline-flex items-center gap-2 rounded-md bg-[var(--gradient-red)] px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-red)] transition-transform hover:scale-[1.03]"
        >
          <Phone className="h-4 w-4" />
          Zadzwoń 24/7
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-background to-surface/40 py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Dojeżdżamy na miejsce
          </div>

          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Mobilna <span className="text-gradient-red">Wulkanizacja 24/7</span>
          </h1>

          <p className="mt-6 text-lg text-muted-foreground">
            Przebita opona? Nie musisz jechać do warsztatu. Dojeżdżamy do Ciebie z pełnym sprzętem wulkanizacyjnym i naprawiamy lub wymieniamy opony na miejscu. Cychry, Dębno, Kostrzyn, autostrada S3.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={TEL}
              className="inline-flex items-center justify-center gap-3 rounded-md bg-[var(--gradient-red)] px-6 py-4 text-base font-bold text-primary-foreground shadow-[var(--shadow-red-lg)] transition-transform hover:scale-[1.02]"
            >
              <Phone className="h-5 w-5" />
              <span>ZADZWOŃ: {PHONE}</span>
            </a>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-border bg-surface/50 px-6 py-4 text-base font-semibold backdrop-blur transition-colors hover:border-primary"
            >
              Wszystkie usługi
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      icon: CircleDot,
      title: "Pełen sprzęt mobilny",
      desc: "Profesjonalny sprzęt do naprawy i wymiany opon"
    },
    {
      icon: Clock,
      title: "Szybki dojazd",
      desc: "15-30 minut w okolicy Cychr"
    },
    {
      icon: MapPin,
      title: "Szeroki zasięg",
      desc: "Dojeżdżamy również na autostrady"
    },
    {
      icon: CheckCircle,
      title: "Oszczędność czasu",
      desc: "Bez konieczności holowania do warsztatu"
    }
  ];

  return (
    <section className="border-b border-border py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Dlaczego mobilna wulkanizacja?
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Zamiast czekać na pomoc i holować auto do warsztatu, my przyjeżdżamy do Ciebie i naprawiamy problem na miejscu.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-lg border border-border bg-surface p-6 text-center transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg"
            >
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-md bg-[var(--gradient-red)] shadow-[var(--shadow-red)]">
                <feature.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-bold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      title: "Naprawa przebitych opon",
      desc: "Profesjonalna naprawa przeciętych i przebitych opon na miejscu awarii. Szybko i skutecznie."
    },
    {
      title: "Wymiana koła zapasowego",
      desc: "Nie masz siły lub narzędzi? Wymienimy koło na zapasowe i pomożemy wrócić na drogę."
    },
    {
      title: "Montaż i demontaż opon",
      desc: "Pełna wymiana opon sezonowych z wyważaniem bezpośrednio u Ciebie."
    },
    {
      title: "Wyważanie kół",
      desc: "Mobilne wyważanie kół na miejscu - bez potrzeby wizyty w warsztacie."
    },
    {
      title: "Wulkanizacja w trasie",
      desc: "Obsługujemy również kierowców na autostradach S3, A2, A12 i A10."
    },
    {
      title: "Pomoc dla busów i TIR",
      desc: "Mamy sprzęt do obsługi większych pojazdów - busy, vany i pojazdy ciężarowe."
    }
  ];

  return (
    <section className="border-b border-border bg-surface/20 py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Co naprawiamy mobilnie?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Kompleksowe usługi wulkanizacyjne bez konieczności transportu pojazdu do warsztatu.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-lg border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg"
            >
              <h3 className="font-display text-xl font-bold">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
              <a
                href={TEL}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-glow"
              >
                Zamów usługę <ArrowRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { num: "01", title: "Zadzwoń", desc: "Opisz problem i podaj swoją lokalizację" },
    { num: "02", title: "Dojeżdżamy", desc: "Szybko przyjeżdżamy z pełnym sprzętem" },
    { num: "03", title: "Naprawiamy", desc: "Naprawiamy lub wymieniamy opony na miejscu" },
    { num: "04", title: "Gotowe", desc: "Wracasz na drogę bez holowania" }
  ];

  return (
    <section className="border-b border-border py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Jak to działa?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Prosty proces - od zgłoszenia do naprawy w kilka kroków
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <div key={idx} className="relative text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary bg-background">
                <span className="font-display text-2xl font-bold text-primary">{step.num}</span>
              </div>
              <h3 className="font-display text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.desc}</p>
              {idx < steps.length - 1 && (
                <ArrowRight className="absolute right-0 top-8 hidden h-5 w-5 -translate-x-1/2 text-primary lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="border-b border-border py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
        <h2 className="font-display text-3xl font-bold md:text-5xl">
          Przebita opona? <span className="text-gradient-red">Dojedziemy do Ciebie</span>
        </h2>
        <p className="mt-6 text-lg text-muted-foreground">
          Nie trać czasu na holowanie. Zadzwoń teraz, a my przyjedziemy i naprawimy problem na miejscu.
        </p>
        <a
          href={TEL}
          className="mt-8 inline-flex items-center gap-3 rounded-md bg-[var(--gradient-red)] px-8 py-5 text-lg font-bold text-primary-foreground shadow-[var(--shadow-red-lg)] transition-transform hover:scale-[1.02]"
        >
          <Phone className="h-6 w-6" />
          ZADZWOŃ: {PHONE}
        </a>
        <p className="mt-4 text-sm text-muted-foreground">
          Mobilna wulkanizacja 24/7 • Szybki dojazd • Profesjonalny sprzęt
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background py-8">
      <div className="mx-auto max-w-7xl px-4 text-center md:px-8">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} CarBoss Tomaszewski. <Link to="/" className="hover:text-primary">Strona główna</Link>
        </p>
      </div>
    </footer>
  );
}
