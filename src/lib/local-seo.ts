import {
  ADDRESS,
  PHONE,
  SITE,
  TEL,
  type FaqItem,
} from "./site-data";
import {
  breadcrumbNode,
  buildPageHead,
  businessEntityNode,
  faqNode,
  founderNode,
  webPageNode,
  websiteNode,
} from "./seo-schema";

export { PHONE, TEL, SITE };

export interface LocalArea {
  slug: string;
  city: string;
  cityIn: string;
  cityGen: string;
  voivodeship: string;
  geoRegion: string;
  distanceKm: number;
  etaMinutes: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  localContext: string[];
  bullets: string[];
  distance: string;
  routes: string;
  junctions: string[];
  nearbyVillages: string[];
  scenarios: Array<{ title: string; desc: string }>;
  faqs: FaqItem[];
  geo: { lat: number; lng: number };
  relatedSlugs: string[];
  category: "baza" | "miasto" | "trasa" | "granica";
}

export const LOCAL_AREAS: LocalArea[] = [
  {
    slug: "pomoc-drogowa-cychry",
    city: "Cychry",
    cityIn: "w Cychrach",
    cityGen: "Cychr",
    voivodeship: "zachodniopomorskie",
    geoRegion: "PL-32",
    distanceKm: 0,
    etaMinutes: "5–10 min",
    title: "Pomoc Drogowa Cychry 24/7 — Laweta, Warsztat, Opony | CarBoss",
    description:
      "Baza pomocy drogowej CarBoss przy ul. Słonecznej 3A w Cychrach. Laweta 24/7, mobilna wulkanizacja, wyciąganie z rowu i warsztat. Dojazd 5–10 min. Tel. 789 225 792.",
    heading: "Pomoc drogowa Cychry 24/7 — baza i warsztat",
    intro:
      "Nasza siedziba, baza lawet i stacjonarny warsztat mechaniczny znajdują się przy ul. Słonecznej 3A w Cychrach (gm. Dębno). Dzięki lokalizacji na miejscu wyjeżdżamy natychmiast — do awarii w Cychrach, Sarbinowie i na drodze krajowej DK31 docieramy w kilka minut.",
    localContext: [
      "Cychry leżą przy ważnym korytarzu drogowym DK31 łączącym Kostrzyn nad Odrą, Dębno, Mieszkowice i Chojnę. Codziennie przejeżdża tędy ruch tranzytowy z granicy niemieckiej, dostawczaki oraz kierowcy dojeżdżający do Gorzowa i Myśliborza. Baza przy ul. Słonecznej 3A pozwala nam nie tylko szybko odholować pojazd, ale też od razu wstawić go na podnośnik i wykonać diagnostykę komputerową bez czekania na wolny termin w odległym serwisie.",
      "Na miejscu w Cychrach prowadzimy także stacjonarną wulkanizację i pełną mechanikę pojazdową — od sezonowej wymiany opon i wyważania, po rozrządy, hamulce, zawieszenie i serwis klimatyzacji. Jeśli złapiesz gumę lub rozładuje się akumulator pod domem, przyjeżdżamy wozem serwisowym i rozwiązujemy problem od ręki.",
    ],
    bullets: [
      "Baza lawet przy ul. Słonecznej 3A — wyjazd w kilka minut 24/7",
      "Holowanie osobówek, SUV-ów, busów i dostawczych na platformie hydraulicznej",
      "Mobilna i stacjonarna wulkanizacja — naprawa i wymiana opon bez czekania",
      "Warsztat mechaniczny na miejscu: diagnostyka OBD, hamulce, silnik, klimatyzacja",
      "Wyciąganie z rowu, awaryjne odpalanie 12V/24V i dowóz paliwa",
      "Bezgotówkowe holowanie po kolizji z OC sprawcy",
    ],
    distance: "0 km — nasza główna baza i warsztat (dojazd 5–10 min)",
    routes: "DK31, Cychry, Sarbinowo, Krześnica, Bogusław, Dargomyśl, Namyślin",
    junctions: ["DK31 Cychry – Sarbinowo", "Skład i warsztat ul. Słoneczna 3A", "Zjazd na Dębno / DW127", "Trasa Cychry – Boleszkowice"],
    nearbyVillages: ["Sarbinowo", "Krześnica", "Bogusław", "Dargomyśl", "Namyślin", "Chwarszczany", "Gudysz"],
    scenarios: [
      {
        title: "Awaria auta na DK31 koło Cychr lub Sarbinowa",
        desc: "Zabezpieczamy miejsce zdarzenia, ładujemy pojazd na lawetę w kilka minut i przewozimy bezpośrednio do naszego warsztatu przy Słonecznej 3A albo pod wskazany adres.",
      },
      {
        title: "Auto nie odpala rano pod domem",
        desc: "Podjeżdżamy z profesjonalnym boosterem 12V/24V, sprawdzamy napięcie ładowania alternatora i stan akumulatora, a w razie potrzeby wymieniamy baterię na nową.",
      },
      {
        title: "Przebita opona na drodze lokalnej lub leśnej",
        desc: "Mobilna wulkanizacja dojeżdża na miejsce — naprawiamy przebicie albo zakładamy koło zapasowe bez konieczności wzywania lawety.",
      },
    ],
    faqs: [
      {
        q: "Gdzie dokładnie mieści się baza CarBoss w Cychrach?",
        a: "Nasza baza lawet, warsztat samochodowy i wulkanizacja znajdują się przy ul. Słonecznej 3A, 74-404 Cychry (gmina Dębno, powiat myśliborski). Pomoc drogowa działa całodobowo 24/7.",
      },
      {
        q: "Ile trwa dojazd lawety na terenie Cychr i okolicznych wsi?",
        a: "W Cychrach, Sarbinowie, Krześnicy i Dargomyślu jesteśmy zazwyczaj w 5–10 minut od telefonu pod numer 789 225 792.",
      },
      {
        q: "Czy po holowaniu w nocy mogę zostawić samochód w warsztacie w Cychrach?",
        a: "Tak — po nocnym holowaniu zabezpieczamy pojazd na terenie naszej bazy przy ul. Słonecznej 3A i rano przystępujemy do diagnostyki oraz wyceny naprawy.",
      },
      {
        q: "Ile kosztuje lokalne holowanie w Cychrach?",
        a: "Lokalne holowanie w rejonie Cychr zaczyna się od 200 zł. Dokładną stawkę podajemy z góry przez telefon przed przyjazdem.",
      },
    ],
    geo: { lat: 52.7475, lng: 14.7297 },
    relatedSlugs: [
      "pomoc-drogowa-debno",
      "pomoc-drogowa-mieszkowice-boleszkowice",
      "pomoc-drogowa-kostrzyn-nad-odra",
      "pomoc-drogowa-witnica",
    ],
    category: "baza",
  },
  {
    slug: "pomoc-drogowa-debno",
    city: "Dębno",
    cityIn: "w Dębnie",
    cityGen: "Dębna",
    voivodeship: "zachodniopomorskie",
    geoRegion: "PL-32",
    distanceKm: 10,
    etaMinutes: "10–15 min",
    title: "Pomoc Drogowa Dębno 24/7 — Laweta, Wulkanizacja, Mechanik",
    description:
      "Całodobowa pomoc drogowa i laweta Dębno (10 km z bazy w Cychrach, dojazd 10–15 min). Holowanie, wyciąganie z rowu, mobilna wulkanizacja i OC sprawcy. Tel. 789 225 792.",
    heading: "Pomoc drogowa Dębno 24/7 — laweta i serwis mobilny",
    intro:
      "Do Dębna mamy zaledwie 10 km z naszej bazy w Cychrach, dlatego dojeżdżamy w 10–15 minut przez całą dobę. Oferujemy lawetę dla aut osobowych i busów, mobilną wulkanizację na miejscu awarii, wyciąganie z rowu oraz szybką naprawę w naszym warsztacie.",
    localContext: [
      "Dębno to węzeł lokalnych tras DW126 (kierunek Mieszkowice – Osinów Dolny), DW127 (kierunek Cychry – Chwarszczany) oraz DK23 łączącej miasto z drogą ekspresową S3 w Myśliborzu i z Sarbinowem. Nasza bliskość sprawia, że obsługujemy zarówno nagłe stłuczki w centrum Dębna, awarie na rondach i wylotówkach, jak i kierowców wracających z pracy w Gorzowie czy przy granicy niemieckiej.",
      "Wiele zgłoszeń w Dębnie nie wymaga nawet kosztownego holowania — nasz mobilny mechanik przyjeżdża z komputerem diagnostycznym, boosterem rozruchowym i sprzętem wulkanizacyjnym. Jeśli jednak usterka wymaga podnośnika, odwozimy auto do warsztatu w Cychrach lub do wybranego przez Ciebie serwisu.",
    ],
    bullets: [
      "Błyskawiczny dojazd z Cychr (10 km) — ok. 10–15 minut o każdej porze",
      "Laweta 24/7 dla samochodów osobowych, SUV-ów, busów i dostawczych",
      "Mobilna wulkanizacja Dębno — naprawa przebitej opony pod blokiem, firmą i na trasie",
      "Wyciąganie z rowu na drogach gminnych i leśnych wokół Dębna",
      "Awaryjne odpalanie z kabli 12V/24V i dowóz paliwa (benzyna/diesel)",
      "Bezgotówkowe holowanie po kolizji z polisy OC sprawcy",
    ],
    distance: "10 km od bazy w Cychrach — dojazd 10–15 min",
    routes: "Dębno, DK23 (Dębno – Myślibórz – Sarbinowo), DW126, DW127, Oborzany, Różańsko, Barnówko",
    junctions: ["Rondo DK23 / DW126 w Dębnie", "Wylot DK23 na Myślibórz i S3", "DW127 kierunek Cychry", "DW126 kierunek Smolnica / Mieszkowice"],
    nearbyVillages: ["Oborzany", "Różańsko", "Barnówko", "Smolnica", "Więcław", "Dolsk", "Warnice", "Grzymiradz", "Mostno"],
    scenarios: [
      {
        title: "Kolizja na DK23 między Dębnem a Myśliborzem",
        desc: "Wjeżdżamy lawetą z Cychr w kilkanaście minut, zabezpieczamy uszkodzone auto i rozliczamy holowanie bezgotówkowo z OC sprawcy.",
      },
      {
        title: "Złamana felga lub przebita opona w Dębnie",
        desc: "Mobilna wulkanizacja podjeżdża pod wskazany adres lub pobocze — łatamy oponę lub montujemy koło zapasowe bez wzywania lawety.",
      },
      {
        title: "Wypadnięcie z drogi w Różańsku, Dolsku lub Barnówku",
        desc: "Bezpiecznie wyciągamy pojazd z rowu lub miękkiego pobocza przy użyciu wyciągarki hydraulicznej.",
      },
    ],
    faqs: [
      {
        q: "Jak szybko laweta dojeżdża do Dębna?",
        a: "Z bazy w Cychrach do centrum Dębna jest 10 km — standardowy czas dojazdu wynosi 10–15 minut, także w nocy i weekendy.",
      },
      {
        q: "Czy w Dębnie działa Wasza mobilna wulkanizacja?",
        a: "Tak, wykonujemy mobilną naprawę przebitych opon, wymianę kół na zapasowe oraz serwis ogumienia busów i aut ciężarowych bezpośrednio w Dębnie i gminie Dębno.",
      },
      {
        q: "Ile kosztuje holowanie auta z Dębna do Gorzowa lub Szczecina?",
        a: "Lokalne holowanie w Dębnie zaczyna się od 200–250 zł, a na trasie do Gorzowa Wlkp. lub Szczecina liczymy transparentną stawkę za km (od 3,00 zł/km). Wycenę podajemy z góry przez telefon 789 225 792.",
      },
      {
        q: "Czy obsługujecie kolizje w Dębnie bezgotówkowo z OC sprawcy?",
        a: "Tak — jeśli nie jesteś sprawcą kolizji, cały koszt holowania pokrywamy z polisy OC sprawcy bez angażowania Twoich pieniędzy.",
      },
    ],
    geo: { lat: 52.7397, lng: 14.6931 },
    relatedSlugs: [
      "pomoc-drogowa-cychry",
      "pomoc-drogowa-mysliborz",
      "pomoc-drogowa-mieszkowice-boleszkowice",
      "pomoc-drogowa-kostrzyn-nad-odra",
    ],
    category: "miasto",
  },
  {
    slug: "pomoc-drogowa-kostrzyn-nad-odra",
    city: "Kostrzyn nad Odrą",
    cityIn: "w Kostrzynie nad Odrą",
    cityGen: "Kostrzyna nad Odrą",
    voivodeship: "lubuskie",
    geoRegion: "PL-08",
    distanceKm: 23,
    etaMinutes: "20–25 min",
    title: "Pomoc Drogowa Kostrzyn nad Odrą 24/7 — Laweta, Granica, TIR",
    description:
      "Pomoc drogowa Kostrzyn nad Odrą i przejście graniczne Küstrin-Kietz 24/7. Laweta, mobilna wulkanizacja, serwis TIR i holowanie z Niemiec (B1). Tel. 789 225 792.",
    heading: "Pomoc drogowa Kostrzyn nad Odrą i granica — 24/7",
    intro:
      "Kostrzyn nad Odrą, strefę przemysłową KSSSE oraz przejście graniczne z Niemcami (Küstrin-Kietz / B1) obsługujemy całodobowo prosto trasą DK31 z Cychr. Pomagamy kierowcom aut osobowych, busów kurierskich i ciężarówek TIR — również po stronie niemieckiej.",
    localContext: [
      "Kostrzyn nad Odrą leży na skrzyżowaniu dróg krajowych DK22 (kierunek Gorzów Wlkp. – granica – Berlin B1) oraz DK31 (Szczecin – Chojna – Cychry – Kostrzyn – Słubice). Ogromny ruch transgraniczny pracowników dojeżdżających do Niemiec, tirów obsługujących strefę ekonomiczną i turystów powoduje, że awarie na moście granicznym, rondach i obwodnicy wymagają natychmiastowej reakcji.",
      "Do Kostrzyna docieramy w 20–25 minut drogą DK31. Bez problemu wjeżdżamy także na stronę niemiecką (Küstrin-Kietz, Manschnow, Seelow, droga B1 i B112), gdzie polska laweta kosztuje ułamek cen lokalnych niemieckich firm holowniczych. Obsługujemy rozliczenia w PLN i EUR oraz wystawiamy faktury VAT dla firm transportowych.",
    ],
    bullets: [
      "Szybki dojazd DK31 z Cychr (23 km) — ok. 20–25 minut 24/7",
      "Obsługa przejścia granicznego Kostrzyn – Küstrin-Kietz i niemieckiej trasy B1",
      "Holowanie osobówek, busów dostawczych oraz serwis mobilny TIR",
      "Mobilna wulkanizacja na trasie DK22, DK31 i w strefie przemysłowej KSSSE",
      "Transport uszkodzonych aut po kolizji z OC sprawcy (PL i DE)",
      "Płatność PLN/EUR, BLIK, karta, faktura VAT dla firm i przewoźników",
    ],
    distance: "23 km od bazy w Cychrach trasą DK31 (ok. 20–25 min)",
    routes: "Kostrzyn nad Odrą, DK31, DK22, DW132, przejście graniczne Küstrin-Kietz (B1), Dąbroszyn, Drzewice, Szumiłowo",
    junctions: ["Przejście graniczne Kostrzyn – Küstrin-Kietz (DK22/B1)", "Skrzyżowanie DK22 / DK31", "Strefa KSSSE Kostrzyn", "Most na Warcie / wylot na Słońsk i Słubice"],
    nearbyVillages: ["Dąbroszyn", "Drzewice", "Szumiłowo", "Kaleńsko", "Warniki", "Słońsk", "Górzyca", "Küstrin-Kietz (DE)"],
    scenarios: [
      {
        title: "Awaria auta w drodze do pracy w Niemczech (DK22 / B1)",
        desc: "Przejeżdżamy przez granicę w Kostrzynie, odbieramy samochód z pobocza w Küstrin-Kietz lub Seelow i holujemy do naszego warsztatu w Cychrach lub pod dom.",
      },
      {
        title: "Przebita opona w ciężarówce TIR lub busie przy strefie KSSSE",
        desc: "Mobilna wulkanizacja przyjeżdża na parking lub plac załadunkowy i wymienia uszkodzone koło bez rozładowywania towaru.",
      },
      {
        title: "Stłuczka na skrzyżowaniu DK22 i DK31 w Kostrzynie",
        desc: "Szybko usuwamy unieruchomiony pojazd z drogi krajowej i pomagamy w bezgotówkowym rozliczeniu z polisy OC sprawcy.",
      },
    ],
    faqs: [
      {
        q: "Czy przyjeżdżacie po auto zepsute już za granicą w Küstrin-Kietz lub na B1?",
        a: "Tak — regularnie odbieramy pojazdy po stronie niemieckiej w Küstrin-Kietz, Manschnow, Seelow, Müncheberg i okolicach Frankfurtu nad Odrą, holując je bezpiecznie do Polski.",
      },
      {
        q: "Jak szybko dotrzecie do Kostrzyna nad Odrą?",
        a: "Z Cychr do Kostrzyna nad Odrą jest 23 km prostą trasą DK31, więc standardowo jesteśmy na miejscu w 20–25 minut.",
      },
      {
        q: "Czy pomagacie kierowcom ciężarówek TIR w Kostrzynie?",
        a: "Tak — oferujemy mobilną wulkanizację ciężarową, rozruch 24V z boostera, diagnostykę i drobne naprawy w trasie dla TIR-ów i busów.",
      },
      {
        q: "Czy mogę zapłacić w euro albo kartą w Kostrzynie?",
        a: "Tak, przyjmujemy płatności w PLN i EUR, kartą płatniczą, BLIK-iem oraz wystawiamy faktury VAT dla firm.",
      },
    ],
    geo: { lat: 52.5876, lng: 14.6486 },
    relatedSlugs: [
      "pomoc-drogowa-niemcy-a12-a10",
      "pomoc-drogowa-slubice-swiecko",
      "pomoc-drogowa-witnica",
      "pomoc-drogowa-cychry",
    ],
    category: "granica",
  },
  {
    slug: "pomoc-drogowa-gorzow-wielkopolski",
    city: "Gorzów Wielkopolski",
    cityIn: "w Gorzowie Wielkopolskim",
    cityGen: "Gorzowa Wielkopolskiego",
    voivodeship: "lubuskie",
    geoRegion: "PL-08",
    distanceKm: 39,
    etaMinutes: "25–35 min",
    title: "Pomoc Drogowa Gorzów Wielkopolski 24/7 — Laweta, S3, Opony",
    description:
      "Pomoc drogowa Gorzów Wielkopolski i obwodnica S3 24/7. Szybka laweta, holowanie osobówek i busów, mobilna wulkanizacja, wyciąganie z rowu, OC sprawcy. Tel. 789 225 792.",
    heading: "Pomoc drogowa Gorzów Wielkopolski 24/7 i obwodnica S3",
    intro:
      "Obsługujemy cały Gorzów Wielkopolski, wszystkie węzły zachodniej obwodnicy S3 (Gorzów Północ, Gorzów Zachód, Gorzów Południe) oraz trasy wylotowe DK22 i DW132. Zapewniamy szybką lawetę, mobilną wulkanizację bez konieczności holowania, odpalanie z kabli, dowóz paliwa i bezgotówkowe holowanie z OC sprawcy.",
    localContext: [
      "Gorzów Wielkopolski i jego obwodnica w ciągu drogi ekspresowej S3 to jedno z najbardziej obciążonych miejsc komunikacyjnych w województwie lubuskim. Węzły Gorzów Zachód (zjazd na DW132 w stronę Witnicy i Kostrzyna), Gorzów Północ (kierunek Myślibórz – Szczecin) oraz Gorzów Południe (kierunek Skwierzyna – Zielona Góra) generują codziennie dziesiątki awarii opon, kolizji w korkach i usterek aut w trasie.",
      "Do zachodnich dzielnic Gorzowa (Wieprzyce, Małyszyn, Chróścik, Baczyna) oraz na węzeł S3 Gorzów Zachód docieramy wyjątkowo sprawnie trasą DW132/DK22 — często szybciej niż firmy przebijające się przez zakorkowane centrum miasta. Obsługujemy także długie trasy z Gorzowa do Szczecina, Poznania, Zielonej Góry i Berlina.",
    ],
    bullets: [
      "Szybki dojazd na węzły S3: Gorzów Północ, Gorzów Zachód, Gorzów Południe",
      "Holowanie osobówek, SUV-ów, busów dostawczych i transport 2 aut naraz",
      "Mobilna wulkanizacja 24/7 w Gorzowie Wlkp. i na MOP-ach przy S3",
      "Bezgotówkowe holowanie powypadkowe z OC sprawcy — faktura VAT",
      "Wyciąganie z rowu, awaryjne odpalanie 12V/24V, dowóz paliwa",
      "Obsługa dzielnic: Wieprzyce, Górczyn, Staszica, Zakanale, Piaski, Zawarcie, Śródmieście",
    ],
    distance: "39 km od bazy w Cychrach trasą DW132/DK22 (25–35 min)",
    routes: "Gorzów Wielkopolski, S3 (węzły Północ / Zachód / Południe), DK22, DW132, DW130, Baczyna, Łupowo, Deszczno, Bogdaniec",
    junctions: ["Węzeł S3 Gorzów Zachód (DW132)", "Węzeł S3 Gorzów Północ (DW130)", "Węzeł S3 Gorzów Południe (DK22)", "Most na Warcie w ciągu S3", "MOP Marwice / MOP Racław"],
    nearbyVillages: ["Baczyna", "Łupowo", "Bogdaniec", "Jenin", "Chwałowice", "Marwice", "Deszczno", "Kłodawa", "Santok", "Różanki"],
    scenarios: [
      {
        title: "Rozwalona opona lub usterka na obwodnicy S3 Gorzów",
        desc: "Przyjeżdżamy wozem mobilnej wulkanizacji lub lawetą na wskazany kilometr S3 (albo na pinezkę GPS wysłaną przez WhatsApp) i bezpiecznie ściągamy auto z pasa awaryjnego.",
      },
      {
        title: "Kolizja w Gorzowie Wielkopolskim — holowanie z OC sprawcy",
        desc: "Odbieramy rozbity pojazd z miejsca kolizji bez Twoich kosztów i rozliczamy usługę bezpośrednio z ubezpieczycielem sprawcy.",
      },
      {
        title: "Awaria busa kurierskiego lub floty firmowej w Gorzowie",
        desc: "Dysponujemy lawetami pod długie busy (Sprinter, Transit, Master) oraz mobilnym serwisem opon, by skrócić przestój do minimum.",
      },
    ],
    faqs: [
      {
        q: "Ile kosztuje laweta w Gorzowie Wielkopolskim i na obwodnicy S3?",
        a: "Stawki za holowanie w rejonie Gorzowa Wlkp. zaczynają się od 250–300 zł w mieście oraz od 3,00 zł/km na trasach wyjazdowych. Po kolizji nie z Twojej winy holujemy za 0 zł z OC sprawcy. Zadzwoń 789 225 792 po konkretną wycenę w 30 sekund.",
      },
      {
        q: "Czy dojeżdżacie w nocy na węzły S3 Gorzów Północ, Zachód i Południe?",
        a: "Tak — pracujemy 24/7 bez wyjątków. Wyślij nam pinezkę GPS przez WhatsApp lub podaj numer słupka hektometrowego na S3, a wyjeżdżamy natychmiast.",
      },
      {
        q: "Czy w Gorzowie wykonujecie mobilną wulkanizację na miejscu awarii?",
        a: "Tak, naprawiamy przebite opony i wymieniamy koła na miejscu w całym Gorzowie, na parkingach firmowych oraz na MOP-ach wzdłuż S3 — dla osobówek, busów i ciężarówek TIR.",
      },
      {
        q: "Czy holujecie samochody z Gorzowa do Niemiec albo z Niemiec do Gorzowa?",
        a: "Tak — regularnie realizujemy transport pojazdów na trasie Gorzów Wielkopolski ↔ Frankfurt nad Odrą / Berlin (A12/A10) i dalej w głąb Niemiec.",
      },
    ],
    geo: { lat: 52.7325, lng: 15.2369 },
    relatedSlugs: [
      "pomoc-drogowa-autostrada-s3",
      "pomoc-drogowa-witnica",
      "pomoc-drogowa-mysliborz",
      "pomoc-drogowa-kostrzyn-nad-odra",
    ],
    category: "miasto",
  },
  {
    slug: "pomoc-drogowa-mysliborz",
    city: "Myślibórz",
    cityIn: "w Myśliborzu",
    cityGen: "Myśliborza",
    voivodeship: "zachodniopomorskie",
    geoRegion: "PL-32",
    distanceKm: 25,
    etaMinutes: "18–25 min",
    title: "Pomoc Drogowa Myślibórz 24/7 — Laweta, Węzeł S3, Opony",
    description:
      "Pomoc drogowa Myślibórz i węzeł S3 (Renice / MOP-y) 24/7. Laweta, mobilna wulkanizacja, wyciąganie z rowu, dowóz paliwa i serwis TIR. Dojazd 18–25 min. Tel. 789 225 792.",
    heading: "Pomoc drogowa Myślibórz i węzeł S3 — 24/7",
    intro:
      "Do Myśliborza, węzła S3 Myślibórz (Renice) oraz tras DK23 i DK26 dojeżdżamy w 18–25 minut prosto z naszej bazy w Cychrach. Pomagamy kierowcom w mieście, na pobliskich MOP-ach drogi ekspresowej S3 oraz na trasach w stronę Barlinka, Pyrzyc i Chojny.",
    localContext: [
      "Myślibórz to stolica powiatu myśliborskiego i kluczowy węzeł drogi ekspresowej S3 łączącej Szczecin z Gorzowem Wielkopolskim. To właśnie na odcinku S3 między węzłem Myślibórz, MOP-em Sitno i MOP-em Vysoka/Marwice najczęściej dochodzi do wystrzałów opon przy prędkościach ekspresowych, braku paliwa w trasie oraz awarii aut wracających znad morza lub ze Skandynawii (promy ze Świnoujścia).",
      "Jako lokalna firma z tego samego powiatu myśliborskiego znamy każdy skrót, zjazd techniczny i MOP w okolicy. Dojeżdżamy szybciej niż firmy z odległego Szczecina czy Gorzowa, a po odholowaniu możemy wykonać pełną naprawę w naszym warsztacie w Cychrach.",
    ],
    bullets: [
      "Błyskawiczny dojazd z Cychr (25 km) na węzeł S3 Myślibórz i DK23/DK26",
      "Mobilna wulkanizacja 24/7 na S3, MOP-ach i w całym powiecie myśliborskim",
      "Holowanie osobówek, SUV-ów, kamperów, busów i serwis mobilny TIR",
      "Wyciąganie z rowu, błota i zasp śnieżnych na drogach powiatowych",
      "Awaryjne odpalanie 12V/24V i dowóz paliwa na trasę S3",
      "Bezgotówkowe holowanie po kolizji z OC sprawcy",
    ],
    distance: "25 km od bazy w Cychrach trasą DK23 (18–25 min)",
    routes: "Myślibórz, S3 (węzeł Myślibórz / Renice), DK23 (Dębno – Myślibórz), DK26 (Chojna – Myślibórz – Renice), DW128",
    junctions: ["Węzeł S3 Myślibórz (DK26 / Renice)", "Skrzyżowanie DK23 / DK26 w Myśliborzu", "MOP Sitno (S3)", "Wylot na Barlinek i Lipiany"],
    nearbyVillages: ["Renice", "Kierzków", "Głazów", "Golenice", "Sulimierz", "Rów", "Krzynka", "Nowogródek Pomorski", "Karsko"],
    scenarios: [
      {
        title: "Wystrzał opony w kamperze, osobówce lub TIR-ze pod Myśliborzem na S3",
        desc: "Docieramy w 20 minut wozem mobilnej wulkanizacji na pas awaryjny lub MOP Sitno i wymieniamy koło bez konieczności holowania.",
      },
      {
        title: "Brak paliwa lub błąd silnika na trasie S3 ze Świnoujścia / Szczecina",
        desc: "Dowożimy paliwo na miejsce albo podpinamy diagnostykę OBD, a przy poważnej usterce ładujemy auto na lawetę i jedziemy pod wybrany adres.",
      },
      {
        title: "Kolizja na drodze DK26 Myślibórz – Trzcińsko-Zdrój – Chojna",
        desc: "Natychmiastowy wyjazd lawety, bezpieczne usunięcie wraku z jezdni i rozliczenie bezgotówkowe z OC sprawcy.",
      },
    ],
    faqs: [
      {
        q: "Jak szybko dojeżdżacie na węzeł S3 Myślibórz?",
        a: "Z Cychr do Myśliborza i na węzeł S3 Renice dojeżdżamy w ok. 18–25 minut drogą DK23, przez całą dobę 24/7.",
      },
      {
        q: "Czy obsługujecie awarie kamperów i aut z przyczepą wracających znad Bałtyku?",
        a: "Tak — holujemy kampery, auta z przyczepami, busy oraz wykonujemy mobilną wulkanizację na całej trasie S3 w rejonie Myśliborza.",
      },
      {
        q: "Czy przywieziecie paliwo na trasę S3 koło Myśliborza?",
        a: "Tak, dowozimy benzynę i olej napędowy (diesel) przez całą dobę bezpośrednio na miejsce postoju na S3, DK23 lub DK26.",
      },
      {
        q: "Ile kosztuje pomoc drogowa w Myśliborzu?",
        a: "Koszt dojazdu i usługi ustalamy z góry przed wyjazdem (np. odpalanie od 120 zł, wulkanizacja od 150 zł, holowanie wg dystansu od 3,00 zł/km). Zadzwoń 789 225 792.",
      },
    ],
    geo: { lat: 52.9248, lng: 14.8689 },
    relatedSlugs: [
      "pomoc-drogowa-autostrada-s3",
      "pomoc-drogowa-debno",
      "pomoc-drogowa-barlinek",
      "pomoc-drogowa-pyrzyce-lipiany",
    ],
    category: "miasto",
  },
  {
    slug: "pomoc-drogowa-autostrada-s3",
    city: "Droga ekspresowa S3",
    cityIn: "na drodze ekspresowej S3",
    cityGen: "drogi ekspresowej S3",
    voivodeship: "zachodniopomorskie / lubuskie",
    geoRegion: "PL-32",
    distanceKm: 26,
    etaMinutes: "20–30 min",
    title: "Pomoc Drogowa S3 24/7 — Laweta, Wulkanizacja, TIR | CarBoss",
    description:
      "Ekspresowa pomoc drogowa na S3 (Gorzów Wlkp. – Myślibórz – Pyrzyce – Szczecin). Laweta 24/7, mobilna wulkanizacja osobowe i TIR, dowóz paliwa. Tel. 789 225 792.",
    heading: "Pomoc drogowa na drodze ekspresowej S3 — 24/7",
    intro:
      "Awaria lub kolizja na drodze ekspresowej S3 wymaga błyskawicznego i bezpiecznego działania. Obsługujemy cały odcinek S3 od Gorzowa Wielkopolskiego (Południe, Zachód, Północ) przez węzeł Myślibórz (Renice) i Pyrzyce aż po węzeł Klucz / Szczecin — 24 godziny na dobę.",
    localContext: [
      "Droga ekspresowa S3 to główna arteria łącząca północ Polski (Szczecin, Świnoujście, porty promowe) z zachodem i południem (Gorzów Wlkp., węzeł Jordanowo z A2, Zielona Góra, Legnica). Z powodu dużych prędkości i ciężkiego ruchu towarowego na pasie awaryjnym S3 liczy się każda minuta — szybki przyjazd oznakowanej lawety minimalizuje ryzyko wtórnego najechania.",
      "Abyśmy trafili do Ciebie bez błądzenia na właściwą nitkę (kierunek Szczecin vs kierunek Gorzów/Zielona Góra), wyślij pinezkę GPS przez nasz przycisk WhatsApp lub podaj kilometraż z zielonego słupka hektometrowego (np. km 94,5 kierunek Szczecin). Obsługujemy wszystkie MOP-y przy S3 (MOP Marwice, MOP Racław, MOP Sitno, MOP Wysoka/Kunowo) — dowozimy paliwo, naprawiamy opony osobowe i TIR oraz holujemy pojazdy z OC sprawcy.",
    ],
    bullets: [
      "Natychmiastowy wyjazd na S3: odcinek Skwierzyna – Gorzów – Myślibórz – Pyrzyce – Szczecin",
      "Oznakowana laweta z oświetleniem ostrzegawczym LED — bezpieczny załadunek na pasie awaryjnym",
      "Mobilna wulkanizacja 24/7 na S3 i MOP-ach (osobowe, busy, kampery, TIR i naczepy)",
      "Dowóz paliwa, awaryjne odpalanie 12V/24V i diagnostyka komputerowa w terenie",
      "Wyciąganie pojazdów z rowów i poboczy po poślizgu na S3",
      "Bezgotówkowe holowanie po kolizji na S3 z OC sprawcy — faktura VAT",
    ],
    distance: "25–35 km do najbliższych węzłów S3 (Myślibórz i Gorzów Zachód) — dojazd 20–30 min",
    routes: "Droga ekspresowa S3 (Gorzów Południe – Gorzów Zachód – Gorzów Północ – Myślibórz – Pyrzyce – Gryfino), połączenie z A2 w Jordanowie",
    junctions: [
      "Węzeł S3 Myślibórz (Renice / DK26)",
      "Węzeł S3 Gorzów Północ (DW130)",
      "Węzeł S3 Gorzów Zachód (DW132)",
      "Węzeł S3 Gorzów Południe (DK22)",
      "Węzeł S3 Pyrzyce (DW122)",
      "MOP Marwice, MOP Racław, MOP Sitno",
    ],
    nearbyVillages: ["Renice", "Marwice", "Racław", "Sitno", "Myślibórz", "Gorzów Wielkopolski", "Pyrzyce", "Lipiany", "Deszczno"],
    scenarios: [
      {
        title: "Awaria silnika lub skrzyni biegów na pasie awaryjnym S3",
        desc: "Zabezpieczamy tył pojazdu belką ostrzegawczą, szybko wciągamy auto na platformę hydrauliczną i zwozimy w bezpieczne miejsce lub do warsztatu.",
      },
      {
        title: "Pęknięta opona w aucie osobowym lub naczepie TIR na MOP przy S3",
        desc: "Nasz mobilny serwis opon dociera bezpośrednio na MOP Sitno / Marwice / Racław i wymienia lub naprawia ogumienie od ręki.",
      },
      {
        title: "Kolizja na obwodnicy Gorzowa lub pod Myśliborzem na S3",
        desc: "Zapewniamy sprawne usunięcie uszkodzonych pojazdów i bezgotówkowe rozliczenie holowania z polisy OC sprawcy.",
      },
    ],
    faqs: [
      {
        q: "Jak podać Wam dokładne miejsce awarii na drodze ekspresowej S3?",
        a: "Kliknij przycisk „WhatsApp + pinezka GPS” na tej stronie albo odczytaj kilometraż z zielonego słupka przy barierce (np. S3 km 82,4) i koniecznie podaj kierunek jazdy (na Szczecin czy na Gorzów/Zieloną Górę).",
      },
      {
        q: "Czy dojeżdżacie na wszystkie MOP-y przy S3 między Gorzowem a Szczecinem?",
        a: "Tak — obsługujemy MOP Marwice, MOP Racław, MOP Sitno oraz wszystkie zjazdy i parkingi przy węzłach Gorzów, Myślibórz i Pyrzyce 24/7.",
      },
      {
        q: "Czy na S3 naprawiacie również opony w ciężarówkach TIR i busach?",
        a: "Tak — prowadzimy mobilną wulkanizację ciężarową i serwis mobilny dla TIR-ów, naczep i busów dostawczych na całej trasie S3.",
      },
      {
        q: "Co zrobić zanim przyjedzie laweta na S3?",
        a: "Włącz światła awaryjne, załóż kamizelkę odblaskową, ustaw trójkąt ok. 100 m za autem i koniecznie przejdź ze wszystkimi pasażerami za barierę energochłonną.",
      },
    ],
    geo: { lat: 52.845, lng: 15.025 },
    relatedSlugs: [
      "pomoc-drogowa-autostrada-a2",
      "pomoc-drogowa-mysliborz",
      "pomoc-drogowa-gorzow-wielkopolski",
      "pomoc-drogowa-pyrzyce-lipiany",
    ],
    category: "trasa",
  },
  {
    slug: "pomoc-drogowa-slubice-swiecko",
    city: "Słubice i Świecko",
    cityIn: "w Słubicach i Świecku",
    cityGen: "Słubic i Świecka",
    voivodeship: "lubuskie",
    geoRegion: "PL-08",
    distanceKm: 52,
    etaMinutes: "35–45 min",
    title: "Pomoc Drogowa Słubice, Świecko 24/7 — Laweta A2, Granica, TIR",
    description:
      "Pomoc drogowa Słubice, Świecko i granica z Niemcami (A2 / Frankfurt nad Odrą) 24/7. Laweta, mobilna wulkanizacja TIR i osobówek, holowanie z DE. Tel. 789 225 792.",
    heading: "Pomoc drogowa Słubice, Świecko i granica A2 — 24/7",
    intro:
      "Obsługujemy Słubice, przejście graniczne Świecko (autostrada A2 / A12), terminal TIR w Świecku oraz most graniczny Słubice – Frankfurt nad Odrą. Realizujemy całodobowe holowanie aut osobowych i busów, mobilną wulkanizację oraz transport uszkodzonych pojazdów z Niemiec do Polski.",
    localContext: [
      "Korytarz Świecko – Słubice – Frankfurt nad Odrą to najważniejsze przejście drogowe między Polską a Niemcami, przez które codziennie przejeżdżają dziesiątki tysięcy osobówek, busów i ciężarówek. Awarie na pasie rozbiegowym przy dawnym terminalu w Świecku, w korkach na moście granicznym w Słubicach albo na stacjach paliw w Kunowicach wymagają sprawnej i uczciwej pomocy drogowej.",
      "Dojeżdżamy ze wsparciem bezpośrednio na parkingi w Świecku, ulice Słubic, drogę krajową DK31 (Kostrzyn – Górzyca – Słubice), DK29 (Słubice – Cybinka) oraz za granicę do Frankfurtu nad Odrą i na niemiecką A12. Rozliczamy się w PLN i EUR, wystawiamy faktury VAT i realizujemy holowanie z OC sprawcy.",
    ],
    bullets: [
      "Obsługa przejścia granicznego Świecko (A2/A12) i mostu Słubice – Frankfurt (Oder)",
      "Holowanie osobówek, SUV-ów, busów i transport 2 aut zestawem lawetowym",
      "Mobilna wulkanizacja 24/7 na terminalu w Świecku, parkingach TIR i stacjach A2",
      "Wjazd na stronę niemiecką (Frankfurt nad Odrą, A12, B112) — znacznie taniej niż ADAC",
      "Awaryjne odpalanie 12V/24V, dowóz paliwa i diagnostyka komputerowa",
      "Faktura VAT, płatność kartą / BLIK / PLN / EUR oraz rozliczenie z OC sprawcy",
    ],
    distance: "52 km od bazy w Cychrach trasą DK31 przez Kostrzyn i Górzycę (35–45 min)",
    routes: "Słubice, Świecko, A2 (km 0–25), A12 (DE), DK31, DK29, Kunowice, Golice, Nowy Lubusz, Frankfurt nad Odrą",
    junctions: ["Przejście graniczne Świecko (A2 / A12)", "Węzeł A2 Świecko (DK29)", "Most graniczny Słubice – Frankfurt nad Odrą", "Terminal i parkingi TIR Świecko / Kunowice"],
    nearbyVillages: ["Kunowice", "Świecko", "Golice", "Nowy Lubusz", "Pławidło", "Drzecin", "Stare Biskupice", "Frankfurt (Oder)"],
    scenarios: [
      {
        title: "Awaria samochodu w korku granicznym w Świecku lub Słubicach",
        desc: "Przegrzany silnik, sprzęgło lub brak prądu w kolejce do granicy? Zabieramy auto na lawetę albo uruchamiamy na miejscu i odblokowujemy przejazd.",
      },
      {
        title: "Przebita opona na terminalu TIR lub stacji paliw w Świecku",
        desc: "Mobilna wulkanizacja wymienia lub łata opony w ciężarówkach, naczepach, busach i osobówkach bez opuszczania parkingu.",
      },
      {
        title: "Transport auta z Frankfurtu nad Odrą do Polski",
        desc: "Odbieramy niesprawne lub pokolizyjne pojazdy z niemieckiej strony i dostarczamy w dowolne miejsce w Polsce.",
      },
    ],
    faqs: [
      {
        q: "Czy holujecie samochody z przejścia granicznego w Świecku i z Frankfurtu nad Odrą?",
        a: "Tak — obsługujemy obie strony granicy: Świecko, Słubice, Frankfurt nad Odrą oraz niemiecką autostradę A12 w stronę Berlina.",
      },
      {
        q: "Czy na terminalu w Świecku działa Wasza mobilna wulkanizacja TIR?",
        a: "Tak — dojeżdżamy wozem serwisowym na parkingi TIR w Świecku, Kunowicach i przy węźle A2 Rzepin przez całą dobę.",
      },
      {
        q: "Ile kosztuje laweta ze Świecka lub Słubic?",
        a: "Cenę ustalamy uczciwie przed wyjazdem na podstawie dystansu i rodzaju pojazdu (od 3,00 zł/km na trasie). W razie kolizji z winy innego kierowcy rozliczamy usługę z OC sprawcy.",
      },
      {
        q: "Czy wystawiacie fakturę dla zagranicznego ubezpieczyciela lub ADAC?",
        a: "Tak — wystawiamy przejrzystą fakturę VAT / rachunek (możliwa płatność w PLN lub EUR), który można przedłożyć w ubezpieczalni lub ADAC.",
      },
    ],
    geo: { lat: 52.3526, lng: 14.5608 },
    relatedSlugs: [
      "pomoc-drogowa-autostrada-a2",
      "pomoc-drogowa-niemcy-a12-a10",
      "pomoc-drogowa-rzepin-osno-lubuskie",
      "pomoc-drogowa-kostrzyn-nad-odra",
    ],
    category: "granica",
  },
  {
    slug: "pomoc-drogowa-autostrada-a2",
    city: "Autostrada A2",
    cityIn: "na autostradzie A2",
    cityGen: "autostrady A2",
    voivodeship: "lubuskie",
    geoRegion: "PL-08",
    distanceKm: 55,
    etaMinutes: "35–45 min",
    title: "Pomoc Drogowa Autostrada A2 24/7 — Świecko, Rzepin, Torzym",
    description:
      "Całodobowa pomoc drogowa na autostradzie A2 (Świecko – Rzepin – Torzym – Jordanowo). Laweta 24/7, mobilna wulkanizacja osobowe i TIR, dowóz paliwa. Tel. 789 225 792.",
    heading: "Pomoc drogowa na autostradzie A2 — Świecko, Rzepin, Torzym",
    intro:
      "Obsługujemy zachodni odcinek autostrady A2 od granicy w Świecku przez węzły Rzepin i Torzym aż po węzeł Jordanowo (skrzyżowanie A2 z S3). Działamy całodobowo: laweta dla aut osobowych i busów, mobilna wulkanizacja TIR i osobówek, dowóz paliwa oraz bezpieczne holowanie z OC sprawcy.",
    localContext: [
      "Zachodni odcinek autostrady A2 (km 0 – km 70: Świecko – Rzepin – Torzym – Jordanowo) to kluczowy korytarz tranzytowy Berlin – Poznań – Warszawa. Długie proste odcinki i duże prędkości sprawiają, że najczęstsze interwencje to rozerwane opony (zwłaszcza w busach i naczepach TIR), przegrzane układy chłodzenia, awarie wtrysków oraz brak paliwa przed bramkami.",
      "Dojeżdżamy zarówno na pas awaryjny A2 (po podaniu kilometrażu i kierunku jazdy na Świecko lub Poznań), jak i na autostradowe MOP-y (MOP Sosna, MOP Gnilec, MOP Koryta, MOP Walewice). Znamy lokalne zjazdy i obsługujemy również płatność w EUR, kartą oraz bezgotówkowe rozliczenia powypadkowe.",
    ],
    bullets: [
      "Obsługa odcinka A2: Świecko (km 0) – Rzepin – Torzym – Jordanowo (skrzyżowanie z S3)",
      "Holowanie osobówek, SUV-ów, kamperów, busów dostawczych i transport 2 aut naraz",
      "Mobilna wulkanizacja 24/7 na A2 i MOP-ach (osobowe, dostawcze, ciężarowe TIR)",
      "Awaryjny dowóz paliwa, odpalanie 12V/24V i diagnostyka w trasie",
      "Kontynuacja pomocy po stronie niemieckiej (A12 Frankfurt nad Odrą – Berlin)",
      "Faktura VAT, płatność PLN/EUR/karta/BLIK, holowanie z OC sprawcy",
    ],
    distance: "Szybki dojazd na węzły A2 Rzepin, Świecko, Torzym i Jordanowo (35–45 min)",
    routes: "Autostrada A2 (Świecko – Rzepin – Torzym – Jordanowo), połączenie z S3 (Jordanowo) i niemiecką A12 (Świecko)",
    junctions: [
      "Węzeł A2 Świecko (km 2 / granica PL–DE)",
      "Węzeł A2 Rzepin (DK92)",
      "Węzeł A2 Torzym (DW138)",
      "Węzeł A2 Jordanowo (skrzyżowanie z S3)",
      "MOP Sosna, MOP Gnilec, MOP Koryta, MOP Walewice",
    ],
    nearbyVillages: ["Świecko", "Rzepin", "Torzym", "Jordanowo", "Kowalów", "Boczów", "Sulęcin", "Ośno Lubuskie"],
    scenarios: [
      {
        title: "Awaria auta w trasie Berlin – Poznań na autostradzie A2",
        desc: "Odbieramy samochód z pasa awaryjnego lub MOP-u na A2 i przewozimy do naszego warsztatu w Cychrach albo w dowolny punkt w Polsce.",
      },
      {
        title: "Wystrzał opony w busie lub ciężarówce między Rzepinem a Torzymiem",
        desc: "Mobilna wulkanizacja dociera na miejsce awarii i wymienia uszkodzoną oponę bezpośrednio na trasie.",
      },
      {
        title: "Kolizja na A2 — holowanie z OC sprawcy i pomoc dla pasażerów",
        desc: "Bezpiecznie usuwamy rozbity pojazd z autostrady i załatwiamy formalności pod rozliczenie z polisy OC sprawcy.",
      },
    ],
    faqs: [
      {
        q: "Jak podać Wam swoją pozycję na autostradzie A2?",
        a: "Wyślij pinezkę GPS przyciskiem WhatsApp na naszej stronie albo odczytaj numer z zielonego słupka hektometrowego (np. A2 km 21,5) i podaj kierunek jazdy (na Świecko/Berlin lub na Poznań/Warszawę).",
      },
      {
        q: "Czy przyjeżdżacie na MOP Sosna, Gnilec, Koryta i Walewice na A2?",
        a: "Tak — obsługujemy wszystkie MOP-y i węzły między Świeckiem a Jordanowem 24 godziny na dobę.",
      },
      {
        q: "Czy na A2 można liczyć na mobilną wulkanizację bez wzywania lawety?",
        a: "Tak — w przypadku przebitej lub rozerwanej opony nasz mobilny serwis wulkanizacyjny naprawia albo wymienia koło na miejscu, oszczędzając koszt holowania.",
      },
      {
        q: "Czy holujecie pojazdy z A2 dalej w głąb Polski lub do Niemiec?",
        a: "Tak — realizujemy zarówno holowanie lokalne do warsztatu, jak i długodystansowy transport na terenie całej Polski oraz Niemiec.",
      },
    ],
    geo: { lat: 52.326, lng: 14.84 },
    relatedSlugs: [
      "pomoc-drogowa-slubice-swiecko",
      "pomoc-drogowa-rzepin-osno-lubuskie",
      "pomoc-drogowa-niemcy-a12-a10",
      "pomoc-drogowa-autostrada-s3",
    ],
    category: "trasa",
  },
  {
    slug: "pomoc-drogowa-niemcy-a12-a10",
    city: "Niemcy (A12, A10, Frankfurt n. Odrą)",
    cityIn: "w Niemczech (A12, A10, Brandenburgia)",
    cityGen: "Niemiec (A12, A10, Brandenburgia)",
    voivodeship: "Brandenburgia / Niemcy",
    geoRegion: "DE-BB",
    distanceKm: 45,
    etaMinutes: "35–60 min",
    title: "Pomoc Drogowa Niemcy A12, A10 — Holowanie do Polski | CarBoss",
    description:
      "Polska pomoc drogowa w Niemczech 24/7: autostrada A12 (Frankfurt n. Odrą – Berlin), A10 Berliner Ring, B1 Küstrin. Holowanie do Polski taniej niż ADAC. Tel. +48 789 225 792.",
    heading: "Pomoc drogowa Niemcy (A12, A10, B1) — holowanie do Polski 24/7",
    intro:
      "Stanęło Ci auto za granicą — na autostradzie A12 (Frankfurt nad Odrą – Fürstenwalde – Berlin), obwodnicy A10 (Berliner Ring), drodze B1 (Küstrin-Kietz – Seelow – Müncheberg) lub w okolicach Schwedt i Angermünde? Jako polska pomoc drogowa z bazy tuż przy granicy dojeżdżamy błyskawicznie i holujemy pojazd do Polski za ułamek stawek niemieckich firm.",
    localContext: [
      "Awaria samochodu w Niemczech często kończy się ogromnym rachunkiem za lokalną niemiecką lawetę, płatny parking policyjny (Abschleppdienst) i drogi niemiecki warsztat. Ponieważ nasza baza w Cychrach leży zaledwie 23 km od przejścia granicznego w Kostrzynie nad Odrą i niecałe 50 km od Świecka / Frankfurtu nad Odrą, docieramy na A12, A10 i B1 w 35–60 minut.",
      "Oferujemy zarówno bezpośrednie holowanie do naszego warsztatu w Cychrach (gdzie naprawimy auto po polskich stawkach), jak i transport lawetą w dowolne miejsce w Polsce — do Twojego domu lub mechanika. Wystawiamy faktury VAT w PLN lub EUR oraz dokumenty wymagane przy zwrocie kosztów przez ubezpieczyciela / assistance / ADAC. Na tej samej trasie prowadzimy także mobilną wulkanizację i serwis dla polskich busów i ciężarówek TIR.",
    ],
    bullets: [
      "Szybki dojazd z polskiej strony granicy na A12, A10 (Berliner Ring), B1, B112 i B167",
      "Holowanie osobówek, SUV-ów, busów i dostawczych z Niemiec w dowolny punkt Polski",
      "Możliwość natychmiastowej naprawy w naszym warsztacie w Cychrach (polskie ceny!)",
      "Odbiór pojazdów z niemieckich parkingów policyjnych i warsztatów (Abschleppdienst)",
      "Mobilna wulkanizacja i serwis mobilny dla polskich busów i TIR-ów w Brandenburgii",
      "Obsługa po polsku i po niemiecku (PL / DE), płatność PLN lub EUR, faktura VAT",
    ],
    distance: "25–90 km od granicy (Küstrin-Kietz 25 min, Frankfurt n. Odrą 40 min, A10 Berlin 60 min)",
    routes: "Autostrada A12 (Frankfurt/Oder – Fürstenwalde – Dreieck Spreeau), A10 Berliner Ring, A11, B1 (Küstrin-Kietz – Seelow – Berlin), B112, B158 (Bad Freienwalde)",
    junctions: [
      "A12 Frankfurt (Oder) – Mitte / West",
      "A12 Müllrose / Briesen / Fürstenwalde",
      "Dreieck Spreeau (A12 / A10 Berliner Ring)",
      "B1 Küstrin-Kietz – Seelow – Müncheberg",
      "B158 / B167 Bad Freienwalde – Eberswalde – Schwedt",
    ],
    nearbyVillages: ["Küstrin-Kietz", "Seelow", "Frankfurt (Oder)", "Fürstenwalde", "Müncheberg", "Bad Freienwalde", "Eberswalde", "Schwedt", "Berlin (Ost)"],
    scenarios: [
      {
        title: "Awaria silnika lub turbiny na A12 w drodze z Berlina",
        desc: "Zamiast przepłacać za niemiecki serwis, odbieramy Cię z A12 lub parkingu Raststätte Biegener Hellen i przewozimy auto do naszego warsztatu w Polsce albo prosto pod Twój dom.",
      },
      {
        title: "Odbiór samochodu po kolizji z niemieckiego parkingu policyjnego",
        desc: "Odbieramy pojazdy powypadkowe z placów Abschleppdienst w Brandenburgii i Berlinie, minimalizując koszt każdej doby postoju.",
      },
      {
        title: "Przebita opona lub awaria busa na obwodnicy A10 / B1",
        desc: "Wyjeżdżamy mobilną wulkanizacją lub lawetą pod busy dostawcze (Sprinter, Transit, Master) i sprawnie stawiamy auto na koła.",
      },
    ],
    faqs: [
      {
        q: "Ile kosztuje holowanie samochodu z Niemiec (A12 / Berlin / Frankfurt nad Odrą) do Polski?",
        a: "Holowanie z przygranicznych miejscowości (Küstrin, Frankfurt nad Odrą, Seelow) zaczyna się od 450 zł, a z okolic Berlina / A10 wyceniamy indywidualnie za km — zazwyczaj 2–3 razy taniej niż niemiecka pomoc drogowa. Zadzwoń +48 789 225 792 po szybką wycenę.",
      },
      {
        q: "Czy wystawiacie fakturę, którą mogę rozliczyć z polskim assistance lub ADAC?",
        a: "Tak — wystawiamy pełną fakturę VAT (PLN lub EUR) z opisem trasy i usługi, akceptowaną przez ubezpieczycieli i assistance.",
      },
      {
        q: "Czy odbieracie auta z parkingów niemieckiej policji (Abschleppdienst)?",
        a: "Tak — na podstawie upoważnienia właściciela odbieramy pojazdy z niemieckich placów depozytowych i przewozimy do Polski.",
      },
      {
        q: "Czy mówicie po niemiecku, jeśli zadzwoni kierowca z Niemiec?",
        a: "Tak — przyjmujemy zgłoszenia po polsku i po niemiecku. Mamy też osobną stronę w języku niemieckim: /de/pannenhilfe-kuestrin-frankfurt-oder-a12-s3.",
      },
    ],
    geo: { lat: 52.3471, lng: 14.5506 },
    relatedSlugs: [
      "pomoc-drogowa-kostrzyn-nad-odra",
      "pomoc-drogowa-slubice-swiecko",
      "pomoc-drogowa-autostrada-a2",
      "pomoc-drogowa-moryn-cedynia-osinow-dolny",
    ],
    category: "granica",
  },
  {
    slug: "pomoc-drogowa-witnica",
    city: "Witnica",
    cityIn: "w Witnicy",
    cityGen: "Witnicy",
    voivodeship: "lubuskie",
    geoRegion: "PL-08",
    distanceKm: 19,
    etaMinutes: "15–20 min",
    title: "Pomoc Drogowa Witnica 24/7 — Laweta, Wulkanizacja | CarBoss",
    description:
      "Pomoc drogowa Witnica i trasa DW132 (Kostrzyn – Gorzów) 24/7. Laweta w 15–20 min z Cychr, mobilna wulkanizacja, wyciąganie z rowu, odpalanie. Tel. 789 225 792.",
    heading: "Pomoc drogowa Witnica 24/7 — szybki dojazd z Cychr",
    intro:
      "Witnica leży zaledwie 19 km od naszej bazy w Cychrach, bezpośrednio na ruchliwej drodze wojewódzkiej DW132 łączącej Kostrzyn nad Odrą z Gorzowem Wielkopolskim. Zapewniamy całodobową lawetę, mobilną wulkanizację, awaryjne uruchamianie i wyciąganie z rowu w 15–20 minut.",
    localContext: [
      "Odcinek DW132 przez Kamień Mały, Mościce, Witnicę i Nowiny Wielkie to jedna z najpopularniejszych tras dojazdowych do Gorzowa i granicy w Kostrzynie. Wąskie pobocza, ruch ciężarowy i odcinki leśne sprawiają, że często dochodzi tu do kolizji ze zwierzyną, zsunięć do rowu oraz przebitych opon.",
      "Dojeżdżamy do Witnicy i wszystkich sołectw gminy (Mościce, Kamień Wielki, Kamień Mały, Nowiny Wielkie, Sosny, Białcz) szybciej niż serwisy z Gorzowa. W razie potrzeby odwozimy auto bezpośrednio do naszego warsztatu przy ul. Słonecznej 3A w Cychrach lub pod wskazany adres w Gorzowie.",
    ],
    bullets: [
      "Dojazd do Witnicy i na DW132 w 15–20 minut przez całą dobę",
      "Holowanie osobówek, SUV-ów, busów i transport po kolizji ze zwierzyną",
      "Wyciąganie z rowu na odcinkach leśnych wokół Witnicy, Mościc i Nowin Wielkich",
      "Mobilna wulkanizacja i wymiana koła na trasie DW132 i pod domem",
      "Awaryjne odpalanie z kabli, wymiana akumulatora i dowóz paliwa",
      "Bezgotówkowe holowanie z OC sprawcy kolizji",
    ],
    distance: "19 km od bazy w Cychrach (15–20 min)",
    routes: "Witnica, DW132 (Kostrzyn – Witnica – Gorzów Wlkp.), Mościce, Kamień Wielki, Nowiny Wielkie, Białcz, Świerkocin",
    junctions: ["DW132 centrum Witnicy", "Odcinek leśny Witnica – Mościce – Dąbroszyn", "Wylot na Nowiny Wielkie / Bogdaniec / S3", "Trasa Witnica – Dębno przez Kamień Wielki"],
    nearbyVillages: ["Mościce", "Kamień Wielki", "Kamień Mały", "Nowiny Wielkie", "Białcz", "Sosny", "Świerkocin", "Pyrzany", "Dąbroszyn"],
    scenarios: [
      {
        title: "Kolizja z sarną lub dzikiem na trasie DW132 koło Witnicy",
        desc: "Szybko ładujemy uszkodzone auto na lawetę, zabezpieczamy wycieki płynów i odwozimy pojazd do warsztatu lub pod dom.",
      },
      {
        title: "Przebita opona w drodze do pracy do Gorzowa lub Kostrzyna",
        desc: "Mobilna wulkanizacja łata oponę albo zakłada zapas w kilkanaście minut, żebyś nie spóźnił się do pracy.",
      },
      {
        title: "Auto ugrzęzło na nieutwardzonej drodze w okolicy Białcza lub Sosen",
        desc: "Wyciągamy pojazd z błota lub rowu za pomocą wyciągarki hydraulicznej bez uszkadzania zawieszenia.",
      },
    ],
    faqs: [
      {
        q: "Jak szybko laweta dojeżdża do Witnicy?",
        a: "Z Cychr przez Kamień Wielki do Witnicy jest ok. 19 km — jesteśmy na miejscu zazwyczaj w 15–20 minut.",
      },
      {
        q: "Czy obsługujecie awarie w nocy na trasie DW132 między Witnicą a Gorzowem?",
        a: "Tak — dyżurujemy całodobowo 24/7, również w noce, weekendy i święta.",
      },
      {
        q: "Czy naprawiacie przebite opony w Witnicy na miejscu?",
        a: "Tak, nasz mobilny serwis wulkanizacyjny naprawia i wymienia opony na poboczu oraz pod domem klienta w Witnicy i całej gminie.",
      },
      {
        q: "Ile kosztuje holowanie z Witnicy do Gorzowa lub Cychr?",
        a: "Uczciwą cenę podajemy przez telefon (789 225 792) przed wyjazdem — lokalny transport zaczyna się od 220–250 zł.",
      },
    ],
    geo: { lat: 52.6775, lng: 14.8927 },
    relatedSlugs: [
      "pomoc-drogowa-gorzow-wielkopolski",
      "pomoc-drogowa-kostrzyn-nad-odra",
      "pomoc-drogowa-cychry",
      "pomoc-drogowa-debno",
    ],
    category: "miasto",
  },
  {
    slug: "pomoc-drogowa-mieszkowice-boleszkowice",
    city: "Mieszkowice i Boleszkowice",
    cityIn: "w Mieszkowicach i Boleszkowicach",
    cityGen: "Mieszkowic i Boleszkowic",
    voivodeship: "zachodniopomorskie",
    geoRegion: "PL-32",
    distanceKm: 13,
    etaMinutes: "10–18 min",
    title: "Pomoc Drogowa Mieszkowice, Boleszkowice 24/7 — Laweta DK31",
    description:
      "Pomoc drogowa Mieszkowice, Boleszkowice i DK31 24/7. Dojazd z Cychr w 10–18 min! Laweta, mobilna wulkanizacja, wyciąganie z rowu, odpalanie. Tel. 789 225 792.",
    heading: "Pomoc drogowa Mieszkowice i Boleszkowice — DK31 24/7",
    intro:
      "Boleszkowice (8 km) i Mieszkowice (18 km) są naszymi bezpośrednimi sąsiadami wzdłuż drogi krajowej DK31. Z bazy w Cychrach dojeżdżamy tu w 10–18 minut z lawetą, mobilną wulkanizacją, wyciągarką hydrauliczną i pomocą przy rozruchu.",
    localContext: [
      "Odcinek drogi krajowej DK31 między Sarbinowem, Boleszkowicami, Gudzyszem i Mieszkowicami oraz droga DW126 (Dębno – Smolnica – Mieszkowice – Siekierki) to trasy o dużym natężeniu ruchu ciężarowego i transgranicznego (przeprawa Gozdowice / Siekierki). Wąska jezdnia, zakręty i zadrzewione pobocza sprawiają, że szybka pomoc drogowa na miejscu jest bezcenna.",
      "Obsługujemy wszystkie miejscowości gmin Boleszkowice i Mieszkowice, zapewniając ekspresowy dojazd bez zawyżonych stawek za kilometr, ponieważ nasza baza leży tuż obok przy ul. Słonecznej 3A w Cychrach.",
    ],
    bullets: [
      "Najkrótszy możliwy czas dojazdu: Boleszkowice 8–12 min, Mieszkowice 15–18 min",
      "Laweta 24/7 na całej DK31 i DW126 (osobowe, SUV-y, busy, maszyny rolnicze)",
      "Mobilna wulkanizacja — naprawa przebitych opon na drodze i w gospodarstwach",
      "Wyciąganie pojazdów z rowu, błota i poboczy na drogach lokalnych",
      "Awaryjne odpalanie z kabli 12V/24V, dowóz paliwa i diagnostyka OBD",
      "Bezgotówkowe holowanie powypadkowe z OC sprawcy",
    ],
    distance: "8 km do Boleszkowic / 18 km do Mieszkowic z bazy w Cychrach (10–18 min)",
    routes: "DK31 (Cychry – Boleszkowice – Mieszkowice – Chojna), DW126 (Dębno – Mieszkowice – Siekierki), Gozdowice, Porzecze, Zielin, Troszyn",
    junctions: ["DK31 Boleszkowice", "Skrzyżowanie DK31 / DW126 w Mieszkowicach", "DW126 kierunek Gozdowice / Siekierki (granica)", "Trasa Mieszkowice – Moryń"],
    nearbyVillages: ["Boleszkowice", "Gudysz", "Porzecze", "Namyślin", "Kaleńsko", "Zielin", "Troszyn", "Gozdowice", "Czelin", "Stare Łysogórki"],
    scenarios: [
      {
        title: "Awaria auta lub busa na DK31 koło Boleszkowic lub Mieszkowic",
        desc: "Błyskawiczny dojazd lawety z Cychr — bezpieczny załadunek i przewóz do naszego warsztatu albo pod wskazany adres.",
      },
      {
        title: "Przebita opona w drodze nad Odrę (Gozdowice / Siekierki)",
        desc: "Mobilna wulkanizacja dociera w kilkanaście minut i naprawia ogumienie bezpośrednio na poboczu.",
      },
      {
        title: "Transport traktorka, przyczepy lub maszyny rolniczej",
        desc: "Przewozimy również maszyny budowlane i rolnicze na specjalistycznej lawecie.",
      },
    ],
    faqs: [
      {
        q: "Ile minut jedzie laweta z Cychr do Boleszkowic i Mieszkowic?",
        a: "Do Boleszkowic mamy zaledwie 8 km (ok. 8–12 minut), a do Mieszkowic ok. 18 km (15–18 minut) prostą drogą krajową DK31.",
      },
      {
        q: "Czy świadczycie mobilną wulkanizację w Mieszkowicach i Boleszkowicach?",
        a: "Tak — naprawiamy i wymieniamy opony w terenie 24/7 dla aut osobowych, dostawczych i ciężarowych.",
      },
      {
        q: "Czy obsługujecie awarie w Gozdowicach i przy moście w Siekierkach?",
        a: "Tak — dojeżdżamy na całą trasę DW126 aż po granicę nad Odrą w Gozdowicach i Siekierkach.",
      },
      {
        q: "Ile kosztuje holowanie w rejonie Boleszkowic i Mieszkowic?",
        a: "Lokalne holowanie zaczyna się od 200–250 zł. Dokładną kwotę potwierdzamy z góry pod numerem 789 225 792.",
      },
    ],
    geo: { lat: 52.7878, lng: 14.4926 },
    relatedSlugs: [
      "pomoc-drogowa-cychry",
      "pomoc-drogowa-debno",
      "pomoc-drogowa-moryn-cedynia-osinow-dolny",
      "pomoc-drogowa-chojna",
    ],
    category: "miasto",
  },
  {
    slug: "pomoc-drogowa-chojna",
    city: "Chojna",
    cityIn: "w Chojnie",
    cityGen: "Chojny",
    voivodeship: "zachodniopomorskie",
    geoRegion: "PL-32",
    distanceKm: 37,
    etaMinutes: "30–35 min",
    title: "Pomoc Drogowa Chojna 24/7 — Laweta DK26, DK31, Krajnik Dolny",
    description:
      "Całodobowa pomoc drogowa Chojna, DK26, DK31 i przejście Krajnik Dolny. Laweta 24/7, mobilna wulkanizacja, wyciąganie z rowu, OC sprawcy. Tel. 789 225 792.",
    heading: "Pomoc drogowa Chojna 24/7 — DK26, DK31 i Krajnik Dolny",
    intro:
      "Obsługujemy Chojnę, skrzyżowanie dróg krajowych DK26 i DK31, Trzcińsko-Zdrój oraz przejście graniczne Krajnik Dolny – Schwedt (Oder). Oferujemy całodobową lawetę, mobilną wulkanizację, wyciąganie z rowu oraz holowanie z Niemiec do Polski.",
    localContext: [
      "Chojna to najważniejszy punkt komunikacyjny południowo-zachodniej części powiatu gryfińskiego, gdzie krzyżują się droga krajowa DK31 (Szczecin – Gryfino – Chojna – Mieszkowice – Kostrzyn) oraz DK26 (granica w Krajniku Dolnym – Chojna – Trzcińsko-Zdrój – Myślibórz – węzeł S3). Z naszych dwóch dojazdów (DK31 przez Mieszkowice lub DK23/DK26 przez Dębno i Trzcińsko-Zdrój) docieramy tu sprawnie o każdej porze dnia i nocy.",
      "Pomagamy kierowcom podróżującym do Niemiec (Schwedt/Oder, Angermünde, A11), lokalnym mieszkańcom oraz firmom transportowym obsługującym korytarz DK26–S3. Realizujemy także bezgotówkowe holowanie po kolizjach z polisy OC sprawcy.",
    ],
    bullets: [
      "Całodobowa laweta na DK31 (Chojna – Mieszkowice – Gryfino) i DK26 (Krajnik Dolny – Trzcińsko – Myślibórz)",
      "Obsługa przejścia granicznego Krajnik Dolny – Schwedt (Niemcy) i holowanie z DE",
      "Mobilna wulkanizacja 24/7 dla aut osobowych, busów i ciężarówek TIR",
      "Wyciąganie z rowu, awaryjne odpalanie 12V/24V i dowóz paliwa",
      "Bezgotówkowe holowanie po kolizji z polisy OC sprawcy",
      "Transport uszkodzonych pojazdów do warsztatu w Cychrach lub pod dom",
    ],
    distance: "37 km od bazy w Cychrach trasą DK31 (ok. 30–35 min)",
    routes: "Chojna, DK31, DK26, Trzcińsko-Zdrój, Krajnik Dolny (granica Schwedt), Godków, Nawodna, Lisie Pole, Krzymów",
    junctions: ["Skrzyżowanie DK26 / DK31 w Chojnie", "Przejście graniczne Krajnik Dolny – Schwedt", "DK26 Chojna – Trzcińsko-Zdrój", "DK31 kierunek Gryfino / Szczecin"],
    nearbyVillages: ["Trzcińsko-Zdrój", "Krajnik Dolny", "Godków", "Nawodna", "Lisie Pole", "Rurka", "Brwice", "Mętno", "Schwedt (DE)"],
    scenarios: [
      {
        title: "Awaria na drodze DK26 między Krajnikiem Dolnym a Trzcińskiem-Zdrojem",
        desc: "Szybki wyjazd lawety lub mobilnej wulkanizacji — usuwamy usterkę na miejscu albo transportujemy pojazd w bezpieczne miejsce.",
      },
      {
        title: "Holowanie auta ze Schwedt nad Odrą do Polski",
        desc: "Przekraczamy granicę w Krajniku Dolnym, odbieramy zepsuty samochód i przewozimy do Polski znacznie taniej niż niemiecka pomoc drogowa.",
      },
      {
        title: "Kolizja na skrzyżowaniu w Chojnie — rozliczenie z OC sprawcy",
        desc: "Zapewniamy bezgotówkowy transport uszkodzonego auta i pełną fakturę dla ubezpieczyciela.",
      },
    ],
    faqs: [
      {
        q: "Czy obsługujecie awarie w Chojnie, Trzcińsku-Zdroju i Krajniku Dolnym?",
        a: "Tak — dojeżdżamy na całą trasę DK31 i DK26 (Chojna, Trzcińsko-Zdrój, Krajnik Dolny, a także za granicę do Schwedt nad Odrą) 24 godziny na dobę.",
      },
      {
        q: "Jak szybko przyjeżdża laweta do Chojny?",
        a: "Standardowy czas dojazdu z bazy w Cychrach wynosi 30–35 minut.",
      },
      {
        q: "Czy w Chojnie działa mobilna wulkanizacja w nocy?",
        a: "Tak — naprawiamy przebite opony i wymieniamy koła na miejscu awarii przez całą dobę, również dla busów i TIR-ów.",
      },
      {
        q: "Ile kosztuje holowanie z Chojny lub Krajnika Dolnego?",
        a: "Cenę wyliczamy uczciwie przed wyjazdem na podstawie kilometrów i typu auta — zadzwoń pod 789 225 792, wycena trwa pół minuty.",
      },
    ],
    geo: { lat: 52.9639, lng: 14.4278 },
    relatedSlugs: [
      "pomoc-drogowa-moryn-cedynia-osinow-dolny",
      "pomoc-drogowa-mieszkowice-boleszkowice",
      "pomoc-drogowa-mysliborz",
      "pomoc-drogowa-niemcy-a12-a10",
    ],
    category: "miasto",
  },
  {
    slug: "pomoc-drogowa-moryn-cedynia-osinow-dolny",
    city: "Moryń, Cedynia i Osinów Dolny",
    cityIn: "w Moryniu, Cedyni i Osinowie Dolnym",
    cityGen: "Morynia, Cedyni i Osinowa Dolnego",
    voivodeship: "zachodniopomorskie",
    geoRegion: "PL-32",
    distanceKm: 28,
    etaMinutes: "25–35 min",
    title: "Pomoc Drogowa Moryń, Cedynia, Osinów Dolny 24/7 — Laweta",
    description:
      "Pomoc drogowa Moryń, Cedynia i przejście graniczne Osinów Dolny – Hohenwutzen 24/7. Laweta, mobilna wulkanizacja, wyciąganie z rowu, holowanie z DE. Tel. 789 225 792.",
    heading: "Pomoc drogowa Moryń, Cedynia i Osinów Dolny — 24/7",
    intro:
      "Zapewniamy całodobową pomoc drogową w Moryniu, Cedyni oraz na przejściu granicznym w Osinowie Dolnym (Hohenwutzen / Bad Freienwalde). Szybko reagujemy na awarie samochodów osobowych, busów i turystów nad jeziorem Morzycko oraz kierowców przekraczających granicę na Odrze.",
    localContext: [
      "Osinów Dolny i Cedynia generują ogromny ruch polsko-niemiecki przez most graniczny w Hohenwutzen (DW124 / B158 w stronę Bad Freienwalde i Berlina), a Moryń i okolice jeziora Morzycko przyciągają tysiące zmotoryzowanych w sezonie. W tym rejonie brakuje całodobowych warsztatów z mobilną wulkanizacją — dzięki bliskości naszej bazy w Cychrach docieramy przez Mieszkowice w 25–35 minut.",
      "Odbieramy także niesprawne pojazdy ze strony niemieckiej (Hohenwutzen, Bad Freienwalde, Wriezen, Eberswalde) oraz realizujemy transport łodzi i przyczep z przystani nad jeziorem Morzycko.",
    ],
    bullets: [
      "Szybka laweta 24/7 w Moryniu, Cedyni, Osinowie Dolnym i Starym Kostrzynku",
      "Obsługa przejścia granicznego Osinów Dolny – Hohenwutzen i trasy B158 (DE)",
      "Mobilna wulkanizacja i wymiana koła na miejscu awarii (osobowe i busy)",
      "Wyciąganie aut z rowu, piachu i skarp na drogach wokół jeziora Morzycko",
      "Awaryjne odpalanie 12V/24V, dowóz paliwa i transport łodzi / przyczep",
      "Płatność PLN i EUR, karta, BLIK oraz holowanie z OC sprawcy",
    ],
    distance: "28 km do Morynia / 36 km do Cedyni i Osinowa Dolnego (25–35 min)",
    routes: "DW124 (Cedynia – Osinów Dolny – Chojna), DW125 (Moryń – Cedynia – Golice), DW126 (Mieszkowice – Siekierki), B158 (Hohenwutzen – Bad Freienwalde)",
    junctions: ["Most graniczny Osinów Dolny – Hohenwutzen", "Moryń DW125 / DW126", "Cedynia DW124 / DW125", "Bielinek / Siekierki / Piasek"],
    nearbyVillages: ["Osinów Dolny", "Cedynia", "Moryń", "Stary Kostrzynek", "Stara Rudnica", "Siekierki", "Bielinek", "Przyjezierze", "Klępicz", "Hohenwutzen (DE)"],
    scenarios: [
      {
        title: "Awaria samochodu na zakupach lub przy moście w Osinowie Dolnym",
        desc: "Dojeżdżamy na parking przy granicy — odpalamy auto z boostera, naprawiamy przebitą oponę albo zabieramy pojazd na lawetę.",
      },
      {
        title: "Wypadnięcie na pobocze na krętych drogach Cedynia – Moryń",
        desc: "Bezpiecznie wyciągamy pojazd z rowu bez uszkadzania zderzaków i podwozia.",
      },
      {
        title: "Transport łodzi lub auta po awarii z Przyjezierza / Morynia",
        desc: "Dysponujemy sprzętem do holowania aut z przyczepami oraz przewozu łodzi.",
      },
    ],
    faqs: [
      {
        q: "Czy przyjeżdżacie na przejście graniczne w Osinowie Dolnym i do Hohenwutzen?",
        a: "Tak — obsługujemy Osinów Dolny, Cedynię oraz niemiecką stronę (Hohenwutzen, Bad Freienwalde, Wriezen) 24 godziny na dobę.",
      },
      {
        q: "Ile trwa dojazd pomocy drogowej do Morynia i Cedyni?",
        a: "Do Morynia docieramy w ok. 25 minut, a do Cedyni i Osinowa Dolnego w ok. 30–35 minut.",
      },
      {
        q: "Czy akceptujecie płatność w euro w Osinowie Dolnym?",
        a: "Tak — przyjmujemy gotówkę w PLN i EUR, płatność kartą oraz BLIK-iem.",
      },
      {
        q: "Czy możecie wyciągnąć auto, które zakopało się w piachu lub wpadło do rowu?",
        a: "Tak — nasza laweta wyposażona jest w mocną wyciągarkę hydrauliczną idealną do trudnego terenu.",
      },
    ],
    geo: { lat: 52.8586, lng: 14.3917 },
    relatedSlugs: [
      "pomoc-drogowa-mieszkowice-boleszkowice",
      "pomoc-drogowa-chojna",
      "pomoc-drogowa-niemcy-a12-a10",
      "pomoc-drogowa-cychry",
    ],
    category: "granica",
  },
  {
    slug: "pomoc-drogowa-barlinek",
    city: "Barlinek",
    cityIn: "w Barlinku",
    cityGen: "Barlinka",
    voivodeship: "zachodniopomorskie",
    geoRegion: "PL-32",
    distanceKm: 44,
    etaMinutes: "35–40 min",
    title: "Pomoc Drogowa Barlinek 24/7 — Laweta, Wulkanizacja | CarBoss",
    description:
      "Pomoc drogowa Barlinek i okolice (DW151, DW156) 24/7. Szybka laweta, mobilna wulkanizacja, wyciąganie z rowu, odpalanie i OC sprawcy. Tel. 789 225 792.",
    heading: "Pomoc drogowa Barlinek 24/7 — laweta i serwis mobilny",
    intro:
      "Obsługujemy Barlinek oraz trasy DW151 (kierunek Gorzów Wlkp. – Pełczyce – Choszczno) i DW156 (kierunek Myślibórz – Strzelce Krajeńskie). Całodobowa laweta, mobilna wulkanizacja, wyciąganie z rowu i transport pojazdów po awarii lub kolizji.",
    localContext: [
      "Barlinek w powiecie myśliborskim otoczony jest lasami Barlinecko-Gorzowskiego Parku Krajobrazowego oraz pagórkowatymi, krętymi odcinkami dróg DW151 i DW156. Zimą i po deszczu często dochodzi tu do poślizgów, a przez cały rok — do kolizji ze zwierzyną leśną i awarii aut dostawczych obsługujących lokalne zakłady przemysłowe.",
      "Dojeżdżamy do Barlinka sprawnie przez Myślibórz lub od strony Kłodawy, oferując uczciwą wycenę przed wyjazdem, bezgotówkowe holowanie z OC sprawcy oraz kompleksową naprawę w naszym warsztacie w Cychrach.",
    ],
    bullets: [
      "Całodobowa laweta w Barlinku oraz na trasach DW151 i DW156",
      "Wyciąganie pojazdów z rowów i leśnych poboczy wokół Barlinka",
      "Mobilna wulkanizacja 24/7 — naprawa przebitych opon w terenie",
      "Holowanie osobówek, busów, aut dostawczych i transport maszyn",
      "Awaryjne odpalanie 12V/24V, dowóz paliwa i diagnostyka OBD",
      "Bezgotówkowe holowanie po kolizji z polisy OC sprawcy",
    ],
    distance: "44 km od bazy w Cychrach (ok. 35–40 min)",
    routes: "Barlinek, DW151 (Gorzów – Barlinek – Pełczyce), DW156 (Myślibórz – Barlinek – Strzelce Krajeńskie), Mostkowo, Dziedzice, Moczkowo, Karsko",
    junctions: ["Rondo DW151 / DW156 w Barlinku", "Wylot na Myślibórz i węzeł S3", "DW151 kierunek Kłodawa / Gorzów Wlkp.", "DW151 kierunek Pełczyce / Choszczno"],
    nearbyVillages: ["Moczkowo", "Dziedzice", "Mostkowo", "Karsko", "Nowogródek Pomorski", "Pełczyce", "Rychnów", "Lutówko", "Moczydło"],
    scenarios: [
      {
        title: "Poślizg lub wpadnięcie do rowu w lesie na DW151",
        desc: "Wyciągamy auto wyciągarką hydrauliczną bez dodatkowych uszkodzeń i jeśli nie może jechać dalej — zabieramy na lawetę.",
      },
      {
        title: "Awaria dostawczaka lub ciężarówki w strefie przemysłowej Barlinka",
        desc: "Zapewniamy lawetę pod busy, mobilną wulkanizację i rozruch 24V z fakturą VAT.",
      },
      {
        title: "Kolizja w Barlinku — bezgotówkowe holowanie z OC sprawcy",
        desc: "Pełna obsługa powypadkowa bez opłat z własnej kieszeni, gdy sprawcą jest inny kierowca.",
      },
    ],
    faqs: [
      {
        q: "Czy dojeżdżacie z pomocą drogową do Barlinka i okolicznych wsi w nocy?",
        a: "Tak — pracujemy 24/7 bez dni wolnych, obsługując Barlinek, Moczkowo, Mostkowo, Dziedzice, Pełczyce i całe trasy DW151/DW156.",
      },
      {
        q: "Czy wyciągacie auta z rowów na odcinkach leśnych wokół Barlinka?",
        a: "Tak — mamy mocną wyciągarkę hydrauliczną i doświadczenie w bezpiecznym wyciąganiu aut z głębokich rowów oraz błota.",
      },
      {
        q: "Ile trwa dojazd lawety do Barlinka?",
        a: "Średni czas dojazdu wynosi ok. 35–40 minut w zależności od dokładnej lokalizacji.",
      },
      {
        q: "Czy mogę wezwać mobilną wulkanizację w Barlinku?",
        a: "Tak — naprawiamy przebite opony i wymieniamy koła na miejscu awarii bez konieczności holowania auta.",
      },
    ],
    geo: { lat: 52.9946, lng: 15.2179 },
    relatedSlugs: [
      "pomoc-drogowa-mysliborz",
      "pomoc-drogowa-gorzow-wielkopolski",
      "pomoc-drogowa-pyrzyce-lipiany",
      "pomoc-drogowa-debno",
    ],
    category: "miasto",
  },
  {
    slug: "pomoc-drogowa-rzepin-osno-lubuskie",
    city: "Rzepin i Ośno Lubuskie",
    cityIn: "w Rzepinie i Ośnie Lubuskim",
    cityGen: "Rzepina i Ośna Lubuskiego",
    voivodeship: "lubuskie",
    geoRegion: "PL-08",
    distanceKm: 44,
    etaMinutes: "30–40 min",
    title: "Pomoc Drogowa Rzepin, Ośno Lubuskie 24/7 — Laweta A2, DK92",
    description:
      "Pomoc drogowa Rzepin, Ośno Lubuskie, Górzyca i węzeł A2 Rzepin 24/7. Laweta, mobilna wulkanizacja TIR i osobówek, wyciąganie z rowu. Tel. 789 225 792.",
    heading: "Pomoc drogowa Rzepin, Ośno Lubuskie i węzeł A2 — 24/7",
    intro:
      "Obsługujemy Rzepin, węzeł autostrady A2 Rzepin, drogę krajową DK92, Ośno Lubuskie, Górzycę i Słońsk. Całodobowa laweta, mobilna wulkanizacja (osobowe, busy, TIR), dowóz paliwa i bezgotówkowe holowanie z OC sprawcy.",
    localContext: [
      "Rzepin i Ośno Lubuskie to zaplecze komunikacyjne zachodniej części autostrady A2 oraz drogi krajowej DK92 (dawnej „dwójki”) i DK31 łączącej Kostrzyn nad Odrą ze Słubicami. Przez węzeł A2 Rzepin oraz parkingi w Kowalowie, Rzepinie i Górzycy przewija się ogromny ruch tranzytowy z Niemiec.",
      "Dojeżdżamy z Cychr trasą DK31 przez Kostrzyn i Górzycę w 30–40 minut. Pomagamy zarówno kierowcom aut osobowych z awarią na A2 lub DK92, jak i kierowcom ciężarówek TIR potrzebującym pilnej wymiany opony lub rozruchu 24V.",
    ],
    bullets: [
      "Obsługa węzła A2 Rzepin, DK92, DK31 oraz miast Rzepin, Ośno Lubuskie, Górzyca i Słońsk",
      "Holowanie osobówek, SUV-ów, busów i transport pojazdów na długich dystansach",
      "Mobilna wulkanizacja 24/7 na A2, DK92 i parkingach w Rzepinie oraz Kowalowie",
      "Serwis mobilny TIR — opony ciężarowe, odpalanie 24V, diagnostyka",
      "Wyciąganie z rowu i dowóz paliwa 24 godziny na dobę",
      "Bezgotówkowe holowanie powypadkowe z OC sprawcy — faktura VAT",
    ],
    distance: "38–48 km od bazy w Cychrach przez Kostrzyn i Górzycę (30–40 min)",
    routes: "Rzepin, węzeł A2 Rzepin, DK92, Ośno Lubuskie (DW134 / DW137), Górzyca (DK31), Słońsk (DK22), Kowalów, Radów, Starościn",
    junctions: ["Węzeł A2 Rzepin", "DK92 Rzepin – Świecko – Torzym", "DK31 Górzyca – Kostrzyn – Słubice", "DW134 Ośno Lubuskie – Radów"],
    nearbyVillages: ["Ośno Lubuskie", "Górzyca", "Słońsk", "Kowalów", "Starościn", "Radów", "Drzeńsko", "Lubiechnia Mała", "Czarnów"],
    scenarios: [
      {
        title: "Awaria auta przy węźle A2 Rzepin lub na DK92",
        desc: "Ściągamy pojazd z trasy na bezpieczną lawetę i dowozimy do warsztatu lub pod wskazany adres w kraju.",
      },
      {
        title: "Przebita opona na DK31 koło Górzycy lub na parkingu w Rzepinie",
        desc: "Mobilna wulkanizacja wymienia lub łata oponę bez konieczności holowania pojazdu.",
      },
      {
        title: "Rozładowany akumulator w ciężarówce lub kamperze w Ośnie Lubuskim",
        desc: "Uruchamiamy pojazdy 12V i 24V z profesjonalnego boostera bez ryzyka uszkodzenia elektroniki.",
      },
    ],
    faqs: [
      {
        q: "Czy obsługujecie awarie na węźle A2 Rzepin i drodze DK92?",
        a: "Tak — działamy 24/7 na węźle A2 Rzepin, całej DK92 oraz w Rzepinie, Ośnie Lubuskim, Górzycy i Słońsku.",
      },
      {
        q: "Jak szybko dojedziecie do Rzepina lub Ośna Lubuskiego?",
        a: "Z bazy w Cychrach docieramy w ok. 30–40 minut trasą przez Kostrzyn i Górzycę.",
      },
      {
        q: "Czy oferujecie mobilną wulkanizację TIR w Rzepinie?",
        a: "Tak — obsługujemy opony aut osobowych, dostawczych oraz ciężarowych i naczep TIR na parkingach oraz przy A2.",
      },
      {
        q: "Czy można zamówić holowanie z Rzepina do Warszawy, Poznania lub Szczecina?",
        a: "Tak — realizujemy długodystansowe holowanie na terenie całej Polski i Niemiec z transparentną wyceną za km.",
      },
    ],
    geo: { lat: 52.3461, lng: 14.8317 },
    relatedSlugs: [
      "pomoc-drogowa-autostrada-a2",
      "pomoc-drogowa-slubice-swiecko",
      "pomoc-drogowa-kostrzyn-nad-odra",
      "pomoc-drogowa-witnica",
    ],
    category: "miasto",
  },
  {
    slug: "pomoc-drogowa-pyrzyce-lipiany",
    city: "Pyrzyce i Lipiany",
    cityIn: "w Pyrzycach i Lipianach",
    cityGen: "Pyrzyc i Lipian",
    voivodeship: "zachodniopomorskie",
    geoRegion: "PL-32",
    distanceKm: 48,
    etaMinutes: "35–45 min",
    title: "Pomoc Drogowa Pyrzyce, Lipiany 24/7 — Laweta S3, DK3 | CarBoss",
    description:
      "Pomoc drogowa Pyrzyce, Lipiany i węzeł S3 Pyrzyce 24/7. Laweta, mobilna wulkanizacja osobowe i TIR, wyciąganie z rowu, dowóz paliwa. Tel. 789 225 792.",
    heading: "Pomoc drogowa Pyrzyce, Lipiany i węzeł S3 — 24/7",
    intro:
      "Obsługujemy Pyrzyce, Lipiany, węzeł drogi ekspresowej S3 Pyrzyce oraz dawną trasę DK3 (DW119) na odcinku Renice – Lipiany – Pyrzyce – Gardno. Zapewniamy całodobową lawetę, mobilną wulkanizację, serwis TIR oraz szybki dowóz paliwa na S3.",
    localContext: [
      "Odcinek drogi ekspresowej S3 między węzłem Myślibórz (Renice) a węzłem Pyrzyce i dalej w stronę węzła Gryfino / Szczecin Klucz to jeden z najbardziej ruchliwych fragmentów trasy nad Bałtyk. Równolegle biegnie trasa DW119 (stara DK3) przez Lipiany i Mielęcin, z której korzystają lokalni kierowcy i pojazdy omijające korki na S3.",
      "Nasz zespół dojeżdża na węzeł S3 Pyrzyce, do Lipian i okolicznych miejscowości w 35–45 minut, oferując lawetę dla osobówek, kamperów i busów, mobilny serwis ogumienia (osobowe i TIR) oraz bezgotówkowe holowanie powypadkowe z OC sprawcy.",
    ],
    bullets: [
      "Całodobowa obsługa węzła S3 Pyrzyce, odcinka S3 Myślibórz – Szczecin i DW119",
      "Holowanie osobówek, SUV-ów, kamperów, busów dostawczych i przyczep",
      "Mobilna wulkanizacja 24/7 na S3 oraz w Pyrzycach i Lipianach",
      "Serwis mobilny TIR, rozruch 24V i awaryjny dowóz paliwa",
      "Wyciąganie z rowu na drogach powiatowych wokół Lipian i Pyrzyc",
      "Bezgotówkowe holowanie po kolizji z polisy OC sprawcy",
    ],
    distance: "38 km do Lipian / 48 km do Pyrzyc (30–45 min przez Myślibórz i S3)",
    routes: "S3 (węzeł Myślibórz – węzeł Pyrzyce – Gryfino), DW119 (Renice – Lipiany – Mielęcin – Pyrzyce), DW122 (Banie – Pyrzyce – Dolice)",
    junctions: ["Węzeł S3 Pyrzyce (DW122)", "MOP Sitno / okolice Lipian (S3)", "DW119 Lipiany – Mielęcin", "Pyrzyce obwodnica DW119 / DW122"],
    nearbyVillages: ["Lipiany", "Mielęcin", "Nowielin", "Kozielice", "Banie", "Przelewice", "Żabów", "Bielice", "Krzemlin"],
    scenarios: [
      {
        title: "Awaria kampera lub auta wakacyjnego na S3 pod Pyrzycami",
        desc: "Szybko zabieramy pojazd z pasa awaryjnego S3, bezpiecznie przewozimy pasażerów i załatwiamy naprawę lub transport do domu.",
      },
      {
        title: "Przebita opona na starej trójce (DW119) w Lipianach",
        desc: "Mobilna wulkanizacja dociera na miejsce i naprawia oponę lub zakłada zapas bez wzywania lawety.",
      },
      {
        title: "Kolizja na węźle S3 Pyrzyce — holowanie z OC sprawcy",
        desc: "Natychmiastowe zabezpieczenie i bezgotówkowy transport uszkodzonego pojazdu rozliczany z ubezpieczycielem sprawcy.",
      },
    ],
    faqs: [
      {
        q: "Czy obsługujecie awarie na węźle S3 Pyrzyce i w Lipianach?",
        a: "Tak — jeździmy 24/7 na cały odcinek S3 Myślibórz – Pyrzyce – Gryfino oraz na DW119 i DW122 w Lipianach i Pyrzycach.",
      },
      {
        q: "Ile kosztuje laweta z Pyrzyc lub Lipian?",
        a: "Stawkę za km i załadunek podajemy uczciwie przed wyjazdem pod numerem 789 225 792. Przy kolizji nie z Twojej winy holowanie finansuje OC sprawcy.",
      },
      {
        q: "Czy naprawiacie przebite opony na miejscu w Pyrzycach i na S3?",
        a: "Tak — oferujemy mobilną wulkanizację dla aut osobowych, kamperów, busów oraz ciężarówek TIR 24 godziny na dobę.",
      },
      {
        q: "Czy możecie odholować zepsute auto z S3 pod Pyrzycami aż do Szczecina lub Gorzowa?",
        a: "Tak — transportujemy pojazdy zarówno do naszego warsztatu w Cychrach, jak i do Szczecina, Gorzowa Wlkp. lub w dowolne miejsce w kraju.",
      },
    ],
    geo: { lat: 53.1449, lng: 14.8926 },
    relatedSlugs: [
      "pomoc-drogowa-autostrada-s3",
      "pomoc-drogowa-mysliborz",
      "pomoc-drogowa-barlinek",
      "pomoc-drogowa-chojna",
    ],
    category: "miasto",
  },
];

