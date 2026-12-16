import { SITE, type FaqItem } from "./site-data";
import {
  breadcrumbNode,
  buildPageHead,
  businessEntityNode,
  faqNode,
  founderNode,
  howToNode,
  webPageNode,
  websiteNode,
  type HowToStep,
} from "./seo-schema";

export interface ServicePillar {
  slug: string;
  shortName: string;
  badge: string;
  title: string;
  description: string;
  h1: string;
  h1Accent: string;
  intro: string;
  detailsParagraphs: string[];
  priceHint: string;
  etaHint: string;
  capabilities: Array<{ title: string; desc: string }>;
  highlights: string[];
  steps: HowToStep[];
  faqs: FaqItem[];
  relatedLocalSlugs: string[];
  relatedGuideSlugs: string[];
  relatedServiceSlugs: string[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    slug: "holowanie-laweta",
    shortName: "Holowanie i laweta 24/7",
    badge: "Laweta 24/7 — Osobowe, SUV, Busy",
    title: "Holowanie Lawetą 24/7 — Cychry, Dębno, Gorzów, Kostrzyn, S3",
    description:
      "Całodobowe holowanie lawetą aut osobowych, SUV-ów, busów i dostawczych. Cychry, Dębno, Kostrzyn, Gorzów Wlkp., S3, A2, A12. Uczciwa cena z góry. Tel. 789 225 792.",
    h1: "Holowanie",
    h1Accent: "Lawetą 24/7",
    intro:
      "Bezpieczny, całodobowy transport samochodów osobowych, niskich aut sportowych, SUV-ów, busów dostawczych i pojazdów powypadkowych. Wyjeżdżamy natychmiast z bazy w Cychrach — obsługujemy Dębno, Kostrzyn nad Odrą, Gorzów Wielkopolski, Myślibórz, Słubice oraz autostrady S3, A2 i A12.",
    detailsParagraphs: [
      "Dysponujemy własną flotą nowoczesnych lawet z najazdami przystosowanymi do aut o niskim zawieszeniu oraz mocnymi wyciągarkami hydraulicznymi. Każdą interwencję realizujemy bez pośredników, dzięki czemu dokładnie wiesz, kto jedzie i ile zapłacisz jeszcze przed wyruszeniem lawety.",
      "Przewozimy pojazdy z zablokowaną automatyczną skrzynią biegów, urwanym kołem, po kolizjach drogowych oraz auta sprowadzone z Niemiec (również 2 samochody jednocześnie zestawem lawetowym). Na życzenie odstawiamy pojazd bezpośrednio do naszego warsztatu przy ul. Słonecznej 3A w Cychrach lub pod dowolny adres w Polsce i Niemczech.",
    ],
    priceHint: "Lokalnie od 200 zł · trasy od 3,00 zł/km · z OC sprawcy 0 zł",
    etaHint: "Dojazd 10–35 min w regionie",
    capabilities: [
      {
        title: "Holowanie aut osobowych i SUV",
        desc: "Bezpieczny załadunek aut każdej marki — również hybrydowych, elektrycznych, 4x4 i z zablokowaną skrzynią automatyczną.",
      },
      {
        title: "Transport busów i dostawczych",
        desc: "Lawety dostosowane do ciężkich i długich pojazdów dostawczych: Mercedes Sprinter, Renault Trafic, Ford Transit, Fiat Ducato.",
      },
      {
        title: "Holowanie powypadkowe (OC sprawcy)",
        desc: "Bezgotówkowy transport po kolizji rozliczany bezpośrednio z ubezpieczycielem sprawcy — bez wykładania własnych pieniędzy.",
      },
      {
        title: "Holowanie z S3, A2 i A12",
        desc: "Pełne oświetlenie ostrzegawcze LED i szybkie zabezpieczenie pojazdu na pasie awaryjnym dróg ekspresowych i autostrad.",
      },
      {
        title: "Transport 2 pojazdów jednocześnie",
        desc: "Zestaw lawetowy umożliwiający ekonomiczny przewóz dwóch aut na raz — idealny przy imporcie z Niemiec i dla flot.",
      },
      {
        title: "Holowanie długodystansowe PL i DE",
        desc: "Przewóz pojazdów z Niemiec (Berlin, A10, A12, Frankfurt n. Odrą) do Polski oraz na terenie całego kraju.",
      },
    ],
    highlights: [
      "Własna flota lawet 24/7 — bez pośredników i ukrytych prowizji",
      "Przejrzysta wycena przez telefon przed wyjazdem kierowcy",
      "Pasy transportowe z atestem i pełne zabezpieczenie kół oraz zawieszenia",
      "Faktura VAT, płatność kartą, BLIK, gotówką (PLN / EUR) lub OC sprawcy",
    ],
    steps: [
      {
        name: "Zadzwoń lub wyślij pinezkę GPS",
        text: "Zadzwoń pod 789 225 792 lub wyślij lokalizację przez WhatsApp/SMS — podaj model auta i co się stało.",
      },
      {
        name: "Natychmiastowa wycena i wyjazd",
        text: "Podajemy dokładny koszt i czas dojazdu (zwykle 10–35 min) i natychmiast ruszamy z bazy w Cychrach.",
      },
      {
        name: "Bezpieczny załadunek pojazdu",
        text: "Zabezpieczamy miejsce zdarzenia, wciągamy pojazd na platformę hydrauliczną i mocujemy atestowanymi pasami.",
      },
      {
        name: "Dostawa pod warsztat lub dom",
        text: "Rozładowujemy auto w naszym warsztacie w Cychrach, pod wskazanym serwisem albo pod Twoim domem.",
      },
    ],
    faqs: [
      {
        q: "Ile kosztuje laweta i holowanie samochodu?",
        a: "Lokalne holowanie w rejonie Cychr i Dębna kosztuje od 200–250 zł, a na dłuższych dystansach stawka wynosi od 3,00 zł/km dla auta osobowego i od 4,00 zł/km dla busa. Dokładną wycenę zawsze podajemy z góry przez telefon 789 225 792.",
      },
      {
        q: "Czy holujecie samochody z automatyczną skrzynią biegów lub napędem 4x4?",
        a: "Tak — samochody z automatem, napędem AWD/4x4 i elektryczne przewozimy wyłącznie w całości na platformie lawety (nigdy na lince ani na motylu), co w 100% chroni układ napędowy.",
      },
      {
        q: "Czy mogę jechać w kabinie lawety razem z kierowcą?",
        a: "Tak — w kabinie naszych lawet zapewniamy wygodne miejsca dla kierowcy i pasażerów, więc nie zostajesz na drodze bez transportu.",
      },
      {
        q: "Czy obsługujecie holowanie powypadkowe z OC sprawcy?",
        a: "Tak — jeśli kolizja nie wydarzyła się z Twojej winy, realizujemy holowanie bezgotówkowo bezpośrednio na koszt ubezpieczyciela sprawcy.",
      },
      {
        q: "Czy przyjeżdżacie lawetą w nocy i w święta?",
        a: "Tak, nasze lawety dyżurują 24 godziny na dobę, 7 dni w tygodniu — w niedziele i święta bez wyjątków.",
      },
    ],
    relatedLocalSlugs: [
      "pomoc-drogowa-cychry",
      "pomoc-drogowa-debno",
      "pomoc-drogowa-gorzow-wielkopolski",
      "pomoc-drogowa-autostrada-s3",
    ],
    relatedGuideSlugs: [
      "ile-kosztuje-laweta-i-holowanie-cennik-2026",
      "holowanie-z-oc-sprawcy-krok-po-kroku",
      "awaria-na-drodze-ekspresowej-s3-co-zrobic",
    ],
    relatedServiceSlugs: [
      "holowanie-z-oc-sprawcy",
      "wyciaganie-z-rowu",
      "transport-maszyn-i-lodzi",
    ],
  },
  {
    slug: "mobilna-wulkanizacja",
    shortName: "Mobilna wulkanizacja 24/7",
    badge: "Wulkanizacja z dojazdem — Osobowe, Busy, TIR",
    title: "Mobilna Wulkanizacja 24/7 — S3, A2, Cychry, Dębno, Gorzów",
    description:
      "Mobilna wulkanizacja 24/7: naprawa przebitych opon, wymiana kół na miejscu awarii dla osobówek, busów i TIR. Cychry, Dębno, Kostrzyn, Gorzów, S3, A2. Tel. 789 225 792.",
    h1: "Mobilna",
    h1Accent: "Wulkanizacja 24/7",
    intro:
      "Przebita lub rozerwana opona w trasie, na S3, autostradzie A2, pod domem albo na parkingu firmowym? Dojeżdżamy wozem serwisowym z pełnym zapleczem wulkanizacyjnym i naprawiamy albo wymieniamy koło bezpośrednio na miejscu — bez kosztownego holowania auta do warsztatu.",
    detailsParagraphs: [
      "Współczesne samochody coraz rzadziej mają pełnowymiarowe koło zapasowe, a pianka z zestawu naprawczego nie radzi sobie z rozcięciem boku opony ani z ciężkim busem. Nasza mobilna wulkanizacja przywozi na miejsce profesjonalny podnośnik, klucze udarowe, kompresor, materiały naprawcze (kołki, łatki wulkanizacyjne) oraz sprzęt do obsługi opon osobowych, dostawczych i ciężarowych TIR.",
      "Działamy 24 godziny na dobę na całym odcinku drogi ekspresowej S3 (Gorzów – Myślibórz – Pyrzyce), autostrady A2 (Świecko – Rzepin – Torzym), niemieckiej A12 oraz we wszystkich okolicznych miejscowościach (Cychry, Dębno, Kostrzyn nad Odrą, Witnica, Gorzów Wlkp., Słubice, Chojna). Jeśli opona nie nadaje się do naprawy, dowozimy zamiennik lub bezpiecznie zabieramy pojazd na nasz warsztat w Cychrach.",
    ],
    priceHint: "Osobowe od 150 zł z dojazdem · TIR / naczepy od 350 zł",
    etaHint: "Dojazd 15–30 min w regionie",
    capabilities: [
      {
        title: "Naprawa przebitej opony na miejscu",
        desc: "Skuteczne łatanie przebić po gwoździach i wkrętach bezpośrednio na poboczu, parkingu lub MOP-ie.",
      },
      {
        title: "Wymiana koła na zapasowe / dojazdówkę",
        desc: "Pomoc przy zapieczonych śrubach, uszkodzonych nakrętkach zabezpieczających i braku lewarka.",
      },
      {
        title: "Mobilna wulkanizacja TIR i naczep",
        desc: "Wymiana i naprawa ogumienia ciężarowego (22.5\", 19.5\", 17.5\") na S3, A2, terminalu w Świecku i w Kostrzynie.",
      },
      {
        title: "Serwis opon busów i kamperów",
        desc: "Obsługa wzmocnionych opon typu C w pojazdach dostawczych (Sprinter, Transit, Master, Ducato) oraz kamperach.",
      },
      {
        title: "Wymiana opon z dojazdem do domu / firmy",
        desc: "Sezonowa zmiana kół i wyważanie dla flot firmowych lub klientów indywidualnych bez stania w kolejkach.",
      },
      {
        title: "Dostępność do warsztatu stacjonarnego",
        desc: "Gdy felga jest pęknięta lub opona doszczętnie zniszczona, od ręki organizujemy transport do naszego warsztatu w Cychrach.",
      },
    ],
    highlights: [
      "Oszczędzasz koszt i czas holowania — wracasz na drogę w 30–45 minut",
      "Pełna obsługa osobówek, SUV-ów, busów dostawczych i ciężarówek TIR",
      "Dojazd na pasy awaryjne, MOP-y przy S3 i A2 oraz przejścia graniczne",
      "Faktura VAT dla firm i kierowców zawodowych — płatność kartą, BLIK, PLN/EUR",
    ],
    steps: [
      {
        name: "Zadzwoń i podaj rozmiar opony",
        text: "Zadzwoń pod 789 225 792 lub wyślij zdjęcie opony i pinezkę GPS przez WhatsApp — od razu dobierzemy sprzęt i ewentualny zamiennik.",
      },
      {
        name: "Ekspresowy dojazd wozu serwisowego",
        text: "Wyruszamy z Cychr z kompletem narzędzi wulkanizacyjnych i docieramy na miejsce w 15–30 minut.",
      },
      {
        name: "Naprawa lub wymiana na miejscu",
        text: "Zabezpieczamy strefę pracy, naprawiamy przebicie lub montujemy sprawne koło i kontrolujemy ciśnienie.",
      },
      {
        name: "Bezpieczny powrót na trasę",
        text: "Dokręcamy śruby kluczem dynamometrycznym, wystawiamy rachunek/fakturę i możesz kontynuować podróż.",
      },
    ],
    faqs: [
      {
        q: "Czy naprawiacie przebite opony w nocy na S3 i A2?",
        a: "Tak — nasza mobilna wulkanizacja działa 24 godziny na dobę, 7 dni w tygodniu, również w nocy na MOP-ach i zjazdach przy S3, A2 oraz DK22/DK23/DK31.",
      },
      {
        q: "Ile kosztuje mobilna wulkanizacja z dojazdem?",
        a: "Podstawowa interwencja wulkanizacyjna dla auta osobowego zaczyna się od 150 zł z dojazdem, a dla ciężarówek TIR od 350 zł. Dokładną kwotę podajemy z góry przez telefon 789 225 792.",
      },
      {
        q: "Co jeśli opona została rozcięta z boku i nie da się jej załatać?",
        a: "Jeśli masz koło zapasowe — zakładamy je na miejscu. Jeśli nie masz zapasu, sprawdzamy dostępność odpowiedniego rozmiaru opony z naszego zaplecza lub bezpiecznie odwozimy auto lawetą do warsztatu.",
      },
      {
        q: "Czy potraficie odkręcić zapieczone lub obrobione śruby zabezpieczające?",
        a: "Tak — wozimy profesjonalne nasadki udarowe i zestawy do awaryjnego odkręcania uszkodzonych śrub oraz nakrętek antykradzieżowych.",
      },
      {
        q: "Czy obsługujecie opony Run-Flat oraz duże koła SUV-ów?",
        a: "Tak — obsługujemy zarówno standardowe opony osobowe, jak i wzmacniane Run-Flat, XL oraz koła dostawcze C i ciężarowe TIR.",
      },
    ],
    relatedLocalSlugs: [
      "pomoc-drogowa-autostrada-s3",
      "pomoc-drogowa-autostrada-a2",
      "pomoc-drogowa-gorzow-wielkopolski",
      "pomoc-drogowa-kostrzyn-nad-odra",
    ],
    relatedGuideSlugs: [
      "przebita-opona-w-trasie-mobilna-wulkanizacja-czy-laweta",
      "kiedy-wymienic-opony-na-zimowe-i-letnie-wulkanizacja",
      "awaria-tir-lub-busa-na-s3-a2-serwis-mobilny",
    ],
    relatedServiceSlugs: [
      "serwis-mobilny-tir",
      "holowanie-laweta",
      "warsztat-mechaniczny-cychry",
    ],
  },
  {
    slug: "warsztat-mechaniczny-cychry",
    shortName: "Warsztat mechaniczny Cychry",
    badge: "Stacjonarny Serwis — ul. Słoneczna 3A, Cychry",
    title: "Warsztat Samochodowy Cychry, Dębno — Mechanik, Opony, Diagnostyka",
    description:
      "Profesjonalny warsztat samochodowy i wulkanizacja przy ul. Słonecznej 3A w Cychrach (gm. Dębno). Diagnostyka OBD, silnik, rozrząd, hamulce, zawieszenie, klimatyzacja. Tel. 789 225 792.",
    h1: "Warsztat Mechaniczny",
    h1Accent: "Cychry & Dębno",
    intro:
      "Nasz stacjonarny warsztat samochodowy przy ul. Słonecznej 3A w Cychrach łączy kompleksową mechanikę pojazdową z całodobową pomocą drogową. Jeśli Twoje auto zepsuje się na trasie, przywozimy je naszą lawetą i od razu naprawiamy na miejscu — bez straty czasu i przerzucania odpowiedzialności.",
    detailsParagraphs: [
      "Obsługujemy samochody osobowe, SUV-y oraz busy dostawcze wszystkich marek europejskich i azjatyckich. Przed każdą naprawą wykonujemy dokładną weryfikację usterki oraz przedstawiamy przejrzystą wycenę części i robocizny — bez zaskoczeń przy odbiorze samochodu.",
      "Na miejscu działa również stacjonarny punkt wulkanizacji z precyzyjną montażownicą i wyważarką, co pozwala za jednym razem wykonać przegląd olejowy, sprawdzić hamulce i zawieszenie oraz przygotować ogumienie na sezon letni lub zimowy.",
    ],
    priceHint: "Diagnostyka OBD od 100 zł · Wymiana opon od 120 zł · Wycena przed naprawą",
    etaHint: "Baza: ul. Słoneczna 3A, 74-404 Cychry",
    capabilities: [
      {
        title: "Diagnostyka komputerowa OBD",
        desc: "Odczyt i analiza błędów silnika, skrzyni biegów, ABS/ESP, DPF, AdBlue, wtryskiwaczy oraz układów ładowania.",
      },
      {
        title: "Naprawy silnika, rozrządu i sprzęgła",
        desc: "Wymiana pasków i łańcuchów rozrządu, kół dwumasowych, sprzęgieł, uszczelek, turbosprężarek i układów chłodzenia.",
      },
      {
        title: "Układ hamulcowy i zawieszenie",
        desc: "Wymiana tarcz, klocków, zacisków, przewodów hamulcowych, wahaczy, amortyzatorów, sworzni i łożysk kół.",
      },
      {
        title: "Serwis olejowy i okresowe przeglądy",
        desc: "Szybka wymiana oleju silnikowego, filtrów (oleju, powietrza, paliwa, kabinowego) oraz kontrola przed przeglądem technicznym.",
      },
      {
        title: "Serwis i napełnianie klimatyzacji",
        desc: "Test szczelności układu klimatyzacji, uzupełnianie czynnika, odgrzybianie i naprawa sprężarek.",
      },
      {
        title: "Wulkanizacja stacjonarna i wyważanie",
        desc: "Sezonowa wymiana opon na felgach stalowych i aluminiowych, naprawa przebić, wymiana zaworów i wyważanie kół.",
      },
    ],
    highlights: [
      "Holowanie + naprawa pod jednym dachem — oszczędzasz czas i pieniądze",
      "Uczciwa wycena części i robocizny zawsze przed rozpoczęciem naprawy",
      "Obsługa aut osobowych i busów z Cychr, Dębna, Kostrzyna, Boleszkowic i Mieszkowic",
      "Faktura VAT dla klientów indywidualnych i flot firmowych",
    ],
    steps: [
      {
        name: "Umów wizytę lub zamów lawetę",
        text: "Zadzwoń pod 789 225 792 i opisz objawy — jeśli auto jest unieruchomione, przyjedziemy po nie naszą lawetą.",
      },
      {
        name: "Diagnostyka i rzetelna wycena",
        text: "Podpinamy komputer diagnostyczny, weryfikujemy podzespoły na podnośniku i dzwonimy z konkretną wyceną.",
      },
      {
        name: "Fachowa naprawa na sprawdzonych częściach",
        text: "Po Twojej akceptacji wykonujemy naprawę z zachowaniem procedur producenta.",
      },
      {
        name: "Jazda próbna i odbiór sprawnego auta",
        text: "Testujemy samochód po naprawie i przekazujemy gotowe auto z pełną informacją o wykonanych pracach.",
      },
    ],
    faqs: [
      {
        q: "Gdzie znajduje się warsztat samochodowy CarBoss?",
        a: "Warsztat mieści się przy ul. Słonecznej 3A, 74-404 Cychry (gmina Dębno, przy trasie DK31 — 10 km od Dębna i 23 km od Kostrzyna nad Odrą).",
      },
      {
        q: "Czy jeśli moje auto zepsuje się na trasie, możecie je odholować prosto do Waszego warsztatu?",
        a: "Tak — to nasza największa przewaga. Holujemy pojazd 24/7 na nasz strzeżony plac w Cychrach, a następnie diagnozujemy i naprawiamy usterkę bez szukania innego mechanika.",
      },
      {
        q: "Czy przed naprawą poznam orientacyjny koszt części i robocizny?",
        a: "Zawsze — przed rozpoczęciem prac kontaktujemy się z klientem i przedstawiamy dokładny kosztorys do akceptacji.",
      },
      {
        q: "Czy serwisujecie także busy dostawcze i floty firmowe?",
        a: "Tak — wykonujemy bieżący serwis mechaniczny i wulkanizację dla busów dostawczych (Sprinter, Transit, Master, Trafic, Ducato) z pełną fakturą VAT.",
      },
      {
        q: "Czy robicie sezonową wymianę opon z wyważaniem?",
        a: "Tak — prowadzimy pełną wulkanizację stacjonarną w Cychrach (komplet 4 kół od 120 zł) oraz mobilną z dojazdem do klienta.",
      },
    ],
    relatedLocalSlugs: [
      "pomoc-drogowa-cychry",
      "pomoc-drogowa-debno",
      "pomoc-drogowa-mieszkowice-boleszkowice",
      "pomoc-drogowa-kostrzyn-nad-odra",
    ],
    relatedGuideSlugs: [
      "kiedy-wymienic-opony-na-zimowe-i-letnie-wulkanizacja",
      "rozladowany-akumulator-odpalanie-z-kabli-bezpiecznie",
      "zle-zatankowane-paliwo-benzyna-do-diesla-co-zrobic",
    ],
    relatedServiceSlugs: [
      "mobilna-wulkanizacja",
      "holowanie-laweta",
      "awaryjne-odpalanie-dowoz-paliwa",
    ],
  },
  {
    slug: "serwis-mobilny-tir",
    shortName: "Serwis mobilny TIR i busów",
    badge: "Ciężarowe & Busy 24/7 — S3, A2, A12",
    title: "Serwis Mobilny TIR 24/7 — S3, A2, A12, Kostrzyn, Świecko",
    description:
      "Serwis mobilny TIR, busów i naczep 24/7 na S3, A2, A12 oraz w Kostrzynie, Świecku, Gorzowie i Myśliborzu. Mobilna wulkanizacja TIR, rozruch 24V, diagnostyka. Tel. 789 225 792.",
    h1: "Serwis Mobilny",
    h1Accent: "TIR & Busów 24/7",
    intro:
      "Każda godzina przestoju ciężarówki lub busa w trasie generuje ogromne straty i ryzyko kar za opóźnienie dostawy. Nasz mobilny zespół serwisowy dociera 24/7 na trasę S3, autostradę A2, niemiecką A12, terminal w Świecku oraz strefę w Kostrzynie nad Odrą, by szybko przywrócić pojazd do ruchu.",
    detailsParagraphs: [
      "Obsługujemy ciągniki siodłowe, naczepy, solówki, autobusy oraz ciężkie pojazdy dostawcze (3,5 t i powyżej). Najczęstsze interwencje — takie jak wystrzał opony 22.5\", rozładowane akumulatory 24V na pauzie weekendowej, zamarznięte paliwo czy awaria osprzętu — rozwiązujemy bezpośrednio na parkingu, MOP-ie albo na poboczu.",
      "Rozumiemy specyfikę firm transportowych i spedycji: wystawiamy polskie i unijne faktury VAT, przyjmujemy płatności kartą, BLIK-iem, przelewem oraz gotówką w PLN i EUR, a lokalizację kierowcy łapiemy jednym kliknięciem przez pinezkę GPS na WhatsApp.",
    ],
    priceHint: "Wulkanizacja TIR od 350 zł · Rozruch 24V od 200 zł · Faktura VAT",
    etaHint: "Priorytetowy wyjazd na S3, A2, A12 i granice",
    capabilities: [
      {
        title: "Mobilna wulkanizacja TIR i naczep",
        desc: "Wymiana i naprawa opon ciężarowych (315/70, 315/80, 385/65 R22.5 i inne) bezpośrednio na MOP-ach i trasie.",
      },
      {
        title: "Awaryjny rozruch 24V z boostera",
        desc: "Bezpieczne odpalanie ciągników siodłowych i autobusów o instalacji 24V po postoju na pauzie lub mrozie.",
      },
      {
        title: "Drobne naprawy i diagnostyka w terenie",
        desc: "Usuwanie nieszczelności pneumatyki, wymiana pasków, alternatorów, przewodów i odczyt błędów sterowników.",
      },
      {
        title: "Dowóz paliwa i odpowietrzanie układu",
        desc: "Błyskawiczny dowóz oleju napędowego i uruchomienie zapowietrzonego silnika na trasie S3/A2/DK22/DK31.",
      },
      {
        title: "Holowanie i serwis busów 3,5 t",
        desc: "Pełna obsługa lawetowa i mechaniczna dla międzynarodowych busów kurierskich (plandeki, blaszaki, chłodnie).",
      },
      {
        title: "Obsługa graniczna PL / DE",
        desc: "Interwencje w Kostrzynie nad Odrą, Świecku, Osinowie Dolnym, Krajniku Dolnym oraz na niemieckiej A12 i B1.",
      },
    ],
    highlights: [
      "Szybki dojazd na MOP-y S3 (Marwice, Racław, Sitno) oraz A2 (Sosna, Gnilec, Koryta, Świecko)",
      "Priorytetowa obsługa przewoźników i spedycji 24 godziny na dobę",
      "Pełna faktura VAT, płatność w PLN / EUR, kartą lub BLIK-iem",
      "Bezpośredni kontakt dyspozytora z kierowcą przez telefon lub WhatsApp + GPS",
    ],
    steps: [
      {
        name: "Kontakt dyspozytora lub kierowcy",
        text: "Zadzwoń pod +48 789 225 792 lub wyślij pinezkę GPS oraz zdjęcie tabliczki / opony na WhatsApp.",
      },
      {
        name: "Szybka kalkulacja i akceptacja spedycji",
        text: "Przekazujemy jasny koszt i ETA do dyspozytora — bez ukrytych dopłat na miejscu.",
      },
      {
        name: "Interwencja wozu serwisowego na trasie",
        text: "Wykonujemy naprawę oponiarską, rozruch 24V lub naprawę mobilną na MOP-ie lub parkingu.",
      },
      {
        name: "Powrót zestawu w trasę i faktura VAT",
        text: "Kierowca jedzie dalej zgodnie z harmonogramem, a firma otrzymuje pełną fakturę VAT.",
      },
    ],
    faqs: [
      {
        q: "Czy obsługujecie awarie opon w naczepach TIR na autostradzie A2 i trasie S3?",
        a: "Tak — nasz mobilny serwis opon ciężarowych dojeżdża na cały odcinek S3 (Gorzów – Myślibórz – Pyrzyce), A2 (Świecko – Rzepin – Torzym – Jordanowo) oraz na terminal w Świecku.",
      },
      {
        q: "Czy możecie odpalić ciężarówkę 24V po weekendowej pauzie?",
        a: "Tak — dysponujemy profesjonalnym urządzeniem rozruchowym 12V/24V bezpiecznym dla nowoczesnej elektroniki w ciągnikach Volvo, Scania, DAF, MAN i Mercedes.",
      },
      {
        q: "Czy wystawiacie fakturę dla zagranicznych firm transportowych?",
        a: "Tak — wystawiamy faktury VAT dla firm z Polski i UE, akceptujemy płatności w PLN i EUR.",
      },
      {
        q: "Czy dojeżdżacie do busów i ciężarówek po stronie niemieckiej (A12 / B1)?",
        a: "Tak — obsługujemy obszar przygraniczny Brandenburgii, w tym A12 Frankfurt nad Odrą – Fürstenwalde, A10 i B1 Küstrin – Seelow.",
      },
      {
        q: "Jak szybko możecie być na terminalu w Świecku lub strefie w Kostrzynie?",
        a: "Do Kostrzyna nad Odrą docieramy w 20–25 min, a do Świecka i węzła A2 Rzepin w 35–45 min.",
      },
    ],
    relatedLocalSlugs: [
      "pomoc-drogowa-autostrada-s3",
      "pomoc-drogowa-autostrada-a2",
      "pomoc-drogowa-slubice-swiecko",
      "pomoc-drogowa-kostrzyn-nad-odra",
    ],
    relatedGuideSlugs: [
      "awaria-tir-lub-busa-na-s3-a2-serwis-mobilny",
      "awaria-na-autostradzie-a2-swiecko-rzepin-co-zrobic",
      "jak-podac-lokalizacje-gps-pomocy-drogowej",
    ],
    relatedServiceSlugs: [
      "mobilna-wulkanizacja",
      "holowanie-laweta",
      "awaryjne-odpalanie-dowoz-paliwa",
    ],
  },
  {
    slug: "wyciaganie-z-rowu",
    shortName: "Wyciąganie z rowu 24/7",
    badge: "Wyciągarka Hydrauliczna — Rów, Błoto, Śnieg",
    title: "Wyciąganie z Rowu 24/7 — Cychry, Dębno, Gorzów, Myślibórz, S3",
    description:
      "Profesjonalne wyciąganie samochodów z rowu, błota, zasp śnieżnych i pobocza 24/7. Wyciągarka hydrauliczna bez uszkadzania zderzaków. Tel. 789 225 792.",
    h1: "Wyciąganie",
    h1Accent: "z Rowu 24/7",
    intro:
      "Wpadłeś autem do rowu, zsunąłeś się z oblodzonej jezdni albo zakopałeś w głębokim błocie lub piachu? Nie ryzykuj urwania zderzaka ani uszkodzenia zawieszenia amatorską linką — nasza laweta z mocną wyciągarką hydrauliczną i zbloczami wydobędzie pojazd bezpiecznie i sprawnie przez całą dobę.",
    detailsParagraphs: [
      "Próba samodzielnego wyciągania samochodu z głębokiego rowu ciągnikiem lub drugim autem na zwykłej lince bardzo często kończy się wyrwaniem ucha holowniczego, zniszczeniem chłodnicy albo wygięciem wahaczy. My dobieramy odpowiedni kąt uciągu, stosujemy pasy zawiesiowe, zblocza kierunkowe oraz podkłady pod koła, aby maksymalnie chronić karoserię i podwozie.",
      "Po wyciągnięciu pojazdu na jezdnię od razu sprawdzamy stan kół, wahaczy oraz ewentualne wycieki płynów eksploatacyjnych. Jeśli auto nadaje się do jazdy — ruszasz dalej od razu; jeśli uległo uszkodzeniu — ładujemy je na tę samą lawetę i odwozimy w bezpieczne miejsce lub do naszego warsztatu w Cychrach.",
    ],
    priceHint: "Wyciąganie z rowu od 250 zł · z OC sprawcy 0 zł (po zepchnięciu)",
    etaHint: "Dojazd 10–35 min, nawet w trudny teren",
    capabilities: [
      {
        title: "Wyciąganie z głębokich rowów przydrożnych",
        desc: "Kontrolowany uciąg hydrauliczny przy użyciu zbloczy i atestowanych pasów bez szarpania pojazdu.",
      },
      {
        title: "Wydobywanie z błota, piachu i dróg leśnych",
        desc: "Pomoc na nieutwardzonych duktach, polnych dojazdach, brzegach jezior oraz placach budów.",
      },
      {
        title: "Zimowe wyciąganie z zasp i poboczy",
        desc: "Całodobowe interwencje przy gołoledzi i obfitych opadach śniegu w całym regionie.",
      },
      {
        title: "Wyciąganie busów i aut dostawczych",
        desc: "Wysoka siła uciągu pozwalająca na wydobycie ciężkich, załadowanych vanów i busów.",
      },
      {
        title: "Kontrola techniczna po wyciągnięciu",
        desc: "Sprawdzamy wycieki oleju/płynu, ciśnienie w oponach i stan zawieszenia zanim wrócisz na drogę.",
      },
      {
        title: "Natychmiastowe holowanie w razie uszkodzeń",
        desc: "Gdy po wypadnięciu do rowu auto nie może jechać dalej, od razu zabieramy je na platformę.",
      },
    ],
    highlights: [
      "Mocna wyciągarka hydrauliczna z precyzyjnym sterowaniem — zero szarpania",
      "Bezpieczne mocowanie bez niszczenia progów, chłodnic i zderzaków",
      "Dojazd na drogi krajowe (DK22, DK23, DK26, DK31), S3, A2 i trasy leśne",
      "Wyślij zdjęcie rowu i pinezkę GPS na WhatsApp — od razu wycenimy akcję",
    ],
    steps: [
      {
        name: "Zadbaj o bezpieczeństwo i zrób zdjęcie",
        text: "Włącz światła awaryjne, ustaw trójkąt i wyślij nam pinezkę GPS oraz zdjęcie sytuacji przez WhatsApp lub zadzwoń pod 789 225 792.",
      },
      {
        name: "Dobór sprzętu i szybki wyjazd",
        text: "Na podstawie opisu lub zdjęcia dobieramy potrzebne zawiesia i zblocza i od razu ruszamy z bazy.",
      },
      {
        name: "Bezpieczne wyciągnięcie na jezdnię",
        text: "Zabezpieczamy pas ruchu, podpinamy punkty konstrukcyjne auta i płynnie wydobywamy pojazd na drogę.",
      },
      {
        name: "Weryfikacja lub holowanie",
        text: "Oceniamy, czy możesz jechać dalej samodzielnie — w razie uszkodzeń odwozimy pojazd lawetą do warsztatu.",
      },
    ],
    faqs: [
      {
        q: "Ile kosztuje wyciągnięcie samochodu z rowu?",
        a: "Standardowa akcja wyciągnięcia auta osobowego z pobocza lub rowu zaczyna się od 250 zł. Cena zależy od głębokości rowu, ułożenia pojazdu i odległości — wyślij nam zdjęcie przez WhatsApp lub zadzwoń 789 225 792 po konkretną wycenę przed wyjazdem.",
      },
      {
        q: "Czy przy wyciąganiu z rowu nie uszkodzicie mojego zderzaka ani zawieszenia?",
        a: "Stosujemy płynną wyciągarkę hydrauliczną, pasy zawiesiowe i zblocza kierunkowe, dzięki czemu unikamy gwałtownych szarpnięć typowych dla amatorskiego ciągnięcia na lince.",
      },
      {
        q: "Co jeśli wpadłem do rowu w środku lasu bez dokładnego adresu?",
        a: "Kliknij przycisk „WhatsApp + Pinezka GPS” lub „SMS z pinezką” na naszej stronie — otrzymamy Twoje dokładne współrzędne co do kilku metrów i trafimy bez problemu.",
      },
      {
        q: "Czy wyciągacie z rowu także załadowane busy dostawcze?",
        a: "Tak — regularnie wydobywamy busy typu Sprinter, Master, Transit i Ducato z grząskich poboczy oraz rowów.",
      },
      {
        q: "Czy jeśli inny kierowca zepchnął mnie do rowu, akcja może pójść z OC sprawcy?",
        a: "Tak — jeśli policja lub oświadczenie potwierdza winę sprawcy, wyciąganie i ewentualne holowanie rozliczamy bezgotówkowo z jego polisy OC.",
      },
    ],
    relatedLocalSlugs: [
      "pomoc-drogowa-debno",
      "pomoc-drogowa-mysliborz",
      "pomoc-drogowa-barlinek",
      "pomoc-drogowa-witnica",
    ],
    relatedGuideSlugs: [
      "auto-w-rowie-wyciaganie-z-rowu-jak-sie-zachowac",
      "jak-podac-lokalizacje-gps-pomocy-drogowej",
      "awaria-na-drodze-ekspresowej-s3-co-zrobic",
    ],
    relatedServiceSlugs: [
      "holowanie-laweta",
      "holowanie-z-oc-sprawcy",
      "warsztat-mechaniczny-cychry",
    ],
  },
  {
    slug: "awaryjne-odpalanie-dowoz-paliwa",
    shortName: "Odpalanie i dowóz paliwa",
    badge: "Booster 12V/24V & Paliwo 24/7",
    title: "Awaryjne Odpalanie Auta z Kabli i Dowóz Paliwa 24/7 | CarBoss",
    description:
      "Awaryjne odpalanie z kabli i boostera 12V/24V, wymiana akumulatora oraz dowóz paliwa (benzyna/diesel) 24/7. Cychry, Dębno, Gorzów, Kostrzyn, S3, A2. Tel. 789 225 792.",
    h1: "Odpalanie z Kabli",
    h1Accent: "& Dowóz Paliwa 24/7",
    intro:
      "Rozładowany akumulator o poranku, zostawione światła na parkingu albo pusty bak na drodze ekspresowej S3? Dojeżdżamy błyskawicznie z profesjonalnym boosterem 12V/24V, miernikiem ładowania oraz kanistrem odpowiedniego paliwa — uruchamiamy pojazd bez zbędnego holowania.",
    detailsParagraphs: [
      "Nowoczesne auta z rozbudowaną elektroniką i systemem Start-Stop są bardzo wrażliwe na skoki napięcia podczas odpalania tanimi kablami z innego samochodu. Nasze profesjonalne urządzenia rozruchowe z zabezpieczeniem przeciwprzepięciowym gwarantują w 100% bezpieczny rozruch aut osobowych (12V), busów oraz ciężarówek TIR (24V). Po odpaleniu mierzymy ładowanie alternatora, abyś miał pewność, że auto nie zgaśnie na najbliższym skrzyżowaniu.",
      "Realizujemy także całodobowy dowóz paliwa (benzyna Pb95/Pb98 oraz olej napędowy ON) na S3, A2, DK22, DK23, DK26 i DK31. Jeśli natomiast przez pomyłkę zatankowałeś benzynę do diesla (lub odwrotnie) — NIE uruchamiaj silnika i zadzwoń do nas: odholujemy auto do naszego warsztatu i bezpiecznie opróżnimy zbiornik, ratując układ wtryskowy przed kosztowną awarią.",
    ],
    priceHint: "Odpalanie z kabli od 120 zł · Dowóz paliwa od 150 zł + paliwo",
    etaHint: "Dojazd 10–30 min 24/7",
    capabilities: [
      {
        title: "Bezpieczny rozruch 12V (osobowe i SUV)",
        desc: "Odpalanie profesjonalnym boosterem z ochroną elektroniki — bezpieczne dla aut hybrydowych i Start-Stop.",
      },
      {
        title: "Rozruch ciężarowy 24V (TIR, maszyny)",
        desc: "Uruchamianie ciągników siodłowych, autobusów i maszyn budowlanych na parkingach i MOP-ach.",
      },
      {
        title: "Test alternatora i wymiana akumulatora",
        desc: "Sprawdzamy prąd ładowania i kondycję baterii, a przy całkowicie zużytym akumulatorze pomagamy w jego wymianie.",
      },
      {
        title: "Całodobowy dowóz paliwa na trasę",
        desc: "Dowóz benzyny lub diesla na pas awaryjny S3, A2 i dróg lokalnych wraz z pomocą w uruchomieniu pojazdu.",
      },
      {
        title: "Pomoc przy źle zatankowanym paliwie",
        desc: "Bezpieczny transport auta ze stacji benzynowej do warsztatu, wypompowanie paliwa i płukanie układu.",
      },
      {
        title: "Drobne usterki na miejscu (mobilny mechanik)",
        desc: "Odczyt błędów OBD, wymiana bezpieczników, żarówek czy doraźna pomoc przy awarii rozrusznika.",
      },
    ],
    highlights: [
      "Bezpieczne boostery z ochroną przed przepięciami — zero ryzyka dla sterowników ECU",
      "Natychmiastowy test ładowania alternatora po uruchomieniu silnika",
      "Dowóz benzyny i diesla 24/7 nawet w środku nocy na S3 i A2",
      "Ekspresowa reakcja w Cychrach, Dębnie, Kostrzynie, Gorzowie, Witnicy i Myśliborzu",
    ],
    steps: [
      {
        name: "Zadzwoń pod 789 225 792",
        text: "Powiedz, czy potrzebujesz odpalenia (12V czy 24V), czy dowozu paliwa (rodzaj i ilość) oraz podaj swoją lokalizację.",
      },
      {
        name: "Błyskawiczny dojazd wozu serwisowego",
        text: "Z bazy w Cychrach ruszamy od razu z boosterem lub zatankowanym atestowanym kanistrem paliwa.",
      },
      {
        name: "Uruchomienie auta i sprawdzenie ładowania",
        text: "Bezpiecznie odpalamy silnik lub dolewamy paliwo i sprawdzamy, czy układ działa prawidłowo.",
      },
      {
        name: "Wracasz w trasę w kilkanaście minut",
        text: "Płacisz gotówką, kartą lub BLIK-iem i kontynuujesz podróż bez kosztów lawety.",
      },
    ],
    faqs: [
      {
        q: "Ile kosztuje awaryjne odpalenie auta z kabli lub boostera?",
        a: "Usługa awaryjnego rozruchu zaczyna się od 120 zł w rejonie Cychr i Dębna (dla instalacji 24V od 200 zł). Dokładną kwotę podajemy przez telefon przed wyjazdem.",
      },
      {
        q: "Czy odpalanie boosterem jest bezpieczne dla nowoczesnego auta z systemem Start-Stop?",
        a: "Tak — używamy profesjonalnych urządzeń rozruchowych z układem stabilizacji napięcia i ochroną przeciwprzepięciową, które są w pełni bezpieczne dla elektroniki.",
      },
      {
        q: "Skończyło mi się paliwo na S3 lub A2 — ile paliwa możecie dowieźć?",
        a: "Dowozimy standardowo 5–20 litrów benzyny lub oleju napędowego, co spokojnie wystarcza na dojazd do najbliższej stacji paliw. W razie zapowietrzenia diesla pomagamy uruchomić silnik.",
      },
      {
        q: "Zatankowałem benzynę do diesla na stacji — co mam teraz zrobić?",
        a: "Absolutnie NIE przekręcaj kluczyka i NIE uruchamiaj silnika (nawet zapłonu, bo włącza się pompa paliwa). Zadzwoń do nas — odholujemy auto na warsztat i wypompujemy zbiornik bez uszkodzenia wtrysków.",
      },
      {
        q: "Czy przyjeżdżacie odpalić auto na mrozie o 5 rano przed pracą?",
        a: "Tak — dyżurujemy 24 godziny na dobę i zimowe poranki to nasza codzienność. Dzwonisz pod 789 225 792 i jedziemy od razu.",
      },
    ],
    relatedLocalSlugs: [
      "pomoc-drogowa-cychry",
      "pomoc-drogowa-debno",
      "pomoc-drogowa-autostrada-s3",
      "pomoc-drogowa-gorzow-wielkopolski",
    ],
    relatedGuideSlugs: [
      "rozladowany-akumulator-odpalanie-z-kabli-bezpiecznie",
      "zle-zatankowane-paliwo-benzyna-do-diesla-co-zrobic",
      "awaria-na-drodze-ekspresowej-s3-co-zrobic",
    ],
    relatedServiceSlugs: [
      "warsztat-mechaniczny-cychry",
      "holowanie-laweta",
      "mobilna-wulkanizacja",
    ],
  },
  {
    slug: "holowanie-z-oc-sprawcy",
    shortName: "Holowanie z OC sprawcy",
    badge: "0 zł dla poszkodowanego — Rozliczenie Bezgotówkowe",
    title: "Holowanie z OC Sprawcy 24/7 — Bezgotówkowo | CarBoss",
    description:
      "Bezgotówkowe holowanie powypadkowe z OC sprawcy kolizji 24/7. Nie płacisz z własnej kieszeni — pełna faktura VAT i dokumentacja. Cychry, Dębno, Gorzów, Kostrzyn, S3, A2. Tel. 789 225 792.",
    h1: "Holowanie z",
    h1Accent: "OC Sprawcy 24/7",
    intro:
      "Miałeś kolizję lub wypadek nie ze swojej winy? Zgodnie z prawem ubezpieczyciel sprawcy pokrywa pełny koszt usunięcia i holowania Twojego uszkodzonego pojazdu. W CarBoss organizujemy bezgotówkowe holowanie z OC sprawcy — bez wykładania własnych pieniędzy i bez zbędnej biurokracji.",
    detailsParagraphs: [
      "Po stłuczce liczy się spokój i pewność, że nie przepłacisz ani nie dasz się zbyć ubezpieczycielowi. Nasz kierowca przyjeżdża na miejsce zdarzenia, pomaga prawidłowo wypełnić oświadczenie sprawcy kolizji (lub współpracuje ze służbami, gdy wezwano Policję), bezpiecznie ładuje uszkodzony samochód i odwozi go pod wskazany warsztat, nasz plac w Cychrach albo pod Twój dom.",
      "Wystawiamy komplet dokumentów i fakturę VAT spełniającą wymogi wszystkich towarzystw ubezpieczeniowych (PZU, Warta, Ergo Hestia, Allianz, Generali, Link4, UNIQA, Compensa, Wiener i inne). Obsługujemy kolizje lokalne oraz zdarzenia na S3, A2 i drogach krajowych DK22/DK23/DK26/DK31.",
    ],
    priceHint: "0 zł dla poszkodowanego — koszt pokrywa polisa OC sprawcy",
    etaHint: "Natychmiastowy wyjazd na miejsce kolizji 24/7",
    capabilities: [
      {
        title: "Bezgotówkowe rozliczenie z ubezpieczycielem",
        desc: "Przejmujemy formalności związane z rozliczeniem kosztów holowania bezpośrednio z OC sprawcy.",
      },
      {
        title: "Pomoc w spisaniu oświadczenia sprawcy",
        desc: "Na miejscu kolizji podpowiadamy, jakie dane muszą znaleźć się na oświadczeniu, by uniknąć problemów z wypłatą.",
      },
      {
        title: "Zabezpieczenie i załadunek uszkodzonego auta",
        desc: "Holujemy pojazdy z zablokowanymi kołami, urwanym zawieszeniem, wyciekami oraz po dachowaniu.",
      },
      {
        title: "Bezpieczny parking przy bazie w Cychrach",
        desc: "Możliwość przechowania uszkodzonego pojazdu do czasu oględzin rzeczoznawcy ubezpieczyciela.",
      },
      {
        title: "Współpraca ze wszystkimi towarzystwami",
        desc: "Faktury i dokumentacja honorowane przez PZU, Wartę, Ergo Hestię, Allianz, Link4, Generali, UNIQA i inne.",
      },
      {
        title: "Obsługa zdarzeń z udziałem aut zagranicznych",
        desc: "Wsparcie przy kolizjach z kierowcami z Niemiec (PBUK / Zielona Karta) w rejonie Świecka, Kostrzyna i S3.",
      },
    ],
    highlights: [
      "Zero kosztów z Twojej kieszeni, gdy winę ponosi inny kierowca",
      "Masz pełne prawo wybrać własną pomoc drogową — nie musisz czekać na lawetę z infolinii ubezpieczyciela",
      "Dojazd na miejsce kolizji w 10–35 minut w całym regionie (Cychry, Dębno, Gorzów, Kostrzyn, Myślibórz, S3, A2)",
      "Pomoc w zabezpieczeniu miejsca zdarzenia i dokumentacji fotograficznej szkody",
    ],
    steps: [
      {
        name: "Zabezpiecz miejsce kolizji i zadzwoń",
        text: "Włącz awaryjne, ustaw trójkąt, upewnij się że nikt nie jest ranny (w razie rannych dzwoń 112), a następnie wezwij naszą lawetę: 789 225 792.",
      },
      {
        name: "Spisanie oświadczenia lub notatka policji",
        text: "Zbierz dane sprawcy, numer rejestracyjny i numer polisy OC (możesz sprawdzić ważność OC w UFG) — pomożemy na miejscu.",
      },
      {
        name: "Bezgotówkowy załadunek i transport",
        text: "Podpisujemy upoważnienie do rozliczenia z OC sprawcy i przewozimy uszkodzone auto pod wybrany adres lub nasz warsztat.",
      },
      {
        name: "Kompletna dokumentacja do ubezpieczyciela",
        text: "Przekazujemy dokumenty i fakturę bezpośrednio do rozliczenia z polisy sprawcy.",
      },
    ],
    faqs: [
      {
        q: "Czy muszę zamawiać lawetę z infolinii ubezpieczyciela sprawcy?",
        a: "Nie! Jako poszkodowany masz pełne prawo wybrać dowolną lokalną pomoc drogową po stawkach rynkowych. Z nami unikasz wielogodzinnego czekania na zlecenie z centrali assistance.",
      },
      {
        q: "Jakie dokumenty są potrzebne do bezgotówkowego holowania z OC sprawcy?",
        a: "Wystarczy oświadczenie podpisane przez sprawcę kolizji (z numerem jego polisy OC, danymi pojazdu i opisem zdarzenia) lub notatka z interwencji Policji, oraz Twój dowód rejestracyjny.",
      },
      {
        q: "Czy holowanie z OC sprawcy obejmuje też wyciąganie z rowu po zepchnięciu z drogi?",
        a: "Tak — jeżeli wina drugiego kierowcy została potwierdzona przez policję lub oświadczenie, wyciąganie pojazdu oraz jego transport podlegają pokryciu z OC sprawcy.",
      },
      {
        q: "Dokąd możecie odholować uszkodzony samochód po kolizji?",
        a: "Przewozimy pojazd w wybrane przez Ciebie miejsce — pod Twój dom, do wybranego warsztatu blacharsko-mechanicznego albo na nasz bezpieczny plac w Cychrach, gdzie może poczekać na rzeczoznawcę.",
      },
      {
        q: "Co jeśli sprawcą kolizji był kierowca z Niemiec?",
        a: "Spisz dokładnie jego dane, numer rejestracyjny, nazwę niemieckiej ubezpieczalni i zrób zdjęcie tablic oraz dokumentów. Obsługujemy również takie szkody w pasie przygranicznym (Kostrzyn, Świecko, S3, A2).",
      },
    ],
    relatedLocalSlugs: [
      "pomoc-drogowa-gorzow-wielkopolski",
      "pomoc-drogowa-autostrada-s3",
      "pomoc-drogowa-autostrada-a2",
      "pomoc-drogowa-debno",
    ],
    relatedGuideSlugs: [
      "holowanie-z-oc-sprawcy-krok-po-kroku",
      "awaria-na-drodze-ekspresowej-s3-co-zrobic",
      "ile-kosztuje-laweta-i-holowanie-cennik-2026",
    ],
    relatedServiceSlugs: [
      "holowanie-laweta",
      "wyciaganie-z-rowu",
      "warsztat-mechaniczny-cychry",
    ],
  },
  {
    slug: "transport-maszyn-i-lodzi",
    shortName: "Transport maszyn, jachtów i łodzi",
    badge: "Transport Specjalistyczny PL & DE",
    title: "Transport Maszyn Budowlanych, Łodzi i Jachtów | CarBoss",
    description:
      "Specjalistyczny transport minikoparek, maszyn budowlanych i rolniczych oraz przewóz łodzi żaglowych i jachtów. Zachodniopomorskie, lubuskie, Polska i Niemcy. Tel. 789 225 792.",
    h1: "Transport Maszyn,",
    h1Accent: "Jachtów & Łodzi",
    intro:
      "Oprócz całodobowej pomocy drogowej realizujemy specjalistyczny przewóz maszyn budowlanych (minikoparek, ładowarek, zagęszczarek), sprzętu rolniczego, wózków widłowych oraz transport łodzi żaglowych i jachtów motorowych na terenie Polski i Niemiec.",
    detailsParagraphs: [
      "W naszej galerii realizacji znajdziesz prawdziwe zlecenia, które regularnie wykonujemy: od transportu jachtów motorowych i łodzi żaglowych nad jeziora i mariny, przez przewóz minikoparek i maszyn budowlanych na place budów, aż po transport dwóch SUV-ów jednocześnie zestawem lawetowym.",
      "Zapewniamy fachowy załadunek, certyfikowane pasy i łańcuchy transportowe, punktualny odbiór oraz elastyczne terminy — także w weekendy. Działamy w całym pasie zachodniej Polski (zachodniopomorskie, lubuskie, wielkopolskie) oraz na trasach międzynarodowych do Niemiec.",
    ],
    priceHint: "Wycena indywidualna od 350 zł wg wagi, gabarytu i trasy",
    etaHint: "Zlecenia planowane i pilne 7 dni w tygodniu",
    capabilities: [
      {
        title: "Transport minikoparek i maszyn budowlanych",
        desc: "Przewóz minikoparek, miniładowarek, walców, podnośników, wózków widłowych i agregatów na place budów.",
      },
      {
        title: "Transport jachtów i łodzi żaglowych",
        desc: "Bezpieczny przewóz łodzi motorowych, żaglówek, skuterów wodnych i przyczep podłodziowych do marin i na zimowanie.",
      },
      {
        title: "Transport maszyn rolniczych i komunalnych",
        desc: "Przewóz ciągników kompaktowych, kosiarek, rębaków, traktorków i osprzętu rolniczego.",
      },
      {
        title: "Transport quadów, motocykli i aut zabytkowych",
        desc: "Delikatny załadunek oraz mocowanie miękkimi pasami bez ryzyka zarysowania lakieru lub chromów.",
      },
      {
        title: "Import i przewóz 2 samochodów z Niemiec",
        desc: "Ekonomiczny transport dwóch pojazdów jednocześnie na trasie Niemcy – Polska dla komisów i klientów prywatnych.",
      },
      {
        title: "Pełna faktura VAT i stała współpraca B2B",
        desc: "Obsługa firm budowlanych, wypożyczalni sprzętu, przystani wodnych i warsztatów z całego regionu.",
      },
    ],
    highlights: [
      "Sprawdzone realizacje: jachty, łodzie żaglowe, minikoparki, busy i zestawy 2-autowe (zobacz zdjęcia floty)",
      "Atestowane łańcuchy, pasy i stabilne zabezpieczenie ciężkiego ładunku",
      "Przewozy lokalne (zachodniopomorskie, lubuskie) oraz ogólnopolskie i z Niemiec",
      "Szybka wycena telefoniczna lub przez WhatsApp na podstawie zdjęcia i wymiarów ładunku",
    ],
    steps: [
      {
        name: "Prześlij wymiary, wagę i trasę",
        text: "Zadzwoń pod 789 225 792 lub wyślij zdjęcie maszyny/łodzi przez WhatsApp wraz z miejscem załadunku i rozładunku.",
      },
      {
        name: "Konkretna wycena i termin",
        text: "Dobieramy odpowiednią lawetę lub przyczepę i podajemy wiążącą cenę oraz godzinę podstawienia.",
      },
      {
        name: "Bezpieczny załadunek i mocowanie",
        text: "Ładujemy maszynę lub łódź z użyciem najazdów/wyciągarki i zabezpieczamy atestowanymi pasami.",
      },
      {
        name: "Punktualna dostawa i rozładunek",
        text: "Dostarczamy ładunek dokładnie pod wskazany adres, na plac budowy lub do przystani.",
      },
    ],
    faqs: [
      {
        q: "Jakie maszyny budowlane możecie przewieźć?",
        a: "Przewozimy minikoparki, ładowarki kołowe i gąsienicowe, wózki widłowe, podnośniki nożycowe, walce, traktorki i sprzęt rolniczy — dopasujemy zestaw do konkretnej wagi ładunku.",
      },
      {
        q: "Czy transportujecie łodzie i jachty z Niemiec do Polski lub nad Bałtyk?",
        a: "Tak — regularnie przewozimy jachty motorowe i łodzie żaglowe na trasach krajowych (Pojezierze Myśliborskie, Szczecin, Świnoujście, Mazury) oraz między Polską a Niemcami.",
      },
      {
        q: "Jak najłatwiej wycenić transport maszyny lub łodzi?",
        a: "Wyślij nam przez WhatsApp zdjęcie maszyny lub łodzi, przybliżoną wagę/długość oraz adres odbioru i dostawy albo zadzwoń pod 789 225 792 — wycenę podamy w kilka minut.",
      },
      {
        q: "Czy wystawiacie fakturę VAT dla firm budowlanych i wypożyczalni?",
        a: "Tak — na każdą usługę transportową wystawiamy fakturę VAT, oferujemy też stałą współpracę dla firm.",
      },
      {
        q: "Czy możecie przewieźć dwa samochody jednocześnie z Niemiec?",
        a: "Tak — dysponujemy zestawem do przewozu 2 pojazdów naraz (np. dwa SUV-y lub osobówki), co znacząco obniża koszt jednostkowy transportu.",
      },
    ],
    relatedLocalSlugs: [
      "pomoc-drogowa-cychry",
      "pomoc-drogowa-gorzow-wielkopolski",
      "pomoc-drogowa-niemcy-a12-a10",
      "pomoc-drogowa-mysliborz",
    ],
    relatedGuideSlugs: [
      "ile-kosztuje-laweta-i-holowanie-cennik-2026",
      "awaria-samochodu-w-niemczech-a12-a10-holowanie-do-polski",
    ],
    relatedServiceSlugs: [
      "holowanie-laweta",
      "serwis-mobilny-tir",
      "wyciaganie-z-rowu",
    ],
  },
];

