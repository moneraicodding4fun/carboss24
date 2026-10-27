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
        <div className="mb-8">
          <span className="inline-block font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[11px] tracking-[.22em] uppercase text-red-600 border border-red-600/45 rounded-full px-3 py-1 mb-4">
            Dokumenty serwisu
          </span>
          <h1 className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(28px,5vw,42px)] leading-[1.1] mb-3.5 text-white uppercase tracking-[.02em]">
            Regulamin świadczenia<br />usług
          </h1>
          <p className="text-muted-foreground text-[17px]">
            Zasady korzystania ze strony, zamawiania i realizacji pomocy drogowej, holowania, wulkanizacji oraz serwisu samochodowego — wraz z prawami konsumenta, reklamacjami i sposobami płatności.
          </p>
          <div className="flex flex-wrap gap-2 gap-x-[18px] text-[13px] text-muted-foreground mt-[18px] p-3.5 px-4 border border-border/40 rounded-[14px] bg-surface">
            <div><strong className="text-white font-semibold">Wersja:</strong> 1.0</div>
            <div><strong className="text-white font-semibold">Obowiązuje od:</strong> 27 października 2026 r.</div>
            <div><strong className="text-white font-semibold">Usługodawca:</strong> Natan Tomaszewski, NIP 5971766701</div>
            <div><strong className="text-white font-semibold">Zakres:</strong> Serwis + usługi 24/7</div>
          </div>
        </div>

        <nav className="bg-surface border border-border/40 rounded-[14px] p-[18px] px-5 my-[26px] mb-2" aria-label="Spis treści">
          <h2 className="m-0 mb-2.5 border-0 p-0 font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[15px] tracking-[.1em] uppercase">Spis treści</h2>
          <ol className="columns-1 md:columns-2 gap-7 m-0 pl-5 text-[14.5px] space-y-1">
            <li><a href="#p1" className="text-primary hover:underline">Postanowienia ogólne</a></li>
            <li><a href="#p2" className="text-primary hover:underline">Definicje</a></li>
            <li><a href="#p3" className="text-primary hover:underline">Zasady korzystania z Serwisu</a></li>
            <li><a href="#p4" className="text-primary hover:underline">Charakter informacji i ofert</a></li>
            <li><a href="#p5" className="text-primary hover:underline">Zamawianie usług i zgłoszenia 24/7</a></li>
            <li><a href="#p6" className="text-primary hover:underline">Zakres usług</a></li>
            <li><a href="#p7" className="text-primary hover:underline">Wycena, ceny i metody płatności</a></li>
            <li><a href="#p8" className="text-primary hover:underline">Terminy i organizacja dojazdu</a></li>
            <li><a href="#p9" className="text-primary hover:underline">Obowiązki i odpowiedzialność klienta</a></li>
            <li><a href="#p10" className="text-primary hover:underline">Prawa konsumenta i odstąpienie od umowy</a></li>
            <li><a href="#p11" className="text-primary hover:underline">Reklamacje i zgłoszenie szkody</a></li>
            <li><a href="#p12" className="text-primary hover:underline">Pozasądowe sposoby rozstrzygania sporów</a></li>
            <li><a href="#p13" className="text-primary hover:underline">Odpowiedzialność usługodawcy</a></li>
            <li><a href="#p14" className="text-primary hover:underline">Własność intelektualna</a></li>
            <li><a href="#p15" className="text-primary hover:underline">Dane osobowe i pliki cookies</a></li>
            <li><a href="#p16" className="text-primary hover:underline">Zmiany regulaminu i prawo właściwe</a></li>
            <li><a href="#p17" className="text-primary hover:underline">Kontakt</a></li>
          </ol>
        </nav>

        <h2 id="p1" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-[38px] mb-3 text-white uppercase tracking-[.03em] pl-3.5 border-l-4 border-red-600">
          § 1. Postanowienia ogólne
        </h2>
        <ol className="m-0 mb-3.5 pl-[22px] space-y-1.5">
          <li>Niniejszy Regulamin określa zasady korzystania z serwisu internetowego dostępnego pod adresem <strong>www.wulkanizacjalaweta24.pl</strong> (dalej: <strong>Serwis</strong>) oraz zasady zamawiania i realizacji usług świadczonych przez Usługodawcę.</li>
          <li><strong>Usługodawcą</strong> jest <strong>Natan Tomaszewski</strong>, prowadzący działalność gospodarczą pod nazwą <strong>CarBoss Tomaszewski</strong>, NIP 5971766701, REGON 545849992, z adresem miejsca świadczenia usług: ul. Słoneczna 3A, 74-404 Cychry, adresem do korespondencji: ul. Słoneczna 2B/2, 74-404 Cychry, telefon 789 225 792, e-mail: <a href="mailto:kontakt@wulkanizacjalaweta24.pl" className="text-primary hover:underline">kontakt@wulkanizacjalaweta24.pl</a>.</li>
          <li>Regulamin obowiązuje każdego, kto korzysta z Serwisu, w tym wyłącznie się z nim zapoznaje (dalej: <strong>Użytkownik</strong>), oraz każdego, kto zamawia usługę (dalej: <strong>Klient</strong>). Łączenie określeń: <strong>Użytkownik</strong> / <strong>Klient</strong> oznaczają odpowiednio adresatów danego postanowienia.</li>
          <li>Korzystanie z Serwisu jest <strong>bezpłatne</strong> i nie wymaga rejestracji ani zawierania umowy. Udostępnienie Serwisu jest usługą świadczoną drogą elektroniczną w rozumieniu ustawy z dnia 18 lipca 2002 r. o świadczeniu usług drogą elektroniczną.</li>
          <li>Usługi transportowe, warsztatowe i wulkanizacyjne są świadczone <strong>stacjonarnie oraz w formie mobilnej</strong> (u Klienta lub na drodze), a ich podstawą jest umowa zawierana indywidualnie — telefonicznie, e-mailem, ustnie przy przyjeździe lub na piśmie.</li>
          <li>Regulamin jest dostępny nieodpłatnie w Serwisie w formie, którą można odtwarzać, przechowywać i wydrukować. Usługodawca może przesłać Regulamin na żądanie Klienta, w tym w formacie PDF.</li>
          <li>W sprawach nieuregulowanych w Regulaminie stosuje się przepisy prawa polskiego, w szczególności Kodeksu cywilnego, ustawy o prawach konsumenta oraz ustawy o świadczeniu usług drogą elektroniczną.</li>
        </ol>

        <h2 id="p2" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-[38px] mb-3 text-white uppercase tracking-[.03em] pl-3.5 border-l-4 border-red-600">
          § 2. Definicje
        </h2>
        <ul className="m-0 mb-3.5 pl-[22px] space-y-1.5">
          <li><strong>Serwis</strong> — strona internetowa www.wulkanizacjalaweta24.pl wraz z podstronami.</li>
          <li><strong>Usługa</strong> — świadczenie Usługodawcy polegające w szczególności na: pomocy drogowej, holowaniu pojazdów osobowych, dostawczych i ciężarowych, uruchamianiu pojazdów, wymianie koła, dowozie paliwa, mobilnej wulkanizacji, mobilnym mechaniku, diagnostyce komputerowej, naprawach mechanicznych, serwisie zawieszenia i hamulców, wymianie oleju i filtrów, serwisie klimatyzacji, wymianie i wyważaniu opon, naprawie ogumienia oraz serwisie TIR.</li>
          <li><strong>Klient</strong> — osoba fizyczna (w tym konsument), osoba fizyczna prowadząca działalność gospodarczą, jednostka organizacyjna oraz osoba działająca w imieniu i na rzecz klienta (np. asystent, ubezpieczyciel, pracownik).</li>
          <li><strong>Konsument</strong> — Klient będący osobą fizyczną, który zawiera umowę niezwiązaną bezpośrednio z jego działalnością gospodarczą lub zawodową. Przedsiębiorca na prawach konsumenta to osoba fizyczna prowadząca działalność gospodarczą, zawierająca umowę niezwiązaną bezpośrednio z tą działalnością (art. 7a ustawy o prawach konsumenta).</li>
          <li><strong>Zgłoszenie</strong> — kontakt telefoniczny lub e-mailowy, w którym Klient prosi o pomoc, wycenę lub ustalenie terminu.</li>
          <li><strong>Pojazd</strong> — samochód osobowy, dostawczy, ciężarowy (TIR), autobus, przyczepa, naczepa, maszyna budowlana lub inny obiekt transportowany przez Usługodawcę.</li>
          <li><strong>Strony</strong> — Usługodawca i Klient łącznie.</li>
        </ul>

        <h2 id="p3" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-[38px] mb-3 text-white uppercase tracking-[.03em] pl-3.5 border-l-4 border-red-600">
          § 3. Zasady korzystania z Serwisu
        </h2>
        <ol className="m-0 mb-3.5 pl-[22px] space-y-1.5">
          <li>Użytkownik zobowiązuje się do korzystania z Serwisu zgodnie z prawem, Regulaminem, dobrymi obyczajami oraz w sposób nienaruszający praw osób trzecich.</li>
          <li>Zabronione jest w szczególności:
            <ul className="ml-6 mt-2 space-y-1">
              <li>podejmowanie działań mogących zakłócić działanie Serwisu lub obciążyć jego infrastrukturę (m.in. ataki, masowe zapytania, próby obejścia zabezpieczeń),</li>
              <li>wprowadzanie treści o charakterze bezprawnym, obraźliwym lub wprowadzającym w błąd — w tym w zgłoszeniach kierowanych do Usługodawcy,</li>
              <li>podszywanie się pod inne osoby lub podawanie nieprawdziwych danych w celu uzyskania usługi,</li>
              <li>kopiowanie, modyfikowanie i rozpowszechnianie treści Serwisu w celach komercyjnych bez zgody Usługodawcy.</li>
            </ul>
          </li>
          <li>Usługodawca może czasowo ograniczyć dostęp do Serwisu z przyczyn technicznych (prace serwerowe, aktualizacje, awarie) oraz zawiesić dostęp w razie naruszenia Regulaminu.</li>
          <li>Użytkownik ponosi odpowiedzialność za treści i dane, które przekazuje Usługodawcy. Przekazując dane innej osoby (np. współpasażera, posiadacza pojazdu), Użytkownik zapewnia, że ma podstawę do ich przekazania i że poinformował tę osobę o przetwarzaniu jej danych zgodnie z <a href="/polityka-prywatnosci" className="text-primary hover:underline">Polityką prywatności</a>.</li>
          <li>Serwis nie zawiera treści reklamowych wymagających zgody, nie prowadzi sprzedaży online i nie umożliwia składania zamówień ani zawierania umów drogą elektroniczną.</li>
        </ol>

        <h2 id="p4" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-[38px] mb-3 text-white uppercase tracking-[.03em] pl-3.5 border-l-4 border-red-600">
          § 4. Charakter informacji i ofert
        </h2>
        <ol className="m-0 mb-3.5 pl-[22px] space-y-1.5">
          <li>Informacje o usługach, zakresie prac, cenach orientacyjnych, czasie dojazdu, dostępności 24/7 oraz obszarze działania w Serwisie mają charakter <strong>informacyjny</strong> i <strong>nie stanowią oferty w rozumieniu art. 66 Kodeksu cywilnego</strong>.</li>
          <li>Prezentowane w Serwisie opisy, zakresy usług i przykłady realizacji nie gwarantują dostępności konkretnego rozwiązania w danym miejscu i czasie — zależą od warunków drogowych, pogody, dostępności sprzętu i pojazdu Klienta.</li>
          <li>Wszelkie parametry podane w Serwisie w formie przybliżonej (np. średni czas dojazdu, ocena Google, opinie) są danymi poglądowymi i nie stanowią zobowiązania umownego. Informacja o czasie reakcji nie jest gwarancją czasu dojazdu — zależy od odległości, natężenia ruchu, warunków atmosferycznych i zdarzeń losowych.</li>
          <li>Wykaz producentów, pojazdów i marek, jeżeli pojawia się w Serwisie, ma charakter wyłącznie ilustracyjny i opisowy; Usługodawca działa niezależnie od producentów i nie jest ich autoryzowanym serwisem, o ile nie wskazano tego wprost.</li>
        </ol>

        <h2 id="p5" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-[38px] mb-3 text-white uppercase tracking-[.03em] pl-3.5 border-l-4 border-red-600">
          § 5. Zamawianie usług i zgłoszenia 24/7
        </h2>
        <ol className="m-0 mb-3.5 pl-[22px] space-y-1.5">
          <li>Zamówienie usługi następuje przez <strong>kontakt telefoniczny pod numerem 789 225 792</strong> lub e-mailem na adres <a href="mailto:kontakt@wulkanizacjalaweta24.pl" className="text-primary hover:underline">kontakt@wulkanizacjalaweta24.pl</a>. Serwis nie udostępnia formularza zamówień.</li>
          <li>W zgłoszeniu Klient podaje w miarę możliwości: imię i nazwisko (lub nazwę firmy), numer telefonu, lokalizację pojazdu (droga, kilometr, miejscowość, współrzędne GPS), markę i model pojazdu, numer rejestracyjny, opis awarii oraz informację o istotnych utrudnieniach (np. pojazd w rowie, przewrócona przyczepa, ładunek niebezpieczny).</li>
          <li>Umowa o świadczenie Usługi zostaje zawarta w chwili <strong>potwierdzenia przez Usługodawcę przyjęcia zgłoszenia i zakresu usługi</strong> — telefonicznie lub e-mailem. Samo przesłanie zgłoszenia nie oznacza zawarcia umowy.</li>
          <li>Usługodawca może odmówić przyjęcia zgłoszenia w szczególności, gdy: nie ma dostępnego sprzętu lub zespołu, lokalizacja jest poza obszarem realnego działania, warunki na drodze zagrażają bezpieczeństwu, pojazd wymaga specjalistycznego sprzętu, którego Usługodawca nie posiada, lub zgłoszenie dotyczy przewozu ładunku niebezpiecznego bez wymaganych dokumentów. W miarę możliwości Usługodawca wskaże wtedy inne rozwiązanie.</li>
          <li>Klient może odwołać zgłoszenie w każdej chwili przed przybyciem zespołu, informując o tym telefonicznie. Jeżeli zespół jest już w drodze lub poniósł koszty z tym związane — Usługodawca może żądać zwrotu uzasadnionych kosztów faktycznie poniesionych (np. kosztu dojazdu), o czym informuje Klienta przed podjęciem działań.</li>
          <li>Klient przyjmuje do wiadomości, że w sytuacjach awaryjnych kontakt telefoniczny może być utrudniony (jeden numer zgłoszeniowy, duża liczba zgłoszeń) — Usługodawca dokłada starań, by odpowiadać niezwłocznie.</li>
        </ol>

        <h2 id="p6" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-[38px] mb-3 text-white uppercase tracking-[.03em] pl-3.5 border-l-4 border-red-600">
          § 6. Zakres usług
        </h2>
        <ol className="m-0 mb-3.5 pl-[22px] space-y-1.5">
          <li>Usługodawca świadczy w szczególności:
            <ul className="ml-6 mt-2 space-y-1">
              <li><strong>pomoc drogową 24/7</strong> — holowanie samochodów osobowych i dostawczych, uruchamianie pojazdów, wymiana koła na trasie, awaryjny dowóz paliwa, drobne naprawy na miejscu awarii,</li>
              <li><strong>holowanie i transport</strong> pojazdów, maszyn budowlanych, przyczep, łodzi i jachtów — sprzętem dostosowanym do masy i gabarytów,</li>
              <li><strong>wulkanizację</strong> stacjonarną i mobilną — sezonową wymianę opon, wyważanie kół, naprawę ogumienia,</li>
              <li><strong>warsztat mechaniczny</strong> — diagnostykę komputerową, naprawy silnika, serwis zawieszenia i układu hamulcowego, wymianę oleju i filtrów, serwis klimatyzacji,</li>
              <li><strong>serwis mobilny i TIR</strong> — obsługę pojazdów ciężarowych, autobusów i przyczep, w tym na autostradach i drogach krajowych.</li>
            </ul>
          </li>
          <li>Szczegółowy zakres prac, części i materiałów ustalany jest indywidualnie. Zmiana zakresu w trakcie realizacji wymaga akceptacji Klienta, o ile jest technicznie i czasowo możliwa; w przeciwnym razie Usługodawca wstrzymuje prace i informuje Klienta.</li>
          <li>Usługodawca nie świadczy usług, do których wymagane są odrębne uprawnienia lub koncesje, których nie posiada (np. transport ładunków niebezpiecznych bez wymaganych dokumentów, pomoc w zdarzeniach wymagająca działań służb ratowniczych). W razie wypadku, zagrożenia życia lub pożaru Klient powinien najpierw wezwać odpowiednie służby (112).</li>
          <li>Usługodawca nie wykonuje napraw gwarancyjnych w imieniu producenta, chyba że strony ustalą to odrębnie na piśmie.</li>
        </ol>

        <h2 id="p7" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-[38px] mb-3 text-white uppercase tracking-[.03em] pl-3.5 border-l-4 border-red-600">
          § 7. Wycena, ceny i metody płatności
        </h2>
        <ol className="m-0 mb-3.5 pl-[22px] space-y-1.5">
          <li>Ceny usług ustalane są <strong>indywidualnie</strong> przed rozpoczęciem realizacji i zależą od: rodzaju usługi, odległości i czasu dojazdu, rodzaju i masy pojazdu, pory dnia i nocy, dnia tygodnia (weekendy, święta), trudności załadunku, warunków drogowych oraz zużytych części i materiałów.</li>
          <li>Wycena przekazana telefonicznie lub e-mailem ma charakter orientacyjny, o ile strony nie ustaliły wprost ceny wiążącej. Jeżeli w trakcie realizacji okaże się, że konieczne są dodatkowe prace lub części, Usługodawca informuje o tym Klienta i uzyskuje jego akceptację przed wykonaniem.</li>
          <li>Ceny podawane Klientowi są cenami <strong>brutto</strong> (z VAT). Klient będący przedsiębiorcą może otrzymać fakturę VAT; Klient niebędący przedsiębiorcą może otrzymać paragon lub fakturę imienną na żądanie.</li>
          <li>Płatność następuje: <strong>gotówką</strong> po wykonaniu usługi, <strong>przelewem</strong> na rachunek bankowy wskazany na fakturze, <strong>kartą płatniczą lub BLIK-iem</strong> — jeżeli Usługodawca potwierdzi taką możliwość przed realizacją, albo <strong>bezgotówkowo</strong> przez ubezpieczyciela lub asystora — gdy strony tak ustalą.</li>
          <li>W przypadku rozliczenia z ubezpieczycielem lub asystorem, Klient pokrywa ewentualną różnicę między kosztem usługi a kwotą refundowaną przez ten podmiot. Usługodawca nie gwarantuje, że ubezpieczyciel pokryje całość kosztów.</li>
          <li>Termin zapłaty faktury z odroczonym terminem wynosi 7 dni od daty wystawienia, o ile strony nie ustaliły inaczej. Za opóźnienie mogą być naliczane odsetki ustawowe za opóźnienie.</li>
          <li>Usługodawca zastrzega prawo do żądania zaliczki lub przedpłaty w przypadku usług o wysokiej wartości, transportu ponadgabarytowego lub szczególnych zamówień — po poinformowaniu Klienta.</li>
        </ol>

        <h2 id="p8" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-[38px] mb-3 text-white uppercase tracking-[.03em] pl-3.5 border-l-4 border-red-600">
          § 8. Terminy i organizacja dojazdu
        </h2>
        <ol className="m-0 mb-3.5 pl-[22px] space-y-1.5">
          <li>Usługodawca wykonuje usługi całodobowo, 7 dni w tygodniu, z zastrzeżeniem dostępności zespołów i sprzętu.</li>
          <li>Termin dojazdu ustalany jest telefonicznie przy przyjęciu zgłoszenia i ma charakter <strong>szacunkowy</strong>. Na czas dojazdu wpływają czynniki niezależne od Usługodawcy: natężenie ruchu, warunki atmosferyczne, zdarzenia drogowe, roboty drogowe, kolejność zgłoszeń.</li>
          <li>Usługodawca informuje Klienta o istotnym opóźnieniu, gdy tylko jest to możliwe.</li>
          <li>Klient zobowiązany jest zapewnić dostęp do pojazdu i miejsca jego unieruchomienia oraz — w miarę możliwości — bezpieczne warunki pracy (np. oświetlenie, oznaczenie miejsca zdarzenia, obecność przy pojeździe).</li>
          <li>Jeżeli dojazd na miejsce jest niemożliwy z przyczyn niezależnych od Usługodawcy (np. zakaz wjazdu, brak dojazdu, zamknięta droga, brak zgody zarządcy terenu), Usługodawca może odstąpić od realizacji, informując o tym Klienta i rozliczając wyłącznie koszty faktycznie poniesione.</li>
        </ol>

        <h2 id="p9" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-[38px] mb-3 text-white uppercase tracking-[.03em] pl-3.5 border-l-4 border-red-600">
          § 9. Obowiązki i odpowiedzialność Klienta
        </h2>
        <ol className="m-0 mb-3.5 pl-[22px] space-y-1.5">
          <li>Klient zobowiązuje się do:
            <ul className="ml-6 mt-2 space-y-1">
              <li>podania prawdziwych i kompletnych danych oraz rzetelnego opisu pojazdu i awarii,</li>
              <li>posiadania tytułu prawnego do pojazdu (właściciel, posiadacz, osoba upoważniona) i okazania dokumentów pojazdu na żądanie Usługodawcy, gdy jest to potrzebne do realizacji usługi lub rozliczenia z ubezpieczycielem,</li>
              <li>poinformowania o ładunku, jego charakterze i masie, a także o uszkodzeniach pojazdu mogących wpływać na sposób załadunku,</li>
              <li>zabezpieczenia rzeczy wartościowych pozostawionych w pojeździe — Usługodawca nie odpowiada za przedmioty pozostawione w pojeździe, chyba że szkoda wynika z jego winy umyślnej,</li>
              <li>uiszczenia ustalonego wynagrodzenia.</li>
            </ul>
          </li>
          <li>Klient ponosi odpowiedzialność za skutki podania danych nieprawdziwych lub niekompletnych, w szczególności za nieuzasadniony dojazd, uszkodzenie pojazdu wynikłe z nieujawnionego stanu technicznego lub błędnej informacji o miejscu unieruchomienia.</li>
          <li>Klient odpowiada za szkody wyrządzone Usługodawcy przez siebie lub osoby, które zaprosił do udziału w zdarzeniu, według zasad Kodeksu cywilnego.</li>
          <li>Klient przyjmuje do wiadomości, że holowanie i transport pojazdu wiążą się z ryzykiem typowym dla takich czynności (np. drobne zarysowania, jeżeli pojazd jest uszkodzony lub nietypowo obciążony) — Usługodawca dokłada należytej staranności, a o stwierdzonych uszkodzeniach informuje Klienta przed załadunkiem.</li>
        </ol>

        <h2 id="p10" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-[38px] mb-3 text-white uppercase tracking-[.03em] pl-3.5 border-l-4 border-red-600">
          § 10. Prawa konsumenta i odstąpienie od umowy
        </h2>
        <ol className="m-0 mb-3.5 pl-[22px] space-y-1.5">
          <li>Konsumentowi przysługują wszystkie uprawnienia wynikające z ustawy z dnia 30 maja 2014 r. o prawach konsumenta oraz z Kodeksu cywilnego, w tym uprawnienia z tytułu rękojmi i niezgodności usługi z umową. Regulamin w żadnym zakresie tych uprawnień nie ogranicza.</li>
          <li><strong>Umowy zawierane stacjonarnie w warsztacie</strong> są umowami zawieranymi w lokalu przedsiębiorstwa — ustawa o prawach konsumenta nie przewiduje dla nich prawa odstąpienia od umowy w terminie 14 dni (odstąpienie dotyczy umów zawieranych na odległość lub poza lokalem przedsiębiorstwa).</li>
          <li><strong>Umowy zawierane na odległość</strong> (np. telefonicznie lub e-mailem) oraz <strong>poza lokalem przedsiębiorstwa</strong> (np. na drodze) co do zasady dają Konsumentowi prawo odstąpienia w terminie 14 dni od dnia zawarcia umowy, bez podania przyczyny i bez ponoszenia kosztów, z zastrzeżeniem ust. 4–6.</li>
          <li>Prawo odstąpienia <strong>nie przysługuje</strong> w przypadkach wskazanych w art. 38 ustawy o prawach konsumenta, w szczególności gdy:
            <ul className="ml-6 mt-2 space-y-1">
              <li>Usługodawca wykonał w pełni usługę za wyraźną i uprzednią zgodą Konsumenta, który został poinformowany przed rozpoczęciem świadczenia, że po spełnieniu świadczenia utraci prawo odstąpienia, i przyjął to do wiadomości (art. 38 pkt 1),</li>
              <li>Konsument wyraźnie żądał, aby Usługodawca przyjechał do niego w celu dokonania pilnej naprawy lub konserwacji (art. 38 pkt 8),</li>
              <li>Konsument wyraźnie zażądał przyjazdu w celu naprawy, a usługa została już w pełni wykonana za jego wyraźną i uprzednią zgodą (art. 38 pkt 14).</li>
            </ul>
          </li>
          <li>Jeżeli Konsument żąda rozpoczęcia świadczenia usługi przed upływem terminu do odstąpienia, a następnie od umowy odstępuje przed jej wykonaniem, Usługodawca może żądać zapłaty za część usługi faktycznie wykonaną oraz zwrotu uzasadnionych kosztów poniesionych przed otrzymaniem oświadczenia o odstąpieniu (art. 35 ustawy o prawach konsumenta).</li>
          <li>Oświadczenie o odstąpieniu od umowy Konsument może złożyć w dowolnej formie — telefonicznie, e-mailem na adres <a href="mailto:kontakt@wulkanizacjalaweta24.pl" className="text-primary hover:underline">kontakt@wulkanizacjalaweta24.pl</a> lub pisemnie na adres korespondencyjny. Wystarczy jednoznaczne oświadczenie woli; wzór formularza odstąpienia Usługodawca przekaże na żądanie.</li>
          <li>Zwrot płatności następuje niezwłocznie, nie później niż w terminie 14 dni od otrzymania oświadczenia o odstąpieniu, przy użyciu takiego samego sposobu płatności, jakiego użył Konsument, chyba że strony ustalą inaczej.</li>
          <li>Konsument ma prawo żądać obniżenia ceny lub odstąpić od umowy w razie wadliwego wykonania usługi — zgodnie z przepisami o rękojmi (art. 556 i nast. Kodeksu cywilnego) oraz ustawą o prawach konsumenta.</li>
        </ol>

        <h2 id="p11" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-[38px] mb-3 text-white uppercase tracking-[.03em] pl-3.5 border-l-4 border-red-600">
          § 11. Reklamacje i zgłoszenie szkody
        </h2>
        <h3 className="text-base mt-[22px] mb-2 text-white">1. Reklamacje dotyczące usługi</h3>
        <ol className="m-0 mb-3.5 pl-[22px] space-y-1.5">
          <li>Reklamację można złożyć <strong>telefonicznie pod numerem 789 225 792</strong>, <strong>e-mailem</strong> na adres <a href="mailto:kontakt@wulkanizacjalaweta24.pl" className="text-primary hover:underline">kontakt@wulkanizacjalaweta24.pl</a> lub <strong>pisemnie</strong> na adres: CarBoss Tomaszewski — Natan Tomaszewski, ul. Słoneczna 2B/2, 74-404 Cychry.</li>
          <li>Zalecana treść reklamacji: dane kontaktowe, data i miejsce wykonania usługi, numer faktury lub paragonu (jeżeli został wystawiony), opis zastrzeżeń oraz żądanie Klienta (np. naprawa, obniżenie ceny, zwrot). Dokumentacja zdjęciowa znacząco ułatwia rozpatrzenie sprawy.</li>
          <li>Usługodawca rozpatruje reklamację <strong>w terminie 14 dni</strong> od jej otrzymania. Jeżeli rozpatrzenie wymaga dodatkowych czynności (np. oględzin pojazdu, opinii rzeczoznawcy), Usługodawca informuje Klienta o przyczynie opóźnienia i wskazuje nowy termin — nie dłuższy niż 30 dni od otrzymania reklamacji.</li>
          <li>Odpowiedź przekazywana jest w formie, w jakiej złożono reklamację, lub e-mailem, jeżeli Klient podał adres e-mail. Brak odpowiedzi w terminie nie oznacza uznania reklamacji, ale Usługodawca dokłada starań, aby odpowiadać w terminie.</li>
          <li>Reklamacje można składać w języku polskim. Usługodawca może poprosić o doprecyzowanie żądania, jeżeli jest ono niejednoznaczne.</li>
        </ol>
        <h3 className="text-base mt-[22px] mb-2 text-white">2. Uszkodzenie pojazdu w trakcie usługi</h3>
        <ol className="m-0 mb-3.5 pl-[22px] space-y-1.5">
          <li>Klient powinien zgłosić Usługodawcy dostrzeżone uszkodzenie <strong>niezwłocznie</strong>, najlepiej w chwili jego stwierdzenia — telefonicznie lub e-mailem, wraz z dokumentacją zdjęciową.</li>
          <li>Usługodawca wspólnie z Klientem sporządza protokół zdarzenia i ustala sposób dalszego postępowania.</li>
          <li>Odpowiedzialność Usługodawcy za szkody w pojeździe reguluje § 13.</li>
        </ol>

        <h2 id="p12" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-[38px] mb-3 text-white uppercase tracking-[.03em] pl-3.5 border-l-4 border-red-600">
          § 12. Pozasądowe sposoby rozstrzygania sporów
        </h2>
        <ol className="m-0 mb-3.5 pl-[22px] space-y-1.5">
          <li>Konsument ma prawo zwrócić się o pomoc do <strong>powiatowego (miejskiego) rzecznika konsumentów</strong> lub do organizacji społecznej, której celem statutowym jest ochrona konsumentów.</li>
          <li>Konsument może skorzystać z pozasądowego rozstrzygania sporów przed <strong>podmiotem uprawnionym do pozasądowego rozstrzygania sporów konsumenckich</strong>, wpisanym do rejestru prowadzonego przez Prezesa UOKiK — lista dostępna na stronie <a href="https://uokik.gov.pl" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">uokik.gov.pl</a> oraz w wykazie prowadzonym przez Prezesa UOKiK. Udział w postępowaniu jest dobrowolny i wymaga zgody obu stron.</li>
          <li>Informujemy, że <strong>unijna platforma ODR (Online Dispute Resolution) została zamknięta 20 lipca 2025 r.</strong> na podstawie rozporządzenia (UE) 2024/3228 — link do niej nie jest już dostępny ani wymagany. Wykaz podmiotów ADR w państwach UE dostępny jest pod adresem <a href="https://consumer-redress.ec.europa.eu/dispute-resolution-bodies" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">consumer-redress.ec.europa.eu</a>.</li>
          <li>Skorzystanie z wyżej wskazanych dróg jest dobrowolne i nie wyklucza dochodzenia roszczeń przed sądem powszechnym.</li>
        </ol>

        <h2 id="p13" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-[38px] mb-3 text-white uppercase tracking-[.03em] pl-3.5 border-l-4 border-red-600">
          § 13. Odpowiedzialność Usługodawcy
        </h2>
        <ol className="m-0 mb-3.5 pl-[22px] space-y-1.5">
          <li>Usługodawca wykonuje usługi z należytą starannością, zgodnie z zasadami wiedzy technicznej i sztuką zawodową, przy użyciu sprzętu i materiałów odpowiednich do rodzaju pojazdu i usługi.</li>
          <li>Usługodawca odpowiada za szkody wyrządzone z jego winy, w tym za uszkodzenia pojazdu powstałe w trakcie holowania, transportu lub naprawy — na zasadach Kodeksu cywilnego.</li>
          <li>Usługodawca <strong>nie odpowiada</strong> za:
            <ul className="ml-6 mt-2 space-y-1">
              <li>szkody wynikłe z ujawnionych wad pojazdu, o których Klient nie poinformował, oraz z ukrytych usterek technicznych istniejących przed rozpoczęciem usługi,</li>
              <li>skutki napraw wykonanych na podstawie nieprawdziwych lub niekompletnych informacji od Klienta,</li>
              <li>opóźnienia i niemożność wykonania usługi spowodowane siłą wyższą (warunki atmosferyczne, katastrofy, blokady dróg, decyzje administracyjne, strajki, awarie sieci),</li>
              <li>przedmioty pozostawione w pojeździe oraz pojazdy i rzeczy pozostawione bez zabezpieczenia,</li>
              <li>działania osób trzecich oraz skutki wypadków i zdarzeń drogowych, w których Usługodawca nie brał udziału.</li>
            </ul>
          </li>
          <li>Usługodawca nie ogranicza i nie wyłącza odpowiedzialności wobec Konsumentów w zakresie, w jakim wyłączenie takie jest niedopuszczalne na podstawie przepisów prawa (w szczególności art. 473 § 2 Kodeksu cywilnego). Postanowienia Regulaminu nie wyłączają uprawnień Konsumenta z tytułu rękojmi.</li>
          <li>Usługodawca nie odpowiada za treść, dostępność ani polityki prywatności stron zewnętrznych, do których prowadzą linki w Serwisie. Za korzystanie z tych stron odpowiada Użytkownik.</li>
          <li>Usługodawca dokłada starań, aby Serwis działał nieprzerwanie, ale nie gwarantuje jego bezawaryjnego działania i nie odpowiada za skutki przerw technicznych.</li>
        </ol>

        <h2 id="p14" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-[38px] mb-3 text-white uppercase tracking-[.03em] pl-3.5 border-l-4 border-red-600">
          § 14. Własność intelektualna
        </h2>
        <ol className="m-0 mb-3.5 pl-[22px] space-y-1.5">
          <li>Wszystkie treści Serwisu — teksty, układ, grafiki, zdjęcia, logo, nazwy i oznaczenia — są chronione prawem i przysługują Usługodawcy lub są wykorzystywane na podstawie odpowiedniej zgody.</li>
          <li>Zabronione jest kopiowanie, modyfikowanie, publikowanie i wykorzystywanie treści Serwisu w celach komercyjnych bez uprzedniej pisemnej zgody Usługodawcy. Dopuszczalne jest cytowanie z podaniem źródła i linkiem do Serwisu w zakresie dozwolonym przez prawo.</li>
          <li>Zdjęcia realizacji przedstawiają pojazdy i przedmioty, do których Usługodawca ma tytuł lub które są prezentowane wyłącznie w celach ilustracyjnych. Nazwy marek i modeli pojazdów są znakami towarowymi ich właścicieli i zostały użyte wyłącznie opisowo.</li>
        </ol>

        <h2 id="p15" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-[38px] mb-3 text-white uppercase tracking-[.03em] pl-3.5 border-l-4 border-red-600">
          § 15. Dane osobowe i pliki cookies
        </h2>
        <ol className="m-0 mb-3.5 pl-[22px] space-y-1.5">
          <li>Szczegółowe zasady przetwarzania danych osobowych — w tym dane administratora, cele i podstawy prawne, odbiorcy, okresy przechowywania oraz prawa osób, których dane dotyczą — określa <a href="/polityka-prywatnosci" className="text-primary hover:underline">Polityka prywatności i plików cookies</a>, stanowiąca integralną część Regulaminu.</li>
          <li>Administratorem danych osobowych jest Natan Tomaszewski, CarBoss Tomaszewski, NIP 5971766701, e-mail: <a href="mailto:kontakt@wulkanizacjalaweta24.pl" className="text-primary hover:underline">kontakt@wulkanizacjalaweta24.pl</a>.</li>
          <li>Dane przetwarzamy m.in. na podstawie art. 6 ust. 1 lit. b RODO (wykonanie umowy), lit. c (obowiązki podatkowe) oraz lit. f (prawnie uzasadniony interes). Więcej informacji w Polityce prywatności.</li>
        </ol>

        <h2 id="p16" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-[38px] mb-3 text-white uppercase tracking-[.03em] pl-3.5 border-l-4 border-red-600">
          § 16. Zmiany regulaminu i prawo właściwe
        </h2>
        <ol className="m-0 mb-3.5 pl-[22px] space-y-1.5">
          <li>Usługodawca może zmienić Regulamin z ważnych przyczyn: zmiany przepisów prawa, zmiany zakresu usług lub modelu ich świadczenia, zmiany technicznej Serwisu, zmiany danych rejestrowych Usługodawcy.</li>
          <li>Do umów zawartych przed zmianą Regulaminu stosuje się Regulamin w brzmieniu obowiązującym w chwili ich zawarcia. Zmiany nie naruszają praw nabytych Konsumentów.</li>
          <li>Aktualna wersja Regulaminu jest zawsze dostępna w Serwisie pod adresem www.wulkanizacjalaweta24.pl/regulamin, z podaniem daty wejścia w życie.</li>
          <li>Prawem właściwym dla stosunków wynikających z Regulaminu jest prawo polskie. Właściwość sądu ustalana jest według przepisów powszechnie obowiązujących — postanowienia Regulaminu nie ograniczają uprawnień Konsumenta z zakresu właściwości sądu (m.in. art. 33 i 34 Kodeksu postępowania cywilnego, a w sprawach transgranicznych — przepisów rozporządzenia Bruksela I bis).</li>
          <li>Regulamin nie wyłącza praw, jakie Konsumentowi przysługują na podstawie bezwzględnie obowiązujących przepisów prawa.</li>
        </ol>

        <h2 id="p17" className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(19px,3vw,24px)] leading-[1.25] mt-[38px] mb-3 text-white uppercase tracking-[.03em] pl-3.5 border-l-4 border-red-600">
          § 17. Kontakt
        </h2>
        <div className="bg-surface border border-border/40 rounded-[14px] p-[18px] px-5 my-4">
          <p>
            <strong>CarBoss Tomaszewski — Natan Tomaszewski</strong><br />
            Telefon (24/7): <a href="tel:+48789225792" className="text-primary hover:underline">+48 789 225 792</a><br />
            E-mail: <a href="mailto:kontakt@wulkanizacjalaweta24.pl" className="text-primary hover:underline">kontakt@wulkanizacjalaweta24.pl</a><br />
            Adres warsztatu: ul. Słoneczna 3A, 74-404 Cychry, Polska<br />
            Adres do korespondencji: ul. Słoneczna 2B/2, 74-404 Cychry, Polska<br />
            NIP: 5971766701 · REGON: 545849992
          </p>
        </div>
      </main>
    </div>
  );
}
