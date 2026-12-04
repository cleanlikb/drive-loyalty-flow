/* Cookie consent for analytics (Google Analytics, Microsoft Clarity).
 * Nothing analytics-related loads until the visitor accepts. The loader itself
 * lives in the inline script in src/routes/__root.tsx (window.wbLoadAnalytics). */

export const CONSENT_KEY = "wb-consent-v1";
export const CONSENT_EVENT = "wb:cookie-settings";

export type Consent = "granted" | "denied";

declare global {
  interface Window {
    wbLoadAnalytics?: () => void;
  }
}

export function getConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function hasAnalyticsConsent() {
  return getConsent() === "granted";
}

export function setConsent(value: Consent) {
  const before = getConsent();
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* private mode: the choice lasts for this page only */
  }
  if (value === "granted") {
    window.wbLoadAnalytics?.();
    return;
  }
  // Rejected: clear any analytics cookies left over; if consent was withdrawn,
  // reload too so the scripts already running are gone.
  clearAnalyticsCookies();
  if (before === "granted") window.location.reload();
}

/** Re-open the banner so the visitor can change their mind. */
export function openCookieSettings() {
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

function clearAnalyticsCookies() {
  const names = document.cookie
    .split(";")
    .map((c) => c.split("=")[0].trim())
    .filter((n) => /^(_ga|_gid|_gat|_gcl|_clck|_clsk|CLID|MUID|ANONCHK|SM)/.test(n));
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-3).join(".")}`];
  for (const n of names) {
    for (const d of domains) {
      document.cookie = `${n}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}
