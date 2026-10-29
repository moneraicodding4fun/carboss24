import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, Truck, ArrowRight, CheckCircle, Clock, MapPin } from "lucide-react";

const PHONE = "789 225 792";
const TEL = "tel:+48789225792";

export const Route = createFileRoute("/holowanie-laweta")({
  head: () => ({
    meta: [
      { title: "Holowanie Lawetą 24/7 | Transport Pojazdów Cychry, Dębno, Kostrzyn" },
      {
        name: "description",
        content: "Profesjonalne holowanie lawetą 24/7. Transport aut osobowych, dostawczych i busów. Cychry, Dębno, Kostrzyn nad Odrą. Zadzwoń: 789 225 792"
      },
      { property: "og:title", content: "Holowanie Lawetą 24/7 | CarBoss Tomaszewski" },
      { property: "og:description", content: "Profesjonalne holowanie lawetą 24/7 w okolicach Cychr, Dębna i Kostrzyna nad Odrą" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.wulkanizacjalaweta24.pl/holowanie-laweta" },
      { property: "og:image", content: "https://www.wulkanizacjalaweta24.pl/z1.jpg" },
      { name: "geo.region", content: "PL-32" },
      { name: "geo.placename", content: "Cychry" },
    ],
    links: [
      { rel: "canonical", href: "https://www.wulkanizacjalaweta24.pl/holowanie-laweta" }
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Holowanie Lawetą 24/7",
          "serviceType": "Holowanie pojazdów, transport lawetą",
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
  component: HolowanieLaweta,
});

function HolowanieLaweta() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Features />
      <ServiceTypes />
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
            Dostępni 24/7
          </div>

          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Holowanie <span className="text-gradient-red">Lawetą 24/7</span>
          </h1>

          <p className="mt-6 text-lg text-muted-foreground">
            Profesjonalny transport pojazdów osobowych, dostawczych i busów. Bezpieczne holowanie lawetą w okolicach Cychr, Dębna i Kostrzyna nad Odrą. Szybki dojazd, uczciwe ceny.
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
      icon: Truck,
      title: "Nowoczesne lawety",
      desc: "Wyposażone w systemy zabezpieczeń i monitoringu"
    },
    {
      icon: Clock,
      title: "Szybki dojazd",
      desc: "15-30 minut w promieniu Cychr i okolic"
    },
    {
      icon: MapPin,
      title: "Szeroki zasięg",
      desc: "Cychry, Dębno, Kostrzyn, autostrady S3, A2"
    },
    {
      icon: CheckCircle,
      title: "Uczciwe ceny",
      desc: "Transparentna wycena przed rozpoczęciem usługi"
    }
  ];

  return (
    <section className="border-b border-border py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Dlaczego warto wybrać nasze holowanie?
          </h2>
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

function ServiceTypes() {
  const services = [
    {
      title: "Holowanie aut osobowych",
      desc: "Bezpieczny transport samochodów osobowych każdej marki i typu. Laweta z systemem zabezpieczeń."
    },
    {
      title: "Transport pojazdów dostawczych",
      desc: "Holowanie vanów, busów i pojazdów dostawczych. Odpowiedni sprzęt do większych pojazdów."
    },
    {
      title: "Holowanie po kolizji",
      desc: "Transport uszkodzonych pojazdów po wypadku. Współpraca z towarzystwami ubezpieczeniowymi."
    },
    {
      title: "Transport na długich trasach",
      desc: "Holowanie na dłuższe dystanse - do warsztatu, do domu, do sprzedaży."
    },
    {
      title: "Holowanie z autostrady",
      desc: "Szybka reakcja na awarie na S3, A2, A12 i A10. Pomoc na drogach szybkiego ruchu."
    },
    {
      title: "Transport pojazdów niesprawnych",
      desc: "Holowanie aut niesprawnych technicznie, które nie nadają się do jazdy."
    }
  ];

  return (
    <section className="border-b border-border bg-surface/20 py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Rodzaje holowania
          </h2>
          <p className="mt-4 text-muted-foreground">
            Oferujemy kompleksowe usługi transportu pojazdów dostosowane do Twoich potrzeb.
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

function CTA() {
  return (
    <section className="border-b border-border py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
        <h2 className="font-display text-3xl font-bold md:text-5xl">
          Potrzebujesz holowania? <span className="text-gradient-red">Jesteśmy dla Ciebie</span>
        </h2>
        <p className="mt-6 text-lg text-muted-foreground">
          Zadzwoń teraz i zamów lawetę. Dojedziemy szybko, załadujemy Twój pojazd bezpiecznie i zawieziemy tam, gdzie potrzebujesz.
        </p>
        <a
          href={TEL}
          className="mt-8 inline-flex items-center gap-3 rounded-md bg-[var(--gradient-red)] px-8 py-5 text-lg font-bold text-primary-foreground shadow-[var(--shadow-red-lg)] transition-transform hover:scale-[1.02]"
        >
          <Phone className="h-6 w-6" />
          ZADZWOŃ: {PHONE}
        </a>
        <p className="mt-4 text-sm text-muted-foreground">
          Dostępni 24/7 • Szybki dojazd • Uczciwe ceny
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
