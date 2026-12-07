import { useEffect, useState } from "react";
import { CONSENT_EVENT, getConsent, setConsent, type Consent } from "@/lib/consent";

/* Asks once, on every page, before any analytics cookie is set.
 * Accept and Reject carry equal weight, as the ICO expects. */
export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (getConsent() === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (v: Consent) => {
    setOpen(false);
    setConsent(v);
  };

  const button =
    "inline-flex min-h-11 flex-1 items-center justify-center rounded-[10px] px-4 text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1A26]";

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-text"
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-[440px] rounded-2xl bg-white p-5 text-[#0B1A26] shadow-[0_2px_4px_rgba(11,26,38,0.08),0_24px_48px_-12px_rgba(11,26,38,0.35)] ring-1 ring-[#E2E7E5] sm:inset-x-auto sm:left-5 sm:bottom-5 sm:mx-0 sm:p-6"
      style={{ fontFamily: '"Hanken Grotesk", ui-sans-serif, system-ui, sans-serif' }}
    >
      <p id="cookie-title" className="text-[17px] font-semibold tracking-[-0.01em]">
        We use cookies
      </p>
      <p id="cookie-text" className="mt-1.5 text-[15px] leading-relaxed text-[#41505D]">
        Cookies help us see how the site is used and improve it. Accept to allow them, or reject to
        keep only the essentials.{" "}
        <a
          href="/privacy#cookies"
          className="font-medium text-[#0B1A26] underline underline-offset-4"
        >
          Privacy policy
        </a>
      </p>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => choose("denied")}
          className={`${button} bg-[#0B1A26] text-white hover:bg-[#1C2D3A]`}
        >
          Reject all
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className={`${button} bg-[#0B1A26] text-white hover:bg-[#1C2D3A]`}
        >
          Accept all
        </button>
      </div>
    </div>
  );
}
