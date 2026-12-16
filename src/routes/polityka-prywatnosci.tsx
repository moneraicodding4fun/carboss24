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

export const Route = createFileRoute("/polityka-prywatnosci")({
  head: () =>
    buildPageHead({
      path: "/polityka-prywatnosci",
      title: "Polityka Prywatności i Cookies (RODO) — CarBoss Tomaszewski",
      description:
        "Polityka prywatności i plików cookies serwisu wulkanizacjalaweta24.pl (CarBoss Natan Tomaszewski). Zasady przetwarzania danych osobowych zgodnie z RODO.",
      graph: [
        businessEntityNode(),
        websiteNode(),
        webPageNode({
          path: "/polityka-prywatnosci",
          name: "Polityka Prywatności i Cookies — CarBoss Tomaszewski",
          description: "Informacje o administratorze danych osobowych, celach przetwarzania, plikach cookies i prawach użytkownika zgodnie z RODO.",
        }),
        breadcrumbNode([
          { name: "Strona główna", path: "/" },
          { name: "Polityka prywatności", path: "/polityka-prywatnosci" },
        ]),
      ],
    }),
  component: PolitykaPrywatnosciComponent,
});

function PolitykaPrywatnosciComponent() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader ctaSource="privacy" />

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
            Polityka prywatności i plików cookies
          </h1>
          <p className="mt-3 text-base text-muted-foreground">
            Zasady przetwarzania danych osobowych w serwisie {SITE} zgodnie z Rozporządzeniem
            Parlamentu Europejskiego i Rady (UE) 2016/679 (RODO) oraz Prawem komunikacji
            elektronicznej.
          </p>
          <div className="mt-4 inline-flex rounded-lg border border-border bg-surface px-4 py-2 text-xs text-muted-foreground">
            Ostatnia aktualizacja: grudzień 2026
          </div>
        </div>

        <article className="mt-8 space-y-8 text-sm leading-relaxed text-muted-foreground md:text-base">
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-foreground">
              1. Administrator danych osobowych
            </h2>
            <p>
              Administratorem Twoich danych osobowych jest{" "}
              <strong className="text-foreground">{LEGAL_NAME}</strong> z siedzibą pod adresem:{" "}
              {ADDRESS.full}, woj. {ADDRESS.region}, Polska. Kontakt z Administratorem możliwy jest
              telefonicznie pod całodobowym numerem alarmowym{" "}
              <strong className="text-foreground">{PHONE_INTL}</strong>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-foreground">
              2. Jakie dane przetwarzamy i w jakim celu?
            </h2>
            <p>Przetwarzamy wyłącznie dane niezbędne do sprawnej realizacji zgłoszeń pomocy drogowej, holowania, mobilnej wulkanizacji oraz napraw warsztatowych:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong className="text-foreground">Zgłoszenia telefoniczne, WhatsApp, SMS i formularz oddzwonienia:</strong>{" "}
                numer telefonu, opis usterki, dobrowolnie udostępniona lokalizacja GPS — w celu
                udzielenia natychmiastowej pomocy drogowej i przedstawienia wyceny (art. 6 ust. 1
                lit. b RODO).
              </li>
              <li>
                <strong className="text-foreground">Rozliczenia, faktury VAT i szkody z OC sprawcy:</strong>{" "}
                dane identyfikacyjne pojazdu, dane do faktury, dane z oświadczenia sprawcy kolizji —
                w celu realizacji umowy, wypełnienia obowiązków podatkowych oraz rozliczenia z
                ubezpieczycielem (art. 6 ust. 1 lit. b oraz lit. c RODO).
              </li>
              <li>
                <strong className="text-foreground">Analityka i statystyka serwisu:</strong>{" "}
                zanonimizowane dane o ruchu na stronie (Google Analytics 4 / Google Tag Manager) —
                wyłącznie w celu poprawy szybkości, bezpieczeństwa i użyteczności strony (art. 6
                ust. 1 lit. f RODO).
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-foreground">
              3. Dobrowolna lokalizacja GPS
            </h2>
            <p>
              Funkcja wysyłania pinezki GPS („WhatsApp + Pinezka GPS”, „SMS z pinezką GPS” oraz
              opcjonalny przycisk GPS w formularzu oddzwonienia) uruchamia się wyłącznie na Twoje
              wyraźne kliknięcie i po udzieleniu jednorazowej zgody w przeglądarce. Współrzędne
              służą wyłącznie do szybkiego dojazdu lawety na miejsce awarii i nie są wykorzystywane
              do śledzenia w tle.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-foreground">
              4. Okres przechowywania i odbiorcy danych
            </h2>
            <p>
              Dane ze zgłoszeń przechowujemy przez czas niezbędny do wykonania usługi oraz
              dochodzenia lub obrony przed ewentualnymi roszczeniami, a dokumenty księgowe przez 5
              lat zgodnie z przepisami podatkowymi. Odbiorcami danych mogą być wyłącznie zaufani
              dostawcy hostingu, narzędzi analitycznych, biuro rachunkowe oraz — na Twoje zlecenie —
              towarzystwa ubezpieczeniowe przy rozliczeniu szkody z OC sprawcy.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-foreground">
              5. Twoje prawa na gruncie RODO
            </h2>
            <p>
              Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia
              przetwarzania, przenoszenia danych, wniesienia sprzeciwu oraz złożenia skargi do
              Prezesa Urzędu Ochrony Danych Osobowych (PUODO, ul. Stawki 2, 00-193 Warszawa).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-foreground">
              6. Pliki cookies
            </h2>
            <p>
              Serwis korzysta z technicznych plików cookies niezbędnych do prawidłowego wyświetlania
              strony oraz analitycznych plików cookies (Google Analytics 4 / GTM). Możesz w każdej
              chwili ograniczyć lub wyłączyć obsługę plików cookies w ustawieniach swojej
              przeglądarki internetowej.
            </p>
          </section>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
