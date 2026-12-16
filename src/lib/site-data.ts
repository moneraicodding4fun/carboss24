export const SITE = "https://www.wulkanizacjalaweta24.pl";
export const BRAND_NAME = "CarBoss Tomaszewski";
export const LEGAL_NAME = "CarBoss Natan Tomaszewski";
export const FOUNDER_NAME = "Natan Tomaszewski";
export const PHONE = "789 225 792";
export const PHONE_INTL = "+48 789 225 792";
export const PHONE_SCHEMA = "+48789225792";
export const TEL = "tel:+48789225792";
export const INDEXNOW_KEY = "f4a9c7e2b1d8406e9a5c3f1e7b2d8a40";
export const SITE_UPDATED_AT = "2026-12-16";

export const ADDRESS = {
  street: "Słoneczna 3A",
  postalCode: "74-404",
  city: "Cychry",
  municipality: "Dębno",
  county: "myśliborski",
  region: "zachodniopomorskie",
  regionCode: "PL-32",
  country: "PL",
  countryName: "Polska",
  full: "ul. Słoneczna 3A, 74-404 Cychry",
  lat: 52.7475,
  lng: 14.7297,
} as const;

export const OG_IMAGE = {
  url: `${SITE}/images/og-carboss.jpg`,
  webp: `${SITE}/images/og-carboss.webp`,
  width: 1200,
  height: 630,
  alt: "CarBoss Tomaszewski — Pomoc Drogowa 24/7, Laweta i Mobilna Wulkanizacja Cychry, Dębno, Kostrzyn, Gorzów, S3, A2",
} as const;

export const LOGO = {
  webp: "/images/logo.webp",
  png: "/logo.png",
  absolutePng: `${SITE}/logo.png`,
  width: 105,
  height: 160,
  alt: "CarBoss Tomaszewski — Pomoc Drogowa 24/7, Laweta i Warsztat Cychry",
} as const;

export const HERO_IMAGE = {
  mobileWebp: "/images/hero-tow-800.webp",
  desktopWebp: "/images/hero-tow-1600.webp",
  width: 1600,
  height: 1067,
  alt: "Pomoc drogowa CarBoss Tomaszewski — całodobowy załadunek samochodu na lawetę w rejonie Cychry, Dębno, Gorzów Wlkp. i trasy S3",
} as const;

export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=CarBoss+Tomaszewski+S%C5%82oneczna+3A+74-404+Cychry";
export const OSM_URL =
  "https://www.openstreetmap.org/?mlat=52.7475&mlon=14.7297#map=13/52.7475/14.7297";

export interface GalleryPhoto {
  id: string;
  thumb640: string;
  full1280: string;
  fallbackJpg: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  location: string;
}

