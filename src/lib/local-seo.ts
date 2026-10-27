export const PHONE = "789 225 792";
export const TEL = "tel:+48789225792";

export type LocalArea = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
};

export const LOCAL_AREAS: LocalArea[] = [
  {
    slug: "pomoc-drogowa-cychry",
    name: "Cychry",
    metaTitle: "Pomoc Drogowa w Cychrach 24/7 — CarBoss Tomaszewski | Holowanie",
    metaDescription: "Pomoc drogowa w Cychrach 24/7. Holowanie, uruchomienie auta, transport lawetą, warsztat. Szybki dojazd 20-30 min. ☎ 789 225 792",
    keywords: ["pomoc drogowa cychry", "holowanie cychry", "wulkanizacja cychry", "warsztat cychry"],
  },
  {
    slug: "pomoc-drogowa-debno",
    name: "Dębno",
    metaTitle: "Pomoc Drogowa w Dębnie 24/7 — CarBoss Tomaszewski | Holowanie",
    metaDescription: "Pomoc drogowa w Dębnie 24/7. Holowanie, uruchomienie auta, transport lawetą, serwis. Dojazd do 30 min. ☎ 789 225 792",
    keywords: ["pomoc drogowa dębno", "holowanie dębno", "wulkanizacja dębno", "warsztat dębno"],
  },
  {
    slug: "pomoc-drogowa-kostrzyn-nad-odra",
    name: "Kostrzyn nad Odrą",
    metaTitle: "Pomoc Drogowa w Kostrzynie 24/7 — CarBoss Tomaszewski | Holowanie",
    metaDescription: "Pomoc drogowa w Kostrzynie nad Odrą 24/7. Holowanie, uruchomienie, transport lawetą, warsztat samochodowy. Szybki dojazd. ☎ 789 225 792",
    keywords: ["pomoc drogowa kostrzyn", "holowanie kostrzyn", "wulkanizacja kostrzyn", "warsztat kostrzyn"],
  },
  {
    slug: "pomoc-drogowa-autostrada-s3",
    name: "Autostrada S3",
    metaTitle: "Pomoc Drogowa na Autostradzie S3 24/7 — CarBoss Tomaszewski",
    metaDescription: "Pomoc drogowa na autostradzie S3 24/7. Holowanie, uruchomienie, transport lawetą. Szybka odpowiedź 20-30 minut. ☎ 789 225 792",
    keywords: ["pomoc drogowa s3", "holowanie s3", "pomoc autostrada s3", "pomocy drogowej s3"],
  },
];

export const areaBySlug = (slug: string): LocalArea | undefined => {
  return LOCAL_AREAS.find((area) => area.slug === slug);
};

export const areaHead = (slug: string) => {
  const area = areaBySlug(slug);

  if (!area) {
    return {
      meta: [
        { title: "404 - Strona nie znaleziona" },
        { name: "description", content: "Strona nie znaleziona" },
      ],
    };
  }

  return {
    meta: [
      { title: area.metaTitle },
      { name: "description", content: area.metaDescription },
      { name: "keywords", content: area.keywords.join(", ") },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { name: "robots", content: "index, follow" },
      { name: "canonical", content: `https://carboss24.lovable.app/${area.slug}` },
      { property: "og:title", content: area.metaTitle },
      { property: "og:description", content: area.metaDescription },
      { property: "og:url", content: `https://carboss24.lovable.app/${area.slug}` },
      { property: "og:type", content: "business.business" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: area.metaTitle },
      { name: "twitter:description", content: area.metaDescription },
    ],
  };
};