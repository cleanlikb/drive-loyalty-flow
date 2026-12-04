import type { CSSProperties } from "react";

/* Shared by the public marketing pages (landing, book a demo). The app keeps its own theme. */

/** Short booking link: the fallback when the embedded calendar can't load. */
export const DEMO_CALENDAR_URL = "https://calendar.app.google/tjezLnaDgZ53Dhc78";
/** The same Google Calendar booking page, in Google's embeddable form. */
export const DEMO_EMBED_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2LiPKYZiUscH4Lk2EAdgJj5I1flrVZqivJvW22tBGBgRtXSk0RzyVUpVTko4fq0qlAOIB3d-lP?gv=true";

export const wbTokens = {
  "--wb-ink": "#0B1A26",
  "--wb-ink-2": "#41505D",
  "--wb-line": "#E2E7E5",
  "--wb-wash": "#F4F7F5",
  "--wb-green": "#0E6B4F",
  "--wb-green-hover": "#0A5A42",
  "--wb-green-tint": "#E6F2EC",
  "--wb-amber": "#F4B740",
  "--wb-amber-tint": "#FDF3DC",
  // Re-point shared UI primitives (slider, focus rings) at the landing palette.
  "--primary": "#0E6B4F",
  "--ring": "#0E6B4F",
  fontFamily: '"Hanken Grotesk", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
} as CSSProperties;

/** Wrapper classes every marketing page shares: ink text, themed selection, Hanken headings. */
export const wbPageClass =
  "min-h-screen bg-white text-[var(--wb-ink)] antialiased selection:bg-[#D5DDE3] selection:text-[var(--wb-ink)] [font-variant-numeric:tabular-nums] [&_:is(h1,h2,h3)]:font-['Hanken_Grotesk',ui-sans-serif,system-ui,sans-serif]";

export const wbFontLinks = [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" as const },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700&display=swap",
  },
];

export const wbContainer = "mx-auto w-full max-w-[1160px] px-5 sm:px-8";

/** The Wynback logo: the gauge mark (from public/brand/wynback-mark.svg) plus the name set live in Hanken Grotesk, as in wynback-logo.svg. */
export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2 text-[20px] font-semibold tracking-[-0.03em] text-[var(--wb-ink)]">
      <svg
        viewBox="0 0 100 100"
        className="h-9 w-9"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M18.82 77 A36 36 0 1 1 81.18 77" stroke="#0E6B4F" strokeWidth="8" />
        <circle cx="25" cy="59" r="3.5" fill="#0E6B4F" />
        <circle cx="32.32" cy="41.32" r="3.5" fill="#0E6B4F" />
        <circle cx="50" cy="34" r="3.5" fill="#0E6B4F" />
        <circle cx="75" cy="59" r="3.5" fill="#0E6B4F" />
        <circle cx="67.68" cy="41.32" r="6" fill="#F4B740" />
        <path d="M50 59 L61.31 47.69" stroke="#0B1A26" strokeWidth="6" />
        <circle cx="50" cy="59" r="7" fill="#0B1A26" />
      </svg>
      Wynback
    </span>
  );
}
