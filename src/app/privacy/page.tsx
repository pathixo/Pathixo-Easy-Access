import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ArrowLeft, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy — Pathixo Showcase Platform",
  description:
    "Privacy policy and data protection practices for Pathixo Private Limited event and showcase platform.",
};

export default function PrivacyPage() {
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
            Legal &amp; Privacy
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="border-4 border-black bg-white p-6 text-black shadow-sv-lg sm:p-8">
          <div className="flex items-center gap-3.5 border-b-2 border-black pb-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-black bg-black text-[#ccff00]">
              <Shield className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-display text-3xl uppercase tracking-tight text-black sm:text-4xl">
                Privacy Policy
              </h1>
              <p className="mt-1 font-mono text-xs font-semibold text-slate-700">
                Last updated: December 2026 • DPDP Act &amp; GDPR Aligned
              </p>
            </div>
          </div>

          <div className="mt-7 space-y-7 font-sans text-sm leading-relaxed text-slate-800">
            <section>
              <h2 className="font-mono text-sm font-bold uppercase text-black">
                1. Introduction
              </h2>
              <p className="mt-2">
                {siteConfig.company.legalName} (&quot;Pathixo&quot;, &quot;we&quot;, &quot;us&quot;)
                operates this digital platform for {siteConfig.expo.eventName} (
                {siteConfig.expo.venue}). We are committed to safeguarding your personal data in
                compliance with applicable data protection laws, including the Digital Personal Data
                Protection (DPDP) Act, 2023 of India.
              </p>
            </section>

            <section>
              <h2 className="font-mono text-sm font-bold uppercase text-black">
                2. Information We Collect
              </h2>
              <p className="mt-2">
                When you register at our booth or submit an inquiry, we collect:
              </p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-slate-700">
                <li>
                  <strong className="text-black">Identity &amp; Contact Information:</strong> Full
                  Name, Email Address, and 10-digit Indian Mobile Number.
                </li>
                <li>
                  <strong className="text-black">Professional Details:</strong> Company Name,
                  Designation, and Selected Product/Service Interests.
                </li>
                <li>
                  <strong className="text-black">Consent Timestamps:</strong> UTC timestamp of
                  explicit consent acceptance.
                </li>
                <li>
                  <strong className="text-black">Event Context:</strong> Campaign parameters (UTM
                  tags) and registration source.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-mono text-sm font-bold uppercase text-black">
                3. Purpose of Processing
              </h2>
              <p className="mt-2">Your information is used exclusively to:</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-slate-700">
                <li>Authenticate your eligibility for the one-time Spin &amp; Win Lucky Draw.</li>
                <li>Generate and verify unique voucher redemption codes at our event booth.</li>
                <li>
                  Respond to bespoke software, AI development, or product demo inquiries submitted by
                  you.
                </li>
                <li>Provide direct follow-up communications where consent was explicitly granted.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-mono text-sm font-bold uppercase text-black">
                4. Zero Client Direct Access &amp; Security
              </h2>
              <p className="mt-2">
                We employ strict zero-trust security controls. The public web browser never queries
                the database directly. All database access is governed by server-side code using
                strict Row-Level Security (RLS) with privileges revoked from public clients. Session
                identification relies on signed, encrypted HttpOnly cookies to prevent token theft
                or URL manipulation.
              </p>
            </section>

            <section>
              <h2 className="font-mono text-sm font-bold uppercase text-black">
                5. Third-Party Sharing
              </h2>
              <p className="mt-2">
                Pathixo does not sell, rent, or trade your personal information to third parties.
                Data is hosted securely on enterprise cloud infrastructure (Supabase/AWS) located in
                secure regional data centers.
              </p>
            </section>

            <section>
              <h2 className="font-mono text-sm font-bold uppercase text-black">
                6. Your Data Rights
              </h2>
              <p className="mt-2">
                You possess the right to request access to your recorded data, seek corrections, or
                demand the deletion of your visitor profile from our systems following the event.
              </p>
              <p className="mt-3">
                To exercise these rights, please contact our data grievance officer at:
                <br />
                <strong className="text-black">Email:</strong>{" "}
                <a
                  href={`mailto:${siteConfig.company.email}`}
                  className="font-bold text-black underline decoration-[#ccff00] decoration-2 underline-offset-2"
                >
                  {siteConfig.company.email}
                </a>
                <br />
                <strong className="text-black">Phone:</strong> {siteConfig.company.displayPhone}
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
