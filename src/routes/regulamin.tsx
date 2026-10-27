import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/regulamin")({
  head: () => ({
    meta: [
      { title: "Regulamin Usług - CarBoss Tomaszewski" },
      { name: "description", content: "Regulamin świadczenia usług pomocy drogowej, holowania i serwisu samochodowego przez CarBoss Tomaszewski." },
      { name: "robots", content: "index, follow" },
    ],
  }),
  component: RegulaminComponent,
});

function RegulaminComponent() {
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
        <h1 className="mb-8 text-4xl font-bold">Regulamin Usług</h1>

        <div className="space-y-8 text-muted-foreground">
          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">§1 Postanowienia ogólne</h2>
            <ol className="list-decimal list-inside space-y-2">
              <li>Niniejszy regulamin określa zasady świadczenia usług przez CarBoss Tomaszewski.</li>
              <li>Usługodawca prowadzi działalność gospodarczą w zakresie pomocy drogowej, holowania, serwisu i wulkanizacji.</li>
              <li>Korzystanie z usług jest równoznaczne z akceptacją niniejszego regulaminu.</li>
            </ol>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">§2 Zakres usług</h2>
            <ol className="list-decimal list-inside space-y-2">
              <li>Usługodawca świadczy usługi pomocy drogowej 24 godziny na dobę, 7 dni w tygodniu.</li>
              <li>Zakres usług obejmuje:
                <ul className="ml-6 mt-2 list-disc space-y-1">
                  <li>Holowanie pojazdów</li>
                  <li>Uruchomienie pojazdu</li>
                  <li>Serwis i naprawy mechaniczne</li>
                  <li>Wulkanizacja</li>
                  <li>Transport awaryjny</li>
                </ul>
              </li>
              <li>Usługi świadczone są na terenie Cychry, Dębna, Kostrzyna oraz autostrady S3.</li>
            </ol>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">§3 Zlecenie usługi</h2>
            <ol className="list-decimal list-inside space-y-2">
              <li>Zlecenie usługi następuje poprzez kontakt telefoniczny pod numerem: 789 225 792.</li>
              <li>Klient zobowiązany jest do podania dokładnej lokalizacji oraz opisu problemu.</li>
              <li>Usługodawca określa orientacyjny czas dojazdu (20-30 minut).</li>
              <li>Ostateczna cena usługi ustalana jest po oględzinach pojazdu.</li>
            </ol>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">§4 Płatności</h2>
            <ol className="list-decimal list-inside space-y-2">
              <li>Płatność za usługę następuje po jej wykonaniu.</li>
              <li>Akceptowane formy płatności: gotówka, przelew bankowy.</li>
              <li>Na życzenie klienta wystawiana jest faktura VAT.</li>
              <li>Cennik usług dostępny jest po kontakcie telefonicznym.</li>
            </ol>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">§5 Odpowiedzialność</h2>
            <ol className="list-decimal list-inside space-y-2">
              <li>Usługodawca posiada ubezpieczenie odpowiedzialności cywilnej.</li>
              <li>Usługodawca nie ponosi odpowiedzialności za szkody powstałe wskutek niewłaściwego użytkowania pojazdu przez klienta.</li>
              <li>Klient ponosi odpowiedzialność za podanie prawdziwych informacji dotyczących stanu pojazdu.</li>
              <li>Usługodawca zastrzega sobie prawo do odmowy wykonania usługi w przypadku zagrożenia bezpieczeństwa.</li>
            </ol>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">§6 Reklamacje</h2>
            <ol className="list-decimal list-inside space-y-2">
              <li>Reklamacje należy zgłaszać telefonicznie pod numerem 789 225 792.</li>
              <li>Reklamacje rozpatrywane są w terminie do 14 dni roboczych.</li>
              <li>Klient otrzymuje informację zwrotną o sposobie rozpatrzenia reklamacji.</li>
            </ol>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">§7 Postanowienia końcowe</h2>
            <ol className="list-decimal list-inside space-y-2">
              <li>Usługodawca zastrzega sobie prawo do zmiany regulaminu.</li>
              <li>Zmiany regulaminu wchodzą w życie z dniem ich publikacji na stronie internetowej.</li>
              <li>W sprawach nieuregulowanych w niniejszym regulaminie mają zastosowanie przepisy prawa polskiego.</li>
            </ol>
          </section>

          <section className="pt-8 border-t border-border/60">
            <p className="text-sm">
              <strong>CarBoss Tomaszewski</strong><br />
              Telefon: 789 225 792<br />
              Dostępność: 24/7
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
