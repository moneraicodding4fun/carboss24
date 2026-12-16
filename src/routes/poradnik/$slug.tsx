import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Lightbulb,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from "lucide-react";
import { DRIVER_GUIDES, guideBySlug, guideHead } from "@/lib/guides-seo";
import { SERVICE_PILLARS } from "@/lib/services-seo";
import { LOCAL_AREAS } from "@/lib/local-seo";
import { FOUNDER_NAME, PHONE, TEL } from "@/lib/site-data";
import { buildWhatsAppHref } from "@/lib/tracking";
import { CrawlableFaq, SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const Route = createFileRoute("/poradnik/$slug")({
  loader: ({ params }) => {
    const guide = guideBySlug(params.slug);
    if (!guide) throw notFound();
    return { guide };
  },
  head: ({ loaderData }) => {
    if (!loaderData?.guide) return {};
    return guideHead(loaderData.guide);
  },
  component: GuideDetailPage,
});

function GuideDetailPage() {
  const { guide } = Route.useLoaderData();

  const relatedServices = guide.relatedServiceSlugs
    .map((s) => SERVICE_PILLARS.find((x) => x.slug === s))
    .filter((x): x is (typeof SERVICE_PILLARS)[number] => Boolean(x));

  const relatedAreas = guide.relatedLocalSlugs
    .map((a) => LOCAL_AREAS.find((x) => x.slug === a))
    .filter((x): x is (typeof LOCAL_AREAS)[number] => Boolean(x));

  const otherGuides = DRIVER_GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader ctaSource={`guide_${guide.slug}`} />

      <main>
        <article className="mx-auto max-w-4xl px-4 py-12 md:px-8 md:py-16">
          <nav
            aria-label="Ścieżka nawigacji"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
          >
            <Link to="/" className="hover:text-primary">
              Strona główna
            </Link>
            <span>/</span>
            <Link to="/poradnik" className="hover:text-primary">
              Poradnik kierowcy
            </Link>
            <span>/</span>
            <span className="text-foreground line-clamp-1">{guide.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="rounded bg-primary/15 px-2.5 py-1 font-semibold text-primary">
              {guide.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {guide.readTimeMin} min czytania
            </span>
            <span className="inline-flex items-center gap-1">
              <User className="h-3.5 w-3.5" />
              Autor: {FOUNDER_NAME} (CarBoss)
            </span>
            <time dateTime={guide.updatedAt}>Aktualizacja: {guide.updatedAt}</time>
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight md:text-5xl">
            {guide.title}
          </h1>

          {/* Direct Answer / AI Overview & Featured Snippet Box */}
          <div
            data-speakable="true"
            className="mt-6 rounded-xl border border-primary/40 bg-primary/10 p-5 md:p-6"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
              <Lightbulb className="h-4 w-4" />
              Szybka odpowiedź (najważniejsze w 15 sekund)
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-foreground md:text-base">
              {guide.quickAnswer}
            </p>
          </div>

          {/* Emergency quick strip */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface px-5 py-4">
            <span className="text-xs font-semibold text-muted-foreground">
              Stoisz właśnie na trasie i potrzebujesz pilnej pomocy 24/7?
            </span>
            <div className="flex flex-wrap gap-2">
              <a
                href={TEL}
                data-cta={`guide_top_call_${guide.slug}`}
                className="inline-flex items-center gap-1.5 rounded-md bg-[var(--gradient-red)] px-4 py-2 text-xs font-bold text-primary-foreground shadow-[var(--shadow-red)]"
              >
                <Phone className="h-3.5 w-3.5" />
                {PHONE}
              </a>
              <a
                href={buildWhatsAppHref(undefined, guide.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/45 bg-emerald-600/15 px-3.5 py-2 text-xs font-bold text-emerald-400"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp + GPS
              </a>
            </div>
          </div>

          {/* Article sections */}
          <div className="mt-10 space-y-10">
            {guide.sections.map((sec) => (
              <section key={sec.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-muted-foreground">
                    {p}
                  </p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="space-y-2.5 rounded-xl border border-border bg-surface p-5">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* HowTo visual checklist */}
          {guide.steps && guide.steps.length > 0 && (
            <section className="mt-10 rounded-xl border border-border bg-surface p-6 md:p-8">
              <h2 className="font-display text-2xl font-bold">Checklista krok po kroku</h2>
              <ol className="mt-5 space-y-4">
                {guide.steps.map((st, idx) => (
                  <li key={st.name} className="flex items-start gap-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/15 font-display text-sm font-bold text-primary">
                      {idx + 1}
                    </span>
                    <div>
                      <div className="font-display text-base font-bold text-foreground">
                        {st.name}
                      </div>
                      <p className="mt-0.5 text-sm text-muted-foreground">{st.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Contextual links to services & cities */}
          <section className="mt-12 grid gap-6 border-t border-border pt-10 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="font-display text-lg font-bold">Powiązane usługi CarBoss</h3>
              <ul className="mt-4 space-y-2">
                {relatedServices.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={`/${s.slug}` as string}
                      className="flex items-center justify-between rounded-md border border-border bg-surface-elevated px-3.5 py-2.5 text-sm font-semibold hover:border-primary hover:text-primary"
                    >
                      <span>{s.shortName}</span>
                      <ArrowRight className="h-4 w-4 text-primary" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold">
                <MapPin className="h-4 w-4 text-primary" />
                Gdzie pomagamy w tym zakresie?
              </h3>
              <ul className="mt-4 space-y-2">
                {relatedAreas.map((a) => (
                  <li key={a.slug}>
                    <Link
                      to={`/${a.slug}` as string}
                      className="flex items-center justify-between rounded-md border border-border bg-surface-elevated px-3.5 py-2.5 text-sm font-semibold hover:border-primary hover:text-primary"
                    >
                      <span>Pomoc drogowa {a.city}</span>
                      <span className="text-xs text-muted-foreground">{a.etaMinutes}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Back & More guides */}
          <div className="mt-10 border-t border-border pt-8">
            <h3 className="font-display text-xl font-bold">Inne przydatne poradniki</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {otherGuides.map((og) => (
                <Link
                  key={og.slug}
                  to="/poradnik/$slug"
                  params={{ slug: og.slug }}
                  className="rounded-lg border border-border bg-surface p-4 text-sm font-semibold leading-snug transition-colors hover:border-primary hover:text-primary"
                >
                  {og.title}
                </Link>
              ))}
            </div>
            <Link
              to="/poradnik"
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              Wróć do listy wszystkich poradników
            </Link>
          </div>
        </article>

        {guide.faqs.length > 0 && (
          <CrawlableFaq
            items={guide.faqs}
            eyebrow="Pytania do poradnika"
            title="Najczęstsze pytania"
            titleMuted="kierowców"
          />
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