export function areaBySlug(slug: string): LocalArea {
  const found = LOCAL_AREAS.find((a) => a.slug === slug);
  if (!found) throw new Error(`Unknown area: ${slug}`);
  return found;
}

export function areaHead(slug: string) {
  const a = areaBySlug(slug);
  const path = `/${a.slug}`;
  const url = `${SITE}${path}`;

  const alternates =
    slug === "pomoc-drogowa-niemcy-a12-a10"
      ? [
          { hrefLang: "pl-PL", href: url },
          {
            hrefLang: "de-DE",
            href: `${SITE}/de/pannenhilfe-kuestrin-frankfurt-oder-a12-s3`,
          },
          { hrefLang: "x-default", href: url },
        ]
      : undefined;

  return buildPageHead({
    path,
    title: a.title,
    description: a.description,
    geoRegion: a.geoRegion,
    geoPlacename: a.city,
    geoPosition: `${a.geo.lat};${a.geo.lng}`,
    alternates,
    graph: [
      businessEntityNode(),
      founderNode(),
      websiteNode(),
      webPageNode({
        path,
        name: a.title,
        description: a.description,
      }),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `Pomoc drogowa ${a.city} 24/7`,
        serviceType:
          "Pomoc drogowa 24/7, holowanie lawetą, mobilna wulkanizacja, wyciąganie z rowu, serwis mobilny TIR",
        description: a.intro,
        provider: { "@id": `${SITE}/#business` },
        areaServed: [
          { "@type": "Place", name: a.city },
          ...a.nearbyVillages.slice(0, 6).map((v) => ({ "@type": "Place", name: v })),
        ],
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
      },
      breadcrumbNode([
        { name: "Strona główna", path: "/" },
        { name: "Obszar działania", path: "/obszar-dzialania" },
        { name: `Pomoc drogowa ${a.city}`, path },
      ]),
      faqNode(a.faqs, path),
    ],
  });
}
