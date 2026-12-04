import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { openCookieSettings } from "@/lib/consent";
import {
  Wordmark,
  wbContainer,
  wbFontLinks,
  wbPageClass,
  wbTokens,
} from "@/components/wynback/brand";

const CONTACT_EMAIL = "kit@wynback.co.uk";
const UPDATED = "4 December 2026";
/** Fill these in with the registered details before relying on this page. */
const LEGAL = {
  name: "Wynback",
  companyNumber: "",
  address: "",
  icoNumber: "",
};

const TITLE = "Privacy policy | Wynback";
const DESCRIPTION =
  "How Wynback handles personal data: website visitors, dealers who use Wynback, and the customers dealers contact through it.";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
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

const link =
  "font-medium text-[var(--wb-green)] underline underline-offset-4 hover:text-[var(--wb-green-hover)]";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 border-t border-[var(--wb-line)] pt-10"
    >
      <h2
        id={`${id}-title`}
        className="text-2xl font-semibold tracking-[-0.025em] sm:text-[1.7rem]"
      >
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-[var(--wb-ink-2)] [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-[var(--wb-ink)] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
        {children}
      </div>
    </section>
  );
}

function PrivacyPage() {
  const registered = [
    LEGAL.companyNumber && `Company number ${LEGAL.companyNumber}`,
    LEGAL.address && `registered office ${LEGAL.address}`,
    LEGAL.icoNumber && `ICO registration ${LEGAL.icoNumber}`,
  ].filter(Boolean);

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
        <div className={`${wbContainer} pb-20 pt-12 sm:pt-16 lg:pb-28 lg:pt-20`}>
          <div className="mx-auto max-w-[720px]">
            <h1 className="text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-[3.4rem]">
              Privacy policy
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[var(--wb-ink-2)]">
              This explains what personal data Wynback collects, why, who we share it with, and the
              choices you have. Last updated {UPDATED}.
            </p>

            <nav
              aria-label="On this page"
              className="mt-8 rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(11,26,38,0.06)] ring-1 ring-[var(--wb-line)]"
            >
              <p className="text-[15px] font-semibold">On this page</p>
              <ul className="mt-3 grid gap-x-6 gap-y-2 text-[15px] sm:grid-cols-2">
                {[
                  ["who-we-are", "Who we are"],
                  ["visitors", "If you visit this website"],
                  ["cookies", "Cookies"],
                  ["dealers", "If your dealership uses Wynback"],
                  ["customers", "If a dealer emailed you through Wynback"],
                  ["sharing", "Who we share data with"],
                  ["keeping", "How long we keep it"],
                  ["rights", "Your rights"],
                ].map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`} className={link}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-12 space-y-12">
              <Section id="who-we-are" title="Who we are">
                <p>
                  {LEGAL.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) makes software that helps UK car
                  dealers follow up the customers who have bought from them.
                  {registered.length > 0 && <> {registered.join(", ")}.</>}
                </p>
                <p>
                  For any question about your data, email{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              </Section>

              <Section id="visitors" title="If you visit this website">
                <ul>
                  <li>
                    <strong>Analytics, only if you accept cookies.</strong> Google Analytics and
                    Microsoft Clarity record how the site is used: pages viewed, clicks, scrolling,
                    rough location and device type. Clarity can also record a replay of how you
                    moved around a page. We use this to improve the site. Our legal basis is your
                    consent, and you can withdraw it at any time.
                  </li>
                  <li>
                    <strong>Booking a demo.</strong> Our booking calendar is provided by Google
                    Calendar. When you book, Google collects the name, email and any notes you enter
                    and shares them with us so we can hold the call. Our legal basis is taking steps
                    you asked for before a possible contract.
                  </li>
                  <li>
                    <strong>Contacting us.</strong> The contact form opens your own email app with
                    your message filled in. Nothing you type is stored by this website; we receive
                    it as a normal email, and keep it to reply to you. Our legal basis is our
                    legitimate interest in answering enquiries.
                  </li>
                </ul>
              </Section>

              <Section id="cookies" title="Cookies">
                <p>
                  We only set analytics cookies if you accept them in the cookie banner. If you
                  reject them, or ignore the banner, none are set.
                </p>
                <div className="overflow-x-auto rounded-xl bg-white ring-1 ring-[var(--wb-line)]">
                  <table className="w-full text-left text-[15px]">
                    <thead className="text-[var(--wb-ink)]">
                      <tr className="border-b border-[var(--wb-line)]">
                        <th className="px-4 py-3 font-semibold">Cookie</th>
                        <th className="px-4 py-3 font-semibold">Set by</th>
                        <th className="px-4 py-3 font-semibold">Purpose</th>
                        <th className="px-4 py-3 font-semibold">Lasts</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--wb-line)]">
                      <tr>
                        <td className="px-4 py-3">_ga, _ga_*</td>
                        <td className="px-4 py-3">Google Analytics</td>
                        <td className="px-4 py-3">Tells visits apart</td>
                        <td className="px-4 py-3">2 years</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3">_clck</td>
                        <td className="px-4 py-3">Microsoft Clarity</td>
                        <td className="px-4 py-3">Recognises a returning browser</td>
                        <td className="px-4 py-3">1 year</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3">_clsk</td>
                        <td className="px-4 py-3">Microsoft Clarity</td>
                        <td className="px-4 py-3">Links page views in one visit</td>
                        <td className="px-4 py-3">1 day</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  Your choice is saved in your browser so we don&apos;t ask on every page. Signing
                  in to the Wynback app also stores a sign-in token in your browser, which the app
                  needs to work.
                </p>
                <p>
                  <button type="button" onClick={openCookieSettings} className={link}>
                    Change your cookie settings
                  </button>
                </p>
              </Section>

              <Section id="dealers" title="If your dealership uses Wynback">
                <p>
                  We hold the details you give us to run your account: your name, work email,
                  dealership name, website, the name that signs your emails, your sending address
                  and your settings. We also keep records of the emails sent and the replies
                  received, so you can see them in the app. Our legal basis is our contract with
                  your dealership.
                </p>
              </Section>

              <Section id="customers" title="If a dealer emailed you through Wynback">
                <p>
                  If you bought a car from a dealership that uses Wynback, that dealership is in
                  charge of your data (the &ldquo;controller&rdquo;). We process it on their behalf
                  and only on their instructions, under a data processing agreement.
                </p>
                <ul>
                  <li>
                    <strong>What&apos;s used:</strong> your name, email address, and details of the
                    car you bought and when, taken from the dealership&apos;s own sales records.
                  </li>
                  <li>
                    <strong>What happens:</strong> Wynback works out when you might be thinking
                    about changing your car, writes emails in the dealership&apos;s name with the
                    help of AI, and sends them. If you reply, your reply goes to the dealership and
                    is sorted so they can respond to it.
                  </li>
                  <li>
                    <strong>Stopping the emails:</strong> reply asking them to stop and you will be
                    removed and won&apos;t be emailed again. You can also contact the dealership
                    directly.
                  </li>
                </ul>
                <p>
                  Questions about why a dealership contacted you are best sent to that dealership.
                  We&apos;ll pass on any request we receive.
                </p>
              </Section>

              <Section id="sharing" title="Who we share data with">
                <p>We don&apos;t sell personal data. We use these providers to run Wynback:</p>
                <ul>
                  <li>
                    <strong>Lovable</strong>: hosts the website and app, and routes AI requests.
                  </li>
                  <li>
                    <strong>Supabase</strong>: stores account and customer data.
                  </li>
                  <li>
                    <strong>Resend</strong>: sends and receives the emails.
                  </li>
                  <li>
                    <strong>Google</strong>: Gemini AI writes and sorts emails; Google Calendar
                    handles demo bookings; Google Analytics measures the site (with your consent).
                  </li>
                  <li>
                    <strong>Microsoft</strong>: Clarity measures the site (with your consent).
                  </li>
                </ul>
                <p>
                  Some of these providers process data outside the UK. Where they do, we rely on the
                  safeguards UK law requires, such as the UK&ndash;US data bridge or the ICO&apos;s
                  international data transfer agreements.
                </p>
              </Section>

              <Section id="keeping" title="How long we keep it">
                <p>
                  We keep personal data only for as long as we need it for the reasons above. Dealer
                  account data is kept while the account is open. When a dealership stops using
                  Wynback, we delete or return its customer data as set out in our data processing
                  agreement. People who ask to stop receiving emails are kept on a suppression list
                  so they aren&apos;t contacted again. Enquiry emails are kept for as long as we
                  need them to deal with the enquiry.
                </p>
              </Section>

              <Section id="rights" title="Your rights">
                <p>
                  Under UK data protection law you can ask to see the data we hold about you, have
                  it corrected or deleted, object to or restrict how it&apos;s used, or ask for a
                  copy to take elsewhere. Where we rely on your consent, you can withdraw it at any
                  time. Email{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
                    {CONTACT_EMAIL}
                  </a>{" "}
                  and we&apos;ll reply within one month.
                </p>
                <p>
                  If you&apos;re unhappy with how we&apos;ve handled your data, you can complain to
                  the Information Commissioner&apos;s Office at{" "}
                  <a
                    href="https://ico.org.uk/make-a-complaint/"
                    className={link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ico.org.uk
                  </a>
                  . We&apos;d appreciate the chance to put it right first.
                </p>
              </Section>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-[var(--wb-line)] py-8">
        <div
          className={`${wbContainer} flex flex-col gap-4 text-sm text-[var(--wb-ink-2)] sm:flex-row sm:items-center sm:justify-between`}
        >
          <Wordmark />
          <p>© {new Date().getFullYear()} Wynback</p>
        </div>
      </footer>
    </div>
  );
}
