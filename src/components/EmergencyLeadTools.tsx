import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  PhoneCall,
  X,
} from "lucide-react";
import {
  buildSmsHref,
  buildWhatsAppHref,
  CARBOSS_PHONE,
  CARBOSS_TEL,
  requestDriverGps,
  submitCallbackRequest,
  trackCarbossLead,
  type GpsLocation,
} from "@/lib/tracking";

const ISSUE_OPTIONS = [
  "Laweta / Holowanie",
  "Przebita opona (Wulkanizacja)",
  "Akumulator / Paliwo",
  "Wyciąganie z rowu",
  "Warsztat / Mechanik",
] as const;

const OPEN_MODAL_EVENT = "carboss:open-callback-modal";

export function openCallbackModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_MODAL_EVENT));
  }
}

export function EmergencyLeadTools() {
  const [modalOpen, setModalOpen] = useState(false);
  const [callerPhone, setCallerPhone] = useState("");
  const [issueType, setIssueType] = useState<string>(ISSUE_OPTIONS[0]);
  const [gps, setGps] = useState<GpsLocation | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{ ok: boolean; msg: string } | null>(null);
  const [quickBusy, setQuickBusy] = useState<"wa" | "sms" | null>(null);

  // Global auto-tracker for every tel:/sms:/wa.me link on all routes + custom open trigger
  useEffect(() => {
    const onOpen = () => {
      setSubmitState(null);
      setModalOpen(true);
    };
    const onClick = (ev: MouseEvent) => {
      const target = ev.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor || anchor.hasAttribute("data-carboss-tracked")) return;
      const href = (anchor.getAttribute("href") || "").trim();
      const label = (anchor.getAttribute("data-cta") || anchor.textContent || "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 100);
      if (/^tel:/i.test(href)) {
        trackCarbossLead({
          eventType: "phone_click",
          phoneTarget: href.replace(/^tel:/i, ""),
          ctaLabel: label || "tel_link",
        });
      } else if (/^sms:/i.test(href)) {
        trackCarbossLead({
          eventType: "sms_gps",
          phoneTarget: href.replace(/^sms:/i, "").split(/[?&]/)[0],
          ctaLabel: label || "sms_link",
        });
      } else if (/wa\.me\/|api\.whatsapp\.com/i.test(href)) {
        trackCarbossLead({
          eventType: "whatsapp_click",
          ctaLabel: label || "whatsapp_link",
        });
      }
    };

    window.addEventListener(OPEN_MODAL_EVENT, onOpen);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener(OPEN_MODAL_EVENT, onOpen);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  const handleAttachGps = async () => {
    setGpsLoading(true);
    setGpsError(null);
    const loc = await requestDriverGps();
    setGpsLoading(false);
    if (!loc) {
      setGpsError("Nie udało się pobrać GPS (zablokowana zgoda) — możesz wysłać zgłoszenie bez pinezki.");
      return;
    }
    setGps(loc);
  };

  const handleQuickChannel = async (channel: "wa" | "sms", sourceLabel: string) => {
    setQuickBusy(channel);
    const loc = gps ?? (await requestDriverGps(4500));
    if (loc) setGps(loc);
    setQuickBusy(null);

    if (channel === "wa") {
      trackCarbossLead({
        eventType: "whatsapp_click",
        ctaLabel: sourceLabel,
        gpsCoords: loc?.coordsText,
        gpsMapsUrl: loc?.mapsUrl,
      });
      window.open(buildWhatsAppHref(loc?.mapsUrl, issueType), "_blank", "noopener,noreferrer");
    } else {
      trackCarbossLead({
        eventType: "sms_gps",
        ctaLabel: sourceLabel,
        gpsCoords: loc?.coordsText,
        gpsMapsUrl: loc?.mapsUrl,
      });
      window.location.href = buildSmsHref(loc?.mapsUrl);
    }
  };

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = callerPhone.replace(/\D/g, "");
    if (digits.length < 7) {
      setSubmitState({ ok: false, msg: "Wpisz swój poprawny numer telefonu (min. 7 cyfr)." });
      return;
    }
    setSubmitting(true);
    setSubmitState(null);
    const res = await submitCallbackRequest({
      callerPhone: callerPhone.trim(),
      issueType,
      gpsCoords: gps?.coordsText,
      gpsMapsUrl: gps?.mapsUrl,
    });
    setSubmitting(false);
    if (res.ok) {
      setSubmitState({
        ok: true,
        msg: "Zgłoszenie wysłane! Oddzwonimy najszybciej jak to możliwe (zwykle w 2 min). Pilne? Kliknij Zadzwoń poniżej.",
      });
      setCallerPhone("");
    } else {
      setSubmitState({ ok: false, msg: res.error || "Błąd wysyłki — zadzwoń 789 225 792." });
    }
  };

  return (
    <>
      {/* Mobile Sticky Conversion Bar — always visible on every route */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border/80 bg-background/95 p-2 backdrop-blur-xl md:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-[1.45fr_0.9fr_0.95fr] gap-2">
          <a
            href={CARBOSS_TEL}
            data-cta="sticky_mobile_call"
            className="pulse-red flex items-center justify-center gap-2 rounded-lg bg-[var(--gradient-red)] px-3 py-3.5 text-center font-display text-sm font-bold tracking-wide text-primary-foreground shadow-[var(--shadow-red-lg)]"
          >
            <Phone className="h-4 w-4 shrink-0 animate-pulse" />
            <span>ZADZWOŃ</span>
          </a>

          <button
            type="button"
            disabled={quickBusy !== null}
            onClick={() => void handleQuickChannel("wa", "sticky_mobile_whatsapp_gps")}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-emerald-500/45 bg-emerald-600/20 px-2.5 py-3.5 text-xs font-bold text-emerald-400 transition-colors hover:bg-emerald-600/30 disabled:opacity-70"
          >
            {quickBusy === "wa" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <MessageCircle className="h-4 w-4 shrink-0" />
            )}
            <span>WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSubmitState(null);
              setModalOpen(true);
            }}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-primary/50 bg-surface-elevated px-2.5 py-3.5 text-xs font-bold text-foreground transition-colors hover:border-primary"
          >
            <MapPin className="h-4 w-4 shrink-0 text-primary" />
            <span>GPS / 2m</span>
          </button>
        </div>
      </div>

      {/* Desktop Floating Action Dock */}
      <div className="fixed bottom-5 right-5 z-40 hidden flex-col items-end gap-2.5 md:flex">
        <button
          type="button"
          onClick={() => {
            setSubmitState(null);
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-background/95 px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-foreground shadow-lg backdrop-blur-xl transition-all hover:scale-[1.03] hover:border-primary"
        >
          <Clock className="h-4 w-4 text-primary" />
          Oddzwonimy w 2 min / GPS
        </button>

        <div className="flex items-center gap-2">
          <a
            href={buildWhatsAppHref()}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="floating_desktop_whatsapp"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/50 bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <a
            href={CARBOSS_TEL}
            data-cta="floating_desktop_call"
            className="pulse-red inline-flex items-center gap-2.5 rounded-full bg-[var(--gradient-red)] px-5 py-3 text-sm font-bold tracking-wide text-primary-foreground shadow-[var(--shadow-red-lg)] transition-transform hover:scale-[1.03]"
          >
            <PhoneCall className="h-4 w-4" />
            {CARBOSS_PHONE}
          </a>
        </div>
      </div>

      {/* Fast Emergency Callback + GPS Pin Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/80 p-3 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="carboss-callback-title"
            className="w-full max-w-md overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border bg-surface-elevated px-5 py-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                  Pomoc drogowa CarBoss 24/7
                </div>
                <h2 id="carboss-callback-title" className="font-display text-xl font-bold">
                  Oddzwonimy w 2 min lub wyślij pinezkę GPS
                </h2>
              </div>
              <button
                type="button"
                aria-label="Zamknij"
                onClick={() => setModalOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {submitState?.ok ? (
                <div className="space-y-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm">
                  <div className="flex items-start gap-2.5 text-emerald-400">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                    <p className="font-medium leading-relaxed">{submitState.msg}</p>
                  </div>
                  <a
                    href={CARBOSS_TEL}
                    data-cta="modal_post_submit_call"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--gradient-red)] px-4 py-3 font-display text-base font-bold text-primary-foreground shadow-[var(--shadow-red)]"
                  >
                    <Phone className="h-4 w-4" />
                    ZADZWOŃ OD RAZU: {CARBOSS_PHONE}
                  </a>
                </div>
              ) : (
                <form onSubmit={handleCallbackSubmit} className="space-y-4">
                  <div>
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      1. Czego potrzebujesz?
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {ISSUE_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setIssueType(opt)}
                          className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                            issueType === opt
                              ? "border-primary bg-primary/15 text-primary"
                              : "border-border bg-surface-elevated text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="carboss-caller-phone"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      2. Twój numer telefonu (oddzwonimy od razu)
                    </label>
                    <input
                      id="carboss-caller-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      value={callerPhone}
                      onChange={(e) => setCallerPhone(e.target.value)}
                      placeholder="np. 600 123 456"
                      className="w-full rounded-lg border border-border bg-background px-4 py-3 text-base font-semibold text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <button
                      type="button"
                      disabled={gpsLoading}
                      onClick={() => void handleAttachGps()}
                      className={`flex w-full items-center justify-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                        gps
                          ? "border-emerald-500/45 bg-emerald-500/12 text-emerald-400"
                          : "border-border bg-surface-elevated text-foreground hover:border-primary/60"
                      }`}
                    >
                      {gpsLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <MapPin className="h-4 w-4 text-primary" />
                      )}
                      {gps
                        ? `Pinezka GPS dołączona (${gps.coordsText}) ✓`
                        : gpsLoading
                          ? "Pobieranie dokładnej lokalizacji GPS..."
                          : "Dołącz moją lokalizację GPS (opcjonalnie — idealne na S3)"}
                    </button>
                    {gpsError && <p className="mt-1.5 text-xs text-amber-400">{gpsError}</p>}
                  </div>

                  {submitState && !submitState.ok && (
                    <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-400">
                      {submitState.msg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--gradient-red)] px-5 py-3.5 font-display text-base font-bold tracking-wide text-primary-foreground shadow-[var(--shadow-red-lg)] transition-transform hover:scale-[1.01] disabled:opacity-70"
                  >
                    {submitting ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <PhoneCall className="h-5 w-5" />
                    )}
                    {submitting ? "WYSYŁANIE ZGŁOSZENIA..." : "ZAMÓW ODDZWONIENIE W 2 MIN"}
                  </button>
                </form>
              )}

              <div className="border-t border-border pt-4">
                <div className="mb-2.5 text-center text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Albo wyślij pinezkę GPS bezpośrednio do kierowcy:
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={quickBusy !== null}
                    onClick={() => void handleQuickChannel("wa", "modal_whatsapp_gps")}
                    className="flex items-center justify-center gap-2 rounded-lg border border-emerald-500/45 bg-emerald-600/15 px-3 py-2.5 text-xs font-bold text-emerald-400 hover:bg-emerald-600/25 disabled:opacity-70"
                  >
                    {quickBusy === "wa" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <MessageCircle className="h-4 w-4" />
                    )}
                    WhatsApp + GPS
                  </button>
                  <button
                    type="button"
                    disabled={quickBusy !== null}
                    onClick={() => void handleQuickChannel("sms", "modal_sms_gps")}
                    className="flex items-center justify-center gap-2 rounded-lg border border-sky-500/45 bg-sky-500/15 px-3 py-2.5 text-xs font-bold text-sky-400 hover:bg-sky-500/25 disabled:opacity-70"
                  >
                    {quickBusy === "sms" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <MessageSquare className="h-4 w-4" />
                    )}
                    SMS z pinezką
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