export function serviceBySlug(slug: string): ServicePillar {
  const found = SERVICE_PILLARS.find((s) => s.slug === slug);
  if (!found) throw new Error(`Unknown service: ${slug}`);
  return found;
}

export function serviceHead(slug: string) {
  const s = serviceBySlug(slug);
  const path = `/${s.slug}`;
  const url = `${SITE}${path}`;

  return buildPageHead({
    path,
    title: s.title,
    description: s.description,
    graph: [
      businessEntityNode(),
      founderNode(),
      websiteNode(),
      webPageNode({
        path,
        name: s.title,
        description: s.description,
      }),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: s.shortName,
        serviceType: s.shortName,
        description: s.intro,
        provider: { "@id": `${SITE}/#business` },
        url,
        availableChannel: {
          "@type": "ServiceChannel",
          servicePhone: {
            "@type": "ContactPoint",
            telephone: "+48789225792",
            contactType: "emergency",
            availableLanguage: ["Polish", "German"],
          },
          serviceUrl: url,
        },
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      },
      howToNode({
        path,
        name: `Jak zamówić: ${s.shortName} — CarBoss Tomaszewski`,
        description: s.description,
        steps: s.steps,
      }),
      breadcrumbNode([
        { name: "Strona główna", path: "/" },
        { name: s.shortName, path },
      ]),
      faqNode(s.faqs, path),
    ],
  });
}