export const FLEET_GALLERY: GalleryPhoto[] = [
  {
    id: "z1",
    thumb640: "/images/z1-640.webp",
    full1280: "/images/z1-1280.webp",
    fallbackJpg: "/z1.jpg",
    width: 640,
    height: 480,
    alt: "Holowanie samochodu osobowego Ford Mondeo na lawecie CarBoss Tomaszewski",
    caption: "Bezpieczny transport Forda Mondeo na platformie hydraulicznej CarBoss",
    location: "Cychry / Dębno",
  },
  {
    id: "z2",
    thumb640: "/images/z2-640.webp",
    full1280: "/images/z2-1280.webp",
    fallbackJpg: "/z2.jpg",
    width: 640,
    height: 480,
    alt: "Laweta CarBoss podczas transportu dużego busa Mercedes Sprinter",
    caption: "Holowanie samochodu dostawczego Mercedes Sprinter — obsługa busów i vanów",
    location: "Trasa S3 / Gorzów Wlkp.",
  },
  {
    id: "z3",
    thumb640: "/images/z3-640.webp",
    full1280: "/images/z3-1280.webp",
    fallbackJpg: "/z3.jpg",
    width: 640,
    height: 480,
    alt: "Transport dwóch SUV-ów Ford Explorer i Ford Kuga zestawem lawetowym CarBoss",
    caption: "Zestaw do transportu 2 pojazdów jednocześnie — Ford Explorer i Ford Kuga",
    location: "Kostrzyn nad Odrą / A12",
  },
  {
    id: "z4",
    thumb640: "/images/z4-640.webp",
    full1280: "/images/z4-1280.webp",
    fallbackJpg: "/z4.jpg",
    width: 640,
    height: 480,
    alt: "Specjalistyczny transport jachtu motorowego realizowany przez CarBoss Tomaszewski",
    caption: "Transport ponadgabarytowy jachtu motorowego na przyczepie specjalistycznej",
    location: "Zachodniopomorskie / Lubuskie",
  },
  {
    id: "z5",
    thumb640: "/images/z5-640.webp",
    full1280: "/images/z5-1280.webp",
    fallbackJpg: "/z5.jpg",
    width: 640,
    height: 480,
    alt: "Przewóz łodzi żaglowej z pełnym zabezpieczeniem pasami transportowymi CarBoss",
    caption: "Bezpieczny przewóz łodzi żaglowej na terenie Polski i Niemiec",
    location: "Pojezierze Myśliborskie / S3",
  },
  {
    id: "z6",
    thumb640: "/images/z6-640.webp",
    full1280: "/images/z6-1280.webp",
    fallbackJpg: "/z6.jpg",
    width: 640,
    height: 480,
    alt: "Flota lawet pomocy drogowej CarBoss gotowa do wyjazdu 24/7 z bazy w Cychrach",
    caption: "Nasza flota lawet gotowa do natychmiastowego wyjazdu 24/7 z bazy w Cychrach",
    location: "Baza Cychry, ul. Słoneczna 3A",
  },
  {
    id: "z7",
    thumb640: "/images/z7-640.webp",
    full1280: "/images/z7-1280.webp",
    fallbackJpg: "/z7.jpg",
    width: 640,
    height: 480,
    alt: "Holowanie busa dostawczego Renault Trafic lawetą pomocy drogowej CarBoss",
    caption: "Transport busa Renault Trafic po awarii układu napędowego",
    location: "Myślibórz / DK23",
  },
  {
    id: "z8",
    thumb640: "/images/z8-640.webp",
    full1280: "/images/z8-1280.webp",
    fallbackJpg: "/z8.jpg",
    width: 640,
    height: 853,
    alt: "Załadunek i holowanie Forda Transita przez pomoc drogową CarBoss",
    caption: "Bezpieczny załadunek i przewóz dostawczego Forda Transita",
    location: "Słubice / Autostrada A2",
  },
  {
    id: "z9",
    thumb640: "/images/z9-640.webp",
    full1280: "/images/z9-1280.webp",
    fallbackJpg: "/z9.jpg",
    width: 640,
    height: 480,
    alt: "Transport maszyn budowlanych i minikoparek na niskopodwoziowej lawecie CarBoss",
    caption: "Transport maszyn budowlanych, minikoparek i sprzętu rolniczego",
    location: "Powiat myśliborski i okolice",
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    q: "Ile kosztuje pomoc drogowa i laweta w Cychrach, Dębnie i Gorzowie Wielkopolskim?",
    a: "Lokalne holowanie w rejonie Cychr i Dębna zaczyna się od 200–250 zł, a stawka kilometrowa przy dłuższych trasach (Gorzów Wlkp., Kostrzyn, Myślibórz, S3, A2) wynosi zwykle 3,00–4,50 zł/km w zależności od masy pojazdu i pory doby. Po kolizji z winy innego kierowcy holowanie realizujemy bezgotówkowo z OC sprawcy. Dokładną cenę podajemy przez telefon (789 225 792) przed wyjazdem lawety.",
  },
  {
    q: "Jak szybko dojeżdżacie na miejsce awarii z bazy w Cychrach?",
    a: "Z naszej bazy przy ul. Słonecznej 3A w Cychrach dojeżdżamy w 5–15 minut do Cychr, Dębna, Sarbinowa i Boleszkowic, w 15–25 minut na węzeł S3 Myślibórz, do Witnicy i Kostrzyna nad Odrą, oraz w 25–35 minut do Gorzowa Wielkopolskiego, Chojny i Słubic. Pracujemy na własnym sprzęcie bez pośredników, dlatego wyjeżdżamy natychmiast po zgłoszeniu.",
  },
  {
    q: "Czy obsługujecie awarie na drodze ekspresowej S3, autostradzie A2 oraz w Niemczech (A12, A10)?",
    a: "Tak — codziennie obsługujemy drogę ekspresową S3 (odcinek Gorzów Wielkopolski – Myślibórz – Pyrzyce – Szczecin), autostradę A2 (Świecko – Rzepin – Torzym – Jordanowo) oraz niemieckie trasy przygraniczne A12 (Frankfurt nad Odrą – Berlin), A10 (Berliner Ring) i przejścia graniczne w Kostrzynie nad Odrą, Świecku i Osinowie Dolnym.",
  },
  {
    q: "Czy mogę skorzystać z bezgotówkowego holowania z OC sprawcy wypadku?",
    a: "Tak. Jeśli uczestniczyłeś w kolizji lub wypadku nie ze swojej winy, organizujemy bezgotówkowe holowanie pojazdu na koszt ubezpieczyciela sprawcy (OC sprawcy). Wystawiamy pełną dokumentację i fakturę VAT honorowaną przez wszystkie towarzystwa ubezpieczeniowe działające w Polsce.",
  },
  {
    q: "Czy naprawiacie przebite opony na miejscu awarii bez konieczności holowania?",
    a: "Tak — nasz wóz mobilnej wulkanizacji dojeżdża bezpośrednio na pobocze, MOP przy S3/A2, pod dom lub firmę. Naprawiamy przebite opony, wymieniamy koła na zapasowe i serwisujemy ogumienie w autach osobowych, dostawczych, busach oraz ciężarowych TIR, dzięki czemu w większości przypadków unikasz kosztu lawety.",
  },
  {
    q: "Jakie pojazdy i ładunki możecie przewieźć lawetą?",
    a: "Holujemy samochody osobowe (także niskie sportowe i z zablokowaną skrzynią automatyczną), SUV-y, busy i vany (np. Mercedes Sprinter, Renault Trafic, Ford Transit), pojazdy ciężarowe TIR oraz przewozimy maszyny budowlane (minikoparki, ładowarki), traktory, quady, łodzie żaglowe i jachty motorowe.",
  },
  {
    q: "Czy pomoc drogowa i mobilna wulkanizacja działają w nocy, w weekendy i w święta?",
    a: "Tak, dyżurujemy całodobowo 24 godziny na dobę, 7 dni w tygodniu — w noce, niedziele i wszystkie dni świąteczne. Wystarczy zadzwonić pod numer 789 225 792 albo wysłać pinezkę GPS przez WhatsApp lub SMS.",
  },
  {
    q: "Czy oprócz holowania prowadzicie również stacjonarny warsztat samochodowy?",
    a: "Tak — nasz warsztat mechaniczny i serwis opon mieści się przy ul. Słonecznej 3A w Cychrach (gm. Dębno). Po odholowaniu uszkodzonego auta od razu wykonujemy diagnostykę komputerową OBD, naprawy silnika, rozrządu, sprzęgła, zawieszenia, hamulców, klimatyzacji i pełną wulkanizację w jednym miejscu.",
  },
  {
    q: "Jak najprościej przekazać swoją dokładną lokalizację na trasie S3 lub A2?",
    a: "Najlepiej kliknąć na naszej stronie przycisk „WhatsApp + Pinezka GPS” lub „Wyślij pinezkę SMS” — telefon automatycznie wyśle dokładne współrzędne Google Maps prosto do kierowcy lawety. Jeśli nie masz internetu, podaj numer drogi, kierunek jazdy i numer z zielonego słupka hektometrowego (km) przy poboczu.",
  },
  {
    q: "Jakimi metodami mogę zapłacić za pomoc drogową lub naprawę w warsztacie?",
    a: "Akceptujemy płatność gotówką (PLN oraz EUR przy zleceniach przygranicznych), kartą płatniczą, przelewem BLIK, przelewem firmowym z fakturą VAT oraz rozliczenie bezgotówkowe z polisy OC sprawcy.",
  },
];

