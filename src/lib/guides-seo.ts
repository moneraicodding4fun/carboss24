import {
  BRAND_NAME,
  FOUNDER_NAME,
  OG_IMAGE,
  SITE,
  SITE_UPDATED_AT,
  type FaqItem,
} from "./site-data";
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

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface DriverGuide {
  slug: string;
  category: "Autostrady i S3" | "Cennik i OC" | "Opony i Wulkanizacja" | "Awarie w trasie" | "Niemcy i Granica";
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  readTimeMin: number;
  quickAnswer: string;
  sections: GuideSection[];
  steps?: HowToStep[];
  faqs: FaqItem[];
  relatedServiceSlugs: string[];
  relatedLocalSlugs: string[];
}

export const DRIVER_GUIDES: DriverGuide[] = [
  {
    slug: "awaria-na-drodze-ekspresowej-s3-co-zrobic",
    category: "Autostrady i S3",
    title: "Awaria na drodze ekspresowej S3 (Gorzów – Myślibórz – Szczecin) — co zrobić krok po kroku?",
    seoTitle: "Awaria na S3 — co zrobić, słupki km, MOP-y i laweta 24/7 | CarBoss",
    description:
      "Stanęło Ci auto na S3 między Gorzowem, Myśliborzem a Szczecinem? Instrukcja bezpieczeństwa krok po kroku, jak odczytać słupek hektometrowy i szybko wezwać pomoc.",
    excerpt:
      "Dokładna instrukcja postępowania przy awarii na drodze ekspresowej S3: ustawienie trójkąta, odczyt kilometrażu, najbliższe MOP-y i szybkie wezwanie lawety lub mobilnej wulkanizacji.",
    publishedAt: "2026-11-10",
    updatedAt: SITE_UPDATED_AT,
    readTimeMin: 5,
    quickAnswer:
      "Przy awarii na drodze ekspresowej S3 zjedź jak najbliżej prawej krawędzi pasa awaryjnego, włącz światła awaryjne, załóż kamizelkę odblaskową, ustaw trójkąt ok. 100 m za autem i przejdź z pasażerami za barierę energochłonną. Następnie odczytaj kilometr ze słupka przy drodze (lub wyślij pinezkę GPS) i zadzwoń po pomoc drogową 789 225 792.",
    sections: [
      {
        heading: "1. Pierwsze 60 sekund na pasie awaryjnym S3",
        paragraphs: [
          "Droga ekspresowa S3 na odcinku Gorzów Wielkopolski – Myślibórz – Pyrzyce – Szczecin ma duży udział ciężarówek TIR poruszających się ze stałą prędkością 90 km/h oraz osobówek jadących 120 km/h. Zatrzymany na pasie awaryjnym samochód jest statystycznie narażony na wtórne najechanie już w pierwszych minutach postoju.",
          "Natychmiast włącz światła awaryjne, skręć przednie koła w prawo (w stronę pobocza — w razie uderzenia auto nie wpadnie na lewy pas), załóż kamizelkę odblaskową jeszcze wewnątrz kabiny i wysiądź od strony pobocza. Wszyscy pasażerowie — łącznie z dziećmi i zwierzętami — muszą stanąć za barierą ochronną, przed samochodem w kierunku jazdy.",
        ],
        bullets: [
          "Trójkąt ostrzegawczy na S3 i autostradzie ustawiamy dokładnie 100 m za pojazdem (ok. 120–130 kroków).",
          "Nigdy nie stój z tyłu samochodu ani przy otwartym bagażniku od strony jezdni.",
          "Jeśli koło przebite jest po lewej stronie (od ruchu), NIE próbuj go wymieniać samodzielnie na pasie awaryjnym.",
        ],
      },
      {
        heading: "2. Jak precyzyjnie podać lokalizację dyspozytorowi lawety?",
        paragraphs: [
          "Najczęstszym powodem opóźnienia pomocy drogowej na drogach ekspresowych jest podanie złego kierunku jazdy — laweta musi wtedy nadrobić nawet 20–30 km do kolejnego węzła, aby zawrócić. Na S3 co 100 metrów stoją biało-czerwone słupki hektometrowe: górna liczba oznacza kilometr trasy, dolna setki metrów.",
          "Jeszcze prostszą metodą jest kliknięcie przycisku „WhatsApp + Pinezka GPS” na naszej stronie. Nasz dyspozytor natychmiast widzi dokładną nitkę drogi (kierunek Szczecin czy Gorzów/Zielona Góra) i wjeżdża najbliższym węzłem (Gorzów Zachód, Gorzów Północ, Myślibórz/Renice lub Pyrzyce).",
        ],
      },
      {
        heading: "3. MOP-y i węzły na S3 między Gorzowem a Szczecinem",
        paragraphs: [
          "Jeśli samochód ma jeszcze lekki napęd (np. tryb awaryjny silnika, słabnące ładowanie lub lekko bijąca opona), bezpieczniej jest dotoczyć się na najbliższy MOP lub zjazd niż stawać na wąskim pasie awaryjnym. Na naszym odcinku kluczowe punkty to węzły Gorzów Południe, Gorzów Zachód, Gorzów Północ, MOP Marwice, MOP Racław, węzeł Myślibórz (Renice), MOP Sitno oraz węzeł Pyrzyce.",
        ],
      },
    ],
    steps: [
      { name: "Zjedź na pas awaryjny i włącz awaryjne", text: "Zatrzymaj pojazd maksymalnie po prawej stronie i skręć koła w stronę pobocza." },
      { name: "Załóż kamizelkę i ewakuuj pasażerów", text: "Wszyscy wysiadają od strony pobocza i przechodzą za barierę energochłonną." },
      { name: "Ustaw trójkąt 100 m za autem", text: "Idź poza barierą ochronną, ustaw trójkąt ok. 100 m za pojazdem." },
      { name: "Podaj kilometr S3 lub wyślij pinezkę GPS", text: "Zadzwoń 789 225 792 lub wyślij GPS na WhatsApp, podając kierunek (Szczecin / Gorzów)." },
    ],
    faqs: [
      {
        q: "Czy na drodze ekspresowej S3 można holować samochód na lince?",
        a: "Nie! Zgodnie z prawem o ruchu drogowym na drodze ekspresowej i autostradzie obowiązuje kategoryczny zakaz holowania na lince przez inne auto osobowe — uszkodzony pojazd może usunąć wyłącznie specjalistyczna laweta pomocy drogowej.",
      },
      {
        q: "Jak szybko CarBoss dojeżdża na S3 w okolicy Myśliborza i Gorzowa?",
        a: "Z bazy w Cychrach dojeżdżamy na węzły S3 Myślibórz i Gorzów Zachód zwykle w 20–30 minut przez całą dobę.",
      },
    ],
    relatedServiceSlugs: ["holowanie-laweta", "mobilna-wulkanizacja", "serwis-mobilny-tir"],
    relatedLocalSlugs: ["pomoc-drogowa-autostrada-s3", "pomoc-drogowa-mysliborz", "pomoc-drogowa-gorzow-wielkopolski"],
  },
  {
    slug: "awaria-na-autostradzie-a2-swiecko-rzepin-co-zrobic",
    category: "Autostrady i S3",
    title: "Awaria na autostradzie A2 (Świecko – Rzepin – Torzym) — procedury i pomoc 24/7",
    seoTitle: "Awaria na Autostradzie A2 (Świecko, Rzepin, Torzym) — Poradnik | CarBoss",
    description:
      "Co zrobić, gdy auto zepsuje się na autostradzie A2 między Świeckiem, Rzepinem a Jordanowem? Zasady bezpieczeństwa, zakaz holowania na lince, MOP-y i szybka laweta.",
    excerpt:
      "Praktyczny przewodnik dla kierowców jadących A2 do lub z Niemiec: bezpieczeństwo na pasie awaryjnym, MOP-y Sosna, Gnilec i Koryta oraz jak szybko wezwać polską lawetę.",
    publishedAt: "2026-11-12",
    updatedAt: SITE_UPDATED_AT,
    readTimeMin: 5,
    quickAnswer:
      "Na autostradzie A2 bezwzględnie zabronione jest holowanie auta przez innego kierowcę (wyłącznie wyspecjalizowana pomoc drogowa). Zabezpiecz pojazd (awaryjne, kamizelka, trójkąt 100 m za autem), zejdź za barierę, sprawdź słupek km (odcinek 0–70 Świecko – Rzepin – Torzym – Jordanowo) i wezwij lawetę lub mobilną wulkanizację: 789 225 792.",
    sections: [
      {
        heading: "1. Dlaczego odcinek A2 Świecko – Jordanowo jest szczególny?",
        paragraphs: [
          "Zachodni odcinek autostrady A2 (od granicy ze Świeckiem km 0 przez Rzepin i Torzym do skrzyżowania z S3 w Jordanowie) jest płatny dopiero za bramkami dalej na wschód (lub objęty systemem opłat), a natężenie ruchu międzynarodowego między Berlinem a Poznaniem należy do najwyższych w Polsce.",
          "Na tym odcinku działają MOP Sosna, MOP Gnilec, MOP Koryta i MOP Walewice. Jeśli tylko czujesz spadek mocy lub utratę ciśnienia w kole, spróbuj bezpiecznie zjechać na najbliższy MOP lub węzeł (Świecko, Rzepin, Torzym, Jordanowo) — tam naprawa mobilna lub załadunek są znacznie bezpieczniejsze.",
        ],
      },
      {
        heading: "2. Laweta czy mobilna wulkanizacja na A2?",
        paragraphs: [
          "Jeśli problemem jest wyłącznie przebita opona (osobówka, bus lub naczepa TIR), wezwanie mobilnej wulkanizacji oszczędza czas i koszt transportu całego pojazdu. Przy awarii silnika, skrzyni biegów, rozrządu, przegrzaniu w korku granicznym lub kolizji konieczna jest platforma lawety.",
        ],
        bullets: [
          "Na A2 obowiązuje zakaz holowania na lince — mandat i ogromne zagrożenie bezpieczeństwa.",
          "Obsługujemy płatność w PLN, EUR, kartą, BLIK-iem oraz bezgotówkowo z OC sprawcy.",
          "Dla przewoźników wystawiamy pełną fakturę VAT od ręki.",
        ],
      },
    ],
    steps: [
      { name: "Zjedź na pas awaryjny lub MOP", text: "Zatrzymaj auto przy prawej krawędzi, włącz światła awaryjne i przejdź z pasażerami za barierę." },
      { name: "Wystaw trójkąt 100 metrów za pojazdem", text: "Pamiętaj o założeniu kamizelki odblaskowej przed wyjściem z auta." },
      { name: "Wyślij GPS lub odczytaj słupek km A2", text: "Podaj km A2 i kierunek jazdy (Świecko/Berlin lub Poznań/Warszawa) pod 789 225 792." },
    ],
    faqs: [
      {
        q: "Czy muszę korzystać wyłącznie z lawety wskazywanej przez obsługę autostrady A2?",
        a: "Nie — na odcinku przygranicznym Świecko – Rzepin – Torzym możesz wezwać własną sprawdzoną pomoc drogową z konkurencyjną ceną ustaloną z góry.",
      },
      {
        q: "Czy obsługujecie awarie tuż za granicą na niemieckiej A12?",
        a: "Tak — kontynuujemy obsługę od razu po stronie niemieckiej (Frankfurt nad Odrą, A12, A10 Berliner Ring).",
      },
    ],
    relatedServiceSlugs: ["holowanie-laweta", "mobilna-wulkanizacja", "serwis-mobilny-tir"],
    relatedLocalSlugs: ["pomoc-drogowa-autostrada-a2", "pomoc-drogowa-slubice-swiecko", "pomoc-drogowa-rzepin-osno-lubuskie"],
  },
  {
    slug: "ile-kosztuje-laweta-i-holowanie-cennik-2026",
    category: "Cennik i OC",
    title: "Ile kosztuje laweta i holowanie w 2026 roku? Pełny cennik i od czego zależy cena",
    seoTitle: "Ile kosztuje laweta w 2026? Cennik holowania za km i OC sprawcy",
    description:
      "Sprawdź realne ceny lawety i holowania w 2026 roku: ryczałt lokalny, stawka za km dla osobówki i busa, dopłaty nocne, wyciąganie z rowu oraz kiedy płaci OC sprawcy.",
    excerpt:
      "Transparentny przewodnik po cenach pomocy drogowej w 2026 roku: ile kosztuje załadunek, kilometr holowania osobówki i busa, transport z Niemiec oraz jak uniknąć ukrytych opłat.",
    publishedAt: "2026-11-15",
    updatedAt: SITE_UPDATED_AT,
    readTimeMin: 6,
    quickAnswer:
      "W 2026 roku lokalne holowanie samochodu osobowego kosztuje zazwyczaj 200–300 zł ryczałtu, a na dłuższych trasach 3,00–4,50 zł/km (+ opłata za załadunek). Holowanie busa to 4,00–5,50 zł/km, wyciąganie z rowu od 250 zł, a po kolizji nie z Twojej winy koszt wynosi 0 zł (pokrywa OC sprawcy).",
    sections: [
      {
        heading: "1. Z czego składa się cena lawety?",
        paragraphs: [
          "Uczciwa wycena pomocy drogowej składa się zawsze z trzech jasnych elementów: dojazdu lawety z bazy na miejsce awarii, operacji załadunku (lub wyciągania, jeśli auto ma zablokowane koła albo stoi w rowie) oraz dystansu przewozu pojazdu do miejsca docelowego.",
          "W rejonie naszej bazy (Cychry, Dębno, Boleszkowice) stosujemy prosty ryczałt od 200 zł, a na trasach wyjazdowych (Gorzów Wlkp., Kostrzyn, Myślibórz, S3, A2, Niemcy) uczciwą stawkę kilometrową od 3,00 zł/km dla auta osobowego oraz od 4,00 zł/km dla busa dostawczego.",
        ],
        bullets: [
          "Auto osobowe (ryczałt lokalny do 15 km): od 200–250 zł",
          "Auto osobowe / SUV (trasa): od 3,00 zł/km",
          "Bus / dostawczak (Sprinter, Transit, Master): od 300 zł lub od 4,00 zł/km",
          "Wyciąganie z rowu / trudny załadunek (urwane koło, automat na P): od 250 zł",
          "Holowanie z Niemiec (Küstrin, Frankfurt n. Odrą, A12): od 450 zł",
          "Holowanie powypadkowe z OC sprawcy: 0 zł dla poszkodowanego",
        ],
      },
      {
        heading: "2. Jak uniknąć naciągaczy na autostradzie?",
        paragraphs: [
          "Nigdy nie zgadzaj się na załadunek auta bez usłyszenia konkretnej ceny przed przyjazdem lawety. Unikaj pośredników z ogólnopolskich infolinii reklamujących się bez adresu bazy — doliczają oni prowizję 30–50% i zlecają przejazd lokalnym podwykonawcom. Dzwoniąc bezpośrednio do CarBoss (ul. Słoneczna 3A, Cychry), rozmawiasz z właścicielem floty i od razu znasz pełny koszt.",
        ],
      },
    ],
    faqs: [
      {
        q: "Czy w nocy i w święta ceny lawety są wyższe?",
        a: "W godzinach nocnych (22:00–06:00), w niedziele i dni świąteczne stawka może być wyższa o 20–30%, jednak dokładną kwotę końcową zawsze podajemy przez telefon przed wyruszeniem lawety.",
      },
      {
        q: "Czy cena kilometra liczy się w jedną czy w obie strony?",
        a: "W przejrzystej wycenie podajemy łączną kwotę całkowitą za całą usługę (dojazd + załadunek + przewóz), dzięki czemu nie musisz mnożyć żadnych ukrytych współczynników.",
      },
    ],
    relatedServiceSlugs: ["holowanie-laweta", "holowanie-z-oc-sprawcy", "wyciaganie-z-rowu"],
    relatedLocalSlugs: ["pomoc-drogowa-cychry", "pomoc-drogowa-debno", "pomoc-drogowa-gorzow-wielkopolski"],
  },
  {
    slug: "holowanie-z-oc-sprawcy-krok-po-kroku",
    category: "Cennik i OC",
    title: "Holowanie z OC sprawcy krok po kroku — jak załatwić darmową lawetę po kolizji?",
    seoTitle: "Holowanie z OC sprawcy krok po kroku — prawa poszkodowanego 2026",
    description:
      "Miałeś stłuczkę nie ze swojej winy? Sprawdź, jak zamówić bezgotówkowe holowanie z OC sprawcy, jakie dokumenty zebrać na miejscu i dlaczego możesz wybrać własną lawetę.",
    excerpt:
      "Wszystko o Twoich prawach po kolizji: wybór własnej pomocy drogowej, wzór oświadczenia sprawcy, weryfikacja polisy w UFG i rozliczenie bezgotówkowe.",
    publishedAt: "2026-11-18",
    updatedAt: SITE_UPDATED_AT,
    readTimeMin: 5,
    quickAnswer:
      "Po kolizji z winy innego kierowcy przysługuje Ci bezgotówkowe holowanie z polisy OC sprawcy — bez konieczności korzystania z lawety wysłanej przez jego ubezpieczyciela. Zbierz oświadczenie sprawcy (lub notatkę policji), sprawdź ważność OC w UFG i wezwij CarBoss (789 225 792).",
    sections: [
      {
        heading: "1. Najważniejsze prawo poszkodowanego: sam wybierasz lawetę",
        paragraphs: [
          "Wielu kierowców po stłuczce dzwoni na infolinię ubezpieczyciela sprawcy i słyszy, że musi czekać 3 godziny na „partnerską” lawetę. To mit — orzecznictwo i wytyczne KNF jasno potwierdzają, że poszkodowany ma prawo skorzystać z dowolnej pomocy drogowej oferującej stawki rynkowe, a ubezpieczyciel ma obowiązek ten koszt pokryć.",
        ],
      },
      {
        heading: "2. Co musi znaleźć się w oświadczeniu sprawcy kolizji?",
        paragraphs: [
          "Aby bezgotówkowe rozliczenie holowania i późniejszej naprawy przebiegło gładko, upewnij się, że oświadczenie zawiera komplet danych. Jeśli sprawca jest agresywny, nie przyznaje się do winy, nie ma dokumentów lub ktoś odniósł obrażenia — bezwzględnie wezwij Policję (112).",
        ],
        bullets: [
          "Imię, nazwisko, PESEL, adres i numer prawa jazdy sprawcy oraz poszkodowanego.",
          "Numery rejestracyjne, marki i modele obu pojazdów.",
          "Nazwa towarzystwa ubezpieczeniowego sprawcy i numer jego polisy OC (zweryfikuj od razu na stronie UFG.pl).",
          "Dokładna data, godzina, miejsce zdarzenia, opis uszkodzeń oraz jednoznaczne zdanie: „Oświadczam, że jestem sprawcą kolizji”.",
          "Czytelne podpisy obu stron oraz zdjęcia uszkodzeń i ustawienia aut z telefonu.",
        ],
      },
    ],
    steps: [
      { name: "Zabezpiecz miejsce i oceń stan uczestników", text: "Włącz awaryjne, wystaw trójkąt, upewnij się czy nikt nie potrzebuje karetki (112)." },
      { name: "Zweryfikuj polisę OC sprawcy w UFG", text: "Sprawdź ważność OC po numerze rejestracyjnym na ufg.pl i spisz oświadczenie." },
      { name: "Zadzwoń po bezgotówkową lawetę", text: "Zadzwoń pod 789 225 792 — podpisujemy cesję/upoważnienie i holujemy za 0 zł." },
    ],
    faqs: [
      {
        q: "Czy zapłacę cokolwiek za holowanie z OC sprawcy?",
        a: "Nie — przy jednoznacznej winie sprawcy i ważnej polisie OC rozliczamy usługę w 100% bezgotówkowo bezpośrednio z towarzystwem ubezpieczeniowym.",
      },
      {
        q: "Co jeśli sprawca nie miał ważnego OC?",
        a: "Wtedy szkodę i holowanie pokrywa Ubezpieczeniowy Fundusz Gwarancyjny (UFG) — w takiej sytuacji koniecznie wezwij na miejsce Policję, aby sporządziła notatkę urzędową.",
      },
    ],
    relatedServiceSlugs: ["holowanie-z-oc-sprawcy", "holowanie-laweta", "warsztat-mechaniczny-cychry"],
    relatedLocalSlugs: ["pomoc-drogowa-gorzow-wielkopolski", "pomoc-drogowa-debno", "pomoc-drogowa-autostrada-s3"],
  },
  {
    slug: "przebita-opona-w-trasie-mobilna-wulkanizacja-czy-laweta",
    category: "Opony i Wulkanizacja",
    title: "Przebita opona w trasie lub na S3 — mobilna wulkanizacja czy laweta?",
    seoTitle: "Przebita opona w trasie — mobilna wulkanizacja czy laweta? | CarBoss",
    description:
      "Kiedy przebitą oponę da się naprawić na miejscu w ramach mobilnej wulkanizacji, a kiedy potrzebna jest laweta? Porównanie kosztów, czasu i bezpieczeństwa.",
    excerpt:
      "Dowiedz się, jak ocenić uszkodzenie opony (bieżnik vs bok), kiedy pianka naprawcza szkodzi bardziej niż pomaga oraz ile oszczędzisz wybierając mobilną wulkanizację.",
    publishedAt: "2026-11-20",
    updatedAt: SITE_UPDATED_AT,
    readTimeMin: 4,
    quickAnswer:
      "Przebicie na czole bieżnika (np. gwóźdź, wkręt) naprawimy od ręki przez mobilną wulkanizację w 20–30 minut (od 150 zł — znacznie taniej niż laweta). Laweta jest potrzebna dopiero wtedy, gdy rozerwana jest ściana boczna opony, pękła felga i nie masz koła zapasowego ani dostępnego zamiennika.",
    sections: [
      {
        heading: "1. Kiedy wystarczy mobilna wulkanizacja?",
        paragraphs: [
          "W ponad 70% przypadków nagłej utraty powietrza winowajcą jest gwóźdź, śruba lub uszkodzony zawór. Jeśli zatrzymałeś się szybko i nie przejechałeś kilometra na całkowicie „flaku” (co miele boki opony od środka), nasz mobilny serwis opon załata przebicie na miejscu lub sprawnie założy Twoje koło zapasowe.",
        ],
        bullets: [
          "Przebicie w strefie bieżnika — szybka naprawa wulkanizacyjna na miejscu.",
          "Zapieczone śruby lub brak klucza do koła zapasowego — odkręcamy udarowo i zmieniamy koło.",
          "Wystrzał opony w ciężarówce TIR / naczepie — wymiana koła bezpośrednio na MOP lub parkingu.",
        ],
      },
      {
        heading: "2. Dlaczego uważać na zestaw naprawczy z pianką (uszczelniaczem)?",
        paragraphs: [
          "Fabryczny płyn uszczelniający bywa ratunkiem przy małej dziurce w mieście, ale często zakleja czujnik ciśnienia TPMS (koszt 200–400 zł) i uniemożliwia późniejsze profesjonalne załatanie opony w warsztacie. Jeśli możesz poczekać 20 minut na mobilną wulkanizację — opona i czujnik TPMS zostaną uratowane.",
        ],
      },
    ],
    faqs: [
      {
        q: "Czy mobilna wulkanizacja jest tańsza od lawety?",
        a: "Tak — w większości przypadków zapłacisz mniej niż za holowanie + wizytę w warsztacie, a dodatkowo wracasz na trasę nawet 2 godziny szybciej.",
      },
      {
        q: "Co zrobić, gdy rozerwało oponę na S3 i nie mam zapasu?",
        a: "Zadzwoń pod 789 225 792 i podaj rozmiar z boku opony (np. 205/55 R16). Sprawdzimy, czy możemy przywieźć pasującą oponę, albo od razu zabierzemy auto lawetą do naszego warsztatu w Cychrach.",
      },
    ],
    relatedServiceSlugs: ["mobilna-wulkanizacja", "holowanie-laweta", "warsztat-mechaniczny-cychry"],
    relatedLocalSlugs: ["pomoc-drogowa-autostrada-s3", "pomoc-drogowa-cychry", "pomoc-drogowa-gorzow-wielkopolski"],
  },
  {
    slug: "rozladowany-akumulator-odpalanie-z-kabli-bezpiecznie",
    category: "Awarie w trasie",
    title: "Rozładowany akumulator — jak bezpiecznie odpalić auto z kabli (kolejność klem)?",
    seoTitle: "Rozładowany akumulator — bezpieczna kolejność klem przy odpalaniu z kabli",
    description:
      "Sprawdź prawidłową kolejność podłączania kabli rozruchowych (+ i masa), czego unikać w autach ze Start-Stop oraz kiedy lepiej wezwać booster 12V/24V.",
    excerpt:
      "Krok po kroku: jak podpiąć kable rozruchowe bez spalenia sterownika ECU, jak rozpoznać padnięty alternator i kiedy wezwać awaryjne odpalanie 24/7.",
    publishedAt: "2026-11-22",
    updatedAt: SITE_UPDATED_AT,
    readTimeMin: 4,
    quickAnswer:
      "Kolejność podpinania kabli: 1) Czerwony (+) na rozładowany akumulator, 2) Czerwony (+) na sprawny akumulator, 3) Czarny (−) na sprawny akumulator, 4) Czarny (−) na niemalowany element metalowy silnika (masę) w aucie biorcy — NIE na ujemną klemę! Odpinamy w dokładnie odwrotnej kolejności.",
    sections: [
      {
        heading: "1. Prawidłowa kolejność podłączania kabli rozruchowych",
        paragraphs: [
          "Odwrotne podpięcie klem lub iskrzenie bezpośrednio przy klemie minusowej rozładowanego akumulatora może doprowadzić do uszkodzenia alternatora, sterownika ECU albo zapalenia gazów wodorowych. Zawsze stosuj poniższą sekwencję przy wyłączonym zapłonie w obu autach i wyłączonych odbiornikach (światła, nawiew, radio).",
        ],
        bullets: [
          "Krok 1: Czerwony kabel (+) podpinasz do klemy (+) rozładowanego auta.",
          "Krok 2: Drugi koniec czerwonego (+) podpinasz do klemy (+) dawcy.",
          "Krok 3: Czarny kabel (−) podpinasz do klemy (−) dawcy.",
          "Krok 4: Drugi koniec czarnego (−) podpinasz do metalowej masy (blok silnika / uchwyt transportowy) z dala od akumulatora biorcy.",
        ],
      },
      {
        heading: "2. Kiedy NIE odpalać tanimi kablami z supermarketu?",
        paragraphs: [
          "Cienkie marketowe kable nagrzewają się i nie przenoszą prądu rozruchowego potrzebnego dla diesla 2.0–3.0 TDI albo dużego busa. Ponadto w samochodach z systemem Start-Stop (akumulatory AGM/EFB) lub hybrydach nagły skok napięcia potrafi zablokować moduły komfortu. W takiej sytuacji bezpieczniejszy jest profesjonalny booster z ochroną przeciwprzepięciową.",
        ],
      },
    ],
    steps: [
      { name: "Podepnij czerwony (+) do biorcy, potem dawcy", text: "Upewnij się, że zapłony w obu autach są wyłączone." },
      { name: "Podepnij czarny (−) do dawcy, potem na masę biorcy", text: "Zaciśnij czarny krokodylek na metalowej części silnika biorcy." },
      { name: "Uruchom dawcę, odczekaj 2–3 min, odpal biorcę", text: "Po udanym rozruchu odepnij kable w dokładnie odwrotnej kolejności." },
    ],
    faqs: [
      {
        q: "Ile kosztuje przyjazd pomocy drogowej na samo odpalenie auta z boostera?",
        a: "Awaryjne odpalanie 12V z pomiarem ładowania alternatora kosztuje od 120 zł z dojazdem (24V dla TIR od 200 zł). Zadzwoń 789 225 792.",
      },
      {
        q: "Auto odpaliło z kabli, ale po 5 minutach zgasło — co się stało?",
        a: "To klasyczny objaw awarii alternatora (brak ładowania) lub całkowitego zwarcia cel w akumulatorze. Nie ryzykuj dalszej jazdy bez wspomagania — zabierzemy auto na warsztat w Cychrach.",
      },
    ],
    relatedServiceSlugs: ["awaryjne-odpalanie-dowoz-paliwa", "warsztat-mechaniczny-cychry", "holowanie-laweta"],
    relatedLocalSlugs: ["pomoc-drogowa-cychry", "pomoc-drogowa-debno", "pomoc-drogowa-witnica"],
  },
  {
    slug: "zle-zatankowane-paliwo-benzyna-do-diesla-co-zrobic",
    category: "Awarie w trasie",
    title: "Zatankowałeś benzynę do diesla (lub diesel do benzyny)? Czego absolutnie NIE robić!",
    seoTitle: "Benzyna w dieslu — co zrobić po złym zatankowaniu paliwa? | CarBoss",
    description:
      "Pomyłka na stacji paliw? Sprawdź, dlaczego NIE wolno przekręcać kluczyka w stacyjce, jak uratować wtryski Common Rail i jak szybko rozwiązać problem.",
    excerpt:
      "Jedna sekunda nieuwagi na stacji może kosztować 8 000–15 000 zł za wtryski i pompę wysokiego ciśnienia — albo zaledwie kilkaset złotych, jeśli zareagujesz prawidłowo.",
    publishedAt: "2026-11-25",
    updatedAt: SITE_UPDATED_AT,
    readTimeMin: 4,
    quickAnswer:
      "Jeśli zatankowałeś benzynę do diesla — ABSOLUTNIE NIE uruchamiaj silnika i NIE przekręcaj kluczyka na zapłon (uruchamia się wtedy elektryczna pompa wstępna w baku!). Zepchnij auto na miejsce parkingowe na stacji i wezwij lawetę (789 225 792) do wypompowania zbiornika i przepłukania układu.",
    sections: [
      {
        heading: "1. Dlaczego benzyna niszczy nowoczesnego diesla w kilka sekund?",
        paragraphs: [
          "Olej napędowy ma właściwości smarne — smaruje pompę wysokiego ciśnienia (CR) i precyzyjne wtryskiwacze. Benzyna jest suchym rozpuszczalnikiem: natychmiast zmywa film olejowy, powodując zatarcie pompy i opiłkowanie całego układu paliwowego. Naprawa zatartego układu Common Rail kosztuje od 6 000 do nawet 20 000 zł.",
          "Jeżeli zorientowałeś się jeszcze przy dystrybutorze i nie przekręciłeś zapłonu, całe błędne paliwo znajduje się wyłącznie w zbiorniku. Wtedy wystarczy odholować auto do warsztatu, odessać paliwo, wymienić filtr paliwa i zalać świeży diesel — bez żadnych strat w silniku.",
        ],
      },
      {
        heading: "2. A jeśli już ruszyłeś ze stacji i auto zgasło?",
        paragraphs: [
          "Natychmiast zjedź na pobocze, zgaś silnik i NIE próbuj go ponownie kręcić rozrusznikiem. Każda dodatkowa próba odpalenia przepycha więcej benzyny przez wtryski. Wezwij lawetę do naszego warsztatu w Cychrach — sprawdzimy zawartość opiłków w filtrze, wypłuczemy układ i zminimalizujemy koszty naprawy.",
        ],
      },
    ],
    steps: [
      { name: "Nie przekręcaj kluczyka ani przycisku Start", text: "Nawet włączenie zapłonu uruchamia pompę w baku w większości współczesnych aut." },
      { name: "Zepchnij auto spod dystrybutora", text: "Poproś obsługę stacji o pomoc i przestaw auto na parking na luzie." },
      { name: "Wezwij lawetę do wypompowania baku", text: "Zadzwoń 789 225 792 — odholujemy auto i bezpiecznie wyczyścimy układ paliwowy." },
    ],
    faqs: [
      {
        q: "Dolałem tylko 3–4 litry benzyny do prawie pełnego baku diesla — mogę jechać?",
        a: "W nowoczesnych dieslach Common Rail z filtrem DPF nawet kilka litrów benzyny obniża temperaturę zapłonu i smarność paliwa. Bezpieczniej jest opróżnić bak niż ryzykować zatarcie wtryskiwaczy.",
      },
      {
        q: "Czy CarBoss wykonuje wypompowanie źle zatankowanego paliwa?",
        a: "Tak — odbieramy auto lawetą prosto ze stacji (np. przy S3, A2, w Dębnie, Kostrzynie, Gorzowie, Myśliborzu) i opróżniamy oraz płuczemy układ w naszym warsztacie w Cychrach.",
      },
    ],
    relatedServiceSlugs: ["awaryjne-odpalanie-dowoz-paliwa", "warsztat-mechaniczny-cychry", "holowanie-laweta"],
    relatedLocalSlugs: ["pomoc-drogowa-cychry", "pomoc-drogowa-kostrzyn-nad-odra", "pomoc-drogowa-autostrada-a2"],
  },
  {
    slug: "awaria-samochodu-w-niemczech-a12-a10-holowanie-do-polski",
    category: "Niemcy i Granica",
    title: "Awaria samochodu w Niemczech (A12, A10, Frankfurt n. Odrą, Berlin) — ile kosztuje holowanie do Polski?",
    seoTitle: "Awaria auta w Niemczech (A12, A10, Berlin) — Holowanie do Polski | CarBoss",
    description:
      "Zepsuł Ci się samochód na A12, A10 lub B1 w Niemczech? Zobacz, jak uniknąć rachunku na 800 € w niemieckim Abschleppdienst i szybko wezwać polską lawetę z granicy.",
    excerpt:
      "Porównanie kosztów niemieckiego Abschleppdienst z polską lawetą przygraniczną, zasady odbioru z parkingu policyjnego i dokumenty dla ubezpieczyciela.",
    publishedAt: "2026-11-28",
    updatedAt: SITE_UPDATED_AT,
    readTimeMin: 5,
    quickAnswer:
      "Polska laweta z przygranicznej bazy w Cychrach (23 km od granicy w Kostrzynie) holuje auto z okolic Küstrin, Frankfurtu nad Odrą, A12 czy Berlina (A10) zazwyczaj 2–3 razy taniej niż niemiecka pomoc drogowa (od 450 zł z pogranicza). Dzwoniąc pod +48 789 225 792 oszczędzasz też na drogim niemieckim warsztacie.",
    sections: [
      {
        heading: "1. Dlaczego niemiecka pomoc drogowa i warsztat bywają pułapką kosztową?",
        paragraphs: [
          "Gdy auto stanie na autostradzie A12 (Frankfurt nad Odrą – Fürstenwalde – Dreieck Spreeau) lub obwodnicy Berlina A10, niemiecka policja autostradowa często wzywa lokalny Abschleppdienst. Samo ściągnięcie z autostrady na pobliski plac kosztuje 250–450 EUR, do tego dochodzi płatna doba parkingowa (25–45 EUR/dzień) oraz stawki warsztatowe 110–160 EUR za roboczogodzinę.",
          "Zamiast godzić się na naprawę w Niemczech za kilka tysięcy euro, znacznie bardziej opłaca się wezwać naszą lawetę tuż zza granicy (Cychry / Kostrzyn / Świecko) i przewieźć pojazd bezpośrednio do naszego warsztatu w Polsce albo pod Twój dom.",
        ],
      },
      {
        heading: "2. Jak szybko dojeżdżamy za granicę i jakie dokumenty wystawiamy?",
        paragraphs: [
          "Do Küstrin-Kietz i Seelow (B1) dojeżdżamy w 25–35 minut, do Frankfurtu nad Odrą i na A12 w 40–50 minut, a na A10 Berliner Ring i wschodni Berlin w ok. 60–75 minut. Wystawiamy pełną fakturę VAT (PLN lub EUR), z którą możesz ubiegać się o zwrot kosztów z polisy Assistance lub ADAC.",
        ],
      },
    ],
    faqs: [
      {
        q: "Czy odbieracie też samochody z niemieckich parkingów policyjnych po kolizji?",
        a: "Tak — na podstawie podpisanego upoważnienia odbieramy pojazdy z niemieckich placów Abschleppdienst i transportujemy do Polski.",
      },
      {
        q: "Czy muszę mieć gotówkę w euro przy holowaniu z Niemiec?",
        a: "Nie — możesz zapłacić w złotówkach, w euro, kartą płatniczą lub BLIK-iem.",
      },
    ],
    relatedServiceSlugs: ["holowanie-laweta", "serwis-mobilny-tir", "warsztat-mechaniczny-cychry"],
    relatedLocalSlugs: ["pomoc-drogowa-niemcy-a12-a10", "pomoc-drogowa-kostrzyn-nad-odra", "pomoc-drogowa-slubice-swiecko"],
  },
  {
    slug: "auto-w-rowie-wyciaganie-z-rowu-jak-sie-zachowac",
    category: "Awarie w trasie",
    title: "Auto wpadło do rowu lub ugrzęzło w błocie — czego NIE robić przy wyciąganiu?",
    seoTitle: "Auto w rowie — jak bezpiecznie wyciągnąć samochód bez uszkodzeń? | CarBoss",
    description:
      "Zsunąłeś się do rowu na śliskiej drodze lub ugrzęzłeś w błocie? Zobacz, dlaczego szarpanie linką urywa zderzaki i zawieszenie oraz jak działa wyciągarka hydrauliczna.",
    excerpt:
      "Praktyczne zasady postępowania po wpadnięciu do rowu: bezpieczeństwo, kontrola miski olejowej i chłodnicy oraz bezpieczne wyciąganie wyciągarką hydrauliczną.",
    publishedAt: "2026-12-01",
    updatedAt: SITE_UPDATED_AT,
    readTimeMin: 4,
    quickAnswer:
      "Po wpadnięciu do rowu zgaś silnik (szczególnie jeśli auto leży pod dużym kątem — ryzyko braku smarowania!), nie próbuj „wyboksować” się gazem do podłogi i nie pozwól szarpać auta zwykłą linką z innego auta. Wyślij zdjęcie i pinezkę GPS na WhatsApp (789 225 792) — wydobędziemy auto płynną wyciągarką hydrauliczną.",
    sections: [
      {
        heading: "1. Trzy najdroższe błędy kierowców po wpadnięciu do rowu",
        paragraphs: [
          "W stresie łatwo pogłębić szkody z 250 zł za wyciągnięcie do kilku tysięcy złotych za naprawę blacharską i mechaniczną. Najczęstsze błędy to:",
        ],
        bullets: [
          "Mocne gazowanie na wbitym biegu — opony zakopują podwozie jeszcze głębiej, a przy mocnym przechyle silnik może stracić ciśnienie oleju.",
          "Szarpanie z rozpędu zwykłą linką przez życzliwego kierowcę lub traktor — często urywa ucho holownicze, zderzak, pas przedni albo wyrywa chłodnicę.",
          "Odjazd natychmiast po wyciągnięciu bez sprawdzenia podwozia — rozbita miska olejowa lub pęknięty przewód hamulcowy potrafią zniszczyć silnik po 2 kilometrach.",
        ],
      },
      {
        heading: "2. Jak bezpiecznie wyciągamy pojazdy w CarBoss?",
        paragraphs: [
          "Laweta zostaje zakotwiczona na jezdni, a mocna wyciągarka hydrauliczna z precyzyjnym sterowaniem i zbloczami kierunkowymi płynnie i powoli wyprowadza pojazd pod najbezpieczniejszym kątem. Po postawieniu kół na asfalcie zawsze sprawdzamy, czy nic nie cieknie i czy koła stoją prosto.",
        ],
      },
    ],
    faqs: [
      {
        q: "Czy muszę dzwonić na policję, jeśli sam wpadłem do rowu i nikomu nic się nie stało?",
        a: "Jeśli nie uszkodziłeś cudzego mienia (np. znaku drogowego, bariery, płotu) i nikt nie odniósł obrażeń, nie ma obowiązku wzywania policji — wystarczy bezpiecznie zabezpieczyć miejsce i wezwać pomoc drogową.",
      },
    ],
    relatedServiceSlugs: ["wyciaganie-z-rowu", "holowanie-laweta"],
    relatedLocalSlugs: ["pomoc-drogowa-debno", "pomoc-drogowa-barlinek", "pomoc-drogowa-witnica"],
  },
  {
    slug: "kiedy-wymienic-opony-na-zimowe-i-letnie-wulkanizacja",
    category: "Opony i Wulkanizacja",
    title: "Kiedy wymienić opony na zimowe i letnie? Checklista przed wizytą w wulkanizacji",
    seoTitle: "Kiedy zmienić opony na zimowe i letnie? Poradnik wulkanizacji | CarBoss",
    description:
      "Zasada 7°C, minimalna głębokość bieżnika, wyważanie kół i kontrola zaworów TPMS. Praktyczny poradnik naszego serwisu wulkanizacyjnego w Cychrach.",
    excerpt:
      "Kiedy najlepiej zmienić opony bez stania w kolejkach, jak sprawdzić datę produkcji DOT i głębokość bieżnika oraz dlaczego samo przełożenie kół bez wyważania to błąd.",
    publishedAt: "2026-12-03",
    updatedAt: SITE_UPDATED_AT,
    readTimeMin: 4,
    quickAnswer:
      "Opony na zimowe zmieniamy, gdy średnia dobowa temperatura spada poniżej +7°C, a na letnie — gdy stabilnie przekracza +7°C. Bezpieczne minimum bieżnika to 4 mm dla opon zimowych i 3 mm dla letnich (choć przepisowe minimum wynosi 1,6 mm). Zawsze wyważaj koła przy każdej sezonowej zmianie.",
    sections: [
      {
        heading: "1. Dlaczego granica +7°C ma kluczowe znaczenie?",
        paragraphs: [
          "Mieszanka gumowa opony letniej poniżej +7°C wyraźnie twardnieje, przez co droga hamowania na mokrym, zimnym asfalcie wydłuża się o kilka metrów — nawet gdy nie ma śniegu. Z kolei opona zimowa w upalne dni przegrzewa się, szybciej zużywa i gorzej trzyma w ostrych zakrętach.",
        ],
      },
      {
        heading: "2. Na co zwracamy uwagę przy wymianie opon w warsztacie CarBoss w Cychrach?",
        paragraphs: [
          "Dobra wulkanizacja to nie tylko przełożenie gumy. W naszym serwisie przy ul. Słonecznej 3A każdorazowo kontrolujemy wszystkie elementy wpływające na Twoje bezpieczeństwo i żywotność zawieszenia:",
        ],
        bullets: [
          "Precyzyjne wyważanie kół — eliminuje bicie kierownicy przy 90–120 km/h i chroni łożyska oraz końcówki drążków.",
          "Kontrola głębokości bieżnika i równomierności zużycia (sygnał rozjechanej zbieżności!).",
          "Sprawdzenie daty produkcji DOT (opony starsze niż 8–10 lat parcieją mimo głębokiego bieżnika).",
          "Stan zaworów gumowych oraz czujników TPMS i dokręcanie kół kluczem dynamometrycznym.",
        ],
      },
      {
        heading: "3. Ciśnienie w oponach, rotacja kół i przechowywanie poza sezonem",
        paragraphs: [
          "Przy spadku temperatury z +20°C do 0°C ciśnienie w oponach spada samoistnie o ok. 0,2 bara, co zwiększa spalanie i wydłuża drogę hamowania. Warto kontrolować ciśnienie raz w miesiącu na zimnych kołach, zgodnie z wlepką na słupku B lub klapce wlewu paliwa.",
          "Aby cały komplet zużywał się równomiernie, przy każdej sezonowej wymianie stosujemy rotację opon przód–tył (z zachowaniem kierunku toczenia opon kierunkowych). Jeśli zdejmujesz opony bez felg, przechowuj je pionowo w chłodnym, ciemnym i suchym miejscu; kompletne koła na felgach najlepiej układać poziomo w stosie lub wieszać na hakach.",
        ],
      },
    ],
    faqs: [
      {
        q: "Ile kosztuje sezonowa wymiana opon w Cychrach?",
        a: "Kompletna sezonowa wymiana 4 opon z wyważaniem w naszym warsztacie w Cychrach (ul. Słoneczna 3A) zaczyna się od 120 zł. Zadzwoń 789 225 792, aby umówić dogodną godzinę.",
      },
      {
        q: "Czy przy wymianie opon obsługujecie czujniki ciśnienia TPMS i felgi aluminiowe?",
        a: "Tak — bezpiecznie demontujemy i montujemy opony na felgach stalowych i aluminiowych z czujnikami TPMS, sprawdzamy szczelność zaworów i dokręcamy śruby kluczem dynamometrycznym.",
      },
    ],
    relatedServiceSlugs: ["warsztat-mechaniczny-cychry", "mobilna-wulkanizacja"],
    relatedLocalSlugs: ["pomoc-drogowa-cychry", "pomoc-drogowa-debno", "pomoc-drogowa-mieszkowice-boleszkowice"],
  },
  {
    slug: "jak-podac-lokalizacje-gps-pomocy-drogowej",
    category: "Autostrady i S3",
    title: "Jak wysłać dokładną pinezkę GPS pomocy drogowej na S3, A2 i w lesie?",
    seoTitle: "Jak wysłać pinezkę GPS pomocy drogowej (WhatsApp, SMS, Google Maps)",
    description:
      "Nie wiesz gdzie dokładnie stoisz na trasie S3, A2 albo leśnej drodze? Zobacz 3 najprostsze sposoby wysłania dokładnej lokalizacji GPS w 10 sekund.",
    excerpt:
      "Instrukcja wysyłania pinezki GPS na Androidzie i iPhonie przez WhatsApp, SMS oraz przycisk 1-klik na naszej stronie — zero błądzenia lawety.",
    publishedAt: "2026-12-06",
    updatedAt: SITE_UPDATED_AT,
    readTimeMin: 3,
    quickAnswer:
      "Najszybszy sposób: kliknij przycisk „WhatsApp + Pinezka GPS” lub „Wyślij pinezkę SMS” na stronie wulkanizacjalaweta24.pl — telefon sam pobierze Twoje współrzędne GPS i wstawi link Google Maps do wiadomości dla naszego kierowcy.",
    sections: [
      {
        heading: "1. Metoda 1-klik (najszybsza — działa na Android i iPhone)",
        paragraphs: [
          "Na każdej stronie CarBoss znajdziesz zielony przycisk WhatsApp oraz niebieski przycisk SMS z pinezką GPS. Po kliknięciu przeglądarka poprosi o jednorazową zgodę na lokalizację, odczyta współrzędne z dokładnością do 5–10 metrów i automatycznie przygotuje gotową wiadomość z linkiem do Google Maps.",
        ],
      },
      {
        heading: "2. Wysłanie lokalizacji ręcznie z WhatsApp lub Google Maps",
        paragraphs: [
          "Jeśli wolisz wysłać pinezkę ręcznie: w WhatsApp otwórz czat z numerem +48 789 225 792, kliknij ikonę spinacza (lub „+” na iPhonie) → „Położenie” → „Wyślij swoje aktualne położenie”. W Google Maps przytrzymaj palcem niebieską kropkę swojej pozycji i kliknij „Udostępnij”.",
        ],
      },
      {
        heading: "3. A jeśli na trasie nie masz internetu mobilnego?",
        paragraphs: [
          "Zadzwoń głosowo pod 789 225 792 (połączenie głosowe działa nawet przy 1 kresce zasięgu!) i podaj numer drogi (np. S3, A2, DK31, DW132), kierunek jazdy oraz numer z najbliższego słupka hektometrowego na poboczu.",
        ],
      },
      {
        heading: "4. Jak odczytać słupek hektometrowy na S3, A2 i drogach krajowych?",
        paragraphs: [
          "Co 100 metrów przy prawej krawędzi drogi ekspresowej S3, autostrady A2 oraz dróg krajowych (DK22, DK23, DK26, DK31) stoją biało-czerwone słupki pikietażowe. Na samej górze znajduje się numer drogi (np. S3 lub 31), poniżej na czerwonym lub białym tle numer kilometra (np. 94), a na dole pojedyncza cyfra oznaczająca setki metrów (np. 5 oznacza 94,5 km).",
          "Przekazanie nam tej liczby wraz z kierunkiem jazdy (np. „S3 km 94,5 w stronę Szczecina” albo „A2 km 18,2 na Poznań”) gwarantuje, że laweta lub mobilna wulkanizacja wjedzie na właściwą jezdnię najbliższym węzłem bez konieczności nadrabiania kilkunastu kilometrów do kolejnego zjazdu.",
        ],
      },
    ],
    faqs: [
      {
        q: "Czy na drodze ekspresowej S3 sama pinezka GPS wystarczy?",
        a: "Pinezka GPS pokazuje bardzo dokładnie miejsce, ale przy drodze dwujezdniowej (S3, A2, A12) zawsze dopisz lub powiedz przez telefon kierunek jazdy (np. „w stronę Szczecina” albo „na Berlin”).",
      },
      {
        q: "Czy wysłanie pinezki GPS przez przycisk na stronie jest bezpieczne i darmowe?",
        a: "Tak — funkcja działa wyłącznie po Twoim kliknięciu i jednorazowej zgodzie przeglądarki, niczego nie śledzi w tle i jedynie wstawia link Google Maps do Twojej wiadomości WhatsApp lub SMS.",
      },
    ],
    relatedServiceSlugs: ["holowanie-laweta", "wyciaganie-z-rowu", "mobilna-wulkanizacja"],
    relatedLocalSlugs: ["pomoc-drogowa-autostrada-s3", "pomoc-drogowa-autostrada-a2", "pomoc-drogowa-niemcy-a12-a10"],
  },
  {
    slug: "awaria-tir-lub-busa-na-s3-a2-serwis-mobilny",
    category: "Autostrady i S3",
    title: "Awaria ciężarówki TIR lub busa na S3, A2 i przy granicy — jak skrócić przestój do minimum?",
    seoTitle: "Awaria TIR lub busa na S3 i A2 — Serwis mobilny i wulkanizacja 24/7",
    description:
      "Poradnik dla kierowców zawodowych i spedytorów: mobilna wulkanizacja TIR, rozruch 24V, holowanie busów i szybkie fakturowanie na S3, A2, w Świecku i Kostrzynie.",
    excerpt:
      "Co przygotować przed telefonem do serwisu mobilnego TIR (rozmiar opony, pozycja, kierunek, dane do faktury VAT), żeby zestaw wrócił w trasę jak najszybciej.",
    publishedAt: "2026-12-10",
    updatedAt: SITE_UPDATED_AT,
    readTimeMin: 4,
    quickAnswer:
      "Aby maksymalnie przyspieszyć interwencję serwisu mobilnego TIR lub busa na S3, A2 albo w Świecku/Kostrzynie, wyślij na WhatsApp (+48 789 225 792): 1) pinezkę GPS + kierunek jazdy, 2) rozmiar opony z boku (np. 385/65 R22.5) lub opis usterki, 3) zdjęcie uszkodzenia i NIP firmy do faktury VAT.",
    sections: [
      {
        heading: "1. Informacje, które oszczędzają 40 minut na trasie",
        paragraphs: [
          "W transporcie międzynarodowym każda godzina postoju to ryzyko naruszenia czasu pracy kierowcy i opóźnienia awizacji na rozładunku. Jeśli od razu prześlesz nam pełny zestaw danych, wóz serwisowy wyjeżdża od razu z właściwym rozmiarem opony lub częściami — bez pustych kursów.",
        ],
        bullets: [
          "Dokładna pozycja GPS (lub nazwa MOP-u / nr słupka km na S3, A2, A12) + kierunek jazdy.",
          "Typ pojazdu: ciągnik siodłowy, naczepa, solówka czy bus 3,5 t (długość i masa z ładunkiem).",
          "Przy oponie: dokładny rozmiar (np. 315/70 R22.5, 385/65 R22.5, 225/65 R16C) i czy jest koło zapasowe w koszu.",
          "Przy rozruchu: napięcie instalacji (12V czy 24V) oraz dostęp do klem.",
        ],
      },
      {
        heading: "2. Obsługa flot, przewoźników i tras do Niemiec",
        paragraphs: [
          "CarBoss obsługuje codziennie strefę przemysłową w Kostrzynie nad Odrą, terminal TIR w Świecku, węzeł A2 Rzepin, drogę S3 (Gorzów – Myślibórz – Pyrzyce) oraz niemieckie odcinki przygraniczne A12 i B1. Rozliczamy się kartą, BLIK-iem, gotówką PLN/EUR lub przelewem z fakturą VAT.",
        ],
      },
    ],
    faqs: [
      {
        q: "Czy dyspozytor ze spedycji może zamówić usługę zdalnie dla kierowcy na trasie?",
        a: "Tak — dyspozytor ustala z nami cenę i przesyła dane do faktury VAT, a z kierowcą łączymy się bezpośrednio po pinezkę GPS i szczegóły techniczne.",
      },
    ],
    relatedServiceSlugs: ["serwis-mobilny-tir", "mobilna-wulkanizacja", "holowanie-laweta"],
    relatedLocalSlugs: ["pomoc-drogowa-autostrada-s3", "pomoc-drogowa-autostrada-a2", "pomoc-drogowa-slubice-swiecko", "pomoc-drogowa-kostrzyn-nad-odra"],
  },
  {
    slug: "wulkanizacja-kostrzyn-nad-odra-kiedy-mobilna-kiedy-warsztat",
    category: "Opony i Wulkanizacja",
    title: "Wulkanizacja Kostrzyn nad Odrą 24/7 — kiedy wezwać serwis mobilny, a kiedy jechać do warsztatu?",
    seoTitle: "Wulkanizacja Kostrzyn nad Odrą — mobilna 24/7 czy warsztat? | CarBoss",
    description:
      "Złapałeś gumę w Kostrzynie nad Odrą (DK22, DK31, KSSSE, granica Küstrin)? Sprawdź, kiedy działa mobilna wulkanizacja 24/7, ile kosztuje i jak szybko dojeżdżamy.",
    excerpt:
      "Kompletny przewodnik dla kierowców z Kostrzyna nad Odrą: gdzie naprawić oponę po 17:00 i w weekend, obsługa TIR w strefie KSSSE oraz sezonowa wymiana opon 20 min od miasta.",
    publishedAt: "2026-12-16",
    updatedAt: SITE_UPDATED_AT,
    readTimeMin: 4,
    quickAnswer:
      "W Kostrzynie nad Odrą stacjonarne wulkanizacje zamykają się zwykle o 17:00. Jeśli złapiesz gumę wieczorem, w nocy, w weekend, w strefie KSSSE lub na trasie DK22/DK31/B1, wezwij mobilną wulkanizację CarBoss (789 225 792) — dojeżdżamy z Cychr w 20–25 minut i naprawiamy oponę od 150 zł bez lawety.",
    sections: [
      {
        heading: "1. Najczęstsze miejsca awarii opon w Kostrzynie nad Odrą",
        paragraphs: [
          "Kostrzyn nad Odrą łączy ruch przygraniczny przez most w Küstrin-Kietz (DK22 / niemiecka B1), intensywny transport ciężarowy w Kostrzyńsko-Słubickiej Specjalnej Strefie Ekonomicznej (KSSSE) oraz drogi krajowe DK31 i DW132. Wkręty na placach manewrowych, ostre krawężniki przy rondach oraz dziury na dojazdach powodują codziennie przebicia opon w osobówkach, busach i naczepach TIR.",
          "Zamiast płacić najpierw za lawetę, a potem czekać do rana pod zamkniętym warsztatem, mobilna wulkanizacja rozwiązuje problem bezpośrednio na parkingu w Drzewicach, Warnikach, na Osiedlu Leśnym, przy strefie KSSSE albo na poboczu DK22/DK31.",
        ],
        bullets: [
          "Przebicie na czole bieżnika (gwóźdź, wkręt) — naprawa wulkanizacyjna na miejscu w 20 minut.",
          "Zapieczone lub obrobione śruby koła — odkręcanie udarowe i montaż koła zapasowego.",
          "Wystrzał opony w busie lub ciężarówce TIR w KSSSE — serwis mobilny 24/7 bez rozładunku towaru.",
        ],
      },
      {
        heading: "2. Sezonowa wymiana opon — Kostrzyn nad Odrą i nasz warsztat przy DK31",
        paragraphs: [
          "Przy planowanej wymianie opon na zimowe lub letnie warto wcześniej umówić konkretną godzinę. Z Kostrzyna nad Odrą do naszego stacjonarnego serwisu przy ul. Słonecznej 3A w Cychrach dojedziesz w 20 minut prostą drogą DK31 — kompletna wymiana 4 kół z wyważaniem i kontrolą TPMS zaczyna się od 120 zł, a dla flot firmowych w Kostrzynie oferujemy również dojazd mobilny.",
        ],
      },
    ],
    steps: [
      { name: "Zatrzymaj się bezpiecznie i sprawdź rozmiar opony", text: "Odczytaj rozmiar z boku opony (np. 205/55 R16 lub 315/70 R22.5) i zrób zdjęcie uszkodzenia." },
      { name: "Wyślij pinezkę GPS lub zadzwoń 789 225 792", text: "Podaj dzielnicę Kostrzyna (Nowe Miasto, KSSSE, Drzewice, Warniki, granica) — od razu podajemy cenę." },
      { name: "Naprawa na miejscu w 20–25 min od zgłoszenia", text: "Dojeżdżamy DK31 z Cychr i przywracamy pojazd do jazdy bez wzywania lawety." },
    ],
    faqs: [
      {
        q: "Czy w Kostrzynie nad Odrą działa wulkanizacja w niedzielę i w nocy?",
        a: "Tak — mobilna wulkanizacja CarBoss obsługuje Kostrzyn nad Odrą i przejście w Küstrin-Kietz całodobowo 24/7, również w noce, niedziele i święta (tel. 789 225 792).",
      },
      {
        q: "Ile kosztuje naprawa przebitej opony z dojazdem do Kostrzyna nad Odrą?",
        a: "Interwencja dla auta osobowego zaczyna się od 140–150 zł z dojazdem, dla busa od 200 zł, a dla ciężarówki TIR w strefie KSSSE od 350 zł.",
      },
    ],
    relatedServiceSlugs: ["mobilna-wulkanizacja", "serwis-mobilny-tir", "warsztat-mechaniczny-cychry"],
    relatedLocalSlugs: ["pomoc-drogowa-kostrzyn-nad-odra", "pomoc-drogowa-niemcy-a12-a10", "pomoc-drogowa-cychry"],
  },
];

