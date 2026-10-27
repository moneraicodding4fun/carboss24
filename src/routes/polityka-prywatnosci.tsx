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

      <main className="mx-auto max-w-[900px] px-5 py-0">
        <div className="py-11 px-0 pb-2.5">
          <span className="inline-block font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[11px] tracking-[0.22em] uppercase text-[#e2231a] border border-[rgba(226,35,26,0.45)] rounded-full py-1.5 px-3 mb-4">Dokumenty serwisu</span>
          <h1 className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(28px,5vw,42px)] leading-[1.1] m-0 mb-3.5 text-white uppercase tracking-[0.02em]">Polityka prywatności<br />i plików cookies</h1>
          <p className="text-muted-foreground text-[17px]">Kto, jakie Twoje dane, w jakim celu i jak długo przetwarza — napisane prostym językiem, zgodnie z RODO oraz Prawem komunikacji elektronicznej.</p>
          <div className="flex flex-wrap gap-2 text-[13px] text-muted-foreground mt-4 pt-3.5 px-4 pb-3.5 border border-border/60 rounded-xl bg-[#141418]">
            <div><strong className="text-white font-semibold">Wersja:</strong> 1.0</div>
            <div><strong className="text-white font-semibold">Obowiązuje od:</strong> 27 października 2026 r.</div>
            <div><strong className="text-white font-semibold">Dotyczy serwisu:</strong> www.wulkanizacjalaweta24.pl</div>
            <div><strong className="text-white font-semibold">Administrator:</strong> Natan Tomaszewski, NIP 5971766701</div>
          </div>
        </div>

        <nav className="bg-[#141418] border border-border/60 rounded-xl py-4 px-5 my-6 mb-2" aria-label="Spis treści">
          <h2 className="m-0 mb-2.5 border-0 p-0 text-[15px] tracking-[0.1em] font-['Oswald','Arial_Narrow',Impact,sans-serif] text-white uppercase">Spis treści</h2>
          <ol className="md:columns-2 md:gap-7 m-0 pl-5 text-[14.5px]">
            <li className="mb-1.5"><a href="#adm" className="text-[#ff6a5e] hover:underline">Kto jest administratorem Twoich danych</a></li>
            <li className="mb-1.5"><a href="#def" className="text-[#ff6a5e] hover:underline">Definicje</a></li>
            <li className="mb-1.5"><a href="#zakres" className="text-[#ff6a5e] hover:underline">Jakie dane zbieramy i skąd je mamy</a></li>
            <li className="mb-1.5"><a href="#cele" className="text-[#ff6a5e] hover:underline">Cele, podstawy prawne i okresy przechowywania</a></li>
            <li className="mb-1.5"><a href="#dobrowolnosc" className="text-[#ff6a5e] hover:underline">Czy musisz podawać dane</a></li>
            <li className="mb-1.5"><a href="#odbiorcy" className="text-[#ff6a5e] hover:underline">Kto może otrzymać Twoje dane</a></li>
            <li className="mb-1.5"><a href="#pozaeog" className="text-[#ff6a5e] hover:underline">Przekazywanie danych poza EOG</a></li>
            <li className="mb-1.5"><a href="#cookies" className="text-[#ff6a5e] hover:underline">Pliki cookies i technologie lokalne</a></li>
            <li className="mb-1.5"><a href="#prawa" className="text-[#ff6a5e] hover:underline">Twoje prawa</a></li>
            <li className="mb-1.5"><a href="#bezpieczenstwo" className="text-[#ff6a5e] hover:underline">Jak chronimy dane</a></li>
            <li className="mb-1.5"><a href="#profilowanie" className="text-[#ff6a5e] hover:underline">Profilowanie i decyzje automatyczne</a></li>
            <li className="mb-1.5"><a href="#telefon" className="text-[#ff6a5e] hover:underline">Rozmowy telefoniczne i korespondencja</a></li>
            <li className="mb-1.5"><a href="#zmiany" className="text-[#ff6a5e] hover:underline">Zmiany polityki</a></li>
            <li className="mb-1.5"><a href="#kontakt" className="text-[#ff6a5e] hover:underline">Kontakt</a></li>
            <li className="mb-1.5"><a href="#zalacznik" className="text-[#ff6a5e] hover:underline">Załącznik: klauzula informacyjna w skrócie</a></li>
          </ol>
        </nav>

        <h2 id="adm" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-9 mb-3 text-white uppercase tracking-[0.03em] pl-3.5 border-l-4 border-[#e2231a]">§ 1. Kto jest administratorem Twoich danych</h2>
        <p className="m-0 mb-3">Administratorem danych osobowych przetwarzanych w związku z korzystaniem z serwisu internetowego <strong>www.wulkanizacjalaweta24.pl</strong> (dalej: <strong>Serwis</strong>) oraz w związku z kontaktem i realizacją usług jest:</p>
        <div className="bg-[#141418] border border-border/60 rounded-xl py-4 px-5 my-4">
          <h3 className="text-base my-5 mt-0 mb-2 text-white">Natan Tomaszewski</h3>
          <p className="m-0 mb-3">
            Przedsiębiorca prowadzący jednoosobową działalność gospodarczą pod nazwą <strong>CarBoss Tomaszewski</strong><br />
            <strong>NIP:</strong> 5971766701 &nbsp;|&nbsp; <strong>REGON:</strong> 545849992<br />
            <strong>Adres (warsztat i miejsce świadczenia usług):</strong> ul. Słoneczna 3A, 74-404 Cychry, Polska<br />
            <strong>Adres do korespondencji i doręczeń:</strong> ul. Słoneczna 2B/2, 74-404 Cychry, Polska<br />
            <strong>Telefon (24/7):</strong> <a href="tel:+48789225792" className="text-[#ff6a5e] hover:underline">+48 789 225 792</a><br />
            <strong>E-mail:</strong> <a href="mailto:kontakt@wulkanizacjalaweta24.pl" className="text-[#ff6a5e] hover:underline">kontakt@wulkanizacjalaweta24.pl</a>
          </p>
        </div>
        <p className="m-0 mb-3">Administrator <strong>nie wyznaczył Inspektora Ochrony Danych (IOD)</strong> — nie ma takiego obowiązku, a przetwarzane dane nie mają charakteru, który by tego wymagał. We wszelkich sprawach dotyczących danych osobowych możesz kontaktować się bezpośrednio z Administratorem pod wskazanym wyżej numerem telefonu lub adresem e-mail.</p>

        <h2 id="def" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-9 mb-3 text-white uppercase tracking-[0.03em] pl-3.5 border-l-4 border-[#e2231a]">§ 2. Definicje</h2>
        <ul className="m-0 mb-3.5 pl-5.5">
          <li className="m-0 mb-1.5"><strong>Administrator</strong> — Natan Tomaszewski, CarBoss Tomaszewski, dane wskazane w § 1.</li>
          <li className="m-0 mb-1.5"><strong>Serwis</strong> — strona internetowa dostępna pod adresem www.wulkanizacjalaweta24.pl wraz z jej podstronami.</li>
          <li className="m-0 mb-1.5"><strong>Użytkownik</strong> — każda osoba odwiedzająca Serwis.</li>
          <li className="m-0 mb-1.5"><strong>Klient</strong> — osoba fizyczna, w tym konsument, osoba fizyczna prowadząca działalność gospodarczą, a także osoba fizyczna podejmująca czynności za osobę prawną, która zamawia usługę lub kontaktuje się z Administratorem.</li>
          <li className="m-0 mb-1.5"><strong>Dane osobowe</strong> — wszelkie informacje o zidentyfikowanej lub możliwej do zidentyfikowania osobie fizycznej.</li>
          <li className="m-0 mb-1.5"><strong>RODO</strong> — rozporządzenie Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. (ogólne rozporządzenie o ochronie danych).</li>
          <li className="m-0 mb-1.5"><strong>PKE</strong> — ustawa z dnia 12 lipca 2024 r. Prawo komunikacji elektronicznej (Dz.U. z 2024 r. poz. 1221 ze zm.), regulująca m.in. pliki cookies (art. 399 i art. 400) oraz marketing bezpośredni (art. 398).</li>
          <li className="m-0 mb-1.5"><strong>Usługa</strong> — pomoc drogowa, holowanie, mobilna wulkanizacja, mobilny mechanik, serwis warsztatowy, wulkanizacja stacjonarna, serwis TIR i inne usługi świadczone przez Administratora.</li>
        </ul>

        <h2 id="zakres" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-9 mb-3 text-white uppercase tracking-[0.03em] pl-3.5 border-l-4 border-[#e2231a]">§ 3. Jakie dane zbieramy i skąd je mamy</h2>
        <p className="m-0 mb-3">Charakter Serwisu jest informacyjny: <strong>Serwis nie zawiera formularza kontaktowego, nie pozwala na zakładanie konta, nie prowadzi newslettera ani sprzedaży online</strong>. Kontakt z Administratorem odbywa się wyłącznie przez telefon lub e-mail. Dlatego zbieramy tylko te dane, które są rzeczywiście potrzebne przy kontakcie oraz przy realizacji usługi.</p>

        <h3 className="text-base my-5 mb-2 text-white">1. Dane zbierane automatycznie podczas odwiedzin Serwisu</h3>
        <ul className="m-0 mb-3.5 pl-5.5">
          <li className="m-0 mb-1.5">adres IP oraz informacje o protokole i połączeniu sieciowym,</li>
          <li className="m-0 mb-1.5">data i godzina żądania oraz odwiedzany adres strony,</li>
          <li className="m-0 mb-1.5">typ i wersja przeglądarki, system operacyjny, typ i rozdzielczość urządzenia, język przeglądarki,</li>
          <li className="m-0 mb-1.5">informacje o błędach technicznych, zdarzeniach bezpieczeństwa i ewentualnie informacje o stronie odsyłającej,</li>
          <li className="m-0 mb-1.5">identyfikatory techniczne zapisywane przez dostawców zewnętrznych elementów Serwisu (patrz § 8).</li>
        </ul>
        <p className="text-[13.5px] text-muted-foreground m-0 mb-3">Dane te są generowane automatycznie przez protokoły sieciowe i zapisywane w logach dostawcy hostingu. Nie służą do identyfikacji konkretnej osoby — służą do utrzymania, codziennego przeglądu, diagnozowania awarii i bezpieczeństwa Serwisu.</p>

        <h3 className="text-base my-5 mb-2 text-white">2. Dane przekazywane dobrowolnie przy kontakcie</h3>
        <ul className="m-0 mb-3.5 pl-5.5">
          <li className="m-0 mb-1.5"><strong>dane identyfikacyjne:</strong> imię i nazwisko, a w przypadku firm — nazwa firmy, NIP,</li>
          <li className="m-0 mb-1.5"><strong>dane kontaktowe:</strong> numer telefonu, adres e-mail, adres,</li>
          <li className="m-0 mb-1.5"><strong>dane dotyczące sprawy:</strong> treść zapytania lub zgłoszenia, lokalizacja pojazdu (trasa, kilometr, miejscowość, współrzędne), marka, model i numer rejestracyjny pojazdu, opis awarii, oczekiwany termin,</li>
          <li className="m-0 mb-1.5"><strong>dane do dokumentacji:</strong> dane potrzebne do wystawienia faktury, dane do rozliczeń, dokumenty reklamacyjne,</li>
          <li className="m-0 mb-1.5"><strong>inne dane, które podasz sam</strong> w rozmowie telefonicznej lub w wiadomości (np. dane innej osoby — współpasażera lub posiadacza pojazdu).</li>
        </ul>

        <h3 className="text-base my-5 mb-2 text-white">3. Źródła danych</h3>
        <ul className="m-0 mb-3.5 pl-5.5">
          <li className="m-0 mb-1.5">bezpośrednio od Ciebie — w rozmowie telefonicznej, w wiadomości e-mail, w korespondencji i przy wydaniu pojazdu do naprawy,</li>
          <li className="m-0 mb-1.5">automatycznie — z logów serwera i urządzenia, z którego korzystasz (jak w pkt 1),</li>
          <li className="m-0 mb-1.5">od podmiotów trzecich — gdy zgłoszenie składa ubezpieczyciel, asystor, inna firma lub osoba działająca w Twoim imieniu; wtedy źródłem danych jest ta osoba, a my informujemy na jakiej podstawie je otrzymaliśmy,</li>
          <li className="m-0 mb-1.5">z rejestrów publicznych i Twoich publicznych danych — gdy usługa jest rozliczana z firmą i wystawienie faktury wymaga danych z rejestru (np. Białej listy podatników VAT).</li>
        </ul>
        <p className="text-[13.5px] text-muted-foreground m-0 mb-3">Nie zbieramy danych szczególnych kategorii (np. o zdrowiu, światopoglądzie, orientacji) i nie wymagamy ich od Ciebie — prosimy, by nie przesyłać ich w wiadomościach.</p>

        <h2 id="cele" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-9 mb-3 text-white uppercase tracking-[0.03em] pl-3.5 border-l-4 border-[#e2231a]">§ 4. Cele, podstawy prawne i okresy przechowywania</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse my-3.5 mb-4 text-[14.5px]">
            <thead>
              <tr>
                <th className="text-left align-top py-2.5 px-3 border border-border/60 bg-[#1b1b21] text-white font-semibold text-[13px] uppercase tracking-[0.04em]" style={{width: '26%'}}>Cel przetwarzania</th>
                <th className="text-left align-top py-2.5 px-3 border border-border/60 bg-[#1b1b21] text-white font-semibold text-[13px] uppercase tracking-[0.04em]" style={{width: '30%'}}>Podstawa prawna (RODO)</th>
                <th className="text-left align-top py-2.5 px-3 border border-border/60 bg-[#1b1b21] text-white font-semibold text-[13px] uppercase tracking-[0.04em]" style={{width: '22%'}}>Zakres danych</th>
                <th className="text-left align-top py-2.5 px-3 border border-border/60 bg-[#1b1b21] text-white font-semibold text-[13px] uppercase tracking-[0.04em]" style={{width: '22%'}}>Okres przechowywania</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Wydanie i obsługa strony internetowej, zapewnienie jej działania i bezpieczeństwa</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">art. 6 ust. 1 lit. f — prawnie uzasadniony interes Administratora (utrzymanie i bezpieczeństwo Serwisu)</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">dane techniczne z § 3 pkt 1</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">do 12 miesięcy od zapisania w logach, a w przypadku zdarzeń bezpieczeństwa — do wyjaśnienia sprawy i upływu terminów dochodzenia roszczeń</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Udzielenie odpowiedzi na zapytanie, udzielenie informacji, wstępna wycena, ustalenie terminu i zakresu usługi (w tym kontakt telefoniczny i e-mailowy)</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">art. 6 ust. 1 lit. b — niezbędność do podjęcia działań przed zawarciem umowy na Twoje żądanie; art. 6 ust. 1 lit. f — prawnie uzasadniony interes (obsługa bieżącej korespondencji)</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">dane z § 3 pkt 2</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">do 12 miesięcy od ostatniego kontaktu; jeśli doszło do zawarcia umowy — przez czas jej realizacji i okres wskazany niżej</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Realizacja usługi: pomoc drogowa, holowanie, wulkanizacja, mechanika, serwis TIR — oraz rozliczenie jej i wystawienie faktury</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">art. 6 ust. 1 lit. b — wykonanie umowy; art. 6 ust. 1 lit. c — obowiązek prawny (podatki, rachunkowość)</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">dane identyfikacyjne i kontaktowe, dane pojazdu, zakres wykonany, dane do faktury</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">przez czas realizacji umowy, a następnie przez 5 lat licząc od końca roku podatkowego (dokumentacja podatkowa)</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Rozpatrywanie reklamacji, zgłoszeń i roszczeń, obsługa spraw spornych, wykazanie prawidłowego wykonania usługi</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">art. 6 ust. 1 lit. f — prawnie uzasadniony interes (obrona przed roszczeniami i dochodzenie roszczeń); art. 6 ust. 1 lit. c — obowiązki prawne (prawa konsumenta)</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">dane z § 3 pkt 2, dokumentacja zdjęciowa, korespondencja, dokumenty serwisowe</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">do upływu terminu przedawnienia roszczeń — co do zasady 3 lata, a w przypadku roszczeń związanych z działalnością gospodarczą Administratora — 6 lat od końca roku, w którym roszczenie stało się wymagalne</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Ustalenie, dochodzenie lub obrona przed roszczeniami, windykacja należności</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">art. 6 ust. 1 lit. f — prawnie uzasadniony interes Administratora</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">dane identyfikacyjne, kontaktowe, dane o zobowiązaniach</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">do upływu terminów przedawnienia (jak wyżej) i do zakończenia postępowania</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Zapewnienie kontaktu zwrotnego w sprawach pilnych, obsługa zgłoszeń 24/7, w tym ponowne ustalenie okoliczności zdarzenia</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">art. 6 ust. 1 lit. b i lit. f</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">dane z § 3 pkt 2</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">jak w celu „realizacja usługi"</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Prowadzenie ksiąg i dokumentacji, archiwizacja na potrzeby podatkowe</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">art. 6 ust. 1 lit. c — obowiązek prawny</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">dane do faktur, dane kontrahentów</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">5 lat od końca roku podatkowego</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Marketing bezpośredni własnych usług wobec dotychczasowych klientów (np. informacja o przypomnieniu terminu, wyłącznie po wyrażeniu zgody lub w ramach dozwolonego kontaktu)</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">art. 6 ust. 1 lit. f w zw. z art. 398 PKE; w odniesieniu do kanałów, które wymagają zgody — art. 6 ust. 1 lit. a (zgoda)</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">dane kontaktowe</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">do czasu wniesienia sprzeciwu lub wycofania zgody</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Obsługa elementów zewnętrznych w Serwisie (mapa dojazdu, czcionki) — niezbędne do ich wyświetlenia</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">art. 6 ust. 1 lit. f — prawnie uzasadniony interes (poprawne i estetyczne działanie strony)</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">adres IP, dane techniczne przeglądarki</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">okres wynikający z polityk dostawców wskazanych w § 8</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-[#141418] border border-border/60 rounded-xl py-4 px-5 my-4">
          <h3 className="text-base my-5 mt-0 mb-2 text-white">Jak ustalamy okresy przechowywania</h3>
          <p className="m-0 mb-3">Dane przechowujemy przez okres wskazany w tabeli. Jeśli w danym czasie toczy się postępowanie reklamacyjne, podatkowe lub sądowe, okres zostaje przedłużony do jego prawomocnego zakończenia. Po upływie tego okresu dane są trwale usuwane lub anonimizowane. Krótsze okresy mają pierwszeństwo — nie przechowujemy danych „na wszelki wypadek".</p>
        </div>

        <h2 id="dobrowolnosc" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-9 mb-3 text-white uppercase tracking-[0.03em] pl-3.5 border-l-4 border-[#e2231a]">§ 5. Czy musisz podawać dane</h2>
        <p className="m-0 mb-3">Podanie danych jest <strong>dobrowolne</strong>, jednak bez niektórych z nich nie możemy wykonać usługi lub odpowiedzieć na zapytanie:</p>
        <ul className="m-0 mb-3.5 pl-5.5">
          <li className="m-0 mb-1.5"><strong>numer telefonu</strong> — bez niego nie zorganizujemy pomocy drogowej ani nie potwierdzimy przyjazdu,</li>
          <li className="m-0 mb-1.5"><strong>lokalizacja i dane pojazdu</strong> — bez nich nie zlokalizujemy Cię na trasie i nie dobierzemy sprzętu,</li>
          <li className="m-0 mb-1.5"><strong>dane do faktury</strong> — bez nich nie wystawimy dokumentu sprzedaży, co jest obowiązkiem prawnym Administratora.</li>
        </ul>
        <p className="m-0 mb-3">Nie poniesiesz żadnych negatywnych konsekwencji z tytułu odmowy podania danych, które nie są potrzebne do realizacji usługi. W każdej chwili możesz też poprosić o kontakt wyłącznie e-mailem.</p>

        <h2 id="odbiorcy" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-9 mb-3 text-white uppercase tracking-[0.03em] pl-3.5 border-l-4 border-[#e2231a]">§ 6. Kto może otrzymać Twoje dane</h2>
        <p className="m-0 mb-3">Twoje dane otrzymują wyłącznie podmioty, bez których nie da się zrealizować Serwisu lub usługi, oraz podmioty upoważnione z mocy prawa. Każdy z nich przetwarza dane wyłącznie w zakresie powierzonym na podstawie umowy powierzenia (art. 28 RODO).</p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse my-3.5 mb-4 text-[14.5px]">
            <thead>
              <tr>
                <th className="text-left align-top py-2.5 px-3 border border-border/60 bg-[#1b1b21] text-white font-semibold text-[13px] uppercase tracking-[0.04em]" style={{width: '34%'}}>Kategoria odbiorców</th>
                <th className="text-left align-top py-2.5 px-3 border border-border/60 bg-[#1b1b21] text-white font-semibold text-[13px] uppercase tracking-[0.04em]" style={{width: '36%'}}>Przykład / rola</th>
                <th className="text-left align-top py-2.5 px-3 border border-border/60 bg-[#1b1b21] text-white font-semibold text-[13px] uppercase tracking-[0.04em]" style={{width: '30%'}}>Zakres danych</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Dostawca hostingu</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Vercel Inc. — utrzymanie i wyświetlanie Serwisu</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">dane techniczne, logi</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Dostawca poczty elektronicznej</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Google (Gmail) — obsługa skrzynki e-mail Administratora</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">korespondencja, dane kontaktowe</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Dostawcy elementów zewnętrznych w Serwisie</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Google Ireland Limited (czcionki), Fundacja OpenStreetMap (mapa) — § 8</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">adres IP, dane techniczne</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Dostawca usług księgowych i rozliczeniowych</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">biuro rachunkowe, system fakturowania</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">dane do dokumentów sprzedaży</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Doradcy i obsługa prawna</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">kancelaria prawna, doradca podatkowy, rzeczoznawca — w razie sporu lub reklamacji</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">dane niezbędne do sprawy</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Ubezpieczyciel i asystor</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">jeśli usługa jest rozliczana z ubezpieczenia lub assistance</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">dane zdarzenia, dane pojazdu, zakres usługi</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Podmioty transportowe, warsztaty partnerskie, dostawcy części</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">wyłącznie gdy realizacja usługi wymaga ich udziału i poinformujemy Cię o tym</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">dane niezbędne do realizacji</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Dostawca usług IT i wsparcia technicznego</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">administracja stroną, kopie zapasowe</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">dane techniczne, logi</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Banki i operatorzy płatności</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">rozliczenie płatności przelewem lub kartą</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">dane płatności</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Organy publiczne</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">sądy, prokuratura, Policja, organy podatkowe, UOKiK, UODO, UKE — na podstawie przepisów prawa i w granicach żądania</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">zakres wynikający z żądania</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="bg-[#141418] border border-[rgba(226,35,26,0.45)] rounded-xl py-4 px-5 my-4 bg-gradient-to-b from-[rgba(226,35,26,0.10)] to-[rgba(226,35,26,0.03)]">
          <h3 className="text-base my-5 mt-0 mb-2 text-white">Czego nie robimy</h3>
          <p className="m-0 mb-3"><strong>Nie sprzedajemy i nie udostępniamy Twoich danych w celach marketingowych podmiotom trzecim.</strong> Nie przekazujemy danych do brokerów danych, nie budujemy profili reklamowych i nie wykorzystujemy Twojego numeru telefonu do wysyłania niezamówionych informacji handlowych wymagających zgody (art. 398 PKE).</p>
        </div>

        <h2 id="pozaeog" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-9 mb-3 text-white uppercase tracking-[0.03em] pl-3.5 border-l-4 border-[#e2231a]">§ 7. Przekazywanie danych poza EOG</h2>
        <p className="m-0 mb-3">Niektórzy dostawcy wskazani w § 6 mają siedzibę poza Europejskim Obszarem Gospodarczym (EOG), w szczególności w Stanach Zjednoczonych. W takim przypadku przekazanie danych odbywa się wyłącznie na podstawie:</p>
        <ul className="m-0 mb-3.5 pl-5.5">
          <li className="m-0 mb-1.5"><strong>decyzji Komisji Europejskiej stwierdzającej odpowiedni stopień ochrony</strong> (art. 45 RODO) — w szczególności w ramach <em>EU-U.S. Data Privacy Framework</em>, o ile dany dostawca jest w nim certyfikowany,</li>
          <li className="m-0 mb-1.5"><strong>standardowych klauzul umownych</strong> zatwierdzonych przez Komisję Europejską (art. 46 ust. 2 lit. c RODO), uzupełnionych — w razie potrzeby — dodatkowymi środkami technicznymi i organizacyjnymi (np. szyfrowanie danych w tranzycie i w spoczynku).</li>
        </ul>
        <p className="m-0 mb-3">Przekazanie danych do Zjednoczonego Królestwa Wielkiej Brytanii (siedziba Fundacji OpenStreetMap) odbywa się na podstawie decyzji stwierdzającej odpowiedni stopień ochrony. Zakres danych przekazywanych w związku z elementami zewnętrznymi Serwisu jest minimalny (adres IP, dane techniczne przeglądarki) — szczegóły w § 8.</p>
        <p className="m-0 mb-3">Możesz uzyskać od Administratora kopię zabezpieczeń zastosowanych przy przekazywaniu danych — wystarczy napisać na adres e-mail z § 1.</p>

        <h2 id="cookies" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-9 mb-3 text-white uppercase tracking-[0.03em] pl-3.5 border-l-4 border-[#e2231a]">§ 8. Pliki cookies i technologie lokalne</h2>

        <h3 className="text-base my-5 mb-2 text-white">1. Czym są pliki cookies</h3>
        <p className="m-0 mb-3">Pliki cookies to niewielkie pliki tekstowe zapisywane w Twoim urządzeniu (komputerze, telefonie, tablecie) przez przeglądarkę. Podobnie działają inne technologie: <em>localStorage</em>, <em>sessionStorage</em>, pamięć podręczna przeglądarki czy identyfikatory sesji. Mogą one zapisywać informacje albo odczytywać informacje już zapisane w Twoim urządzeniu.</p>

        <h3 className="text-base my-5 mb-2 text-white">2. Podstawa prawna i zgoda</h3>
        <p className="m-0 mb-3">Zgodnie z <strong>art. 399 ustawy Prawo komunikacji elektronicznej</strong> zapisywanie informacji w urządzeniu końcowym i uzyskiwanie do nich dostępu wymaga uprzedniej, jasnej i zrozumiałej informacji o celu oraz zgody, chyba że czynność ta jest niezbędna do przesłania komunikatu w sieci albo do dostarczenia usługi, której użytkownik wyraźnie zażądał (art. 399 ust. 3 PKE). Zgoda — tam, gdzie jest wymagana — musi spełniać standard RODO (art. 400 PKE): być dobrowolna, konkretna, świadoma, jednoznaczna i łatwa do wycofania.</p>

        <div className="bg-[#141418] border border-[rgba(226,35,26,0.45)] rounded-xl py-4 px-5 my-4 bg-gradient-to-b from-[rgba(226,35,26,0.10)] to-[rgba(226,35,26,0.03)]">
          <h3 className="text-base my-5 mt-0 mb-2 text-white">Ważna informacja o tym Serwisie</h3>
          <p className="m-0 mb-3"><strong>Serwis nie wykorzystuje plików cookies w celach analitycznych ani marketingowych.</strong> Nie stosujemy Google Analytics, Google Ads, Meta Pixel, Hotjar, Clarity ani podobnych narzędzi śledzących, nie prowadzimy remarketingu i nie profilujemy odwiedzających. Z tego powodu <strong>nie wyświetlamy banera zgód na cookies</strong> — nie ma na co zbierać zgody. Jeśli w przyszłości wdrożymy jakiekolwiek narzędzie analityczne lub marketingowe, najpierw opublikujemy zaktualizowaną politykę i uruchomimy mechanizm zgód (z możliwością odmowy i wycofania) zgodny z art. 399 i 400 PKE.</p>
        </div>

        <h3 className="text-base my-5 mb-2 text-white">3. Co dokładnie może zostać zapisane w Twoim urządzeniu</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse my-3.5 mb-4 text-[14.5px]">
            <thead>
              <tr>
                <th className="text-left align-top py-2.5 px-3 border border-border/60 bg-[#1b1b21] text-white font-semibold text-[13px] uppercase tracking-[0.04em]" style={{width: '24%'}}>Element</th>
                <th className="text-left align-top py-2.5 px-3 border border-border/60 bg-[#1b1b21] text-white font-semibold text-[13px] uppercase tracking-[0.04em]" style={{width: '20%'}}>Dostawca</th>
                <th className="text-left align-top py-2.5 px-3 border border-border/60 bg-[#1b1b21] text-white font-semibold text-[13px] uppercase tracking-[0.04em]" style={{width: '26%'}}>Cel</th>
                <th className="text-left align-top py-2.5 px-3 border border-border/60 bg-[#1b1b21] text-white font-semibold text-[13px] uppercase tracking-[0.04em]" style={{width: '15%'}}>Zakres danych</th>
                <th className="text-left align-top py-2.5 px-3 border border-border/60 bg-[#1b1b21] text-white font-semibold text-[13px] uppercase tracking-[0.04em]" style={{width: '15%'}}>Podstawa</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Własne pliki cookies Administratora</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Administrator</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">brak — Serwis nie zapisuje obecnie własnych cookies</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">—</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">—</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Czcionki internetowe (Google Fonts)</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Google Ireland Limited / Google LLC</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">wyświetlenie strony w zaprojektowanym kroju pisma; przeglądarka pobiera plik czcionki z serwera Google, co wiąże się z przesłaniem adresu IP</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">adres IP, dane techniczne przeglądarki, wersja systemu</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">art. 6 ust. 1 lit. f RODO; brak zapisywania cookies w tym celu</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Mapa dojazdu (osadzona mapa OpenStreetMap)</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Fundacja OpenStreetMap (Wielka Brytania)</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">pokazanie lokalizacji warsztatu na mapie; dostawca może zapisywać w pamięci lokalnej przeglądarki informacje potrzebne do wyświetlenia i zapamiętania stanu mapy</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">adres IP, dane techniczne, informacja o interakcji z mapą</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">art. 399 ust. 3 pkt 2 PKE (niezbędne do dostarczenia żądanej funkcji) oraz art. 6 ust. 1 lit. f RODO</td>
              </tr>
              <tr>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Ocena Google (statyczna informacja o ocenie 5,0)</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">Administrator</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">prezentacja oceny wystawionej w Google Maps; element nie ładuje skryptów Google i nie zapisuje cookies</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">—</td>
                <td className="text-left align-top py-2.5 px-3 border border-border/60 bg-[rgba(255,255,255,0.015)]">art. 6 ust. 1 lit. f RODO</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[13.5px] text-muted-foreground m-0 mb-3">Powyższa tabela odzwierciedla stan na dzień 27 października 2026 r. Jeżeli w Serwisie pojawią się nowe elementy zewnętrzne (np. mapa Google, osadzone wideo, wtyczki społecznościowe, system rezerwacji), tabela zostanie zaktualizowana przed ich uruchomieniem.</p>

        <h3 className="text-base my-5 mb-2 text-white">4. Jak samodzielnie zarządzać plikami cookies</h3>
        <p className="m-0 mb-3">Możesz w każdej chwili zmienić ustawienia dotyczące plików cookies w swojej przeglądarce — zablokować ich zapisywanie, usunąć już zapisane pliki albo ustawić ostrzeżenie przed ich zapisaniem. Poniżej skróty do ustawień najpopularniejszych przeglądarek:</p>
        <ul className="m-0 mb-3.5 pl-5.5">
          <li className="m-0 mb-1.5">Google Chrome: <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-[#ff6a5e] hover:underline">support.google.com/chrome/answer/95647</a></li>
          <li className="m-0 mb-1.5">Mozilla Firefox: <a href="https://support.mozilla.org/pl/kb/ciasteczka" target="_blank" rel="noopener noreferrer" className="text-[#ff6a5e] hover:underline">support.mozilla.org/pl/kb/ciasteczka</a></li>
          <li className="m-0 mb-1.5">Microsoft Edge: <a href="https://support.microsoft.com/pl-pl/topic/168d7b4f-4a45-6f79-2e2f-8f9dd2b5a2b5" target="_blank" rel="noopener noreferrer" className="text-[#ff6a5e] hover:underline">support.microsoft.com — usuwanie plików cookie w Edge</a></li>
          <li className="m-0 mb-1.5">Safari (macOS / iOS): <a href="https://support.apple.com/pl-pl/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-[#ff6a5e] hover:underline">support.apple.com — zarządzanie plikami cookie w Safari</a></li>
          <li className="m-0 mb-1.5">Opera: <a href="https://help.opera.com/pl/latest/web-preferences/" target="_blank" rel="noopener noreferrer" className="text-[#ff6a5e] hover:underline">help.opera.com — preferencje witryn</a></li>
        </ul>
        <p className="m-0 mb-3">Ograniczenie lub wyłączenie pamięci lokalnej może wpłynąć na wyświetlanie mapy dojazdu, ale nie uniemożliwi skorzystania z numeru telefonu ani z pozostałych informacji w Serwisie.</p>

        <h3 className="text-base my-5 mb-2 text-white">5. Wtyczki społecznościowe i linki zewnętrzne</h3>
        <p className="m-0 mb-3">Serwis może zawierać zwykłe linki do stron zewnętrznych (np. profilu w Google Maps). Same linki nie powodują przekazywania danych — dopiero po kliknięciu i przejściu na stronę zewnętrzną zaczną obowiązywać polityki prywatności tych serwisów. Administrator nie odpowiada za zasady przetwarzania danych stosowane przez niezależnych operatorów tych stron.</p>

        <h2 id="prawa" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-9 mb-3 text-white uppercase tracking-[0.03em] pl-3.5 border-l-4 border-[#e2231a]">§ 9. Twoje prawa</h2>
        <p className="m-0 mb-3">W związku z przetwarzaniem Twoich danych przysługują Ci następujące prawa. Wystarczy wysłać żądanie na adres e-mail <a href="mailto:kontakt@wulkanizacjalaweta24.pl" className="text-[#ff6a5e] hover:underline">kontakt@wulkanizacjalaweta24.pl</a> lub zgłosić je telefonicznie — wtedy potwierdzimy tożsamość w bezpieczny sposób i wskażemy, jak przekazać żądanie na piśmie.</p>
        <ul className="m-0 mb-3.5 pl-5.5">
          <li className="m-0 mb-1.5"><strong>Prawo dostępu (art. 15 RODO)</strong> — możesz dowiedzieć się, czy przetwarzamy Twoje dane, jakiego zakresu, w jakich celach i komu je przekazujemy; otrzymasz kopię danych.</li>
          <li className="m-0 mb-1.5"><strong>Prawo do sprostowania (art. 16 RODO)</strong> — poprawimy nieprawidłowe dane lub uzupełnimy niekompletne.</li>
          <li className="m-0 mb-1.5"><strong>Prawo do usunięcia (art. 17 RODO)</strong> — usuniemy dane, jeśli nie ma już podstawy do ich przetwarzania, cofnąłeś zgodę, wniósł sprzeciw albo dane są zbędne. Wyjątkiem są dane, które musimy zachować z mocy prawa (np. dokumentacja podatkowa).</li>
          <li className="m-0 mb-1.5"><strong>Prawo do ograniczenia przetwarzania (art. 18 RODO)</strong> — na czas wyjaśniania sprawy możemy „zamrozić" Twoje dane i nie wykonywać na nich innych operacji.</li>
          <li className="m-0 mb-1.5"><strong>Prawo do przenoszenia danych (art. 20 RODO)</strong> — otrzymasz dane, które nam podałeś, w ustrukturyzowanym formacie (np. CSV lub PDF), a jeśli będzie to technicznie możliwe — przekażemy je wskazanemu przez Ciebie podmiotowi.</li>
          <li className="m-0 mb-1.5"><strong>Prawo do sprzeciwu (art. 21 RODO)</strong> — możesz w każdej chwili sprzeciwić się przetwarzaniu opartemu na prawnie uzasadnionym interesie. Po skutecznym sprzeciwie zaprzestaniemy przetwarzania, chyba że wykażemy ważne prawnie uzasadnione podstawy przeważające nad Twoimi interesami lub podstawy do ustalenia, dochodzenia albo obrony roszczeń. Sprzeciw wobec marketingu bezpośredniego działa natychmiast i bezwarunkowo.</li>
          <li className="m-0 mb-1.5"><strong>Prawo do wycofania zgody (art. 7 ust. 3 RODO)</strong> — jeśli przetwarzanie odbywa się na podstawie zgody, możesz ją wycofać w każdej chwili; wycofanie nie wpływa na zgodność z prawem przetwarzania sprzed wycofania.</li>
          <li className="m-0 mb-1.5"><strong>Prawo wniesienia skargi do organu nadzorczego (art. 77 RODO)</strong> — możesz złożyć skargę do <strong>Prezesa Urzędu Ochrony Danych Osobowych</strong>, ul. Stawki 2, 00-193 Warszawa, tel. 22 531 03 00, <a href="https://uodo.gov.pl" target="_blank" rel="noopener noreferrer" className="text-[#ff6a5e] hover:underline">uodo.gov.pl</a>. Skargę możesz złożyć także do organu nadzorczego właściwego dla Twojego miejsca zamieszkania lub pracy w UE.</li>
        </ul>
        <div className="bg-[#141418] border border-border/60 rounded-xl py-4 px-5 my-4">
          <h3 className="text-base my-5 mt-0 mb-2 text-white">Terminy realizacji</h3>
          <p className="m-0 mb-3">Odpowiadamy bez zbędnej zwłoki, <strong>nie później niż w ciągu miesiąca</strong> od otrzymania żądania. Jeśli sprawa jest skomplikowana lub żądań jest wiele, termin może zostać przedłużony o kolejne dwa miesiące — poinformujemy Cię o tym wraz z uzasadnieniem. Realizacja praw jest <strong>bezpłatna</strong>; opłata może zostać pobrana wyłącznie w razie oczywiście nieuzasadnionego lub nadmiernego (powtarzającego się) żądania.</p>
        </div>

        <h2 id="bezpieczenstwo" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-9 mb-3 text-white uppercase tracking-[0.03em] pl-3.5 border-l-4 border-[#e2231a]">§ 10. Jak chronimy dane</h2>
        <ul className="m-0 mb-3.5 pl-5.5">
          <li className="m-0 mb-1.5">Serwis działa wyłącznie przez <strong>szyfrowane połączenie HTTPS</strong> (certyfikat SSL), z nagłówkami bezpieczeństwa (m.in. HSTS).</li>
          <li className="m-0 mb-1.5">Dostęp do korespondencji i dokumentacji mają wyłącznie Administrator oraz osoby upoważnione, w zakresie niezbędnym do wykonania zadania, objęte obowiązkiem poufności.</li>
          <li className="m-0 mb-1.5">Stosujemy <strong>zasadę minimalizacji</strong> — zbieramy tylko te dane, które są potrzebne do wskazanego celu, i nie przechowujemy ich dłużej, niż to konieczne.</li>
          <li className="m-0 mb-1.5">Urządzenia i konta służbowe są zabezpieczone hasłami (w tym uwierzytelnianiem dwuskładnikowym) i aktualizowane na bieżąco; dostęp do poczty e-mail jest chroniony.</li>
          <li className="m-0 mb-1.5">Dokumentacja papierowa i urządzenia mobilne są przechowywane w sposób uniemożliwiający dostęp osób nieupoważnionych.</li>
          <li className="m-0 mb-1.5">W razie naruszenia bezpieczeństwa danych osobowych, które może powodować ryzyko naruszenia praw lub wolności osób, zgłaszamy je <strong>Prezesowi UODO w ciągu 72 godzin</strong> (art. 33 RODO), a gdy ryzyko jest wysokie — informujemy także osoby, których dane dotyczą (art. 34 RODO).</li>
        </ul>

        <h2 id="profilowanie" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-9 mb-3 text-white uppercase tracking-[0.03em] pl-3.5 border-l-4 border-[#e2231a]">§ 11. Profilowanie i decyzje automatyczne</h2>
        <p className="m-0 mb-3">Serwis <strong>nie profiluje użytkowników i nie podejmuje wobec nich decyzji w sposób zautomatyzowany</strong> (w tym opartych na zautomatyzowanym przetwarzaniu, wywołujących skutki prawne lub istotnie wpływających na osobę). Nie analizujemy Twojej aktywności w internecie, nie dopasowujemy reklam i nie tworzymy profilu konsumenckiego. Ceny i warunki usług ustalane są indywidualnie przez człowieka — w rozmowie telefonicznej lub na podstawie oględzin pojazdu.</p>

        <h2 id="telefon" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-9 mb-3 text-white uppercase tracking-[0.03em] pl-3.5 border-l-4 border-[#e2231a]">§ 12. Rozmowy telefoniczne i korespondencja</h2>
        <ul className="m-0 mb-3.5 pl-5.5">
          <li className="m-0 mb-1.5"><strong>Rozmowy nie są nagrywane.</strong> Jeśli w przyszłości wprowadzimy nagrywanie (np. w celu poprawy jakości obsługi), poinformujemy o tym na początku połączenia i uruchomimy to wyłącznie na podstawie zgody.</li>
          <li className="m-0 mb-1.5">Dane z rozmowy i korespondencji wykorzystujemy do obsługi Twojej sprawy; treść wiadomości przechowujemy tak długo, jak wynika to z § 4.</li>
          <li className="m-0 mb-1.5">Prosimy nie przesyłać w wiadomościach skanów dowodu osobistego ani innych dokumentów, jeśli nie jest to konieczne do realizacji usługi — w takim wypadku poinformujemy o tym osobno.</li>
          <li className="m-0 mb-1.5">Numer telefonu podany w Serwisie pełni funkcję zgłoszeniową 24/7. Ponieważ jest to kontakt telefoniczny, jego użycie nie wymaga zgody marketingowej — dzwonisz sam, we własnej sprawie.</li>
        </ul>

        <h2 id="zmiany" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-9 mb-3 text-white uppercase tracking-[0.03em] pl-3.5 border-l-4 border-[#e2231a]">§ 13. Zmiany polityki prywatności</h2>
        <p className="m-0 mb-3">Politykę aktualizujemy, gdy zmieniają się przepisy prawa, zakres usług lub narzędzia wykorzystywane w Serwisie. Aktualna wersja jest zawsze dostępna pod adresem <strong>www.wulkanizacjalaweta24.pl/polityka-prywatnosci</strong>, a data wejścia w życie znajduje się na początku dokumentu. O istotnych zmianach wpływających na sposób przetwarzania danych informujemy w widoczny sposób na stronie głównej Serwisu. Zmiany nie działają wstecz — danych zebranych wcześniej nie przetwarzamy w nowy sposób bez podstawy prawnej.</p>

        <h2 id="kontakt" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-9 mb-3 text-white uppercase tracking-[0.03em] pl-3.5 border-l-4 border-[#e2231a]">§ 14. Kontakt</h2>
        <p className="m-0 mb-3">W sprawach dotyczących danych osobowych, plików cookies oraz realizacji praw z RODO:</p>
        <div className="bg-[#141418] border border-border/60 rounded-xl py-4 px-5 my-4">
          <p className="m-0 mb-3">
            <strong>CarBoss Tomaszewski — Natan Tomaszewski</strong><br />
            Telefon: <a href="tel:+48789225792" className="text-[#ff6a5e] hover:underline">+48 789 225 792</a> (24/7)<br />
            E-mail: <a href="mailto:kontakt@wulkanizacjalaweta24.pl" className="text-[#ff6a5e] hover:underline">kontakt@wulkanizacjalaweta24.pl</a><br />
            Adres do korespondencji: ul. Słoneczna 2B/2, 74-404 Cychry, Polska<br />
            Adres warsztatu: ul. Słoneczna 3A, 74-404 Cychry, Polska
          </p>
        </div>

        <h2 id="zalacznik" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-9 mb-3 text-white uppercase tracking-[0.03em] pl-3.5 border-l-4 border-[#e2231a]">Załącznik. Klauzula informacyjna w skrócie</h2>
        <p className="text-[13.5px] text-muted-foreground m-0 mb-3">Poniższa wersja skrócona służy do umieszczenia przy formularzu, w stopce wiadomości e-mail lub w rozmowie z klientem. Jeżeli w Serwisie pojawi się formularz kontaktowy, ta klauzula powinna znaleźć się bezpośrednio przy nim.</p>
        <div className="bg-[#141418] border border-border/60 rounded-xl py-4 px-5 my-4">
          <p className="m-0 mb-3">Administratorem Twoich danych osobowych jest <strong>Natan Tomaszewski</strong>, prowadzący działalność gospodarczą pod nazwą CarBoss Tomaszewski, ul. Słoneczna 3A, 74-404 Cychry, NIP 5971766701, e-mail: <a href="mailto:kontakt@wulkanizacjalaweta24.pl" className="text-[#ff6a5e] hover:underline">kontakt@wulkanizacjalaweta24.pl</a>, tel. +48 789 225 792. Dane przetwarzamy w celu udzielenia odpowiedzi na zapytanie i przygotowania oferty (art. 6 ust. 1 lit. b RODO), realizacji usługi i rozliczenia jej (art. 6 ust. 1 lit. b i c RODO) oraz obrony przed roszczeniami (art. 6 ust. 1 lit. f RODO). Podanie danych jest dobrowolne, ale bez numeru telefonu i informacji o pojeździe nie zrealizujemy usługi. Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia, sprzeciwu oraz skargi do Prezesa UODO (ul. Stawki 2, 00-193 Warszawa). Pełna informacja: <a href="https://www.wulkanizacjalaweta24.pl/polityka-prywatnosci" className="text-[#ff6a5e] hover:underline">www.wulkanizacjalaweta24.pl/polityka-prywatnosci</a>.</p>
        </div>

      </main>

      <footer className="border-t border-border/60 mt-11 py-6 pb-10 text-muted-foreground text-[13.5px] bg-[#08080a]">
        <div className="mx-auto max-w-[900px] px-5">
          <div className="flex flex-wrap gap-2 mb-3">
            <a href="https://www.wulkanizacjalaweta24.pl/" className="text-muted-foreground hover:text-white hover:no-underline">Strona główna</a>
            <a href="/regulamin" className="text-muted-foreground hover:text-white hover:no-underline">Regulamin świadczenia usług</a>
            <a href="/polityka-prywatnosci" className="text-muted-foreground hover:text-white hover:no-underline">Polityka prywatności</a>
          </div>
          <p className="m-0">© 2026 CarBoss Tomaszewski — Natan Tomaszewski, NIP 5971766701, REGON 545849992. Pomoc drogowa, warsztat i wulkanizacja — Cychry, Dębno, Kostrzyn nad Odrą. Kontakt 24/7: <a href="tel:+48789225792" className="text-muted-foreground hover:text-white hover:no-underline">+48 789 225 792</a>.</p>
        </div>
      </footer>
    </div>
  );
}
