import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { FOUNDING, foundingPlacesText } from "@/components/wynback/founding";
import { PLANS } from "@/components/wynback/plans";
import {
  Wordmark,
  wbContainer,
  wbFontLinks,
  wbPageClass,
  wbTokens,
} from "@/components/wynback/brand";

const TITLE = "Founding dealers | Wynback";
const DESCRIPTION = `Wynback's first ${FOUNDING.totalPlaces} dealers get ${FOUNDING.freePeriod} and their price locked for ${FOUNDING.priceLockMonths} months, in return for honest feedback.`;

export const Route = createFileRoute("/founding")({
  beforeLoad: () => {
    // Dealership pages are retired: send visitors to the home page. Remove this line to restore.
    throw redirect({ href: "/", reloadDocument: true });
  },
  component: FoundingPage,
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

const plans = PLANS;

const youGet = [
  {
    title: `${cap(FOUNDING.freePeriod)}`,
    body: "Wynback working on your past customers before you pay anything.",
  },
  {
    title: `Your price locked for ${FOUNDING.priceLockMonths} months`,
    body: "Your plan price stays the same for a year after the free period, even if our prices go up.",
  },
  {
    title: "Setup done with you",
    body: "We help you set everything up from the sales records you already keep. Your first emails are ready within 24 hours of your first call.",
  },
  {
    title: "A direct line to our founder",
    body: "For your first three months: questions, changes and feedback go straight to the person building Wynback.",
  },
  {
    title: "A say in what we build next",
    body: "Founding dealers shape the product. If something would make Wynback better for your forecourt, we want to hear it.",
  },
];

const weAsk = [
  {
    title: "Two short feedback calls",
    body: "15 minutes at 30 days and at 90 days. What's working, what isn't.",
  },
  {
    title: "Permission to share your results",
    body: "Replies, appointments and cars sold, as a short case study with your name. You see and approve it first, and you can say no. If you do, you still keep the offer.",
  },
  {
    title: "Tell us when a sale comes from Wynback",
    body: "So the numbers we share are real.",
  },
];

const forWho = [
  "UK used-car dealers",
  "At least 3 years of sales records, with customer names, emails, the car and the date sold",
  "Selling around 10 or more cars a month",
  "One founding place per dealership group",
];

const smallPrint = [
  `${FOUNDING.totalPlaces} places. When they've gone, the offer closes.`,
  "After the free period you pay your plan price monthly. Cancel anytime, with no notice period.",
  `The price lock lasts ${FOUNDING.priceLockMonths} months from the end of the free period.`,
  "We provide a data processing agreement, as for every customer.",
  "Results aren't guaranteed. Any case study shows what actually happened.",
];

function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function FoundingPage() {
  const taken = FOUNDING.totalPlaces - FOUNDING.placesLeft;
  const open = FOUNDING.placesLeft > 0;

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
          className={`${wbContainer} grid gap-12 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:pb-28 lg:pt-20`}
        >
          <div>
            <h1 className="text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.035em] text-balance sm:text-[3.6rem]">
              Become a founding dealer.
            </h1>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-[var(--wb-ink-2)] sm:text-xl">
              We&apos;re taking our first {FOUNDING.totalPlaces} dealers. You get{" "}
              {FOUNDING.freePeriod} and your price locked for {FOUNDING.priceLockMonths} months. We
              get your honest feedback and, if Wynback works for you, your story.
            </p>

            <Places taken={taken} />

            {/* On phones the summary card sits at the end, so offer the action up front too. */}
            {open && (
              <Link
                to="/demo"
                onClick={() => trackEvent("book_demo_clicked", { location: "founding_top" })}
                className="group mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--wb-green)] px-5 py-3 text-[15px] font-semibold text-white shadow-[0_1px_2px_rgba(11,26,38,0.12),0_4px_12px_-2px_rgba(14,107,79,0.35)] transition-colors duration-200 hover:bg-[var(--wb-green-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wb-green)] sm:w-auto lg:hidden"
              >
                Book a demo to claim a place
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            )}

            <Block title="What you get">
              <ItemList items={youGet} />
            </Block>

            <Block title="What we ask in return">
              <ItemList items={weAsk} numbered />
            </Block>

            <Block title="Your price, locked for a year">
              <div className="grid gap-3 sm:grid-cols-2">
                {plans.map((p) => (
                  <div
                    key={p.name}
                    className="rounded-xl bg-white p-5 ring-1 ring-[var(--wb-line)]"
                  >
                    <p className="font-semibold">{p.name}</p>
                    <p className="mt-2 flex items-baseline gap-1">
                      <span className="text-3xl font-semibold tracking-[-0.03em]">£{p.price}</span>
                      <span className="text-[15px] text-[var(--wb-ink-2)]">a month</span>
                    </p>
                    <p className="mt-2 text-[15px] text-[var(--wb-ink-2)]">{p.stock}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[15px] text-[var(--wb-ink-2)]">
                Your plan is set by how many cars you have in stock. The free period comes first;
                the {FOUNDING.priceLockMonths}-month lock starts when it ends.
              </p>
            </Block>

            <Block title="Who it's for">
              <ul className="space-y-3">
                {forWho.map((t) => (
                  <li key={t} className="flex gap-3 text-lg leading-relaxed">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-[var(--wb-ink)]" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </Block>

            <Block title="The small print">
              <ul className="list-disc space-y-2 pl-6 text-lg leading-relaxed text-[var(--wb-ink-2)]">
                {smallPrint.map((t) => (
                  <li key={t} className="pl-1">
                    {t}
                  </li>
                ))}
              </ul>
            </Block>
          </div>

          {/* Summary and the one action. Sticky beside the detail on desktop. */}
          <aside className="lg:sticky lg:top-8 lg:self-start">
            <div className="rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(11,26,38,0.06),0_24px_48px_-16px_rgba(11,26,38,0.22)] sm:p-8">
              <p className="text-[15px] font-semibold text-[var(--wb-ink-2)]">Founding offer</p>
              <p className="mt-2 text-3xl font-semibold leading-tight tracking-[-0.03em]">
                {cap(FOUNDING.freeShort)}, then {FOUNDING.priceLockMonths} months at a locked price.
              </p>
              <p className="mt-4 text-[15px] font-semibold">{foundingPlacesText()}</p>
              {open ? (
                <>
                  <Link
                    to="/demo"
                    onClick={() => trackEvent("book_demo_clicked", { location: "founding" })}
                    className="group mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--wb-green)] px-5 py-3 text-[15px] font-semibold text-white shadow-[0_1px_2px_rgba(11,26,38,0.12),0_4px_12px_-2px_rgba(14,107,79,0.35)] transition-colors duration-200 hover:bg-[var(--wb-green-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wb-green)]"
                  >
                    Book a demo to claim a place
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </Link>
                  <p className="mt-3 text-center text-sm text-[var(--wb-ink-2)]">
                    We&apos;ll confirm your place on the call.
                  </p>
                </>
              ) : (
                <p className="mt-6 text-[15px] leading-relaxed text-[var(--wb-ink-2)]">
                  All founding places have gone. You can still{" "}
                  <Link
                    to="/demo"
                    className="font-medium text-[var(--wb-green)] underline underline-offset-4"
                  >
                    book a demo
                  </Link>
                  .
                </p>
              )}
              <p className="mt-6 border-t border-[var(--wb-line)] pt-5 text-[15px] text-[var(--wb-ink-2)]">
                Questions first?{" "}
                <Link
                  to="/contact"
                  className="font-medium text-[var(--wb-green)] underline underline-offset-4 hover:text-[var(--wb-green-hover)]"
                >
                  Get in touch
                </Link>
              </p>
            </div>
          </aside>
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
            <span>© {new Date().getFullYear()} Wynback</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

function Places({ taken }: { taken: number }) {
  return (
    <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
      <div className="flex gap-1.5" role="img" aria-label={foundingPlacesText()}>
        {Array.from({ length: FOUNDING.totalPlaces }, (_, i) => (
          <span
            key={i}
            className={`h-3.5 w-3.5 rounded-full ${
              i < taken ? "bg-[var(--wb-ink)]" : "border-2 border-[var(--wb-ink)] bg-white"
            }`}
          />
        ))}
      </div>
      <span className="text-[15px] font-semibold">{foundingPlacesText()}</span>
    </div>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-14 border-t border-[var(--wb-line)] pt-10">
      <h2 className="text-2xl font-semibold tracking-[-0.025em] sm:text-[1.75rem]">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function ItemList({
  items,
  numbered = false,
}: {
  items: { title: string; body: string }[];
  numbered?: boolean;
}) {
  return (
    <ol className="space-y-6">
      {items.map((it, i) => (
        <li key={it.title} className="flex gap-4">
          <span
            className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--wb-ink)] text-sm font-semibold text-white"
            aria-hidden
          >
            {numbered ? i + 1 : <Check className="h-4 w-4" />}
          </span>
          <div>
            <h3 className="text-lg font-semibold tracking-[-0.015em]">{it.title}</h3>
            <p className="mt-1 text-lg leading-relaxed text-[var(--wb-ink-2)]">{it.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
