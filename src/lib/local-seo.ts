export const PHONE = "789 225 792";
export const TEL = "tel:+48789225792";
export const SITE = "https://www.wulkanizacjalaweta24.pl";

export interface LocalArea {
  slug: string;
  city: string;
  cityIn: string; // miejscownik, np. "w Cychrach"
  title: string;
  description: string;
  heading: string;
  intro: string;
  bullets: string[];
  distance: string;
  routes: string;
  geo?: { lat: number; lng: number };
}

export const LOCAL_AREAS: LocalArea[] = [
  {
    slug: "pomoc-drogowa-cychry",
    city: "Cychry",
    cityIn: "w Cychrach",
    title: "Pomoc drogowa Cychry 24/7 — holowanie, warsztat, wulkanizacja",
    description:
      "Pomoc drogowa 24/7 w Cychrach: holowanie, uruchamianie auta, dowóz paliwa, mobilna wulkanizacja i warsztat przy ul. Słonecznej 3A. Tel. 789 225 792.",
    heading: "Pomoc drogowa Cychry — 24 godziny na dobę",
    intro:
      "Nasza baza i warsztat znajdują się przy ul. Słonecznej 3A w Cychrach, dzięki czemu w obrębie miejscowości dojeżdżamy najszybciej. Holujemy samochody osobowe, dostawcze oraz busy, uruchamiamy auta z rozładowanym akumulatorem i naprawiamy opony na miejscu awarii.",
    bullets: [
      "Holowanie osobowe, dostawcze i busy",
      "Uruchamianie pojazdów i dowóz paliwa",
      "Mobilna wulkanizacja i wymiana koła",
      "Warsztat stacjonarny: Słoneczna 3A",
    ],
    distance: "Baza w miejscowości — dojazd zwykle w kilka minut",
    routes: "Cychry, Sarbinowo, Krześnica, Dolsk, drogi lokalne wokół Dębna",
    geo: { lat: 52.7475, lng: 14.7297 },
  },
  {
    slug: "pomoc-drogowa-debno",
    city: "Dębno",
    cityIn: "w Dębnie",
    title: "Pomoc drogowa Dębno 24/7 — laweta, mechanik, opony",
    description:
      "Całodobowa pomoc drogowa w Dębnie: laweta, mobilny mechanik, wulkanizacja i naprawy. Szybki dojazd z Cychr. Zadzwoń 789 225 792.",
    heading: "Pomoc drogowa Dębno i okolice",
    intro:
      "Dębno obsługujemy całodobowo — od holowania po awarie, których nie da się naprawić na miejscu. Mobilny mechanik dojeżdża z diagnostyką komputerową, a wulkanizacja działa również w terenie, więc często unikasz kosztu holowania.",
    bullets: [
      "Laweta 24/7 dla auta i busa",
      "Mobilny mechanik z diagnostyką",
      "Naprawa i wymiana opon w terenie",
      "Transport pojazdów niesprawnych",
    ],
    distance: "Około 10 km od naszej bazy w Cychrach",
    routes: "Dębno, Oborzany, Różańsko, Barnówko, droga wojewódzka 127 i 126",
    geo: { lat: 52.7397, lng: 14.6931 },
  },
  {
    slug: "pomoc-drogowa-kostrzyn-nad-odra",
    city: "Kostrzyn nad Odrą",
    cityIn: "w Kostrzynie nad Odrą",
    title: "Pomoc drogowa Kostrzyn nad Odrą 24/7 — holowanie i serwis",
    description:
      "Pomoc drogowa Kostrzyn nad Odrą: holowanie 24/7, mobilny mechanik, wulkanizacja, serwis TIR. Dojazd również do granicy. Tel. 789 225 792.",
    heading: "Pomoc drogowa Kostrzyn nad Odrą",
    intro:
      "Kostrzyn nad Odrą i okolice przejścia granicznego obsługujemy całodobowo. Holujemy pojazdy osobowe i dostawcze, pomagamy kierowcom zawodowym oraz podróżnym, którzy stanęli w drodze do lub z Niemiec.",
    bullets: [
      "Holowanie 24/7 również przy granicy",
      "Pomoc dla busów i pojazdów ciężarowych",
      "Mobilna wulkanizacja na trasie",
      "Transport pojazdów po kolizji",
    ],
    distance: "Około 35 km od bazy w Cychrach",
    routes: "Kostrzyn nad Odrą, Dąbroszyn, Witnica, droga krajowa 31 i 22",
    geo: { lat: 52.5876, lng: 14.6486 },
  },
  {
    slug: "pomoc-drogowa-autostrada-s3",
    city: "Trasa S3, A2, A12 i A10",
    cityIn: "na autostradach S3, A2, A12 i A10",
    title: "Pomoc drogowa S3, A2, A12, A10 — laweta i serwis mobilny TIR",
    description:
      "Pomoc drogowa na S3, A2, A12 i A10: holowanie, mobilna wulkanizacja, serwis mobilny TIR i busów, 24/7. Zadzwoń 789 225 792.",
    heading: "Pomoc drogowa na trasach S3, A2, A12 i A10",
    intro:
      "Awaria na drodze szybkiego ruchu wymaga natychmiastowej reakcji. Obsługujemy S3, A2, A12 oraz A10 — od wymiany koła i mobilnej wulkanizacji, przez uruchomienie pojazdu, aż po holowanie samochodów osobowych, busów i pojazdów ciężarowych.",
    bullets: [
      "Serwis mobilny TIR i busów",
      "Mobilna wulkanizacja na drodze szybkiego ruchu",
      "Holowanie do naszego warsztatu",
      "Zgłoszenia całodobowe, bez dni wolnych",
    ],
    distance: "Dojazd na trasy w promieniu naszego działania",
    routes: "S3 (Gorzów — Szczecin), A2, A12, A10, drogi krajowe 31 i 22",
  },
];

