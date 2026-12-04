import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Slider } from "@/components/ui/slider";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowRight,
  Ban,
  Check,
  LayoutList,
  Megaphone,
  Menu,
  Play,
  Receipt,
  Reply,
  X,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { openCookieSettings } from "@/lib/consent";
import { FOUNDING, foundingPlacesText } from "@/components/wynback/founding";
import {
  Wordmark,
  wbContainer,
  wbFontLinks,
  wbPageClass,
  wbTokens,
} from "@/components/wynback/brand";

const CTA_LABEL = "See how many sales are in your database";

const PAGE_TITLE = "Wynback | Sell again to customers who've bought from you";
const META_DESCRIPTION =
  "Wynback automates your dealership's prospecting. Each month it finds the past customers most likely to change their car and writes them emails in your name, designed to get a reply and book an appointment.";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: META_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: META_DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: wbFontLinks,
  }),
});

const container = wbContainer;
// Section rhythm: the counter band runs tight; statement sections get more air.
const space = {
  tight: "py-16 sm:py-20",
  base: "py-20 sm:py-28",
  open: "py-24 sm:py-36",
};
const h2 =
  "text-[2rem] leading-[1.1] sm:text-[2.75rem] font-semibold tracking-[-0.03em] text-[var(--wb-ink)] text-balance";
const lead = "text-lg leading-relaxed text-[var(--wb-ink-2)] max-w-[60ch]";

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

