import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ArrowLeft, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Lucky Draw Rules — Pathixo Showcase Platform",
  description:
    "Terms and conditions for Pathixo Private Limited event platform and Lucky Draw.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#121212] bg-vakxo-grid text-white">
      <header className="sticky top-3 z-30 px-3 sm:px-6">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 border-4 border-black bg-white/90 px-3.5 py-2.5 text-black shadow-s4 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/95 sm:px-5 sm:shadow-sb">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 border-2 border-black bg-[#ccff00] px-4 font-mono text-xs font-bold uppercase tracking-wider text-black shadow-s4 transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <span className="border-2 border-black bg-black px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-[#ccff00]">
            Terms of Participation
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="border-4 border-black bg-white p-6 text-black shadow-sv-lg sm:p-8">
          <div className="flex items-center gap-3.5 border-b-2 border-black pb-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-black bg-black text-[#ccff00]">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-display text-3xl uppercase tracking-tight text-black sm:text-4xl">
                Terms &amp; Lucky Draw Rules
              </h1>
              <p className="mt-1 font-mono text-xs font-semibold text-slate-700">
                {siteConfig.company.legalName} • {siteConfig.expo.eventName}
              </p>
            </div>
          </div>

          <div className="mt-7 space-y-7 font-sans text-sm leading-relaxed text-slate-800">
            <section>
              <h2 className="font-mono text-sm font-bold uppercase text-black">
                1. Agreement to Terms
              </h2>
              <p className="mt-2">
                By accessing the {siteConfig.company.brandName} event showcase application,
                registering as an attendee, or participating in the Spin &amp; Win lucky draw, you
                agree to be bound by these Terms and Conditions.
              </p>
            </section>

            <section>
              <h2 className="font-mono text-sm font-bold uppercase text-black">
                2. Lucky Draw Rules &amp; Integrity
              </h2>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-700">
                <li>
                  <strong className="text-black">One Participation Per Attendee:</strong>{" "}
                  Participation is strictly limited to one (1) spin per verified visitor, enforced
                  by unique mobile number and signed cryptographic session.
                </li>
                <li>
                  <strong className="text-black">Server-Side Randomness:</strong> Outcomes are
                  decided exclusively by an atomic PostgreSQL transaction on our secure server. The
                  client wheel animation strictly reflects the verified server allocation.
                </li>
                <li>
                  <strong className="text-black">Idempotent Sessions:</strong> Network drops or
                  duplicate taps will return the visitor&apos;s existing allocated voucher code and
                  will not produce multiple spins.
                </li>
                <li>
                  <strong className="text-black">Voucher Code Format:</strong> Eligible outcomes
                  yield an 8-character unique voucher code in the format{" "}
                  <code className="bg-[#ccff00] px-1.5 py-0.5 font-mono text-xs font-bold text-black">
                    PX-XXXX-XXXX
                  </code>
                  .
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-mono text-sm font-bold uppercase text-black">
                3. Redemption &amp; Availability
              </h2>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-700">
                <li>
                  Prizes and promotional vouchers (including software discounts, cloud implementation
                  credits, merchandise, and architectural consultations) are subject to stock
                  availability and Pathixo management approval.
                </li>
                <li>
                  Promotional vouchers have no cash liquidation value, are non-transferable, and
                  cannot be traded.
                </li>
                <li>
                  Physical merchandise must be claimed in person at the Pathixo booth counter during
                  event operating hours.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-mono text-sm font-bold uppercase text-black">
                4. Intellectual Property
              </h2>
              <p className="mt-2">
                All product names, logos, concepts, software designs, and proprietary trademarks
                including Vakxo, krocPDF, and Pathixo are the exclusive intellectual property of{" "}
                {siteConfig.company.legalName}.
              </p>
            </section>

            <section>
              <h2 className="font-mono text-sm font-bold uppercase text-black">
                5. Contact Information
              </h2>
              <p className="mt-2">
                For inquiries regarding these terms or booth assistance:
                <br />
                <strong className="text-black">Organizer:</strong> {siteConfig.company.legalName}
                <br />
                <strong className="text-black">Email:</strong> {siteConfig.company.email}
                <br />
                <strong className="text-black">Phone:</strong> {siteConfig.company.displayPhone}
                <br />
                <strong className="text-black">Venue:</strong> {siteConfig.expo.venue}
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
