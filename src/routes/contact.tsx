import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, Clock, Mail } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import {
  Wordmark,
  wbContainer,
  wbFontLinks,
  wbPageClass,
  wbTokens,
} from "@/components/wynback/brand";

const CONTACT_EMAIL = "kit@wynback.co.uk";
const TITLE = "Contact Wynback | Talk to the team";
const DESCRIPTION =
  "Get in touch with the Wynback team about pricing, setup or how Wynback works for your dealership. We reply within one working day.";

export const Route = createFileRoute("/contact")({
  beforeLoad: () => {
    // Dealership pages are retired: send visitors to the home page. Remove this line to restore.
    throw redirect({ href: "/", reloadDocument: true });
  },
  component: ContactPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: wbFontLinks,
  }),
});

const inputClass =
  "block w-full rounded-[10px] border border-[var(--wb-line)] bg-white px-3.5 py-3 text-base text-[var(--wb-ink)] placeholder:text-[#7B8893] transition-colors duration-200 hover:border-[#A9B4BC] focus:border-[var(--wb-green)] focus:outline-none focus:ring-2 focus:ring-[var(--wb-green)]/20";

function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", dealership: "", message: "", website: "" });

  const send = async () => {
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || "Your message could not be sent.");
      trackEvent("contact_form_sent");
      setStatus("sent");
    } catch (cause) {
      setError(
        cause instanceof Error && cause.message
          ? cause.message
          : "We couldn't send your message just now. Please try again or email kit@wynback.co.uk.",
      );
      setStatus("error");
    }
  };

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
          className={`${wbContainer} grid gap-12 pb-20 pt-12 sm:pt-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:pb-28 lg:pt-20`}
        >
          <div>
            <h1 className="text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.035em] text-balance sm:text-[3.6rem]">
              Talk to the team.
            </h1>
            <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-[var(--wb-ink-2)]">
              Questions about pricing, setup, or whether Wynback suits your dealership? Send us a
              message and we&apos;ll come back to you.
            </p>

            <dl className="mt-10 divide-y divide-[var(--wb-line)] border-y border-[var(--wb-line)]">
              <div className="flex gap-4 py-5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[var(--wb-ink-2)]" aria-hidden />
                <div>
                  <dt className="font-semibold">Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="font-medium text-[var(--wb-green)] underline underline-offset-4 hover:text-[var(--wb-green-hover)]"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-4 py-5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--wb-ink-2)]" aria-hidden />
                <div>
                  <dt className="font-semibold">When we reply</dt>
                  <dd className="mt-0.5 text-[var(--wb-ink-2)]">
                    Monday to Friday, within one working day.
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-10">
              <h2 className="text-xl font-semibold tracking-[-0.02em]">Rather see it working?</h2>
              <p className="mt-1.5 max-w-[44ch] text-base leading-relaxed text-[var(--wb-ink-2)]">
                Book a 20-minute call and we&apos;ll show you how Wynback would work with your sales
                records.
              </p>
              <Link
                to="/demo"
                onClick={() => trackEvent("book_demo_clicked", { location: "contact" })}
                className="group mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-[var(--wb-green)] px-5 py-3 text-[15px] font-semibold text-white shadow-[0_1px_2px_rgba(11,26,38,0.12),0_4px_12px_-2px_rgba(14,107,79,0.35)] transition-colors duration-200 hover:bg-[var(--wb-green-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wb-green)]"
              >
                Book a demo
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </div>
          </div>

          <div>
            <div className="rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(11,26,38,0.06),0_24px_48px_-16px_rgba(11,26,38,0.22)] sm:p-10">
              {status === "sent" ? (
                <div className="py-8" role="status">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--wb-ink)] text-white"
                    aria-hidden
                  >
                    <Check className="h-5 w-5" />
                  </span>
                  <h2 className="mt-5 text-2xl font-semibold tracking-[-0.025em]">
                    Thanks — we&apos;ve got your message.
                  </h2>
                  <p className="mt-2 text-base leading-relaxed text-[var(--wb-ink-2)]">
                    We&apos;ll reply to you at <strong className="font-semibold">{form.email}</strong>{" "}
                    within one working day.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm({ name: "", email: "", dealership: "", message: "", website: "" });
                      setStatus("idle");
                    }}
                    className="mt-6 text-[15px] font-medium text-[var(--wb-ink-2)] underline underline-offset-4 hover:text-[var(--wb-ink)]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    send();
                  }}
                  className="space-y-5"
                >
                  <h2 className="text-2xl font-semibold tracking-[-0.025em]">Send us a message</h2>
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Leave this field empty</label>
                    <input
                      id="website"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => setForm({ ...form, website: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Your name" id="name">
                      <input
                        id="name"
                        required
                        autoComplete="name"
                        className={inputClass}
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </Field>
                    <Field label="Dealership" id="dealership" optional>
                      <input
                        id="dealership"
                        autoComplete="organization"
                        className={inputClass}
                        value={form.dealership}
                        onChange={(e) => setForm({ ...form, dealership: e.target.value })}
                      />
                    </Field>
                  </div>
                  <Field label="Email" id="email">
                    <input
                      id="email"
                      type="email"
                      required
                      autoComplete="email"
                      className={inputClass}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </Field>
                  <Field label="How can we help?" id="message">
                    <textarea
                      id="message"
                      required
                      rows={6}
                      className={`${inputClass} resize-y`}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </Field>
                  {status === "error" && (
                    <p role="alert" className="rounded-[10px] border border-[var(--wb-line)] bg-[var(--wb-wash)] px-4 py-3 text-sm leading-relaxed text-[var(--wb-ink)]">
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--wb-green)] px-5 py-3 text-[15px] font-semibold text-white shadow-[0_1px_2px_rgba(11,26,38,0.12),0_4px_12px_-2px_rgba(14,107,79,0.35)] transition-colors duration-200 hover:bg-[var(--wb-green-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wb-green)] disabled:cursor-wait disabled:opacity-70"
                  >
                    {status === "sending" ? "Sending…" : "Send message"}
                    {status !== "sending" && (
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    )}
                  </button>
                  <p className="text-center text-sm text-[var(--wb-ink-2)]">
                    Your message goes straight to Kit — no email app needed.
                  </p>
                </form>
              )}
            </div>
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
            <span>© {new Date().getFullYear()} Wynback</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

function Field({
  label,
  id,
  optional = false,
  children,
}: {
  label: string;
  id: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[15px] font-medium">
        {label}
        {optional && <span className="font-normal text-[var(--wb-ink-2)]"> (optional)</span>}
      </label>
      {children}
    </div>
  );
}
