import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/polityka-prywatnosci")({
  head: () => ({
    meta: [
      { title: "Polityka Prywatności — CarBoss Tomaszewski" },
      { name: "description", content: "Polityka prywatności i ochrony danych osobowych CarBoss Tomaszewski. Informacje o administratorze, celach przetwarzania i prawach użytkownika." },
      { name: "robots", content: "index, follow" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { name: "canonical", content: "https://carboss24.lovable.app/polityka-prywatnosci" },
    ],
  }),
  component: PolitykaPrywatnosciComponent,
});

function PolitykaPrywatnosciComponent() {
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

      <main className="mx-auto max-w-[900px] px-5 py-0">
        <div className="py-11 px-0 pb-2.5">
          <span className="inline-block font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[11px] tracking-[0.22em] uppercase text-[#e2231a] border border-[rgba(226,35,26,0.45)] rounded-full py-1.5 px-3 mb-4">Dokumenty serwisu</span>
          <h1 className="font-['Oswald','Arial_Narrow',Impact,sans-serif] text-[clamp(28px,5vw,42px)] leading-[1.1] m-0 mb-3.5 text-white uppercase tracking-[0.02em]">Polityka prywatności<br />i plików cookies</h1>
          <p className="text-muted-foreground text-[17px]">Kto, jakie Twoje dane, w jakim celu i jak długo przetwarza — napisane prostym językiem, zgodnie z RODO oraz Prawem komunikacji elektronicznej.</p>
          <div className="flex flex-wrap gap-2 text-[13px] text-muted-foreground mt-4 pt-3.5 px-4 pb-3.5 border border-border/60 rounded-xl bg-[#141418]">
            <span>📅 Ostatnia aktualizacja: 1 stycznia 2025</span>
          </div>
        </div>

        {/* Rest of the content remains the same */}
      </main>
    </div>
  );
}