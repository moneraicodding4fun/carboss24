import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ChevronDown,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import {
  ADDRESS,
  BRAND_NAME,
  LEGAL_NAME,
  LOGO,
  MAPS_URL,
  PHONE,
  PHONE_INTL,
  TEL,
  type FaqItem,
} from "@/lib/site-data";
import { SERVICE_PILLARS } from "@/lib/services-seo";
import { LOCAL_AREAS } from "@/lib/local-seo";
import { buildWhatsAppHref } from "@/lib/tracking";

const NAV_LINKS = [
  { label: "Holowanie", to: "/holowanie-laweta" },
  { label: "Wulkanizacja", to: "/mobilna-wulkanizacja" },
  { label: "Warsztat", to: "/warsztat-mechaniczny-cychry" },
  { label: "Obszar (16 miast)", to: "/obszar-dzialania" },
  { label: "Cennik", to: "/cennik" },
  { label: "Poradnik", to: "/poradnik" },
  { label: "O nas", to: "/o-nas" },
  { label: "Kontakt", to: "/kontakt" },
] as const;

export function SiteHeader({ ctaSource = "header" }: { ctaSource?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 md:h-24 md:px-8">
        <Link
          to="/"
          aria-label={`${BRAND_NAME} — Strona główna`}
          className="flex shrink-0 items-center gap-2.5"
        >
          <img
            src={LOGO.webp}
            alt={LOGO.alt}
            width={52}
            height={80}
            className="h-14 w-auto md:h-20"
          />
          <span className="hidden flex-col leading-none sm:flex xl:flex">
            <span className="font-display text-base font-bold uppercase tracking-wide text-foreground">
              CarBoss <span className="text-primary">24/7</span>
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Cychry · S3 · A2 · DE
            </span>
          </span>
        </Link>

        <nav aria-label="Nawigacja główna" className="hidden items-center gap-5 xl:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground [&.active]:text-primary"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/de/pannenhilfe-kuestrin-frankfurt-oder-a12-s3"
            hrefLang="de"
            title="24/7 Pannenhilfe & Abschleppdienst auf Deutsch (A12, A10, Küstrin, Frankfurt/Oder)"
            className="rounded border border-border bg-surface px-2 py-1 text-xs font-bold tracking-wider text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
          >
            DE
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={TEL}
            data-cta={`${ctaSource}_call_24_7`}
            className="inline-flex items-center gap-2 rounded-md bg-[var(--gradient-red)] px-3.5 py-2.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-red)] transition-transform hover:scale-[1.03] sm:px-4"
          >
            <Phone className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">24/7: {PHONE}</span>
            <span className="sm:hidden">{PHONE}</span>
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-md border border-border bg-surface text-foreground transition-colors hover:border-primary xl:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-border bg-background px-4 pb-5 pt-3 xl:hidden">
          <nav aria-label="Menu mobilne" className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="rounded-md border border-border bg-surface px-3.5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/de/pannenhilfe-kuestrin-frankfurt-oder-a12-s3"
              onClick={() => setMenuOpen(false)}
              className="col-span-2 rounded-md border border-border bg-surface-elevated px-3.5 py-2.5 text-center text-sm font-semibold text-foreground hover:border-primary"
            >
              🇩🇪 Pannenhilfe / Abschleppdienst (Deutsch — A12 / Küstrin / S3)
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  const topAreas = LOCAL_AREAS.slice(0, 10);

  return (
    <footer className="border-t border-border bg-background pb-28 pt-14 text-sm text-muted-foreground md:pb-12">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: NAP & Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={LOGO.webp}
                alt={LOGO.alt}
                width={39}
                height={60}
                loading="lazy"
                className="h-14 w-auto"
              />
              <div>
                <div className="font-display text-lg font-bold text-foreground">
                  {BRAND_NAME}
                </div>
                <div className="text-xs text-muted-foreground">{LEGAL_NAME}</div>
              </div>
            </Link>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Całodobowa pomoc drogowa 24/7, laweta, mobilna wulkanizacja (osobowe, busy, TIR),
              wyciąganie z rowu oraz stacjonarny warsztat mechaniczny w Cychrach.
            </p>
            <div className="space-y-2 pt-1 text-xs">
              <a
                href={TEL}
                data-cta="footer_phone"
                className="flex items-center gap-2 font-bold text-foreground hover:text-primary"
              >
                <Phone className="h-4 w-4 text-primary" />
                {PHONE_INTL} (Alarmowy 24/7)
              </a>
              <a
                href={buildWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="footer_whatsapp"
                className="flex items-center gap-2 font-semibold text-emerald-400 hover:text-emerald-300"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp + Pinezka GPS
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:text-foreground"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  {ADDRESS.full}, woj. {ADDRESS.region}
                </span>
              </a>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span>Czynne 24/7 — również w niedziele i święta</span>
              </div>
            </div>
          </div>

          {/* Col 2: Usługi */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-foreground">
              Usługi 24/7
            </h3>
            <ul className="mt-4 space-y-2 text-xs">
              {SERVICE_PILLARS.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/${s.slug}` as string}
                    className="transition-colors hover:text-primary"
                  >
                    {s.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/wulkanizacja-kostrzyn-nad-odra"
                  className="font-semibold text-foreground transition-colors hover:text-primary"
                >
                  Wulkanizacja Kostrzyn nad Odrą 24/7
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Obszar działania */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-foreground">
              Obszar działania
            </h3>
            <ul className="mt-4 space-y-2 text-xs">
              {topAreas.map((a) => (
                <li key={a.slug}>
                  <Link
                    to={`/${a.slug}` as string}
                    className="transition-colors hover:text-primary"
                  >
                    Pomoc drogowa {a.city}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/obszar-dzialania"
                  className="font-semibold text-primary hover:underline"
                >
                  Wszystkie 16 miejscowości i tras →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Informacje i poradnik */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-foreground">
              Informacje i Poradnik
            </h3>
            <ul className="mt-4 space-y-2 text-xs">
              <li>
                <Link to="/cennik" className="transition-colors hover:text-primary">
                  Cennik 2026 + Kalkulator Lawety
                </Link>
              </li>
              <li>
                <Link to="/poradnik" className="transition-colors hover:text-primary">
                  Poradnik Kierowcy (12 artykułów)
                </Link>
              </li>
              <li>
                <Link to="/o-nas" className="transition-colors hover:text-primary">
                  O nas — Flota i Baza Cychry
                </Link>
              </li>
              <li>
                <Link to="/kontakt" className="transition-colors hover:text-primary">
                  Kontakt 24/7 i Dojazd
                </Link>
              </li>
              <li>
                <Link
                  to="/de/pannenhilfe-kuestrin-frankfurt-oder-a12-s3"
                  hrefLang="de"
                  className="transition-colors hover:text-primary"
                >
                  🇩🇪 Pannenhilfe (Deutsch — A12 / S3)
                </Link>
              </li>
              <li>
                <Link
                  to="/polityka-prywatnosci"
                  className="transition-colors hover:text-primary"
                >
                  Polityka Prywatności (RODO)
                </Link>
              </li>
              <li>
                <Link to="/regulamin" className="transition-colors hover:text-primary">
                  Regulamin Świadczenia Usług
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row">
          <div>
            © {new Date().getFullYear()} {LEGAL_NAME} — Pomoc Drogowa, Laweta i Warsztat, Cychry.
            Wszelkie prawa zastrzeżone.
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href="/sitemap.xml" className="hover:text-primary">
              Sitemap XML
            </a>
            <a href="/llms.txt" className="hover:text-primary">
              llms.txt
            </a>
            <a href="/feed.xml" className="hover:text-primary">
              RSS Poradnik
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/**
 * Native <details>/<summary> FAQ accordion so 100% of answers are ALWAYS present
 * in SSR HTML DOM for Googlebot, Google AI Overviews, and screen readers.
 */
export function CrawlableFaq({
  items,
  eyebrow = "Najczęściej zadawane pytania",
  title = "Masz pytania?",
  titleMuted = "Mamy konkretne odpowiedzi.",
}: {
  items: FaqItem[];
  eyebrow?: string;
  title?: string;
  titleMuted?: string;
}) {
  return (
    <section className="relative border-t border-border/60 bg-surface/20 py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <div className="mb-10 text-center md:mb-12">
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {eyebrow}
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            {title} <span className="text-muted-foreground">{titleMuted}</span>
          </h2>
        </div>

        <div className="space-y-3">
          {items.map((item, idx) => (
            <details
              key={item.q}
              open={idx < 2}
              className="group overflow-hidden rounded-lg border border-border bg-surface transition-colors open:border-primary/50 hover:border-primary/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left md:p-6 [&::-webkit-details-marker]:hidden">
                <h3 className="font-display text-base font-bold leading-snug md:text-lg">
                  {item.q}
                </h3>
                <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <div
                data-speakable="true"
                className="border-t border-border/70 px-5 pb-5 pt-4 md:px-6 md:pb-6"
              >
                <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                  {item.a}
                </p>
              </div>
            </details>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="mb-4 text-sm text-muted-foreground">
            Pilna awaria lub indywidualna wycena? Odbieramy całą dobę.
          </p>
          <a
            href={TEL}
            data-cta="faq_call_cta"
            className="inline-flex items-center gap-2 rounded-md bg-[var(--gradient-red)] px-6 py-3.5 font-semibold text-primary-foreground shadow-[var(--shadow-red)] transition-transform hover:scale-[1.02]"
          >
            <Phone className="h-5 w-5" />
            Zadzwoń 24/7: {PHONE}
          </a>
        </div>
      </div>
    </section>
  );
}
