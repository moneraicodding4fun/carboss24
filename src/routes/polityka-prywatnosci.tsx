import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/polityka-prywatnosci")({
  head: () => ({
    meta: [
      { title: "Polityka Prywatności - CarBoss Tomaszewski" },
      { name: "description", content: "Polityka prywatności i ochrony danych osobowych CarBoss Tomaszewski - pomoc drogowa, holowanie, serwis." },
      { name: "robots", content: "index, follow" },
    ],
  }),
  component: PolitykaPrywatnosciComponent,
});

function PolitykaPrywatnosciComponent() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-4xl items-center px-4">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Powrót do strony głównej
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12">
        <h1 className="mb-8 text-4xl font-bold">Polityka Prywatności</h1>

        <div className="space-y-8 text-muted-foreground">
          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">1. Informacje ogólne</h2>
            <p>Niniejsza Polityka Prywatności określa zasady przetwarzania i ochrony danych osobowych przekazanych przez Użytkowników w związku z korzystaniem z usług świadczonych przez CarBoss Tomaszewski.</p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">2. Administrator danych</h2>
            <p>Administratorem danych osobowych jest CarBoss Tomaszewski.</p>
            <p className="mt-2">Kontakt z Administratorem możliwy jest pod numerem telefonu: 789 225 792.</p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">3. Zakres zbieranych danych</h2>
            <p>Administrator może przetwarzać następujące dane osobowe:</p>
            <ul className="mt-2 ml-6 list-disc space-y-1">
              <li>Imię i nazwisko</li>
              <li>Numer telefonu</li>
              <li>Lokalizacja awarii pojazdu</li>
              <li>Numer rejestracyjny pojazdu</li>
              <li>Dane niezbędne do wystawienia faktury (w przypadku żądania faktury VAT)</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">4. Cel przetwarzania danych</h2>
            <p>Dane osobowe przetwarzane są w celu:</p>
            <ul className="mt-2 ml-6 list-disc space-y-1">
              <li>Realizacji usług pomocy drogowej</li>
              <li>Kontaktu z klientem</li>
              <li>Wystawienia dokumentów księgowych (faktur)</li>
              <li>Dochodzenia roszczeń i obrony przed roszczeniami</li>
              <li>Spełnienia obowiązków prawnych ciążących na Administratorze</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">5. Podstawa prawna przetwarzania</h2>
            <p>Dane osobowe przetwarzane są na podstawie:</p>
            <ul className="mt-2 ml-6 list-disc space-y-1">
              <li>Art. 6 ust. 1 lit. b) RODO - wykonanie umowy</li>
              <li>Art. 6 ust. 1 lit. c) RODO - obowiązek prawny</li>
              <li>Art. 6 ust. 1 lit. f) RODO - prawnie uzasadniony interes Administratora</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">6. Okres przechowywania danych</h2>
            <p>Dane osobowe przechowywane są:</p>
            <ul className="mt-2 ml-6 list-disc space-y-1">
              <li>Przez okres niezbędny do realizacji usługi</li>
              <li>Przez okres wymagany przepisami prawa (np. przepisy podatkowe - 5 lat)</li>
              <li>Do czasu wycofania zgody (jeśli przetwarzanie odbywa się na podstawie zgody)</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">7. Udostępnianie danych</h2>
            <p>Dane osobowe mogą być udostępniane:</p>
            <ul className="mt-2 ml-6 list-disc space-y-1">
              <li>Podmiotom świadczącym usługi księgowe</li>
              <li>Firmom ubezpieczeniowym (w razie szkody)</li>
              <li>Organom uprawnionym na podstawie przepisów prawa</li>
            </ul>
            <p className="mt-2">Administrator nie przekazuje danych osobowych do państw trzecich ani organizacji międzynarodowych.</p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">8. Prawa użytkownika</h2>
            <p>Użytkownik ma prawo do:</p>
            <ul className="mt-2 ml-6 list-disc space-y-1">
              <li>Dostępu do swoich danych osobowych</li>
              <li>Sprostowania danych</li>
              <li>Usunięcia danych ("prawo do bycia zapomnianym")</li>
              <li>Ograniczenia przetwarzania</li>
              <li>Przenoszenia danych</li>
              <li>Wniesienia sprzeciwu wobec przetwarzania</li>
              <li>Cofnięcia zgody (jeśli przetwarzanie odbywa się na podstawie zgody)</li>
              <li>Wniesienia skargi do organu nadzorczego (UODO)</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">9. Pliki cookies</h2>
            <p>Strona internetowa może wykorzystywać pliki cookies w celu:</p>
            <ul className="mt-2 ml-6 list-disc space-y-1">
              <li>Zapewnienia prawidłowego działania strony</li>
              <li>Analizy ruchu na stronie</li>
              <li>Dostosowania treści do preferencji użytkownika</li>
            </ul>
            <p className="mt-2">Użytkownik może zarządzać plikami cookies poprzez ustawienia przeglądarki.</p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">10. Bezpieczeństwo danych</h2>
            <p>Administrator stosuje odpowiednie środki techniczne i organizacyjne zapewniające bezpieczeństwo przetwarzanych danych osobowych, w tym ochronę przed ich nieuprawnionym ujawnieniem, utratą czy zniszczeniem.</p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">11. Zmiany polityki prywatności</h2>
            <p>Administrator zastrzega sobie prawo do wprowadzania zmian w Polityce Prywatności. Aktualna wersja dostępna jest na stronie internetowej.</p>
          </section>

          <section className="pt-8 border-t border-border/60">
            <p className="text-sm">
              <strong>CarBoss Tomaszewski</strong><br />
              Telefon: 789 225 792<br />
              Dostępność: 24/7
            </p>
            <p className="text-sm mt-4">Data ostatniej aktualizacji: 27.10.2024</p>
          </section>
        </div>
      </main>
    </div>
  );
}