export function guideBySlug(slug: string): DriverGuide | undefined {
  return DRIVER_GUIDES.find((g) => g.slug === slug);
}

export function guideHead(guide: DriverGuide) {
  const path = `/poradnik/${guide.slug}`;
  const url = `${SITE}${path}`;

  const graph: Record<string, unknown>[] = [
    businessEntityNode(),
    founderNode(),
    websiteNode(),
    webPageNode({
      path,
      name: guide.seoTitle,
      description: guide.description,
      dateModified: guide.updatedAt,
    }),
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: guide.title,
      description: guide.description,
      inLanguage: "pl-PL",
      datePublished: guide.publishedAt,
      dateModified: guide.updatedAt,
      author: { "@id": `${SITE}/#founder` },
      publisher: { "@id": `${SITE}/#business` },
      mainEntityOfPage: { "@id": `${url}#webpage` },
      image: {
        "@type": "ImageObject",
        url: OG_IMAGE.url,
        width: OG_IMAGE.width,
        height: OG_IMAGE.height,
      },
      articleSection: guide.category,
      isAccessibleForFree: true,
    },
    breadcrumbNode([
      { name: "Strona główna", path: "/" },
      { name: "Poradnik kierowcy", path: "/poradnik" },
      { name: guide.title, path },
    ]),
  ];

  if (guide.steps && guide.steps.length > 0) {
    graph.push(
      howToNode({
        path,
        name: guide.title,
        description: guide.quickAnswer,
        steps: guide.steps,
      }),
    );
  }

  if (guide.faqs.length > 0) {
    graph.push(faqNode(guide.faqs, path));
  }

  return buildPageHead({
    path,
    title: guide.seoTitle,
    description: guide.description,
    ogType: "article",
    publishedTime: guide.publishedAt,
    modifiedTime: guide.updatedAt,
    graph,
  });
}
