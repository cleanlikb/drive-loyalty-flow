import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowLeft, Check, Reply } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import {
  DEMO_CALENDAR_URL,
  DEMO_EMBED_URL,
  Wordmark,
  wbContainer,
  wbFontLinks,
  wbPageClass,
  wbTokens,
} from "@/components/wynback/brand";

const TITLE = "Book a demo | Wynback";
const DESCRIPTION =
  "Book a 20-minute call with Wynback. See how it finds the past customers most likely to change their car, and how it would work with your sales records.";

export const Route = createFileRoute("/demo")({
  beforeLoad: () => {
    // Dealership pages are retired: send visitors to the home page. Remove this line to restore.
    throw redirect({ href: "/", reloadDocument: true });
  },
  component: DemoPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
    links: wbFontLinks,
  }),
});

const onTheCall = [
  {
    title: "See Wynback working",
    body: "Who it picks each month, the emails it writes in your name, and how replies reach your inbox.",
  },
  {
    title: "Your sales records, your numbers",
    body: "How it would work with the customers you already have, and which of them it would contact first.",
  },
  {
    title: "Your price, straight away",
    body: "Plans are set by how many cars you have in stock. Free setup, cancel anytime, no notice period.",
  },
];

function DemoPage() {
  useEffect(() => {
    trackEvent("demo_page_viewed");
  }, []);

  return (
    <div style={wbTokens} className={wbPageClass}>
      <header className="border-b border-[var(--wb-line)] bg-white">
        <div className={`${wbContainer} flex h-16 items-center justify-between`}>
          <Link to="/" aria-label="Wynback home">
            <Wordmark />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[var(--wb-ink-2)] transition-colors hover:text-[var(--wb-ink)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to home
          </Link>
        </div>
      </header>

      <main className="bg-[var(--wb-wash)]">
        <div
          className={`${wbContainer} grid gap-12 pb-20 pt-12 sm:pt-16 lg:grid-cols-[0.85fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10 lg:pb-28 lg:pt-20`}
        >
          {/* What you're booking */}
          <div className="order-1 lg:order-none lg:col-start-1 lg:row-start-1">
            <h1 className="text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.035em] text-balance sm:text-[3.6rem]">
              See how many sales are in your database.
            </h1>
            <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-[var(--wb-ink-2)]">
              Pick a time for a 20-minute call. We&apos;ll show you how Wynback would work with your
              sales records.
            </p>
          </div>

          {/* What happens on the call: under the calendar on mobile, under the intro on desktop. */}
          <div className="order-3 lg:order-none lg:col-start-1 lg:row-start-2">
            <ol className="space-y-6">
              {onTheCall.map((item) => (
                <li key={item.title} className="flex gap-4">
                  <span
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--wb-ink)] text-white"
                    aria-hidden
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <h2 className="text-lg font-semibold tracking-[-0.015em]">{item.title}</h2>
                    <p className="mt-1 text-base leading-relaxed text-[var(--wb-ink-2)]">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* The same reply moment the landing page builds toward. */}
            <figure className="mt-10 hidden max-w-[360px] rounded-xl bg-white p-4 shadow-[0_2px_4px_rgba(11,26,38,0.06),0_18px_36px_-12px_rgba(11,26,38,0.28)] lg:block">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold">
                  <Reply className="h-4 w-4 text-[#8A5C00]" aria-hidden />
                  Emma replied
                </span>
                <span className="rounded-full bg-[var(--wb-amber)] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide">
                  Interested
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed">
                &ldquo;Funny you should ask. We&apos;ve been talking about changing. What have you
                got in?&rdquo;
              </p>
              <figcaption className="mt-3 text-xs text-[var(--wb-ink-2)]">
                The kind of reply Wynback is built to get.
              </figcaption>
            </figure>
          </div>

          {/* The booking calendar */}
          <div className="order-2 lg:order-none lg:col-start-2 lg:row-start-1 lg:row-span-2">
            <div className="overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(11,26,38,0.06),0_24px_48px_-16px_rgba(11,26,38,0.22)]">
              <div className="flex items-center justify-between gap-3 border-b border-[var(--wb-line)] px-5 py-4 sm:px-6">
                <span className="text-[15px] font-semibold">Choose a time</span>
                <span className="rounded-full bg-[var(--wb-wash)] px-2.5 py-1 text-xs font-semibold text-[var(--wb-ink-2)]">
                  20-minute call
                </span>
              </div>
              <div className="h-[820px] sm:h-[720px]">
                <iframe
                  src={DEMO_EMBED_URL}
                  title="Book a Wynback demo"
                  className="h-full w-full border-0 bg-white"
                />
              </div>
            </div>
            <p className="mt-4 text-sm text-[var(--wb-ink-2)]">
              Calendar not loading?{" "}
              <a
                href={DEMO_CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("book_demo_clicked", { location: "demo_fallback" })}
                className="font-medium text-[var(--wb-green)] underline underline-offset-4 hover:text-[var(--wb-green-hover)]"
              >
                Open it in a new tab
              </a>
              .
            </p>
          </div>
        </div>
      </main>

      <footer className="border-t border-[var(--wb-line)] py-8">
        <div
          className={`${wbContainer} flex flex-col gap-4 text-sm text-[var(--wb-ink-2)] sm:flex-row sm:items-center sm:justify-between`}
        >
          <Wordmark />
          <p className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/privacy" className="hover:text-[var(--wb-ink)]">
              Privacy
            </Link>
            <span>
              Questions first?{" "}
              <Link
                to="/contact"
                className="font-medium text-[var(--wb-green)] underline underline-offset-4 hover:text-[var(--wb-green-hover)]"
              >
                Get in touch
              </Link>
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
}