function DemoButton({
  location,
  children = CTA_LABEL,
  tone = "green",
  className = "",
}: {
  location: string;
  children?: ReactNode;
  tone?: "green" | "light" | "outline";
  className?: string;
}) {
  const tones = {
    green:
      "bg-[var(--wb-green)] text-white hover:bg-[var(--wb-green-hover)] shadow-[0_1px_2px_rgba(11,26,38,0.12),0_4px_12px_-2px_rgba(14,107,79,0.35)] focus-visible:outline-[var(--wb-green)]",
    light:
      "bg-white text-[var(--wb-ink)] hover:bg-[var(--wb-green-tint)] focus-visible:outline-white",
    outline:
      "bg-white text-[var(--wb-ink)] border border-[var(--wb-line)] hover:border-[var(--wb-ink)] focus-visible:outline-[var(--wb-green)]",
  };
  return (
    <Link
      to="/demo"
      onClick={() => trackEvent("book_demo_clicked", { location })}
      className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] px-5 py-3 text-center text-[15px] font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${tones[tone]} ${className}`}
    >
      <span>{children}</span>
      <ArrowRight
        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
        aria-hidden
      />
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function Landing() {
  const navigate = useNavigate();
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) navigate({ to: "/dashboard", replace: true });
    });
  }, [navigate]);

  useEffect(() => {
    const fired = new Set<number>();
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      setShowSticky(scrollTop > 600);
      const height = doc.scrollHeight - doc.clientHeight;
      if (height <= 0) return;
      const pct = Math.min(100, Math.round((scrollTop / height) * 100));
      for (const t of [25, 50, 75, 100]) {
        if (pct >= t && !fired.has(t)) {
          fired.add(t);
          trackEvent(`scroll_${t}`, { percent: t });
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={wbTokens} className={wbPageClass}>
      <FoundingBar />
      <Header />
      <main>
        <Hero />
        <ExplainerVideo />
        <Counter />
        <Problem />
        <HowItWorks />
        <Outcomes />
        <TimeBand />
        <Proof />
        <Pricing />
        <Payback />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyCta visible={showSticky} />
      <style>{`
        html { scrollbar-color: #A9B4BC #F4F7F5; scrollbar-width: thin; }
        html::-webkit-scrollbar { width: 10px; }
        html::-webkit-scrollbar-track { background: #F4F7F5; }
        html::-webkit-scrollbar-thumb { background: #A9B4BC; border-radius: 9999px; border: 2px solid #F4F7F5; }
        html::-webkit-scrollbar-thumb:hover { background: #41505D; }
      `}</style>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

const navLinks = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

/* Slim announcement above the header. Scrolls away; the header stays sticky. */
function FoundingBar() {
  if (FOUNDING.placesLeft <= 0) return null;
  return (
    <Link
      to="/founding"
      onClick={() => trackEvent("founding_offer_clicked", { location: "top_bar" })}
      className="group block bg-[var(--wb-ink)] text-white focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-white"
    >
      <span
        className={`${container} flex min-h-11 items-center justify-center gap-x-3 py-2 text-center text-sm sm:text-[15px]`}
      >
        <span>
          <span className="font-semibold">Founding dealers:</span> {FOUNDING.freeShort}
          <span className="hidden sm:inline">
            {" "}
            and your price locked for a year. {foundingPlacesText()}.
          </span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 font-semibold underline decoration-white/40 underline-offset-4 group-hover:decoration-white">
          See the offer
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden
          />
        </span>
      </span>
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const linkClass =
    "text-[15px] font-medium text-[var(--wb-ink-2)] transition-colors hover:text-[var(--wb-ink)]";
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--wb-line)] bg-white/90 backdrop-blur-md">
      <div className={`${container} flex h-16 items-center justify-between`}>
        <Link to="/" aria-label="Wynback home">
          <Wordmark />
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className={linkClass}>
              {l.label}
            </a>
          ))}
          <Link to="/contact" className={linkClass}>
            Contact
          </Link>
          <Link to="/auth" search={{ next: undefined }} className={linkClass}>
            Log in
          </Link>
          <DemoButton location="header" className="min-h-10 py-2 text-sm">
            Book a demo
          </DemoButton>
        </nav>
        <button
          type="button"
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-lg text-[var(--wb-ink)] md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-[var(--wb-line)] bg-white md:hidden" aria-label="Mobile">
          <div className={`${container} flex flex-col py-3`}>
            {[
              ...navLinks,
              { href: "/contact", label: "Contact" },
              { href: "/auth", label: "Log in" },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium text-[var(--wb-ink)]"
              >
                {l.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className={`${container} grid items-center gap-16 pb-24 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-28 lg:pt-24`}
      >
        <div>
          <h1 className="text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.035em] text-balance sm:text-[3.6rem] lg:text-[4.1rem]">
            You&apos;ve sold to them before. <span>Sell to them again.</span>
          </h1>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-[var(--wb-ink-2)] sm:text-xl">
            <span className="font-semibold text-[var(--wb-ink)]">
              Wynback automates your dealership&apos;s prospecting.
            </span>{" "}
            Every month it finds the past customers most likely to change their car, and its AI
            writes them emails in your name, designed to get a reply.
          </p>
          <DemoButton location="hero" className="mt-9 w-full sm:w-auto" />
          <p className="mt-4 text-[15px] text-[var(--wb-ink-2)]">
            20-minute call. Free setup. Cancel anytime.
          </p>
        </div>
        <HeroMock />
      </div>
    </section>
  );
}

/* The 47-second explainer. Source: ../wynback-video (Remotion). Loads nothing until played. */
function ExplainerVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const tracked = useRef(false);

  const play = () => {
    setStarted(true);
    void videoRef.current?.play();
  };

  return (
    <section aria-labelledby="explainer-title" className="pb-20 sm:pb-28">
      <div className={container}>
        <div className="mx-auto max-w-[980px]">
          <h2 id="explainer-title" className={`${h2} text-center`}>
            Wynback in under a minute.
          </h2>
          <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl bg-[var(--wb-wash)] shadow-[0_2px_4px_rgba(11,26,38,0.06),0_28px_56px_-20px_rgba(11,26,38,0.3)] ring-1 ring-[var(--wb-line)]">
            <video
              ref={videoRef}
              src="/video/wynback-explainer.mp4"
              poster="/video/wynback-explainer-poster.jpg"
              preload="none"
              playsInline
              controls={started}
              className="h-full w-full"
              onPlay={() => {
                if (tracked.current) return;
                tracked.current = true;
                trackEvent("explainer_played");
              }}
              onEnded={() => trackEvent("explainer_finished")}
            >
              Your browser can&apos;t play this video.
            </video>
            {!started && (
              <button
                type="button"
                onClick={play}
                aria-label="Play the Wynback video, 47 seconds, no sound"
                className="group absolute inset-0 flex items-end justify-start p-2.5 transition-colors hover:bg-[rgba(11,26,38,0.04)] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--wb-ink)] sm:p-6"
              >
                {/* Bottom-left, clear of the frame's own text. */}
                <span className="inline-flex items-center gap-2.5 rounded-full bg-[var(--wb-ink)] py-1.5 pl-1.5 pr-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(11,26,38,0.6)] transition-transform duration-200 group-hover:scale-[1.04] sm:py-2.5 sm:pl-2.5 sm:pr-5 sm:text-base">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[var(--wb-ink)] sm:h-9 sm:w-9">
                    <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden />
                  </span>
                  Watch the video
                  <span className="font-normal text-white/70">0:47</span>
                </span>
              </button>
            )}
          </div>
          <p className="mt-4 text-center text-[15px] text-[var(--wb-ink-2)]">
            47 seconds. No sound needed.
          </p>
        </div>
      </div>
    </section>
  );
}

function HeroMock() {
  return (
    <figure className="relative mx-auto w-full max-w-[540px]">
      <div
        className="absolute -inset-6 -z-10 rounded-[28px] bg-[var(--wb-wash)] sm:-inset-10"
        aria-hidden
      />

      <div className="relative">
        <div className="overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(11,26,38,0.06),0_24px_48px_-16px_rgba(11,26,38,0.22)]">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--wb-line)] px-5 py-3.5">
            <span className="text-sm font-semibold">This month&apos;s customers</span>
            <span className="rounded-full bg-[var(--wb-wash)] px-2.5 py-1 text-xs font-semibold text-[var(--wb-ink-2)]">
              38 to contact
            </span>
          </div>

          <ul className="divide-y divide-[var(--wb-line)] text-sm">
            {[
              { n: "Emma Clarke", c: "Bought a BMW 3 Series", active: true },
              { n: "Daniel Okafor", c: "Bought a Nissan Qashqai" },
              { n: "Sophie Turner", c: "Bought a Ford Kuga" },
            ].map((r) => (
              <li
                key={r.n}
                className={`flex items-center justify-between px-5 py-3 ${r.active ? "bg-[var(--wb-wash)]" : ""}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--wb-wash)] text-xs font-semibold text-[var(--wb-ink-2)]"
                    aria-hidden
                  >
                    {r.n
                      .split(" ")
                      .map((p) => p[0])
                      .join("")}
                  </span>
                  <div>
                    <p className="font-medium">{r.n}</p>
                    <p className="text-[13px] text-[var(--wb-ink-2)]">{r.c}</p>
                  </div>
                </div>
                {r.active && (
                  <span className="text-xs font-semibold text-[var(--wb-ink-2)]">Approved</span>
                )}
              </li>
            ))}
          </ul>

          <div className="border-t border-[var(--wb-line)] bg-[var(--wb-wash)] px-5 pb-[4.5rem] pt-5">
            <p className="text-[13px] text-[var(--wb-ink-2)]">
              From{" "}
              <span className="font-medium text-[var(--wb-ink)]">James at Whitfield Motors</span> to
              Emma
            </p>
            <p className="mt-1.5 font-semibold">How&apos;s the 3 Series treating you?</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--wb-ink-2)]">
              Hi Emma, I wanted to check in and see how you&apos;re getting on with the car. If
              you&apos;ve started thinking about what&apos;s next, I&apos;d be glad to help.
            </p>
          </div>
        </div>

        {/* The page's one authored moment: the reply arriving. */}
        <div className="wb-reply absolute -bottom-10 left-4 right-4 rounded-xl bg-white p-4 shadow-[0_2px_4px_rgba(11,26,38,0.06),0_18px_36px_-12px_rgba(11,26,38,0.28)] sm:-right-6 sm:left-auto sm:w-[330px]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold">
              <Reply className="h-4 w-4 text-[#8A5C00]" aria-hidden />
              Emma replied
            </span>
            <span className="rounded-full bg-[var(--wb-amber)] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[var(--wb-ink)]">
              Interested
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[var(--wb-ink)]">
            &ldquo;Funny you should ask. We&apos;ve been talking about changing. What have you got
            in?&rdquo;
          </p>
        </div>
      </div>

      <figcaption className="mt-14 text-xs text-[var(--wb-ink-2)] sm:text-right">
        Example. Customers, dealer and emails are illustrative.
      </figcaption>

      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .wb-reply { animation: wb-reply-in 900ms cubic-bezier(0.16, 1, 0.3, 1) 700ms both; }
          @keyframes wb-reply-in {
            from { transform: translateY(14px) scale(0.98); filter: blur(4px); opacity: 0.001; }
            to { transform: none; filter: none; opacity: 1; }
          }
        }
      `}</style>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Counter                                                             */
/* ------------------------------------------------------------------ */

function Counter() {
  const [cars, setCars] = useState(30);
  const [years, setYears] = useState(5);
  const total = cars * 12 * years;
  const shown = useTweenedNumber(total);

  return (
    <section className="border-y border-[var(--wb-line)] bg-[var(--wb-wash)]">
      <div
        className={`${container} grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-20`}
      >
        <div>
          <h2 className={h2}>How many past customers are sitting in your database?</h2>
          <p className={`${lead} mt-4`}>
            Move the sliders. Everyone in this number has already bought a car from you.
          </p>
          <div className="mt-10 space-y-8">
            <SliderRow
              label="Cars you sell a month"
              value={cars}
              min={5}
              max={200}
              step={5}
              onChange={setCars}
            />
            <SliderRow
              label="Years of sales records"
              value={years}
              min={1}
              max={10}
              step={1}
              onChange={setYears}
            />
          </div>
        </div>
        <div>
          <div className="rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(11,26,38,0.06),0_16px_40px_-20px_rgba(11,26,38,0.25)] sm:p-10">
            <p
              className="text-[3.5rem] font-semibold leading-none tracking-[-0.035em] sm:text-[4.5rem]"
              aria-hidden
            >
              {shown.toLocaleString("en-GB")}
            </p>
            <p className="sr-only" aria-live="polite">
              {total.toLocaleString("en-GB")} people who&apos;ve already bought from you
            </p>
            <p className="mt-3 text-lg font-medium">people who&apos;ve already bought from you</p>
            <p className="mt-5 text-base leading-relaxed text-[var(--wb-ink-2)]">
              In a 20-minute demo, we&apos;ll show you which of them to contact first.
            </p>
          </div>
          <DemoButton location="counter" className="mt-6 w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}

/** Eases a displayed number toward its target; jumps straight there for reduced motion. */
function useTweenedNumber(target: number, duration = 450) {
  const [value, setValue] = useState(target);
  const fromRef = useRef(target);
  const valueRef = useRef(target);
  valueRef.current = value;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setValue(target);
      return;
    }
    fromRef.current = valueRef.current;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      setValue(Math.round(fromRef.current + (target - fromRef.current) * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}

function SliderRow({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format = (v: number) => String(v),
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format?: (v: number) => string;
}) {
  return (
    <div>
      <div className="mb-4 flex items-baseline justify-between">
        <span className="text-[15px] font-medium">{label}</span>
        <span className="text-lg font-semibold">{format(value)}</span>
      </div>
      <Slider
        aria-label={label}
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={(v) => onChange(v[0])}
        className="py-2 [&_[role=slider]]:h-6 [&_[role=slider]]:w-6 [&_[role=slider]]:border-2 [&_[role=slider]]:border-[var(--wb-green)] [&_[role=slider]]:bg-white"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Problem                                                             */
/* ------------------------------------------------------------------ */

function Problem() {
  return (
    <section className={space.open}>
      <div className={container}>
        <h2 className={`${h2} max-w-[22ch]`}>
          You pay to find new buyers while your old ones buy from someone else.
        </h2>
        <div className="mt-14 grid items-stretch gap-6 md:grid-cols-[1fr_1.2fr] md:gap-8">
          {/* Where the money goes: cold, costed, at arm's length. */}
          <div className="flex flex-col rounded-2xl bg-[var(--wb-wash)] p-7 sm:p-9">
            <h3 className="text-xl font-semibold tracking-[-0.02em]">Strangers you pay to reach</h3>
            <ul className="mt-6 space-y-3">
              {[
                { icon: LayoutList, label: "Portal listings" },
                { icon: Megaphone, label: "Ads" },
                { icon: Receipt, label: "Lead fees" },
              ].map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-[#A9B4BC] px-4 py-3.5"
                >
                  <span className="inline-flex items-center gap-3 font-medium">
                    <Icon className="h-[18px] w-[18px] text-[var(--wb-ink-2)]" aria-hidden />
                    {label}
                  </span>
                  <span className="text-sm font-semibold text-[var(--wb-ink-2)]">You pay</span>
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-7 text-base leading-relaxed text-[var(--wb-ink-2)]">
              This is where most of the marketing money goes, and every one of those leads has to be
              won from scratch.
            </p>
          </div>

          {/* Who's already there: warm, named, ignored. */}
          <div className="flex flex-col rounded-2xl bg-white p-7 shadow-[0_1px_2px_rgba(11,26,38,0.06),0_24px_48px_-16px_rgba(11,26,38,0.22)] sm:p-9">
            <h3 className="text-xl font-semibold tracking-[-0.02em]">
              People who&apos;ve already bought from you
            </h3>
            <ul className="mt-6 divide-y divide-[var(--wb-line)]">
              {[
                { n: "Emma Clarke", c: "Bought a BMW 3 Series" },
                { n: "Daniel Okafor", c: "Bought a Nissan Qashqai" },
                { n: "Sophie Turner", c: "Bought a Ford Kuga" },
              ].map((r) => (
                <li key={r.n} className="flex items-center justify-between gap-3 py-3">
                  <span className="flex items-center gap-3">
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--wb-ink)] text-xs font-semibold text-white"
                      aria-hidden
                    >
                      {r.n
                        .split(" ")
                        .map((p) => p[0])
                        .join("")}
                    </span>
                    <span>
                      <span className="block font-medium">{r.n}</span>
                      <span className="block text-[13px] text-[var(--wb-ink-2)]">{r.c}</span>
                    </span>
                  </span>
                  <span className="text-right text-sm font-semibold text-[var(--wb-ink-2)]">
                    Heard nothing
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-7 text-base leading-relaxed text-[var(--wb-ink-2)]">
              <span className="font-semibold text-[var(--wb-ink)]">
                They already know you and where you are.
              </span>{" "}
              When they&apos;re ready to change their car, they hear nothing, because nobody on the
              team has time to work through the old sales list. So they buy from whoever reaches
              them first.
            </p>
          </div>
        </div>
        <p className="mt-6 text-xs text-[var(--wb-ink-2)]">Example customers are illustrative.</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* How it works                                                        */
/* ------------------------------------------------------------------ */

function MiniWindow({
  title,
  meta,
  children,
}: {
  title: string;
  meta?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_rgba(11,26,38,0.06),0_12px_28px_-14px_rgba(11,26,38,0.25)]">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--wb-line)] px-4 py-2.5">
        <span className="truncate text-[13px] font-semibold">{title}</span>
        {meta}
      </div>
      {children}
    </div>
  );
}

function HowItWorks() {
  const steps = [
    {
      title: "We help you get set up",
      body: "Bring your past sales records and we'll help you set everything up. There's nothing technical for you to do, and your first emails are ready within 24 hours.",
      visual: (
        <MiniWindow
          title="Your past customers"
          meta={
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--wb-ink-2)]">
              <Check className="h-3.5 w-3.5" aria-hidden />
              Ready
            </span>
          }
        >
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="text-[var(--wb-ink-2)]">
                <th className="px-4 pb-1 pt-2.5 font-medium">Customer</th>
                <th className="px-4 pb-1 pt-2.5 font-medium">Car bought</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--wb-line)]">
              {[
                ["Emma Clarke", "BMW 3 Series"],
                ["Daniel Okafor", "Nissan Qashqai"],
                ["Sophie Turner", "Ford Kuga"],
              ].map(([n, c]) => (
                <tr key={n}>
                  <td className="px-4 py-2 font-medium">{n}</td>
                  <td className="px-4 py-2 text-[var(--wb-ink-2)]">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </MiniWindow>
      ),
    },
    {
      title: "Check them, or let it run",
      body: "Each customer gets a short sequence of emails about the car they bought from you, signed with your name. Read and approve them yourself, or switch on autopilot and they go out automatically.",
      visual: (
        <MiniWindow
          title="To Daniel Okafor"
          meta={<span className="text-xs font-medium text-[var(--wb-ink-2)]">Email 1 of 3</span>}
        >
          <div className="px-4 py-3">
            <p className="text-[13px] font-semibold">Still enjoying the Qashqai?</p>
            <p className="mt-1 text-[13px] leading-relaxed text-[var(--wb-ink-2)]">
              Hi Daniel, just checking in to see how the car&apos;s treating you. Give me a shout if
              you&apos;re thinking about what&apos;s next. James
            </p>
            <div className="mt-3 flex justify-end gap-2">
              <span className="rounded-md border border-[var(--wb-line)] px-2.5 py-1 text-xs font-semibold">
                Edit
              </span>
              <span className="rounded-md bg-[var(--wb-green)] px-2.5 py-1 text-xs font-semibold text-white">
                Approve
              </span>
            </div>
          </div>
        </MiniWindow>
      ),
    },
    {
      title: "Take the replies",
      body: "Replies land in your own inbox, ready for you to book an appointment. When a customer replies, Wynback stops their remaining emails, so the conversation is yours.",
      visual: (
        <MiniWindow title="Your inbox">
          <ul className="divide-y divide-[var(--wb-line)] text-[13px]">
            <li className="px-4 py-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold">Daniel Okafor</span>
                <span className="rounded-full bg-[var(--wb-amber)] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide">
                  Reply
                </span>
              </div>
              <p className="mt-0.5 text-[var(--wb-ink-2)]">
                &ldquo;Good timing. Can I pop in on Saturday?&rdquo;
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[var(--wb-ink-2)]">
                <Check className="h-3.5 w-3.5" aria-hidden />
                Remaining emails stopped
              </p>
            </li>
            <li className="flex items-center justify-between gap-2 px-4 py-2.5">
              <span className="font-semibold">Emma Clarke</span>
              <span className="rounded-full bg-[var(--wb-amber)] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide">
                Reply
              </span>
            </li>
          </ul>
        </MiniWindow>
      ),
    },
  ];

  return (
    <section id="how-it-works" className={`${space.base} scroll-mt-16 bg-[var(--wb-wash)]`}>
      <div className={container}>
        <h2 className={`${h2} max-w-[20ch]`}>Set up once. Under ten minutes a month after that.</h2>
        <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col">
              <div
                className="flex flex-col justify-center rounded-2xl bg-[#E8EDEA] p-4 sm:p-5 md:h-[236px]"
                aria-hidden
              >
                {s.visual}
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em]">
                <span className="text-[var(--wb-ink-2)]">{i + 1}.</span> {s.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[var(--wb-ink-2)]">{s.body}</p>
            </li>
          ))}
        </ol>
        <EmailSequence />
        <p className="mt-10 text-xs text-[var(--wb-ink-2)]">
          Examples. Customers and emails are illustrative.
        </p>
      </div>
    </section>
  );
}

/**
 * One customer's sequence, played once as it scrolls into view: two emails go,
 * the reply lands, the third is cancelled. Renders fully visible by default
 * (no JS, reduced motion, or already on screen); only arms the reveal when the
 * panel starts below the fold.
 */
function EmailSequence() {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"still" | "armed" | "play">("still");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.8) return;
    setPhase("armed");
    // IntersectionObserver plus a scroll check, so the reveal can never strand
    // the panel invisible if one of them doesn't fire.
    let done = false;
    const play = () => {
      if (done) return;
      done = true;
      setPhase("play");
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
    const onScroll = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.75) play();
    };
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && play(), {
      threshold: 0.35,
    });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const steps: {
    kind: "sent" | "reply" | "stopped";
    label: string;
    title: string;
    note?: string;
  }[] = [
    { kind: "sent", label: "Email 1 · Sent", title: "Still enjoying the Qashqai?" },
    { kind: "sent", label: "Email 2 · Sent", title: "A quick one about your Qashqai" },
    {
      kind: "reply",
      label: "Daniel replied",
      title: "“Good timing. Can I pop in on Saturday?”",
      note: "Lands in your inbox",
    },
    {
      kind: "stopped",
      label: "Email 3 · Not sent",
      title: "Stopped, because Daniel replied",
    },
  ];

  return (
    <div ref={ref} data-seq={phase} className="mt-16 rounded-2xl bg-[#E8EDEA] p-6 sm:p-10">
      <h3 className="text-2xl font-semibold tracking-[-0.025em] sm:text-[1.75rem]">
        One customer&apos;s month
      </h3>
      <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-[var(--wb-ink-2)]">
        Daniel gets a short sequence of emails. He replies after the second, so the third never
        sends and the conversation is yours.
      </p>

      <ol className="relative mt-10 grid gap-5 md:grid-cols-4 md:gap-5">
        {/* The thread that joins the steps: across on desktop, down on mobile. */}
        <span
          className="absolute left-[17px] top-2 bottom-2 w-0.5 bg-[#CBD3D7] md:left-2 md:right-2 md:top-[17px] md:bottom-auto md:h-0.5 md:w-auto"
          aria-hidden
        >
          <span className="wb-thread block h-full w-full bg-[var(--wb-ink-2)]" />
        </span>

        {steps.map((s, i) => (
          <li
            key={s.label}
            className="wb-step relative flex gap-4 md:flex-col md:gap-4"
            style={{ "--d": `${[150, 600, 1150, 1650][i]}ms` } as CSSProperties}
          >
            <span
              className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                s.kind === "sent"
                  ? "bg-[var(--wb-ink)] text-white"
                  : s.kind === "reply"
                    ? "bg-[var(--wb-amber)] text-[var(--wb-ink)]"
                    : "border-2 border-dashed border-[#A9B4BC] bg-[#E8EDEA] text-[var(--wb-ink-2)]"
              }`}
              aria-hidden
            >
              {s.kind === "sent" ? (
                <Check className="h-4 w-4" />
              ) : s.kind === "reply" ? (
                <Reply className="h-4 w-4" />
              ) : (
                <Ban className="h-4 w-4" />
              )}
            </span>
            <div
              className={`min-w-0 flex-1 rounded-xl p-4 ${
                s.kind === "stopped"
                  ? "border-2 border-dashed border-[#A9B4BC]"
                  : s.kind === "reply"
                    ? "bg-white shadow-[0_2px_4px_rgba(11,26,38,0.06),0_18px_36px_-12px_rgba(11,26,38,0.28)]"
                    : "bg-white shadow-[0_1px_2px_rgba(11,26,38,0.06),0_12px_28px_-14px_rgba(11,26,38,0.25)]"
              }`}
            >
              <p
                className={`text-xs font-semibold ${
                  s.kind === "reply" ? "text-[#8A5C00]" : "text-[var(--wb-ink-2)]"
                }`}
              >
                {s.label}
              </p>
              <p
                className={`mt-1 text-[15px] leading-snug ${
                  s.kind === "stopped" ? "text-[var(--wb-ink-2)]" : "font-semibold"
                }`}
              >
                {s.title}
              </p>
              {s.note && (
                <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[var(--wb-ink-2)]">
                  <Check className="h-3.5 w-3.5" aria-hidden />
                  {s.note}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>

      <style>{`
        [data-seq="armed"] .wb-step { opacity: 0.001; transform: translateY(14px); filter: blur(4px); }
        [data-seq="armed"] .wb-thread { transform: scale(0); }
        [data-seq="play"] .wb-step { animation: wb-step-in 800ms cubic-bezier(0.16, 1, 0.3, 1) var(--d) both; }
        [data-seq="play"] .wb-thread { animation: wb-thread-in 1900ms cubic-bezier(0.16, 1, 0.3, 1) 150ms both; }
        .wb-thread { transform-origin: top left; }
        @media (max-width: 767px) { [data-seq] .wb-thread { --wb-thread-from: scaleY(0); } }
        @media (min-width: 768px) { [data-seq] .wb-thread { --wb-thread-from: scaleX(0); } }
        @keyframes wb-step-in {
          from { opacity: 0.001; transform: translateY(14px); filter: blur(4px); }
          to { opacity: 1; transform: none; filter: none; }
        }
        @keyframes wb-thread-in {
          from { transform: var(--wb-thread-from); }
          to { transform: none; }
        }
      `}</style>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Outcomes                                                            */
/* ------------------------------------------------------------------ */

function Outcomes() {
  return (
    <section className={space.open}>
      <div className={`${container} grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className={h2}>What changes for your dealership</h2>
          <DemoButton location="outcomes" className="mt-8 w-full sm:w-auto" />
        </div>
        <div>
          <div className="border-b border-[var(--wb-line)] pb-10">
            <h3 className="text-2xl font-semibold tracking-[-0.025em] sm:text-[1.75rem]">
              More sales from customers you already have
            </h3>
            <p className="mt-4 text-lg leading-relaxed text-[var(--wb-ink-2)]">
              A past customer has already picked you once. They know you&apos;re a proper business
              and they&apos;ve driven one of your cars. Wynback makes sure they hear from you, in
              your name, at the point they&apos;re most likely to change, before someone else gets
              to them.
            </p>
          </div>
          <dl className="divide-y divide-[var(--wb-line)]">
            {[
              {
                t: "Your prospecting runs itself",
                b: "Nobody builds lists, chases the old sales list or writes emails from scratch. Wynback does it every month, and your part is under ten minutes.",
              },
              {
                t: "Every email sounds like you",
                b: "Each one is signed by you and written about the customer's own car. Check them before they go, or let them send on autopilot.",
              },
            ].map((it) => (
              <div key={it.t} className="flex gap-4 py-7">
                <Check className="mt-1 h-5 w-5 shrink-0 text-[var(--wb-ink)]" aria-hidden />
                <div>
                  <dt className="text-lg font-semibold tracking-[-0.015em]">{it.t}</dt>
                  <dd className="mt-1.5 text-base leading-relaxed text-[var(--wb-ink-2)]">
                    {it.b}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* Worked example from the founder's figures: 15 cars a month means about 225
   emails a month (15 emails per monthly car sold), 3 minutes each by hand.
   Shown here for a 30-car dealer at the same ratio. */
const TIME_EXAMPLE = { carsPerMonth: 30, emailsPerMonth: 30 * 15, minutesPerEmail: 3 };

/** The page's dark mid-point: the time Wynback gives back, set as a comparison. */
function TimeBand() {
  const { carsPerMonth, emailsPerMonth, minutesPerEmail } = TIME_EXAMPLE;
  const manualMinutes = emailsPerMonth * minutesPerEmail;
  const hours = Math.floor(manualMinutes / 60);
  const mins = manualMinutes % 60;
  const manualLabel = mins ? `${hours} hrs ${mins} min` : `${hours} hrs`;
  return (
    <section className="bg-[var(--wb-ink)] text-white" aria-labelledby="time-heading">
      <div
        className={`${container} grid gap-14 py-24 sm:py-32 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20`}
      >
        <div>
          <h2
            id="time-heading"
            className="max-w-[22ch] text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.035em] text-balance sm:text-[3.25rem]"
          >
            Over {hours} hours of emails a month. Under 10 minutes of yours.
          </h2>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-[#C3CDD3]">
            Most dealers know they should keep in touch with past customers. Hardly any manage it
            every month, because there&apos;s always a car to sell or a customer on the forecourt
            first.
          </p>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-[#C3CDD3]">
            A dealer selling {carsPerMonth} cars a month sends about {emailsPerMonth} emails a month
            through Wynback. Wynback does the writing and sending.
          </p>
        </div>
        <figure>
          <div>
            <p className="text-[15px] font-medium text-[#C3CDD3]">By hand</p>
            <p className="mt-1 text-[2.75rem] font-semibold leading-none tracking-[-0.03em] sm:text-[3.5rem]">
              {manualLabel}
            </p>
            <div className="mt-4 h-3 rounded-full bg-[#C3CDD3]" aria-hidden />
            <p className="mt-2 text-sm text-[#93A1AB]">
              {emailsPerMonth} emails &times; {minutesPerEmail} minutes each
            </p>
          </div>
          <div className="mt-10">
            <p className="text-[15px] font-medium text-[#C3CDD3]">With Wynback</p>
            <p className="mt-1 text-[2.75rem] font-semibold leading-none tracking-[-0.03em] sm:text-[3.5rem]">
              Under 10 min
            </p>
            <div className="mt-4 h-3 rounded-full bg-white/10" aria-hidden>
              <div
                className="h-full rounded-full bg-white"
                style={{ width: `${Math.max((10 / manualMinutes) * 100, 2)}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-[#93A1AB]">
              Checking the emails, if you choose to. On autopilot, just the replies.
            </p>
          </div>
          <figcaption className="mt-10 text-xs text-[#93A1AB]">
            Example based on {minutesPerEmail} minutes to write and send each email by hand.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Proof: checkable facts about how Wynback works, in place of        */
/* customer stories. Swap in a real dealer testimonial and result     */
/* (with permission) once one exists. Never invent them.              */
/* ------------------------------------------------------------------ */

const proofPoints = [
  {
    title: "You choose how hands-on to be",
    body: "Read and approve every email before it goes, editing anything you'd say differently. Or switch on autopilot and let it run.",
  },
  {
    title: "Opt-outs handled for you",
    body: "Anyone who asks not to hear from you again is removed for good, so nobody gets an email they didn't want.",
  },
  {
    title: "Your platform, your customers",
    body: "Wynback runs in your own account. Every month its AI writes to your past customers in your name, turning your sales history into new leads.",
  },
  {
    title: "Cancel anytime",
    body: "Plans are monthly with no notice period. If it isn't bringing customers back, stop.",
  },
];

function Proof() {
  return (
    <section className={`${space.base} bg-[var(--wb-wash)]`} aria-labelledby="proof-heading">
      <div className={container}>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 id="proof-heading" className={`${h2} max-w-[16ch]`}>
              Your customers, your call.
            </h2>
            <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-[var(--wb-ink-2)]">
              Wynback does the work, but your customers stay yours. You&apos;ll see each of these
              working in the demo.
            </p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-[var(--wb-line)] bg-[var(--wb-line)] sm:grid-cols-2">
            {proofPoints.map((p) => (
              <li key={p.title} className="bg-white p-7 sm:p-8">
                <h3 className="text-lg font-semibold tracking-[-0.01em]">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-[var(--wb-ink-2)]">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Pricing                                                             */
/* ------------------------------------------------------------------ */

/* Founding-dealer offer: a quiet band above pricing, linking to /founding. */
function FoundingBand() {
  if (FOUNDING.placesLeft <= 0) return null;
  return (
    <aside
      aria-labelledby="founding-title"
      className="mt-10 flex flex-col gap-6 rounded-2xl bg-[var(--wb-wash)] p-6 ring-1 ring-[var(--wb-line)] sm:p-8 md:flex-row md:items-center md:justify-between md:gap-12"
    >
      <div className="flex items-start gap-5">
        <span
          className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--wb-ink)] text-white sm:flex"
          aria-hidden
        >
          <span className="text-xl font-semibold tracking-[-0.03em]">{FOUNDING.totalPlaces}</span>
        </span>
        <div>
          <h3
            id="founding-title"
            className="text-xl font-semibold leading-tight tracking-[-0.02em] text-balance sm:text-2xl"
          >
            Founding dealers get {FOUNDING.freeShort} and a locked price.
          </h3>
          <p className="mt-2 max-w-[58ch] text-base leading-relaxed text-[var(--wb-ink-2)] sm:text-lg">
            For our first {FOUNDING.totalPlaces} dealers: {FOUNDING.freePeriod}, then your plan
            price fixed for {FOUNDING.priceLockMonths} months, in return for your feedback.{" "}
            <span className="font-semibold text-[var(--wb-ink)]">{foundingPlacesText()}.</span>
          </p>
        </div>
      </div>
      <Link
        to="/founding"
        onClick={() => trackEvent("founding_offer_clicked", { location: "pricing_band" })}
        className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-[10px] border-2 border-[var(--wb-green)] bg-white px-5 py-2.5 text-[15px] font-semibold text-[var(--wb-green)] transition-colors duration-200 hover:bg-[var(--wb-green-tint)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wb-green)]"
      >
        See the founding offer
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden
        />
      </Link>
    </aside>
  );
}

function Pricing() {
  const plans = [
    { name: "Forecourt", price: 99, stock: "Up to 30 cars in stock" },
    { name: "Showroom", price: 149, stock: "31 to 70 cars in stock" },
    { name: "Supersite", price: 199, stock: "Over 70 cars in stock" },
  ];
  const included = [
    "We help you set everything up, free",
    "A sequence of emails for each customer, signed by you",
    "Approve every email, or run on autopilot",
    "Replies to your own inbox",
    "Cancel anytime",
  ];
  return (
    <section id="pricing" className={`${space.base} scroll-mt-16`}>
      <div className={container}>
        <h2 className={h2}>Pricing</h2>
        <p className={`${lead} mt-4`}>
          One monthly price, set by how many cars you have in stock. Setup is free and you can
          cancel anytime.
        </p>
        <FoundingBand />
        <div className="mt-12 grid gap-6 md:grid-cols-3 md:items-stretch">
          {plans.map((p, i) => {
            // The middle plan carries the visual weight; no claim is attached to it.
            const featured = i === 1;
            return (
              <div
                key={p.name}
                className={`flex flex-col rounded-2xl p-7 sm:p-8 ${
                  featured
                    ? "bg-[var(--wb-ink)] text-white shadow-[0_1px_2px_rgba(11,26,38,0.12),0_28px_56px_-20px_rgba(11,26,38,0.45)] md:-my-5 md:py-12"
                    : "border border-[var(--wb-line)] bg-white"
                }`}
              >
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-5xl font-semibold tracking-[-0.035em]">£{p.price}</span>
                  <span
                    className={`text-base ${featured ? "text-[#C3CDD3]" : "text-[var(--wb-ink-2)]"}`}
                  >
                    a month
                  </span>
                </p>
                <p
                  className={`mt-5 border-t pt-5 text-base font-medium ${
                    featured ? "border-white/15" : "border-[var(--wb-line)]"
                  }`}
                >
                  {p.stock}
                </p>
                <div className="mt-auto pt-8">
                  <DemoButton
                    location={`pricing_${p.name.toLowerCase()}`}
                    tone={featured ? "green" : "outline"}
                    className="w-full"
                  >
                    Book a demo
                  </DemoButton>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-10 rounded-2xl bg-[var(--wb-wash)] p-7 sm:p-8">
          <h3 className="text-[15px] font-semibold">Every plan includes</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {included.map((i) => (
              <li key={i} className="flex items-start gap-2.5 text-base text-[var(--wb-ink-2)]">
                <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--wb-ink)]" aria-hidden />
                {i}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Payback calculator: database × founder's 1% rule × dealer profit   */
/* ------------------------------------------------------------------ */

/** Founder's working assumption: Wynback converts 1% of a dealer's past customers into a sale in a year. */
const REBUY_RATE = 0.01;
const REBUY_LABEL = "1%";

const PAYBACK_PLANS = [
  { name: "Forecourt", price: 99 },
  { name: "Showroom", price: 149 },
  { name: "Supersite", price: 199 },
];

function Payback() {
  const [planIndex, setPlanIndex] = useState(1);
  const [carsPerMonth, setCarsPerMonth] = useState(30);
  const [years, setYears] = useState(5);
  const [profit, setProfit] = useState(1500);
  const plan = PAYBACK_PLANS[planIndex];
  const database = carsPerMonth * 12 * years;
  const extraSales = Math.round(database * REBUY_RATE);
  const yearlyCost = plan.price * 12;
  const gross = extraSales * profit;
  const net = gross - yearlyCost;
  const shownNet = useTweenedNumber(net);
  const monthsCovered = Math.floor(profit / plan.price);
  const money = (n: number) => `${n < 0 ? "−" : ""}£${Math.abs(n).toLocaleString("en-GB")}`;

  return (
    <section
      id="payback"
      className={`${space.base} scroll-mt-16 border-y border-[var(--wb-line)] bg-[var(--wb-wash)]`}
    >
      <div className={`${container} grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20`}>
        <div>
          <h2 className={h2}>What would it take to pay for itself?</h2>
          <p className={`${lead} mt-4`}>
            Put in your numbers. We assume Wynback converts {REBUY_LABEL} of your past customers
            into a sale in a year.
          </p>

          <fieldset className="mt-10">
            <legend className="text-[15px] font-medium">Your plan</legend>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {PAYBACK_PLANS.map((p, i) => (
                <button
                  key={p.name}
                  type="button"
                  aria-pressed={i === planIndex}
                  onClick={() => setPlanIndex(i)}
                  className={`rounded-[10px] border px-3 py-2.5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wb-green)] ${
                    i === planIndex
                      ? "border-[var(--wb-ink)] bg-white"
                      : "border-[var(--wb-line)] bg-transparent hover:border-[var(--wb-ink-2)]"
                  }`}
                >
                  <span className="block text-sm font-semibold">{p.name}</span>
                  <span className="block text-[13px] text-[var(--wb-ink-2)]">
                    £{p.price} a month
                  </span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-8 space-y-8">
            <SliderRow
              label="Cars you sell a month"
              value={carsPerMonth}
              min={5}
              max={200}
              step={5}
              onChange={setCarsPerMonth}
            />
            <SliderRow
              label="Years of sales records"
              value={years}
              min={1}
              max={10}
              step={1}
              onChange={setYears}
            />
            <SliderRow
              label="Your average profit per car"
              value={profit}
              min={500}
              max={5000}
              step={100}
              onChange={setProfit}
              format={(v) => `£${v.toLocaleString("en-GB")}`}
            />
          </div>
        </div>

        <div>
          <div className="rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(11,26,38,0.06),0_16px_40px_-20px_rgba(11,26,38,0.25)] sm:p-10">
            <p className="text-lg font-medium">Extra profit a year, after Wynback</p>
            <p
              className="mt-3 text-[3.5rem] font-semibold leading-none tracking-[-0.035em] sm:text-[4.5rem]"
              aria-hidden
            >
              {money(shownNet)}
            </p>
            <p className="sr-only" aria-live="polite">
              {money(net)} extra profit a year, after Wynback
            </p>
            <dl className="mt-8 divide-y divide-[var(--wb-line)] border-t border-[var(--wb-line)] text-base">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[var(--wb-ink-2)]">
                  {REBUY_LABEL} of {database.toLocaleString("en-GB")} past customers
                </dt>
                <dd className="font-semibold">
                  {extraSales.toLocaleString("en-GB")} {extraSales === 1 ? "sale" : "sales"}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[var(--wb-ink-2)]">Profit from those sales</dt>
                <dd className="font-semibold">{money(gross)}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[var(--wb-ink-2)]">Wynback ({plan.name}) for a year</dt>
                <dd className="font-semibold">{money(-yearlyCost)}</dd>
              </div>
            </dl>
            <p className="mt-6 text-base leading-relaxed text-[var(--wb-ink-2)]">
              {monthsCovered >= 1 ? (
                <>
                  <span className="font-semibold text-[var(--wb-ink)]">
                    One extra sale covers about {monthsCovered}{" "}
                    {monthsCovered === 1 ? "month" : "months"} of Wynback.
                  </span>{" "}
                  At your profit per car, that&apos;s what one past customer coming back is worth.
                </>
              ) : (
                "At this profit per car, one extra sale covers less than a month."
              )}
            </p>
          </div>
          <DemoButton location="payback" className="mt-6 w-full sm:w-auto" />
          <p className="mt-4 text-xs text-[var(--wb-ink-2)]">
            An estimate, not a guarantee. Based on Wynback converting {REBUY_LABEL} of your past
            customers in a year; your results will depend on your customers and your follow-up.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

function Faq() {
  const faqs: { q: string; a: ReactNode }[] = [
    {
      q: "How long does setup take, and what do I have to do?",
      a: (
        <>
          <p>
            It&apos;s easy. We help you set everything up, using the sales records you already keep,
            and your first emails are ready within 24 hours of your first call.
          </p>
          <p className="mt-3">
            After that, Wynback&apos;s AI writes to your past customers every month. Your part is
            under ten minutes a month: checking emails if you want to, and answering replies. On
            autopilot, it&apos;s just the replies.
          </p>
        </>
      ),
    },
    {
      q: "What about GDPR? What happens to my customer data?",
      a: (
        <>
          <p>
            You&apos;re contacting your own customers, in your own name, about a car they bought
            from you. Anyone who asks not to hear from you again is removed for good.
          </p>
          <p className="mt-3">
            We provide a data processing agreement, and we&apos;re happy to take you through how
            your data is handled on the demo call.
          </p>
        </>
      ),
    },
    {
      q: "What does it cost?",
      a: (
        <>
          <p>
            £99, £149 or £199 a month, depending on how many cars you have in stock. Setup is free,
            and you can cancel anytime with no notice period.
          </p>
        </>
      ),
    },
    {
      q: "We already have a CRM. Why would we need this?",
      a: (
        <p>
          Keep your CRM. Wynback works from your past sales records, so there&apos;s nothing to
          connect. Each month it picks out who to contact, writes the emails to get them talking,
          and sends replies to your inbox. That&apos;s the work a CRM usually leaves to your sales
          team.
        </p>
      ),
    },
  ];
  return (
    <section id="faq" className={`${space.base} scroll-mt-16`}>
      <div className={`${container} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
        <div>
          <h2 className={h2}>Questions dealers ask</h2>
          <p className={`${lead} mt-4`}>
            Something else on your mind?{" "}
            <Link
              to="/contact"
              className="font-medium text-[var(--wb-green)] underline underline-offset-4 hover:text-[var(--wb-green-hover)]"
            >
              Get in touch
            </Link>
            .
          </p>
        </div>
        <Accordion type="single" collapsible className="border-t border-[var(--wb-line)]">
          {faqs.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`faq-${i}`}
              className="border-b border-[var(--wb-line)]"
            >
              <AccordionTrigger className="gap-4 py-6 text-left text-lg font-semibold tracking-[-0.01em] text-[var(--wb-ink)] hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-relaxed text-[var(--wb-ink-2)]">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Final CTA, footer, sticky bar                                       */
/* ------------------------------------------------------------------ */

function FinalCta() {
  return (
    <section className="bg-[var(--wb-ink)] text-white">
      <div
        className={`${container} flex flex-col items-start gap-8 py-24 sm:py-32 lg:flex-row lg:items-center lg:justify-between`}
      >
        <div>
          <h2 className="max-w-[22ch] text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-balance sm:text-[2.75rem]">
            Find out how many sales are sitting in your database.
          </h2>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-[#C3CDD3]">
            Book a 20-minute call and we&apos;ll show you how Wynback would work with your sales
            records.
          </p>
        </div>
        <DemoButton location="final" tone="light" className="w-full shrink-0 sm:w-auto" />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[var(--wb-line)] pb-28 pt-10 md:pb-10">
      <div
        className={`${container} flex flex-col gap-6 md:flex-row md:items-center md:justify-between`}
      >
        <Wordmark />
        <nav
          className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-[var(--wb-ink-2)]"
          aria-label="Footer"
        >
          <a href="#how-it-works" className="hover:text-[var(--wb-ink)]">
            How it works
          </a>
          <a href="#pricing" className="hover:text-[var(--wb-ink)]">
            Pricing
          </a>
          <a href="#faq" className="hover:text-[var(--wb-ink)]">
            FAQ
          </a>
          <Link to="/founding" className="hover:text-[var(--wb-ink)]">
            Founding dealers
          </Link>
          <Link to="/contact" className="hover:text-[var(--wb-ink)]">
            Contact
          </Link>
          <Link to="/privacy" className="hover:text-[var(--wb-ink)]">
            Privacy
          </Link>
          <button type="button" onClick={openCookieSettings} className="hover:text-[var(--wb-ink)]">
            Cookie settings
          </button>
        </nav>
        <p className="text-sm text-[var(--wb-ink-2)]">
          © {new Date().getFullYear()} Wynback. Example customers and emails are illustrative.
        </p>
      </div>
    </footer>
  );
}

function StickyCta({ visible }: { visible: boolean }) {
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-[var(--wb-line)] bg-white/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-300 ease-out md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!visible}
      inert={!visible}
    >
      <DemoButton location="sticky_mobile" className="w-full">
        See the sales in your database
      </DemoButton>
    </div>
  );
}
