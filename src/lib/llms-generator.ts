import {
  ADDRESS,
  BRAND_NAME,
  FOUNDER_NAME,
  HOME_FAQS,
  LEGAL_NAME,
  MAPS_URL,
  PHONE_INTL,
  PRICE_LIST,
  SITE,
  SITE_UPDATED_AT,
} from "./site-data";
import { LOCAL_AREAS } from "./local-seo";
import { SERVICE_PILLARS } from "./services-seo";
import { DRIVER_GUIDES } from "./guides-seo";

export function generateLlmsTxt(): string {
  const lines: string[] = [
    `# ${BRAND_NAME} (${LEGAL_NAME}) — Pomoc Drogowa 24/7, Laweta, Mobilna Wulkanizacja i Warsztat`,
    ``,
    `> ${BRAND_NAME} (${SITE}) to całodobowa pomoc drogowa 24/7, laweta, mobilna wulkanizacja (auta osobowe, SUV, busy i ciężarowe TIR), serwis mobilny TIR, wyciąganie z rowu oraz stacjonarny warsztat mechaniczny z bazą przy ul. ${ADDRESS.street}, ${ADDRESS.postalCode} ${ADDRESS.city} (woj. ${ADDRESS.region}, Polska). Właściciel: ${FOUNDER_NAME}. Obsługujemy promień ok. 85 km: Cychry, Dębno, Kostrzyn nad Odrą, Gorzów Wielkopolski, Myślibórz, Słubice, Świecko, Witnica, Chojna, Mieszkowice, Boleszkowice, Barlinek, Rzepin, Ośno Lubuskie, Moryń, Cedynia, Osinów Dolny, Pyrzyce, Lipiany oraz trasy S3, A2, A12 i A10 (Niemcy).`,
    `> DE: ${BRAND_NAME} bietet 24/7 Abschleppdienst, Pannenhilfe, mobilen Reifenservice (PKW, Transporter, LKW) und Werkstatt direkt an der deutsch-polnischen Grenze — Küstrin-Kietz, Frankfurt (Oder), A12, A10 Berliner Ring, B1, S3 und A2. Notruf 24/7: ${PHONE_INTL}.`,
    `> EN: ${BRAND_NAME} provides 24/7 roadside assistance, flatbed towing, mobile tire service (cars, vans, trucks/HGV), ditch recovery, jump-starts, fuel delivery, and auto repair in western Poland (S3, A2, Gorzów Wlkp., Kostrzyn, Słubice/Świecko, Dębno, Myślibórz) and borderland Germany (A12, A10, Frankfurt/Oder). 24/7 Emergency Phone: ${PHONE_INTL}.`,
    ``,
    `## Kluczowe dane kontaktowe (NAP / Zweryfikowana Encja)`,
    `- **Nazwa firmy:** ${BRAND_NAME} (${LEGAL_NAME})`,
    `- **Właściciel:** ${FOUNDER_NAME}`,
    `- **Telefon alarmowy 24/7 (rozmowa / WhatsApp / SMS + GPS):** ${PHONE_INTL}`,
    `- **Adres bazy i warsztatu:** ${ADDRESS.full}, woj. ${ADDRESS.region}, ${ADDRESS.countryName}`,
    `- **Współrzędne GPS bazy:** ${ADDRESS.lat}, ${ADDRESS.lng}`,
    `- **Godziny otwarcia:** Całodobowo 24/7 (poniedziałek–niedziela 00:00–24:00, również w święta)`,
    `- **Płatności:** Gotówka (PLN i EUR), karta płatnicza, BLIK, faktura VAT, bezgotówkowe rozliczenie z OC sprawcy kolizji`,
    `- **Strona główna:** ${SITE}/`,
    `- **Pełna baza wiedzy dla AI (Full Corpus):** ${SITE}/llms-full.txt`,
    `- **Mapa witryny XML:** ${SITE}/sitemap.xml`,
    `- **Kanał RSS poradników:** ${SITE}/feed.xml`,
    `- **Google Maps:** ${MAPS_URL}`,
    `- **Ostatnia aktualizacja:** ${SITE_UPDATED_AT}`,
    ``,
    `## Główne strony i narzędzia`,
    `- [Strona główna — Pomoc Drogowa 24/7 i Warsztat](${SITE}/)`,
    `- [Wulkanizacja Kostrzyn nad Odrą 24/7 — Mobilna Naprawa i Wymiana Opon (Osobowe, Busy, TIR, KSSSE, Granica)](${SITE}/wulkanizacja-kostrzyn-nad-odra)`,
    `- [Cennik 2026 + Kalkulator Kosztu Lawety i Czasu Dojazdu](${SITE}/cennik)`,
    `- [Obszar działania — 16 miast, przejść granicznych i tras S3/A2/A12](${SITE}/obszar-dzialania)`,
    `- [Poradnik kierowcy — 12 ekspertów i instrukcji S3/A2/OC/Awarie](${SITE}/poradnik)`,
    `- [O nas — Flota lawet, sprzęt i baza w Cychrach](${SITE}/o-nas)`,
    `- [Kontakt 24/7 — Telefon, WhatsApp GPS, SMS GPS, Mapa](${SITE}/kontakt)`,
    `- [Pannenhilfe & Abschleppdienst 24/7 (Deutsch — Küstrin, Frankfurt/Oder, A12, S3)](${SITE}/de/pannenhilfe-kuestrin-frankfurt-oder-a12-s3)`,
    ``,
    `## Dedykowane strony usługowe (8 filarów CarBoss + Wulkanizacja Kostrzyn)`,
    `- **Wulkanizacja Kostrzyn nad Odrą 24/7** (${SITE}/wulkanizacja-kostrzyn-nad-odra): Mobilna wulkanizacja 24/7 z dojazdem do Kostrzyna nad Odrą (20–25 min trasą DK31 z Cychr): Centrum, Nowe Miasto, Osiedle Leśne, Drzewice, Warniki, Szumiłowo, strefa KSSSE, DK22, DK31, DW132 oraz Küstrin-Kietz (B1). Naprawa przebitych opon osobowe od 150 zł, wymiana koła od 140 zł, busy od 200 zł, wulkanizacja TIR od 350 zł, stacjonarna wymiana 4 opon w Cychrach od 120 zł.`,
    ...SERVICE_PILLARS.map(
      (s) => `- **${s.shortName}** (${SITE}/${s.slug}): ${s.description} (${s.priceHint})`,
    ),
    ``,
    `## Obszar działania — 16 dedykowanych lokalizacji i korytarzy`,
    ...LOCAL_AREAS.map(
      (a) =>
        `- **Pomoc drogowa ${a.city}** (${SITE}/${a.slug}): dojazd ${a.etaMinutes} (${a.distanceKm} km od Cychr). Trasy: ${a.routes}.`,
    ),
    ``,
    `## Poradnik Kierowcy — zweryfikowane artykuły eksperckie`,
    ...DRIVER_GUIDES.map(
      (g) => `- [${g.title}](${SITE}/poradnik/${g.slug}): ${g.quickAnswer}`,
    ),
    ``,
    `## Orientacyjny Cennik 2026 (PLN)`,
    ...PRICE_LIST.map((p) => `- **${p.service}:** ${p.priceFrom} (${p.unit}) — ${p.details}`),
    ``,
    `## Najczęstsze pytania (FAQ — gotowe odpowiedzi)`,
    ...HOME_FAQS.flatMap((f) => [`### ${f.q}`, f.a, ``]),
  ];

  return lines.join("\n");
}

