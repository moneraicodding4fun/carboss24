import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Phone, ArrowRight, MessageCircle } from "lucide-react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { EmergencyLeadTools } from "../components/EmergencyLeadTools";
import { PHONE, TEL } from "../lib/site-data";
import { buildWhatsAppHref } from "../lib/tracking";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-16 text-foreground">
      <div className="w-full max-w-lg rounded-xl border border-border bg-surface p-8 text-center shadow-2xl">
        <div className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
          Błąd 404 · Pomoc drogowa 24/7
        </div>
        <h1 className="mt-4 font-display text-6xl font-bold text-foreground">404</h1>
        <h2 className="mt-3 font-display text-2xl font-bold text-foreground">
          Nie znaleziono strony — ale laweta działa 24/7
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Szukany adres nie istnieje lub został przeniesiony. Jeśli stoisz z awarią na drodze, zadzwoń od razu — wyjeżdżamy natychmiast z bazy w Cychrach.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={TEL}
            data-cta="404_emergency_call"
            className="pulse-red inline-flex items-center justify-center gap-2 rounded-md bg-[var(--gradient-red)] px-5 py-3.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-red)]"
          >
            <Phone className="h-4 w-4" />
            Zadzwoń 24/7: {PHONE}
          </a>
          <a
            href={buildWhatsAppHref()}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="404_whatsapp"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-emerald-500/45 bg-emerald-600/15 px-5 py-3.5 text-sm font-bold text-emerald-400 hover:bg-emerald-600/25"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp + GPS
          </a>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-2 border-t border-border pt-6 text-left text-xs">
          {[
            { to: "/", label: "Strona główna" },
            { to: "/cennik", label: "Cennik 2026" },
            { to: "/obszar-dzialania", label: "Obszar działania (16 miast)" },
            { to: "/poradnik", label: "Poradnik kierowcy" },
            { to: "/holowanie-laweta", label: "Holowanie i laweta" },
            { to: "/mobilna-wulkanizacja", label: "Mobilna wulkanizacja" },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-center justify-between rounded-md border border-border bg-surface-elevated px-3 py-2.5 font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <span>{item.label}</span>
              <ArrowRight className="h-3.5 w-3.5 text-primary" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
      <div className="w-full max-w-md rounded-xl border border-border bg-surface p-8 text-center">
        <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
          Wystąpił chwilowy błąd strony
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Spróbuj odświeżyć stronę lub zadzwoń bezpośrednio pod nasz numer alarmowy 24/7.
        </p>
        <div className="mt-6 flex flex-col gap-2.5">
          <a
            href={TEL}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[var(--gradient-red)] px-4 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-red)]"
          >
            <Phone className="h-4 w-4" />
            Zadzwoń 24/7: {PHONE}
          </a>
          <div className="flex justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                router.invalidate();
                reset();
              }}
              className="inline-flex items-center justify-center rounded-md border border-border bg-surface-elevated px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary"
            >
              Spróbuj ponownie
            </button>
            <a
              href="/"
              className="inline-flex items-center justify-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary"
            >
              Strona główna
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#E31B23" },
      { name: "author", content: "CarBoss Natan Tomaszewski" },
      { name: "format-detection", content: "telephone=yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: appCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "Poradnik Kierowcy — CarBoss Tomaszewski",
        href: "https://www.wulkanizacjalaweta24.pl/feed.xml",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pl">
      <head>
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-NHCJTG7C');",
          }}
        />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-M6WHMB3X13" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-M6WHMB3X13',{send_page_view:true});",
          }}
        />
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NHCJTG7C"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <EmergencyLeadTools />
    </QueryClientProvider>
  );
}
