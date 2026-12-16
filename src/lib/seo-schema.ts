import {
  ADDRESS,
  BRAND_NAME,
  FLEET_GALLERY,
  FOUNDER_NAME,
  LEGAL_NAME,
  LOGO,
  MAPS_URL,
  OG_IMAGE,
  OSM_URL,
  PHONE_SCHEMA,
  SITE,
  SITE_UPDATED_AT,
  type FaqItem,
} from "./site-data";

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export interface HowToStep {
  name: string;
  text: string;
}

export function businessEntityNode(areaNames: string[] = [
  "Cychry",
  "Dębno",
  "Kostrzyn nad Odrą",
  "Gorzów Wielkopolski",
  "Myślibórz",
  "Słubice",
  "Świecko",
  "Witnica",
  "Chojna",
  "Mieszkowice",
  "Boleszkowice",
  "Barlinek",
  "Rzepin",
  "Ośno Lubuskie",
  "Moryń",
  "Cedynia",
  "Osinów Dolny",
  "Pyrzyce",
  "Lipiany",
  "Droga ekspresowa S3",
  "Autostrada A2",
  "Autostrada A12 (Niemcy)",
  "Autostrada A10 (Berliner Ring)",
]) {
  return {
    "@type": ["AutoRepair", "EmergencyService", "AutomotiveBusiness", "LocalBusiness"],
    "@id": `${SITE}/#business`,
    name: BRAND_NAME,
    legalName: LEGAL_NAME,
    alternateName: [
      "CarBoss Natan Tomaszewski",
      "Pomoc Drogowa CarBoss Cychry",
      "CarBoss24",
      "Wulkanizacja Laweta 24",
    ],
    description:
      "Całodobowa pomoc drogowa 24/7, holowanie lawetą, mobilna wulkanizacja (osobowe, busy, TIR), wyciąganie z rowu, awaryjne odpalanie, dowóz paliwa oraz stacjonarny warsztat samochodowy przy ul. Słonecznej 3A w Cychrach. Obsługujemy Cychry, Dębno, Kostrzyn nad Odrą, Gorzów Wielkopolski, Myślibórz, Słubice, Świecko oraz trasy S3, A2, A12 i A10.",
    url: `${SITE}/`,
    telephone: PHONE_SCHEMA,
    logo: {
      "@type": "ImageObject",
      url: LOGO.absolutePng,
      width: 132,
      height: 200,
    },
    image: [
      OG_IMAGE.url,
      ...FLEET_GALLERY.slice(0, 6).map((p) => `${SITE}${p.full1280}`),
    ],
    founder: { "@id": `${SITE}/#founder` },
    priceRange: "$$",
    currenciesAccepted: "PLN, EUR",
    paymentAccepted: "Cash, Credit Card, BLIK, Bank Transfer, OC sprawcy",
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS.street,
      postalCode: ADDRESS.postalCode,
      addressLocality: ADDRESS.city,
      addressRegion: ADDRESS.region,
      addressCountry: ADDRESS.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: ADDRESS.lat,
      longitude: ADDRESS.lng,
    },
    serviceArea: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: ADDRESS.lat,
        longitude: ADDRESS.lng,
      },
      geoRadius: 85000,
    },
    areaServed: areaNames.map((name) => ({ "@type": "Place", name })),
    openingHoursSpecification: [
      {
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
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: PHONE_SCHEMA,
        contactType: "emergency",
        areaServed: ["PL", "DE"],
        availableLanguage: ["Polish", "German", "English"],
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
    ],
    knowsAbout: [
      "Pomoc drogowa 24/7",
      "Holowanie pojazdów osobowych i dostawczych",
      "Holowanie bezgotówkowe z OC sprawcy",
      "Mobilna wulkanizacja 24/7 osobowe i TIR",
      "Serwis mobilny TIR na S3, A2 i A12",
      "Wyciąganie pojazdów z rowu",
      "Awaryjne uruchamianie pojazdów 12V i 24V",
      "Dowóz paliwa na trasie",
      "Warsztat mechaniczny i diagnostyka komputerowa OBD",
      "Transport maszyn budowlanych, łodzi i jachtów",
      "Holowanie z Niemiec do Polski (A12, A10, Frankfurt nad Odrą, Küstrin)",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      "@id": `${SITE}/#catalog`,
      name: "Usługi Pomocy Drogowej, Wulkanizacji i Warsztatu CarBoss",
      itemListElement: [
        {
          "@type": "Offer",
          url: `${SITE}/holowanie-laweta`,
          itemOffered: {
            "@type": "Service",
            name: "Holowanie i laweta 24/7",
            description: "Całodobowe holowanie aut osobowych, SUV-ów, busów i dostawczych",
          },
        },
        {
          "@type": "Offer",
          url: `${SITE}/mobilna-wulkanizacja`,
          itemOffered: {
            "@type": "Service",
            name: "Mobilna wulkanizacja 24/7",
            description: "Naprawa przebitych opon i wymiana kół na miejscu awarii (osobowe, busy, TIR)",
          },
        },
        {
          "@type": "Offer",
          url: `${SITE}/serwis-mobilny-tir`,
          itemOffered: {
            "@type": "Service",
            name: "Serwis mobilny TIR i busów",
            description: "Mobilna pomoc drogowa i wulkanizacja ciężarowa na S3, A2, A12 i przy granicy",
          },
        },
        {
          "@type": "Offer",
          url: `${SITE}/wyciaganie-z-rowu`,
          itemOffered: {
            "@type": "Service",
            name: "Wyciąganie pojazdów z rowu",
            description: "Profesjonalna wyciągarka hydrauliczna — rów, błoto, zaspy, pobocze",
          },
        },
        {
          "@type": "Offer",
          url: `${SITE}/awaryjne-odpalanie-dowoz-paliwa`,
          itemOffered: {
            "@type": "Service",
            name: "Awaryjne odpalanie 12V/24V i dowóz paliwa",
            description: "Odpalanie z boostera i kabli, wymiana akumulatora, dowóz paliwa na trasę",
          },
        },
        {
          "@type": "Offer",
          url: `${SITE}/holowanie-z-oc-sprawcy`,
          itemOffered: {
            "@type": "Service",
            name: "Bezgotówkowe holowanie z OC sprawcy",
            description: "Transport powypadkowy finansowany bezpośrednio z polisy OC sprawcy kolizji",
          },
        },
        {
          "@type": "Offer",
          url: `${SITE}/warsztat-mechaniczny-cychry`,
          itemOffered: {
            "@type": "Service",
            name: "Warsztat mechaniczny i wulkanizacja stacjonarna Cychry",
            description: "Diagnostyka OBD, naprawy silnika, zawieszenia, hamulców, klimatyzacji i opon",
          },
        },
        {
          "@type": "Offer",
          url: `${SITE}/transport-maszyn-i-lodzi`,
          itemOffered: {
            "@type": "Service",
            name: "Transport maszyn budowlanych, rolniczych i łodzi",
            description: "Przewóz minikoparek, sprzętu budowlanego, łodzi żaglowych i jachtów",
          },
        },
      ],
    },
    hasMap: OSM_URL,
    sameAs: [MAPS_URL],
  };
}

