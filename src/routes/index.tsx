import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone, Wrench, Truck, CircleDot, Star, MapPin, Clock, ShieldCheck,
  Zap, Banknote, Layers, Calendar, ArrowRight, Navigation,
} from "lucide-react";
import heroTow from "@/assets/hero-tow.jpg";
import carBossLogo from "@/assets/carbosslogoo.png.asset.json";
import gallery1 from "@/assets/cb1.jpg.asset.json";
import gallery2 from "@/assets/cb2.jpg.asset.json";
import gallery3 from "@/assets/cb3.jpg.asset.json";
import gallery4 from "@/assets/cb4.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CarBoss Tomaszewski — Pomoc Drogowa 24/7 | Cychry, Dębno" },
      { name: "description", content: "Całodobowa pomoc drogowa, warsztat samochodowy i wulkanizacja w Cychrach. Holowanie, naprawy, opony. Zadzwoń 789 225 792." },
      { property: "og:title", content: "CarBoss Tomaszewski — Pomoc Drogowa 24/7" },
      { property: "og:description", content: "Awaria na trasie? Szybki dojazd, profesjonalny warsztat i wulkanizacja. Cychry, Dębno, Kostrzyn nad Odrą." },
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
      <Why />
      <Gallery />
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
          <img src={carBossLogo.url} alt="CarBoss" className="h-20 w-auto" />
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
            Całodobowa <span className="text-gradient-red">Pomoc Drogowa</span>
            <br />& Kompleksowy Serwis Samochodowy
          </h1>

          <p className="mt-6 max-w-2xl text-base text-muted-foreground md:text-lg">
            Awaria na trasie? Problem z silnikiem? Szybki dojazd w okolicy Cychry i Dębna,
            profesjonalny warsztat oraz mobilna wulkanizacja. Pomożemy w każdej sytuacji.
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
              <span>WEZWIJ POMOC 24/7<br /><br /></span>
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
    desc: "Holowanie samochodów osobowych i dostawczych, uruchamianie pojazdów, wymiana koła na trasie, awaryjny dowóz paliwa, drobne naprawy na miejscu awarii. Szybki czas reakcji!",
    bullets: ["Holowanie osobowe & dostawcze", "Uruchamianie pojazdów", "Wymiana koła w trasie", "Dowóz paliwa"],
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
    { src: gallery1.url, alt: "Laweta CarBoss z transportowanym busem", className: "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto", fit: "contain" as const },
    { src: gallery2.url, alt: "Transport samochodu osobowego na lawecie", className: "aspect-square", fit: "contain" as const },
    { src: gallery3.url, alt: "Pomoc drogowa CarBoss nocą", className: "aspect-square", fit: "contain" as const },
    { src: gallery4.url, alt: "Laweta CarBoss z transportowanym busem Mercedes", className: "md:col-span-2 aspect-[2/1] md:aspect-[2/1]", fit: "cover" as const },
  ];
  return (
    <section className="relative border-t border-border/60 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-14 max-w-2xl">
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Galeria</div>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">Nasza Flota i Warsztat</h2>
          <p className="mt-4 text-muted-foreground">Profesjonalny sprzęt, którym jeździmy do Ciebie — i miejsce, w którym naprawiamy Twoje auto.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {images.map(({ src, alt, className, fit }) => (
            <div key={src} className={`group relative overflow-hidden rounded-lg border border-border bg-surface ${className}`}>
              <img
                src={src}
                alt={alt}
                width={1024}
                height={1024}
                loading="lazy"
                className={`h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"} transition-transform duration-700 group-hover:scale-105`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
            </div>
          ))}
        </div>
      </div>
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
                  <span className="font-semibold text-foreground">Kostrzyn nad Odrą</span> oraz okoliczne drogi regionalne i krajowe.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-muted-foreground md:flex-row md:px-8">
        <img src={carBossLogo.url} alt="CarBoss" className="h-10 w-auto" />
        <div>© {new Date().getFullYear()} Pomoc Drogowa CarBoss — Cychry, Polska. Wszelkie prawa zastrzeżone.</div>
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
