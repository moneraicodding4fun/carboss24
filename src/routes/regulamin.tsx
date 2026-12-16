import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { ADDRESS, LEGAL_NAME, PHONE_INTL, SITE } from "@/lib/site-data";
import {
  breadcrumbNode,
  buildPageHead,
  businessEntityNode,
  webPageNode,
  websiteNode,
} from "@/lib/seo-schema";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const Route = createFileRoute("/regulamin")({
  head: () =>
    buildPageHead({
      path: "/regulamin",
      title: "Regulamin Świadczenia Usług — CarBoss Tomaszewski",
      description:
        "Regulamin świadczenia usług pomocy drogowej 24/7, holowania lawetą, mobilnej wulkanizacji i warsztatu mechanicznego CarBoss Natan Tomaszewski w Cychrach.",
      graph: [
        businessEntityNode(),
        websiteNode(),
        webPageNode({
          path: "/regulamin",
          name: "Regulamin Świadczenia Usług — CarBoss Tomaszewski",
          description:
            "Zasady zamawiania i realizacji usług pomocy drogowej, holowania, mobilnej wulkanizacji oraz napraw warsztatowych.",
        }),
        breadcrumbNode([
          { name: "Strona główna", path: "/" },
          { name: "Regulamin", path: "/regulamin" },
        ]),
      ],
    }),
  component: RegulaminComponent,
});

function RegulaminComponent() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader ctaSource="regulamin" />

      <main className="mx-auto max-w-4xl px-4 py-12 md:px-8 md:py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Powrót do strony głównej
        </Link>

        <div className="mt-6 border-b border-border pb-8">
          <span className="inline-block rounded-full border border-primary/45 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
            Dokumenty serwisu
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold uppercase tracking-tight md:text-5xl">
            Regulamin świadczenia usług
          </h1>
          <p className="mt-3 text-base text-muted-foreground">
            Zasady korzystania ze strony {SITE} oraz zamawiania i realizacji usług pomocy drogowej,
            holowania, mobilnej wulkanizacji i serwisu samochodowego.
          </p>
          <div className="mt-4 inline-flex rounded-lg border border-border bg-surface px-4 py-2 text-xs text-muted-foreground">
            Ostatnia aktualizacja: grudzień 2026
          </div>
        </div>

        <article className="mt-8 space-y-8 text-sm leading-relaxed text-muted-foreground md:text-base">
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-foreground">
              1. Postanowienia ogólne i Usługodawca
            </h2>
            <p>
              Usługi opisane w serwisie świadczy{" "}
              <strong className="text-foreground">{LEGAL_NAME}</strong>, {ADDRESS.full}, woj.{" "}
              {ADDRESS.region}, Polska, tel. alarmowy 24/7:{" "}
              <strong className="text-foreground">{PHONE_INTL}</strong>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-foreground">
              2. Zamawianie usług i wycena przed realizacją
            </h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Zgłoszenia przyjmowane są całodobowo telefonicznie, przez WhatsApp, SMS lub formularz
                oddzwonienia w serwisie.
              </li>
              <li>
                Ceny prezentowane w cenniku i kalkulatorze na stronie mają charakter orientacyjny.
                Wiążąca cena usługi ustalana jest indywidualnie z Klientem przed wyjazdem lawety
                lub przed rozpoczęciem naprawy warsztatowej.
              </li>
              <li>
                Klient zobowiązany jest do przekazania prawdziwych informacji o rodzaju pojazdu,
                jego masie, stanie technicznym (np. zablokowane koła, automat, położenie w rowie)
                oraz możliwie dokładnej lokalizacji.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-foreground">
              3. Rozliczenia, faktury VAT i OC sprawcy
            </h2>
            <p>
              Rozliczenie następuje po wykonaniu usługi gotówką (PLN lub EUR), kartą płatniczą,
              BLIK-iem lub przelewem na podstawie faktury VAT / paragonu. W przypadku szkody
              komunikacyjnej z winy innego uczestnika ruchu możliwa jest realizacja bezgotówkowa z
              polisy OC sprawcy po podpisaniu stosownego upoważnienia i przedstawieniu oświadczenia
              sprawcy lub notatki Policji.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-foreground">
              4. Bezpieczeństwo i odpowiedzialność podczas interwencji
            </h2>
            <p>
              Na drogach ekspresowych (S3) i autostradach (A2, A12, A10) Klient zobowiązany jest do
              przestrzegania zasad bezpieczeństwa (kamizelka odblaskowa, trójkąt, oczekiwanie za
              barierą energochłonną) do czasu przyjazdu oznakowanej lawety. Przed załadunkiem
              dokumentujemy stan pojazdu w zakresie widocznych uszkodzeń powypadkowych.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-foreground">
              5. Reklamacje i prawa konsumenta
            </h2>
            <p>
              Ewentualne reklamacje dotyczące wykonanej usługi holowania, wulkanizacji lub naprawy
              warsztatowej można zgłaszać telefonicznie pod numerem {PHONE_INTL} lub pisemnie na
              adres bazy ({ADDRESS.full}). Reklamacje rozpatrywane są niezwłocznie, nie później niż
              w terminie 14 dni kalendarzowych.
            </p>
          </section>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
