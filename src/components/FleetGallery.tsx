import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { FLEET_GALLERY } from "@/lib/site-data";

export function FleetGallery({
  eyebrow = "Galeria",
  title = "Nasza Flota i Prawdziwe Realizacje",
  subtitle = "Prawdziwe zdjęcia naszych lawet i transportów — od osobówek i busów, przez maszyny budowlane, po łodzie i jachty. Kliknij, aby powiększyć.",
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const next = () =>
    setLightbox((i) => (i === null ? null : (i + 1) % FLEET_GALLERY.length));
  const prev = () =>
    setLightbox((i) =>
      i === null ? null : (i - 1 + FLEET_GALLERY.length) % FLEET_GALLERY.length,
    );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <section id="galeria" className="relative border-t border-border/60 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {eyebrow}
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
              {title}
            </h2>
            <p className="mt-4 text-muted-foreground">{subtitle}</p>
          </div>
          <div className="hidden gap-2 md:flex">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Poprzednie zdjęcia"
              className="grid h-11 w-11 place-items-center rounded-md border border-border bg-surface transition-colors hover:border-primary hover:text-primary"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Następne zdjęcia"
              className="grid h-11 w-11 place-items-center rounded-md border border-border bg-surface transition-colors hover:border-primary hover:text-primary"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]"
        >
          {FLEET_GALLERY.map((photo, i) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightbox(i)}
              className="group relative aspect-[4/3] w-[85%] shrink-0 snap-start overflow-hidden rounded-lg border border-border bg-surface sm:w-[60%] md:w-[42%] lg:w-[32%]"
            >
              <picture>
                <source
                  type="image/webp"
                  srcSet={`${photo.thumb640} 640w, ${photo.full1280} 1280w`}
                  sizes="(max-width: 640px) 85vw, (max-width: 1024px) 42vw, 32vw"
                />
                <img
                  src={photo.fallbackJpg}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </picture>
              <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/15 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-left">
                <div className="inline-flex items-center gap-1 rounded bg-background/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary backdrop-blur">
                  <MapPin className="h-3 w-3" />
                  {photo.location}
                </div>
                <p className="mt-1 text-xs font-medium text-foreground/95 line-clamp-2">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={FLEET_GALLERY[lightbox].caption}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            aria-label="Zamknij podgląd"
            onClick={() => setLightbox(null)}
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-md border border-white/20 bg-black/60 text-white hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Poprzednie zdjęcie"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-4 grid h-12 w-12 place-items-center rounded-md border border-white/20 bg-black/60 text-white hover:bg-white/10"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <figure
            className="flex max-h-[90vh] max-w-[90vw] flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={FLEET_GALLERY[lightbox].full1280}
              alt={FLEET_GALLERY[lightbox].alt}
              className="max-h-[78vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
            />
            <figcaption className="rounded-full bg-black/70 px-4 py-1.5 text-center text-xs font-medium text-white">
              {FLEET_GALLERY[lightbox].caption} ({lightbox + 1} / {FLEET_GALLERY.length})
            </figcaption>
          </figure>
          <button
            type="button"
            aria-label="Następne zdjęcie"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-4 grid h-12 w-12 place-items-center rounded-md border border-white/20 bg-black/60 text-white hover:bg-white/10"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
