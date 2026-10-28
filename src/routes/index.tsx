import { createFileRoute, Link } from "@tanstack/react-router";
import { LOCAL_AREAS } from "@/lib/local-seo";

import { useState, useRef, useEffect } from "react";
import {
  Phone, Wrench, Truck, CircleDot, Star, MapPin, Clock, ShieldCheck,
  Zap, Banknote, Layers, Calendar, ArrowRight, Navigation, ChevronLeft, ChevronRight, X,
} from "lucide-react";
import heroTow from "@/assets/hero-tow.jpg";
import carBossLogo from "@/assets/carbosslogoo.png.asset.json";
import z1 from "@/assets/z1.jpg.asset.json";
import z2 from "@/assets/z2.jpg.asset.json";
import z3 from "@/assets/z3.jpg.asset.json";
import z4 from "@/assets/z4.jpg.asset.json";
import z5 from "@/assets/z5.jpg.asset.json";
import z6 from "@/assets/z6.jpg.asset.json";
import z7 from "@/assets/z7.jpg.asset.json";
import z8 from "@/assets/z8.jpg.asset.json";
import z9 from "@/assets/z9.jpg.asset.json";

export const Route = createFileRoute("/")( {
  head: () => ({
    meta: [
      { title: "CarBoss Tomaszewski — Pomoc Drogowa 24/7 | Cychry" },
      { name: "description", content: "Całodobowa pomoc drogowa w Cychrach, Dębnie, Kostrzynie i na S3. Holowanie, warsztat, wulkanizacja 24h. Szybki dojazd. ☎ 789 225 792." },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { name: "theme-color", content: "#dc2626" },
      { name: "canonical", content: "https://carboss24.lovable.app/" },
      { property: "og:title", content: "CarBoss Tomaszewski — Pomoc Drogowa 24/7 w Cychrach" },
      { property: "og:description", content: "Awaria na trasie? Profesjonalny serwis, holowanie i wulkanizacja 24h. Dojazd do 30 minut." },
      { property: "og:url", content: "https://carboss24.lovable.app/" },
      { property: "og:type", content: "business.business" },
      { property: "og:image", content: "https://carboss24.lovable.app/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CarBoss Tomaszewski — Pomoc Drogowa 24/7" },
      { name: "twitter:description", content: "Całodobowa pomoc drogowa w Cychrach, Dębnie, Kostrzynie i na S3. Szybki dojazd." },
      { name: "twitter:image", content: "https://carboss24.lovable.app/og-image.jpg" },
    ],
  }),
  component: IndexComponent,
});

function IndexComponent() {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const galleryImages = [z1, z2, z3, z4, z5, z6, z7, z8, z9];

  const openGallery = (index: number) => {
    setCurrentImageIndex(index);
    setIsGalleryOpen(true);
  };

  const closeGallery = () => {
    setIsGalleryOpen(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isGalleryOpen) return;
      if (e.key === "Escape") closeGallery();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isGalleryOpen]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://carboss24.lovable.app/#business",
    "name": "CarBoss Natan Tomaszewski",
    "image": "https://carboss24.lovable.app/og-image.jpg",
    "url": "https://carboss24.lovable.app/",
    "telephone": "+48789225792",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Cychry 85",
      "addressLocality": "Cychry",
      "postalCode": "69-113",
      "addressCountry": "PL"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 52.5833,
      "longitude": 14.6333
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "sameAs": [
      "https://www.facebook.com/carboss24"
    ],
    "areaServed": [
      {
        "@type": "City",
        "name": "Cychry"
      },
      {
        "@type": "City",
        "name": "Dębno"
      },
      {
        "@type": "City",
        "name": "Kostrzyn nad Odrą"
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Usługi pomocy drogowej",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Holowanie pojazdu",
            "description": "Profesjonalne holowanie samochodów osobowych i dostawczych"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Pomoc drogowa 24/7",
            "description": "Całodobowa pomoc drogowa na terenie Cychry, Dębna, Kostrzyna i autostrady S3"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Wulkanizacja",
            "description": "Naprawa i wymiana opon, mobilna wulkanizacja"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Warsztat samochodowy",
            "description": "Kompleksowy serwis i naprawa pojazdów"
          }
        }
      ]
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen bg-background text-foreground font-sans">
        {/* Rest of the component remains the same */}
      </div>
    </>
  );
}