export function areaBySlug(slug: string): LocalArea {
  const found = LOCAL_AREAS.find((a) => a.slug === slug);
  if (!found) throw new Error(`Unknown area: ${slug}`);
  return found;
}

export function areaHead(slug: string) {
  const a = areaBySlug(slug);
  const url = `${SITE}/${a.slug}`;
  return {
    meta: [
      { title: a.title },
      { name: "description", content: a.description },
      { property: "og:title", content: a.title },
      { property: "og:description", content: a.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: `${SITE}/z1.jpg` },
      { name: "twitter:image", content: `${SITE}/z1.jpg` },
      { name: "geo.region", content: "PL-32" },
      { name: "geo.placename", content: a.city },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AutomotiveBusiness",
              "@id": `${SITE}/#business`,
              name: "CarBoss Tomaszewski",
              telephone: "+48789225792",
              url: SITE,
              image: `${SITE}/z1.jpg`,
              priceRange: "$$",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Słoneczna 3A",
                postalCode: "74-404",
                addressLocality: "Cychry",
                addressCountry: "PL",
              },
              geo: { "@type": "GeoCoordinates", latitude: 52.7475, longitude: 14.7297 },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                  opens: "00:00",
                  closes: "23:59",
                },
              ],
              areaServed: LOCAL_AREAS.map((x) => ({ "@type": "Place", name: x.city })),
            },
            {
              "@type": "Service",
              name: `Pomoc drogowa ${a.city}`,
              serviceType: "Pomoc drogowa, holowanie, wulkanizacja mobilna, serwis mobilny TIR",
              provider: { "@id": `${SITE}/#business` },
              areaServed: { "@type": "Place", name: a.city },
              url,
              availableChannel: {
                "@type": "ServiceChannel",
                servicePhone: { "@type": "ContactPoint", telephone: "+48789225792", contactType: "emergency" },
                serviceUrl: url,
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Strona główna", item: `${SITE}/` },
                { "@type": "ListItem", position: 2, name: a.heading, item: url },
              ],
            },
          ],
        }),
      },
    ],
  };
}