export interface PriceRow {
  service: string;
  category: "laweta" | "wulkanizacja" | "drogowa" | "warsztat";
  priceFrom: string;
  unit: string;
  details: string;
  ocCovered?: boolean;
}

export const PRICE_LIST: PriceRow[] = [
  {
    service: "Holowanie lokalne auta osobowego (Cychry / Dębno / okolice do 15 km)",
    category: "laweta",
    priceFrom: "od 200 zł",
    unit: "ryczałt",
    details: "Załadunek hydrauliczny, zabezpieczenie pasami i przewóz pod warsztat lub dom",
    ocCovered: true,
  },
  {
    service: "Holowanie auta osobowego / SUV na trasie (S3, A2, Gorzów, Kostrzyn, Myślibórz)",
    category: "laweta",
    priceFrom: "od 3,00 zł",
    unit: "/ km (+ załadunek)",
    details: "Przejrzysta stawka za kilometr ustalana przed wyjazdem lawety",
    ocCovered: true,
  },
  {
    service: "Holowanie busa, vana lub samochodu dostawczego (do 3,5 t / długie nadwozie)",
    category: "laweta",
    priceFrom: "od 300 zł",
    unit: "lub od 4,00 zł/km",
    details: "Laweta o podwyższonej ładowności — Sprinter, Transit, Trafic, Ducato",
    ocCovered: true,
  },
  {
    service: "Holowanie z Niemiec do Polski (A12, A10, Frankfurt nad Odrą, Berlin, Küstrin)",
    category: "laweta",
    priceFrom: "od 450 zł",
    unit: "wycena indywidualna",
    details: "Płatność w PLN lub EUR, faktura VAT / rachunek dla ADAC lub ubezpieczyciela",
    ocCovered: true,
  },
  {
    service: "Holowanie powypadkowe z OC sprawcy kolizji",
    category: "laweta",
    priceFrom: "0 zł dla poszkodowanego",
    unit: "bezgotówkowo",
    details: "Pełne rozliczenie bezpośrednio z ubezpieczycielem sprawcy kolizji",
    ocCovered: true,
  },
  {
    service: "Transport maszyn budowlanych, rolniczych, jachtów i łodzi",
    category: "laweta",
    priceFrom: "od 350 zł",
    unit: "wycena wg gabarytu",
    details: "Minikoparki, ładowarki, traktory, przyczepy podłodziowe i jachty",
  },
  {
    service: "Wyciąganie samochodu z rowu, błota, zaspy lub pobocza",
    category: "drogowa",
    priceFrom: "od 250 zł",
    unit: "za akcję",
    details: "Profesjonalna wyciągarka hydrauliczna z zbloczami, bez ryzyka urwania zderzaka",
    ocCovered: true,
  },
  {
    service: "Awaryjne odpalanie auta z kabli / boostera 12V i 24V",
    category: "drogowa",
    priceFrom: "od 120 zł",
    unit: "z dojazdem",
    details: "Bezpieczny rozruch osobówek, busów oraz ciężarówek 24V + test ładowania alternatora",
  },
  {
    service: "Awaryjny dowóz paliwa (benzyna / diesel) na trasę",
    category: "drogowa",
    priceFrom: "od 150 zł",
    unit: "+ koszt paliwa",
    details: "Szybki dowóz paliwa i odpowietrzenie układu w razie potrzeby (S3, A2, DK22/23/31)",
  },
  {
    service: "Mobilna wulkanizacja — naprawa przebitej opony / wymiana koła (osobowe)",
    category: "wulkanizacja",
    priceFrom: "od 150 zł",
    unit: "z dojazdem",
    details: "Naprawa na miejscu (kołek/łata), wymiana na zapas, dojazd na pobocze lub MOP",
  },
  {
    service: "Mobilna wulkanizacja TIR / busy / naczepy na S3, A2, A12",
    category: "wulkanizacja",
    priceFrom: "od 350 zł",
    unit: "+ usługa oponiarska",
    details: "Wymiana i naprawa ogumienia ciężarowego 22.5\", 19.5\", 17.5\" w terenie 24/7",
  },
  {
    service: "Diagnostyka komputerowa OBD w warsztacie lub mobilnie",
    category: "warsztat",
    priceFrom: "od 100 zł",
    unit: "pełny skan",
    details: "Odczyt i kasowanie błędów sterowników silnika, ABS, DPF, wtrysków, elektroniki",
  },
  {
    service: "Sezonowa wymiana opon z wyważaniem (warsztat Cychry, ul. Słoneczna 3A)",
    category: "warsztat",
    priceFrom: "od 120 zł",
    unit: "komplet 4 kół",
    details: "Felgi stalowe i aluminiowe, precyzyjne wyważanie, kontrola zaworów i ciśnienia",
  },
  {
    service: "Przegląd olejowy, hamulce, zawieszenie i serwis klimatyzacji",
    category: "warsztat",
    priceFrom: "wycena przed naprawą",
    unit: "warsztat Cychry",
    details: "Uczciwa wycena części i robocizny przed rozpoczęciem naprawy — gwarancja jakości",
  },
];