export function founderNode() {
  return {
    "@type": "Person",
    "@id": `${SITE}/#founder`,
    name: FOUNDER_NAME,
    jobTitle: "Właściciel — Pomoc Drogowa, Laweta i Warsztat CarBoss",
    url: `${SITE}/o-nas`,
    worksFor: { "@id": `${SITE}/#business` },
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${SITE}/#website`,
    url: `${SITE}/`,
    name: `${BRAND_NAME} — Pomoc Drogowa 24/7 i Mobilna Wulkanizacja`,
    description:
      "Całodobowa pomoc drogowa, laweta, mobilna wulkanizacja i warsztat w Cychrach, Dębnie, Kostrzynie nad Odrą, Gorzowie Wielkopolskim, Myśliborzu, Słubicach oraz na trasach S3, A2, A12 i A10.",
    inLanguage: ["pl-PL", "de-DE"],
    publisher: { "@id": `${SITE}/#business` },
  };
}

export function webPageNode(opts: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "ContactPage" | "AboutPage" | "CollectionPage";
  inLanguage?: string;
  dateModified?: string;
}) {
  const url = opts.path === "/" ? `${SITE}/` : `${SITE}${opts.path}`;
  return {
    "@type": opts.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: opts.inLanguage ?? "pl-PL",
    isPartOf: { "@id": `${SITE}/#website` },
    about: { "@id": `${SITE}/#business` },
    dateModified: opts.dateModified ?? SITE_UPDATED_AT,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: OG_IMAGE.url,
      width: OG_IMAGE.width,
      height: OG_IMAGE.height,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "[data-speakable='true']"],
    },
    potentialAction: {
      "@type": "CommunicateAction",
      name: "Zadzwoń po pomoc drogową 24/7",
      target: `tel:${PHONE_SCHEMA}`,
    },
  };
}

