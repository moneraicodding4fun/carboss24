import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  Tag,
} from "lucide-react";
import { PHONE, TEL } from "@/lib/site-data";
import { SERVICE_PILLARS, serviceBySlug } from "@/lib/services-seo";
import { LOCAL_AREAS } from "@/lib/local-seo";
import { DRIVER_GUIDES } from "@/lib/guides-seo";
import { buildWhatsAppHref } from "@/lib/tracking";
import { openCallbackModal } from "@/components/EmergencyLeadTools";
import { CrawlableFaq, SiteFooter, SiteHeader } from "@/components/SiteChrome";

export function ServicePillarPage({ slug }: { slug: string }) {
  const s = serviceBySlug(slug);
  const relatedAreas = s.relatedLocalSlugs
    .map((a) => LOCAL_AREAS.find((x) => x.slug === a))
    .filter((x): x is (typeof LOCAL_AREAS)[number] => Boolean(x));
  const relatedGuides = s.relatedGuideSlugs
    .map((g) => DRIVER_GUIDES.find((x) => x.slug === g))
    .filter((x): x is (typeof DRIVER_GUIDES)[number] => Boolean(x));
  const relatedServices = s.relatedServiceSlugs
    .map((r) => SERVICE_PILLARS.find((x) => x.slug === r))
    .filter((x): x is (typeof SERVICE_PILLARS)[number] => Boolean(x));

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader ctaSource={`service_${slug}`} />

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
              <span className="text-foreground">{s.shortName}</span>
            </nav>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              {s.badge}
            </div>

            <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-tight md:text-6xl">
              {s.h1} <span className="text-gradient-red">{s.h1Accent}</span>
            </h1>

            <p
              data-speakable="true"
              className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              {s.intro}
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold">
              <span className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3.5 py-2 text-foreground">
                <Tag className="h-4 w-4 text-primary" />
                {s.priceHint}
              </span>
              <span className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3.5 py-2 text-foreground">
                <Clock className="h-4 w-4 text-primary" />
                {s.etaHint}
              </span>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={TEL}
                data-cta={`service_hero_call_${slug}`}
                className="pulse-red inline-flex items-center justify-center gap-3 rounded-md bg-[var(--gradient-red)] px-6 py-4 text-base font-bold tracking-wide text-primary-foreground shadow-[var(--shadow-red-lg)] transition-transform hover:scale-[1.02]"
              >
                <Phone className="h-5 w-5" />
                ZADZWOŃ 24/7: {PHONE}
              </a>
              <a
                href={buildWhatsAppHref(undefined, s.shortName)}
                target="_blank"
                rel="noopener noreferrer"
                data-cta={`service_hero_wa_${slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-emerald-500/50 bg-emerald-600/15 px-5 py-4 text-base font-bold text-emerald-400 hover:bg-emerald-600/25"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp + Pinezka GPS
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
          </div>
        </section>

        {/* Detailed Overview + Highlights */}
        <section className="border-b border-border/60 py-16 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 className="font-display text-3xl font-bold md:text-4xl">
                Jak realizujemy usługę w CarBoss?
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
                {s.detailsParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-5">
                <Link
                  to="/cennik"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  Sprawdź pełny cennik i kalkulator szacunkowy 2026 <ArrowRight className="h-4 w-4" />
                </Link>
                {slug === "mobilna-wulkanizacja" && (
                  <Link
                    to="/wulkanizacja-kostrzyn-nad-odra"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary hover:underline"
                  >
                    Wulkanizacja Kostrzyn nad Odrą 24/7 (KSSSE / Granica) <ArrowRight className="h-4 w-4 text-primary" />
                  </Link>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-surface p-6 md:p-8">
              <h3 className="font-display text-xl font-bold">Dlaczego kierowcy wybierają CarBoss?</h3>
              <ul className="mt-5 space-y-3.5">
                {s.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm leading-relaxed text-foreground">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Capabilities Grid */}
        <section className="border-b border-border/60 bg-surface/20 py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="mb-10 max-w-2xl">
              <div className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Zakres realizacji
              </div>
              <h2 className="font-display text-3xl font-bold md:text-4xl">
                Co dokładnie wykonujemy?
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {s.capabilities.map((cap) => (
                <article
                  key={cap.title}
                  className="rounded-lg border border-border bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-primary/60"
                >
                  <h3 className="font-display text-xl font-bold">{cap.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{cap.desc}</p>
                  <a
                    href={TEL}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                  >
                    Zamów: {PHONE} <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Step HowTo Process */}
        <section className="border-b border-border/60 py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="mb-12 text-center">
              <div className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Krok po kroku
              </div>
              <h2 className="font-display text-3xl font-bold md:text-4xl">Jak to działa?</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {s.steps.map((step, idx) => (
                <div
                  key={step.name}
                  className="rounded-xl border border-border bg-surface p-6 text-center"
                >
                  <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full border-2 border-primary bg-background font-display text-xl font-bold text-primary">
                    0{idx + 1}
                  </div>
                  <h3 className="font-display text-lg font-bold">{step.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Internal Cross-Linking Hub: Local Areas + Guides + Related Services */}
        <section className="border-b border-border/60 bg-surface/30 py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 md:px-8 lg:grid-cols-3">
            <div className="rounded-xl border border-border bg-surface p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                <MapPin className="h-4 w-4" />
                Główne strefy dojazdu
              </div>
              <ul className="mt-4 space-y-2.5">
                {relatedAreas.map((a) => (
                  <li key={a.slug}>
                    <Link
                      to={`/${a.slug}` as string}
                      className="flex items-center justify-between rounded-md border border-border bg-surface-elevated px-3.5 py-2.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
                    >
                      <span>Pomoc drogowa {a.city}</span>
                      <span className="text-xs text-muted-foreground">{a.etaMinutes}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to="/obszar-dzialania"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                Wszystkie 16 miejscowości i tras →
              </Link>
            </div>

            <div className="rounded-xl border border-border bg-surface p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                <BookOpen className="h-4 w-4" />
                Powiązane poradniki
              </div>
              <ul className="mt-4 space-y-2.5">
                {relatedGuides.map((g) => (
                  <li key={g.slug}>
                    <Link
                      to="/poradnik/$slug"
                      params={{ slug: g.slug }}
                      className="block rounded-md border border-border bg-surface-elevated px-3.5 py-2.5 text-sm font-medium leading-snug transition-colors hover:border-primary hover:text-primary"
                    >
                      {g.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to="/poradnik"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                Wszystkie 12 poradników kierowcy →
              </Link>
            </div>

            <div className="rounded-xl border border-border bg-surface p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                Powiązane usługi CarBoss
              </div>
              <ul className="mt-4 space-y-2.5">
                {relatedServices.map((rs) => (
                  <li key={rs.slug}>
                    <Link
                      to={`/${rs.slug}` as string}
                      className="flex items-center justify-between rounded-md border border-border bg-surface-elevated px-3.5 py-2.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
                    >
                      <span>{rs.shortName}</span>
                      <ArrowRight className="h-4 w-4 text-primary" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to="/cennik"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                Przejdź do cennika i kalkulatora →
              </Link>
            </div>
          </div>
        </section>

        {/* Crawlable Service FAQ */}
        <CrawlableFaq
          items={s.faqs}
          eyebrow={`FAQ — ${s.shortName}`}
          title="Najczęstsze pytania"
          titleMuted="o tę usługę"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