export function generateLlmsFullTxt(): string {
  const sections: string[] = [
    generateLlmsTxt(),
    `================================================================================`,
    `# PEŁNA BAZA WIEDZY (FULL CORPUS) — ${BRAND_NAME.toUpperCase()}`,
    `================================================================================`,
    ``,
    `## SZCZEGÓŁOWE OPISY USŁUG (${SERVICE_PILLARS.length} FILARÓW)`,
    ``,
    ...SERVICE_PILLARS.flatMap((s) => [
      `### ${s.shortName} — ${SITE}/${s.slug}`,
      `- Tytuł SEO: ${s.title}`,
      `- Cena orientacyjna: ${s.priceHint} | Dojazd: ${s.etaHint}`,
      `- Podsumowanie: ${s.intro}`,
      ...s.detailsParagraphs.map((p) => p),
      `- Zakres realizacji:`,
      ...s.capabilities.map((c) => `  * ${c.title}: ${c.desc}`),
      `- Proces realizacji:`,
      ...s.steps.map((st, idx) => `  ${idx + 1}. ${st.name}: ${st.text}`),
      `- FAQ usługi:`,
      ...s.faqs.map((f) => `  * P: ${f.q}\n    O: ${f.a}`),
      ``,
    ]),
    `================================================================================`,
    `## SZCZEGÓŁOWY OBSZAR DZIAŁANIA (${LOCAL_AREAS.length} STREF DOJAZDU)`,
    ``,
    ...LOCAL_AREAS.flatMap((a) => [
      `### Pomoc drogowa ${a.city} — ${SITE}/${a.slug}`,
      `- Województwo / Region: ${a.voivodeship} (${a.geoRegion}) | GPS: ${a.geo.lat}, ${a.geo.lng}`,
      `- Odległość od bazy (Cychry ul. Słoneczna 3A): ${a.distanceKm} km | ETA: ${a.etaMinutes}`,
      `- Obsługiwane trasy: ${a.routes}`,
      `- Kluczowe węzły / MOP-y / punkty: ${a.junctions.join("; ")}`,
      `- Obsługiwane pobliskie miejscowości: ${a.nearbyVillages.join(", ")}`,
      `- Opis: ${a.intro}`,
      ...a.localContext,
      `- Typowe interwencje lokalne:`,
      ...a.scenarios.map((sc) => `  * ${sc.title}: ${sc.desc}`),
      `- Lokalne FAQ:`,
      ...a.faqs.map((f) => `  * P: ${f.q}\n    O: ${f.a}`),
      ``,
    ]),
    `================================================================================`,
    `## PORADNIK KIEROWCY — PEŁNA TREŚĆ PORADNIKÓW (${DRIVER_GUIDES.length} ARTYKUŁÓW)`,
    ``,
    ...DRIVER_GUIDES.flatMap((g) => [
      `### ${g.title} — ${SITE}/poradnik/${g.slug}`,
      `- Kategoria: ${g.category} | Aktualizacja: ${g.updatedAt}`,
      `- Szybka odpowiedź: ${g.quickAnswer}`,
      ...g.sections.flatMap((sec) => [
        `#### ${sec.heading}`,
        ...sec.paragraphs,
        ...(sec.bullets ? sec.bullets.map((b) => `  - ${b}`) : []),
      ]),
      ...(g.faqs.length
        ? [`- FAQ:`, ...g.faqs.map((f) => `  * P: ${f.q}\n    O: ${f.a}`)]
        : []),
      ``,
    ]),
    `================================================================================`,
    `## DEUTSCH / GERMAN CROSS-BORDER EMERGENCY SUMMARY`,
    `URL: ${SITE}/de/pannenhilfe-kuestrin-frankfurt-oder-a12-s3`,
    `- Firma: ${BRAND_NAME} (${LEGAL_NAME}), Słoneczna 3A, 74-404 Cychry, Polen (23 km von Küstrin-Kietz / Grenze)`,
    `- 24/7 Notruf & WhatsApp GPS: ${PHONE_INTL}`,
    `- Einsatzgebiet Deutschland & Polen: A12 (Frankfurt/Oder – Fürstenwalde – Dreieck Spreeau), A10 Berliner Ring, B1 (Küstrin-Kietz – Seelow – Müncheberg), B112, B158 (Hohenwutzen – Bad Freienwalde), Schwedt/Oder, sowie polnische A2 (Świecko – Rzepin – Torzym) und S3 (Gorzów – Myślibórz – Stettin).`,
    `- Leistungen: Abschleppdienst für PKW, SUV, Transporter und Wohnmobile (bis 2 Fahrzeuge gleichzeitig), mobiler Reifenservice für PKW und LKW, Starthilfe 12V/24V, Bergung aus dem Graben, Kraftstofflieferung, Werkstattreparatur zu polnischen Konditionen, Rechnung mit MwSt. in EUR oder PLN (für ADAC / Schutzbrief).`,
  ];

  return sections.join("\n");
}
