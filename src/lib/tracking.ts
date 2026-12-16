export const CARBOSS_DOMAIN = "wulkanizacjalaweta24.pl";
export const CARBOSS_PHONE = "789 225 792";
export const CARBOSS_PHONE_INTL = "+48789225792";
export const CARBOSS_TEL = "tel:+48789225792";
export const CARBOSS_WA_NUMBER = "48789225792";

const BRAVEXO_TRACK_ENDPOINT = "https://bravexo.pl/api/public/track-lead";

export type CarbossLeadEventType =
  | "phone_click"
  | "sms_gps"
  | "whatsapp_click"
  | "callback_request";

export type TrackLeadPayload = {
  eventType: CarbossLeadEventType;
  ctaLabel?: string;
  phoneTarget?: string;
  callerPhone?: string;
  issueType?: string;
  gpsCoords?: string;
  gpsMapsUrl?: string;
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

function getUtm(key: string): string | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    return new URLSearchParams(window.location.search).get(key) || undefined;
  } catch {
    return undefined;
  }
}

function detectDevice(): "mobile" | "tablet" | "desktop" {
  if (typeof window === "undefined") return "desktop";
  const w = window.innerWidth || 0;
  if (w > 0 && w < 768) return "mobile";
  if (w >= 768 && w < 1024) return "tablet";
  return "desktop";
}

function fireGa4Event(payload: TrackLeadPayload) {
  if (typeof window === "undefined") return;
  const pagePath = window.location.pathname || "/";
  const gaEventName =
    payload.eventType === "phone_click"
      ? "phone_call_click"
      : payload.eventType === "sms_gps"
        ? "sms_gps_click"
        : payload.eventType === "whatsapp_click"
          ? "whatsapp_click"
          : "callback_request";

  const params = {
    event_category: "lead",
    event_label: payload.ctaLabel || payload.eventType,
    lead_type: payload.eventType,
    page_path: pagePath,
    issue_type: payload.issueType,
  };

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", gaEventName, params);
      window.gtag("event", "generate_lead", params);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: gaEventName, ...params });
      window.dataLayer.push({ event: "generate_lead", ...params });
    }
  } catch {
    // Ignore analytics errors so user actions are never interrupted
  }
}

function buildBody(payload: TrackLeadPayload) {
  return {
    domain: CARBOSS_DOMAIN,
    eventType: payload.eventType,
    pagePath: typeof window !== "undefined" ? window.location.pathname || "/" : "/",
    ctaLabel: payload.ctaLabel,
    phoneTarget: payload.phoneTarget || CARBOSS_PHONE_INTL,
    callerPhone: payload.callerPhone,
    issueType: payload.issueType,
    gpsCoords: payload.gpsCoords,
    gpsMapsUrl: payload.gpsMapsUrl,
    referrer: typeof document !== "undefined" ? document.referrer || undefined : undefined,
    utmSource: getUtm("utm_source"),
    utmMedium: getUtm("utm_medium"),
    utmCampaign: getUtm("utm_campaign"),
    deviceType: detectDevice(),
  };
}

/**
 * Fires a non-blocking 1st-party beacon to Bravexo + GA4 conversion events.
 * Safe to invoke right before tel:/sms:/wa.me navigation.
 */
export function trackCarbossLead(payload: TrackLeadPayload): void {
  fireGa4Event(payload);
  if (typeof window === "undefined") return;

  const raw = JSON.stringify(buildBody(payload));
  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([raw], { type: "text/plain;charset=UTF-8" });
      if (navigator.sendBeacon(BRAVEXO_TRACK_ENDPOINT, blob)) {
        return;
      }
    }
  } catch {
    // Fallback to keepalive fetch
  }

  try {
    void fetch(BRAVEXO_TRACK_ENDPOINT, {
      method: "POST",
      mode: "cors",
      keepalive: true,
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: raw,
    }).catch(() => {});
  } catch {
    // Ignore network errors on beacon
  }
}

/**
 * Awaited submission for the "Oddzwonimy w 2 min" modal so the driver gets
 * honest confirmation that Natan & Bravexo received the request.
 */
export async function submitCallbackRequest(input: {
  callerPhone: string;
  issueType?: string;
  gpsCoords?: string;
  gpsMapsUrl?: string;
}): Promise<{ ok: boolean; error?: string }> {
  const payload: TrackLeadPayload = {
    eventType: "callback_request",
    ctaLabel: "callback_modal_2min",
    callerPhone: input.callerPhone,
    issueType: input.issueType,
    gpsCoords: input.gpsCoords,
    gpsMapsUrl: input.gpsMapsUrl,
  };
  fireGa4Event(payload);

  try {
    const res = await fetch(BRAVEXO_TRACK_ENDPOINT, {
      method: "POST",
      mode: "cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildBody(payload)),
    });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (!res.ok || !data.ok) {
      return {
        ok: false,
        error: data.error || "Nie udało się wysłać zgłoszenia. Zadzwoń bezpośrednio pod 789 225 792.",
      };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Brak zasięgu sieci. Kliknij poniżej, aby zadzwonić bezpośrednio pod 789 225 792.",
    };
  }
}

export type GpsLocation = {
  coordsText: string;
  mapsUrl: string;
};

export function requestDriverGps(timeoutMs = 7000): Promise<GpsLocation | null> {
  return new Promise((resolve) => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      resolve(null);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        resolve({
          coordsText: `${lat}, ${lng}`,
          mapsUrl: `https://maps.google.com/?q=${lat},${lng}`,
        });
      },
      () => resolve(null),
      { enableHighAccuracy: true, timeout: timeoutMs, maximumAge: 60_000 },
    );
  });
}

export function buildSmsHref(mapsUrl?: string): string {
  const text = mapsUrl
    ? `Pomoc drogowa CarBoss - potrzebuję pomocy 24/7. Moja lokalizacja GPS: ${mapsUrl}`
    : "Pomoc drogowa CarBoss - potrzebuję pomocy 24/7. Moja lokalizacja: ";
  const isIos =
    typeof navigator !== "undefined" && /iPad|iPhone|iPod/i.test(navigator.userAgent || "");
  const sep = isIos ? "&" : "?";
  return `sms:${CARBOSS_PHONE_INTL}${sep}body=${encodeURIComponent(text)}`;
}

export function buildWhatsAppHref(mapsUrl?: string, issueType?: string): string {
  const parts = ["Dzień dobry CarBoss, potrzebuję pomocy 24/7."];
  if (issueType) parts.push(`Usterka: ${issueType}.`);
  if (mapsUrl) parts.push(`Moja lokalizacja GPS: ${mapsUrl}`);
  return `https://wa.me/${CARBOSS_WA_NUMBER}?text=${encodeURIComponent(parts.join(" "))}`;
}
