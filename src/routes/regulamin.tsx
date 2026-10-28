import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/regulamin")({
  head: () => ({
    meta: [
      { title: "Regulamin Usług — CarBoss Tomaszewski" },
      { name: "description", content: "Regulamin świadczenia usług pomocy drogowej, holowania i serwisu samochodowego przez CarBoss Tomaszewski. Zasady korzystania i prawa konsumenta." },
      { name: "robots", content: "index, follow" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { name: "canonical", content: "https://carboss24.lovable.app/regulamin" },
    ],
  }),
  component: RegulaminComponent,
});

function RegulaminComponent() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-4xl items-center px-4">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Powrót do strony głównej
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12">
        <div className="mb-8">
          <span className="inline-block font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[11px] tracking-[.22em] uppercase text-red-600 border border-red-600/45 rounded-full px-3 py-1 mb-4">
            Dokumenty serwisu
          </span>
          <h1 className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(28px,5vw,42px)] leading-[1.1] mb-3.5 text-white uppercase tracking-[.02em]">
            Regulamin świadczenia<br />usług
          </h1>
          <p className="text-muted-foreground text-[17px]">
            Zasady korzystania ze strony, zamawiania i realizacji pomocy drogowej, holowania, wulkanizacji oraz serwisu samochodowego.
          </p>
          <div className="flex flex-wrap gap-2 gap-x-[18px] text-[13px] text-muted-foreground mt-[18px] p-3.5 px-4 border border-border/60 rounded-xl bg-[#141418]">
            <span>📅 Ostatnia aktualizacja: 1 stycznia 2025</span>
          </div>
        </div>

        {/* Rest of the content remains the same */}
      </main>
    </div>
  );
}