export function breadcrumbNode(items: BreadcrumbEntry[]) {
  const last = items[items.length - 1];
  const lastUrl = last.path === "/" ? `${SITE}/` : `${SITE}${last.path}`;
  return {
    "@type": "BreadcrumbList",
    "@id": `${lastUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? `${SITE}/` : `${SITE}${item.path}`,
    })),
  };
}

export function faqNode(items: FaqItem[], path: string) {
  const url = path === "/" ? `${SITE}/` : `${SITE}${path}`;
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function howToNode(opts: {
  path: string;
  name: string;
  description: string;
  totalTime?: string;
  steps: HowToStep[];
}) {
  const url = opts.path === "/" ? `${SITE}/` : `${SITE}${opts.path}`;
  return {
    "@type": "HowTo",
    "@id": `${url}#howto`,
    name: opts.name,
    description: opts.description,
    totalTime: opts.totalTime ?? "PT30M",
    step: opts.steps.map((s, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

export function imageGalleryNode() {
  return {
    "@type": "ImageGallery",
    "@id": `${SITE}/#gallery`,
    name: "Flota lawet i realizacje pomocy drogowej CarBoss Tomaszewski",
    url: `${SITE}/#galeria`,
    associatedMedia: FLEET_GALLERY.map((photo) => ({
      "@type": "ImageObject",
      contentUrl: `${SITE}${photo.full1280}`,
      thumbnailUrl: `${SITE}${photo.thumb640}`,
      name: photo.caption,
      description: photo.alt,
      width: photo.width * 2,
      height: photo.height * 2,
      contentLocation: { "@type": "Place", name: photo.location },
      creditText: BRAND_NAME,
    })),
  };
}

export interface PageHeadOptions {
  path: string;
  title: string;
  description: string;
  ogType?: "website" | "article";
  ogImage?: string;
  ogImageAlt?: string;
  locale?: "pl_PL" | "de_DE";
  geoRegion?: string;
  geoPlacename?: string;
  geoPosition?: string;
  robots?: string;
  alternates?: Array<{ hrefLang: string; href: string }>;
  publishedTime?: string;
  modifiedTime?: string;
  preloadImages?: Array<{ href: string; media?: string; type?: string }>;
  graph: Record<string, unknown>[];
}

export function buildPageHead(opts: PageHeadOptions) {
  const canonicalUrl = opts.path === "/" ? `${SITE}/` : `${SITE}${opts.path}`;
  const ogImg = opts.ogImage ?? OG_IMAGE.url;
  const ogAlt = opts.ogImageAlt ?? opts.title;
  const locale = opts.locale ?? "pl_PL";

  const meta: Array<Record<string, string>> = [
    { title: opts.title },
    { name: "description", content: opts.description },
    {
      name: "robots",
      content:
        opts.robots ??
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { property: "og:site_name", content: BRAND_NAME },
    { property: "og:locale", content: locale },
    { property: "og:type", content: opts.ogType ?? "website" },
    { property: "og:url", content: canonicalUrl },
    { property: "og:title", content: opts.title },
    { property: "og:description", content: opts.description },
    { property: "og:image", content: ogImg },
    { property: "og:image:width", content: String(OG_IMAGE.width) },
    { property: "og:image:height", content: String(OG_IMAGE.height) },
    { property: "og:image:alt", content: ogAlt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: opts.title },
    { name: "twitter:description", content: opts.description },
    { name: "twitter:image", content: ogImg },
    { name: "geo.region", content: opts.geoRegion ?? ADDRESS.regionCode },
    {
      name: "geo.placename",
      content: opts.geoPlacename ?? "Cychry, Dębno, Gorzów Wielkopolski",
    },
    {
      name: "geo.position",
      content: opts.geoPosition ?? `${ADDRESS.lat};${ADDRESS.lng}`,
    },
    {
      name: "ICBM",
      content: (opts.geoPosition ?? `${ADDRESS.lat}, ${ADDRESS.lng}`).replace(";", ", "),
    },
  ];

  if (opts.publishedTime) {
    meta.push({ property: "article:published_time", content: opts.publishedTime });
  }
  if (opts.modifiedTime) {
    meta.push({ property: "article:modified_time", content: opts.modifiedTime });
  }

  const links: Array<Record<string, string>> = [
    { rel: "canonical", href: canonicalUrl },
  ];

  if (opts.alternates) {
    for (const alt of opts.alternates) {
      links.push({ rel: "alternate", hrefLang: alt.hrefLang, href: alt.href });
    }
  }

  if (opts.preloadImages) {
    for (const img of opts.preloadImages) {
      const linkObj: Record<string, string> = {
        rel: "preload",
        as: "image",
        href: img.href,
        fetchPriority: "high",
      };
      if (img.media) linkObj.media = img.media;
      if (img.type) linkObj.type = img.type;
      links.push(linkObj);
    }
  }

  return {
    meta,
    links,
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": opts.graph,
        }),
      },
    ],
  };
}
