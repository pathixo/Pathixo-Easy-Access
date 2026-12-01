"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  siteConfig,
  PRODUCT_VISUALS,
  type PublicProduct,
} from "@/config/site";
import { InquiryModal } from "./InquiryModal";
import {
  Sparkles,
  Instagram,
  Linkedin,
  Facebook,
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Mail,
  Phone,
  MessageSquare,
  Globe,
  Check,
} from "lucide-react";

interface CyberPortalProps {
  products: PublicProduct[];
}

function getHostname(url: string | null): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

const RAIL_STRIPS = [
  { label: "PATHIXO", bg: "bg-white text-black" },
  { label: "VAKXO", bg: "bg-[#ccff00] text-black" },
  { label: "KROCPDF", bg: "bg-white text-black" },
  { label: "BUILD", bg: "bg-[#121212] text-white" },
  { label: "SPIN & WIN", bg: "bg-white text-black" },
];

export function CyberPortal({ products }: CyberPortalProps) {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  const trackProductClick = (slug: string, destinationUrl: string | null) => {
    fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event_type: destinationUrl ? "product_link_click" : "product_card_click",
        product_slug: slug,
      }),
    }).catch(() => {});
  };

  return (
    <div className="relative min-h-screen bg-[#121212] text-white">
      {/* Desktop Signature Vertical Rail matching vakxo.pathixo.com (xl+ only) */}
      <aside
        aria-hidden="true"
        className="fixed right-0 top-0 z-30 hidden h-screen w-[140px] border-l-4 border-black xl:flex"
      >
        {RAIL_STRIPS.map((strip) => (
          <div
            key={strip.label}
            className={`flex flex-1 items-center justify-center border-r border-black/15 last:border-r-0 ${strip.bg}`}
          >
            <span className="[writing-mode:vertical-rl] rotate-180 font-mono text-[10px] font-bold uppercase tracking-[0.22em]">
              {strip.label}
            </span>
          </div>
        ))}
      </aside>

      {/* Main Content Wrapper */}
      <div className="xl:mr-[140px]">
        {/* ================= 1. FLOATING GLASSMORPHIC HOVER NAVBAR (VAKXO STYLE) ================= */}
        <header className="sticky top-3 z-40 px-3 sm:px-6">
          <nav
            aria-label="Primary navigation"
            className="mx-auto flex max-w-6xl items-center justify-between gap-3 border-4 border-black bg-white/90 px-3.5 py-2.5 text-black shadow-s4 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/95 sm:px-5 sm:shadow-sb"
          >
            <Link
              href="/"
              className="flex min-h-[44px] items-center gap-3 pr-2 transition hover:opacity-85"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-black bg-black p-1.5">
                <Image
                  src="/assets/images/pathixo-logo-lime.png"
                  alt="Pathixo logo"
                  width={32}
                  height={32}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-xl font-extrabold tracking-[-0.03em] text-black leading-none">
                  Pathixo
                </span>
                <span className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-slate-700 leading-none">
                  {siteConfig.expo.eventName}
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="hidden items-center gap-2 border-2 border-black bg-[#121212] px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ccff00] md:inline-flex">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#ccff00] motion-safe:animate-pulse"
                />
                <span>Booth Live</span>
              </div>

              <button
                type="button"
                onClick={() => setIsInquiryOpen(true)}
                className="hidden min-h-[44px] cursor-pointer items-center gap-1.5 border-2 border-black bg-white px-4 font-mono text-xs font-bold uppercase tracking-wider text-black transition hover:bg-neutral-100 sm:inline-flex"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Book Demo</span>
              </button>

              <Link
                href="/spin"
                className="inline-flex min-h-[44px] items-center gap-1.5 border-2 border-black bg-black px-4 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[4px_4px_0_#ccff00] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none sm:px-5"
              >
                <span>Spin &amp; Win</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </header>

        {/* ================= 2. HERO BAND (#121212 DARK) ================= */}
        <main>
          <section
            aria-labelledby="hero-heading"
            className="border-b-[6px] border-black bg-[#121212] bg-vakxo-grid px-4 py-12 sm:border-b-[8px] sm:px-6 sm:py-16"
          >
            <div className="mx-auto max-w-6xl">
              <div className="inline-flex -rotate-1 items-center gap-2 border-2 border-black bg-[#ccff00] px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-black shadow-s4">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{siteConfig.expo.venue}</span>
              </div>

              <h1
                id="hero-heading"
                className="mt-6 font-display text-[50px] uppercase leading-[0.9] tracking-[-0.01em] text-white sm:text-[72px] lg:text-[88px]"
              >
                HELLO. WE ARE{" "}
                <span className="text-[#ccff00]">PATHIXO.</span>
                <br />
                <span className="text-stroke-white">BUILT TO SHIP.</span>
              </h1>

              <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-neutral-200 sm:text-lg">
                {siteConfig.company.description}
              </p>

              {/* High-Contrast Tactile Primary CTAs (>= 52px mobile tap targets) */}
              <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
                <Link
                  href="/spin"
                  className="inline-flex min-h-[54px] items-center justify-center gap-2.5 border-4 border-black bg-[#ccff00] px-7 py-3.5 font-mono text-sm font-bold uppercase tracking-wider text-black shadow-sb transition hover:translate-x-[3px] hover:translate-y-[3px] hover:bg-[#d8ff33] hover:shadow-none"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Play Spin &amp; Win</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <button
                  type="button"
                  onClick={() => setIsInquiryOpen(true)}
                  className="inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-2.5 border-4 border-black bg-white px-7 py-3.5 font-mono text-sm font-bold uppercase tracking-wider text-black shadow-sv transition hover:translate-x-[3px] hover:translate-y-[3px] hover:bg-neutral-100 hover:shadow-none"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Book a Demo / Inquiry</span>
                </button>
              </div>

              {/* Clean Glassmorphic Metric / Trust Pills */}
              <div className="mt-8 flex flex-wrap gap-2.5">
                {["AI-Native Products", "Zero-Trust Cloud", "Custom Engineering"].map(
                  (pillar) => (
                    <span
                      key={pillar}
                      className="inline-flex items-center border-2 border-white/25 bg-white/10 px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-neutral-100 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[#ccff00] hover:bg-white/15 hover:text-[#ccff00]"
                    >
                      {pillar}
                    </span>
                  )
                )}
              </div>
            </div>
          </section>

          {/* ================= 3. PRODUCTS SHOWCASE BAND (#FFFFFF WHITE) ================= */}
          <section
            aria-labelledby="products-heading"
            className="border-b-[6px] border-black bg-white px-4 py-12 text-black sm:border-b-[8px] sm:px-6 sm:py-16"
          >
            <div className="mx-auto max-w-6xl">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-slate-700">
                    {"// FEATURED PLATFORMS & SERVICES"}
                  </span>
                  <h2
                    id="products-heading"
                    className="mt-2 font-display text-4xl uppercase tracking-tight text-black sm:text-5xl"
                  >
                    WHAT WE BUILD
                  </h2>
                </div>

                <a
                  href={siteConfig.company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-fit items-center gap-2 border-2 border-black bg-[#ccff00] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-black shadow-s4 transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <span>pathixo.com</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              {/* Dynamic Products Grid from Supabase `products` */}
              <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
                {products.map((product) => {
                  const visuals =
                    PRODUCT_VISUALS[product.slug] || PRODUCT_VISUALS.default;
                  const domain = getHostname(product.destination_url);
                  const features = product.key_features.slice(0, 3);
                  const isExternal = Boolean(product.destination_url);
                  const isDarkTileLogo =
                    product.slug === "vakxo" || product.slug === "kroc-pdf";

                  const cardBody = (
                    <>
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-black bg-black p-1.5">
                            {isDarkTileLogo ? (
                              <Image
                                src={
                                  product.slug === "vakxo"
                                    ? "/assets/images/vakxo-logo-dark.png"
                                    : "/assets/images/krocpdf-logo-tile.png"
                                }
                                alt={`${product.name} logo`}
                                width={40}
                                height={40}
                                className="h-full w-full object-contain"
                              />
                            ) : (
                              <Image
                                src="/assets/images/pathixo-logo-lime.png"
                                alt={`${product.name} logo`}
                                width={40}
                                height={40}
                                className="h-full w-full object-contain"
                              />
                            )}
                          </div>

                          <span className="inline-flex items-center border-2 border-black bg-[#ccff00] px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wide text-black">
                            {product.badge_text || visuals.categoryLabel}
                          </span>
                        </div>

                        <h3 className="mt-5 font-display text-3xl uppercase tracking-tight text-black">
                          {product.name}
                        </h3>
                        <p className="mt-1.5 font-sans text-sm font-bold text-slate-800">
                          {product.tagline}
                        </p>
                        <p className="mt-2.5 font-sans text-sm leading-relaxed text-slate-700">
                          {product.description}
                        </p>

                        {features.length > 0 && (
                          <ul
                            aria-label={`${product.name} key capabilities`}
                            className="mt-4 space-y-2 border-t-2 border-black/15 pt-4"
                          >
                            {features.map((feature, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-xs font-semibold text-black sm:text-sm"
                              >
                                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center bg-black text-[#ccff00]">
                                  <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                                </span>
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t-2 border-black pt-3.5 font-mono text-xs font-bold uppercase text-black">
                        <span className="truncate text-slate-700">
                          {domain || "Pathixo Engineering"}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 bg-black px-3 py-1.5 text-white transition group-hover:bg-[#ccff00] group-hover:text-black">
                          <span>{visuals.ctaLabel}</span>
                          {isExternal ? (
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </span>
                      </div>
                    </>
                  );

                  const cardClass =
                    "group flex h-full flex-col justify-between border-4 border-black bg-white/95 p-6 text-left shadow-sb backdrop-blur-md transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-white hover:shadow-sb-lg";

                  if (product.destination_url) {
                    return (
                      <a
                        key={product.id}
                        href={product.destination_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackProductClick(product.slug, product.destination_url)}
                        className={cardClass}
                      >
                        {cardBody}
                      </a>
                    );
                  }

                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        trackProductClick(product.slug, null);
                        setIsInquiryOpen(true);
                      }}
                      className={`${cardClass} cursor-pointer`}
                    >
                      {cardBody}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ================= 4. SPIN & WIN CALLOUT BAND (#CCFF00 VOLT) ================= */}
          <section
            aria-labelledby="lucky-draw-heading"
            className="border-b-[6px] border-black bg-[#ccff00] px-4 py-12 text-black sm:border-b-[8px] sm:px-6 sm:py-16"
          >
            <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-block border-2 border-black bg-black px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#ccff00]">
                  {"// STALL LUCKY DRAW"}
                </span>
                <h2
                  id="lucky-draw-heading"
                  className="mt-3 font-display text-4xl uppercase leading-[0.95] tracking-tight text-black sm:text-5xl"
                >
                  SPIN &amp; WIN EXCLUSIVE PERKS.
                </h2>
                <p className="mt-3 font-sans text-base font-medium leading-relaxed text-black">
                  Verify your visitor pass in 15 seconds and spin for Vakxo Pro licenses, krocPDF team passes, and cloud engineering vouchers.
                </p>
              </div>

              <Link
                href="/spin"
                className="inline-flex min-h-[56px] w-full shrink-0 items-center justify-center gap-2.5 border-4 border-black bg-black px-8 py-4 font-mono text-sm font-bold uppercase tracking-wider text-white shadow-[6px_6px_0_#ffffff] transition hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none sm:w-auto"
              >
                <Sparkles className="h-4 w-4 text-[#ccff00]" aria-hidden="true" />
                <span>Open Spin Wheel</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>

          {/* ================= 5. CONNECT BAND (#121212 DARK) ================= */}
          <section
            aria-labelledby="connect-heading"
            className="border-b-[6px] border-black bg-[#121212] px-4 py-12 text-white sm:border-b-[8px] sm:px-6 sm:py-14"
          >
            <div className="mx-auto max-w-6xl">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#ccff00]">
                {"// CONNECT DIRECTLY"}
              </span>
              <h2
                id="connect-heading"
                className="mt-2 font-display text-3xl uppercase tracking-tight text-white sm:text-4xl"
              >
                STAY IN TOUCH
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <a
                  href={siteConfig.company.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[60px] items-center justify-between gap-3 border-4 border-black bg-white/95 px-4 py-3 text-black shadow-sv backdrop-blur-md transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-white hover:shadow-sv-lg"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-black text-[#ccff00]">
                      <Instagram className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-xs font-bold uppercase text-black truncate">
                        Instagram
                      </div>
                      <div className="text-xs font-medium text-slate-700 truncate">
                        @pathixopvtltd
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-black" aria-hidden="true" />
                </a>

                <a
                  href={siteConfig.company.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[60px] items-center justify-between gap-3 border-4 border-black bg-white/95 px-4 py-3 text-black shadow-sv backdrop-blur-md transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-white hover:shadow-sv-lg"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-black text-[#ccff00]">
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-xs font-bold uppercase text-black truncate">
                        LinkedIn
                      </div>
                      <div className="text-xs font-medium text-slate-700 truncate">
                        Pathixo Pvt Ltd
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-black" aria-hidden="true" />
                </a>

                <a
                  href={siteConfig.company.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[60px] items-center justify-between gap-3 border-4 border-black bg-white/95 px-4 py-3 text-black shadow-sv backdrop-blur-md transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-white hover:shadow-sv-lg"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-black text-[#ccff00]">
                      <Facebook className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-xs font-bold uppercase text-black truncate">
                        Facebook
                      </div>
                      <div className="text-xs font-medium text-slate-700 truncate">
                        Pathixo Pvt Ltd
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-black" aria-hidden="true" />
                </a>

                <a
                  href={siteConfig.company.gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[60px] items-center justify-between gap-3 border-4 border-black bg-white/95 px-4 py-3 text-black shadow-sv backdrop-blur-md transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-white hover:shadow-sv-lg"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-black text-[#ccff00]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-xs font-bold uppercase text-black truncate">
                        Email Us
                      </div>
                      <div className="text-xs font-medium text-slate-700 truncate">
                        {siteConfig.company.email}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-black" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* ================= 6. FOOTER (#000000 PURE BLACK) ================= */}
        <footer className="bg-black px-4 pb-24 pt-10 text-white sm:px-6 sm:pb-10">
          <div className="mx-auto max-w-6xl space-y-6">
            <div className="flex flex-col items-start justify-between gap-6 border-b border-white/15 pb-6 md:flex-row md:items-center">
              <div>
                <div className="font-sans text-2xl font-extrabold tracking-[-0.03em] text-white">
                  Pa<span className="text-[#ccff00]">thi</span>xo
                </div>
                <p className="mt-1 font-mono text-xs text-neutral-300">
                  {siteConfig.company.legalName}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-neutral-200">
                <span className="inline-flex min-h-[36px] items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#ccff00] shrink-0" aria-hidden="true" />
                  <span>{siteConfig.company.offices}</span>
                </span>

                <a
                  href={siteConfig.company.gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 hover:text-[#ccff00] transition"
                >
                  <Mail className="h-4 w-4 text-[#ccff00] shrink-0" aria-hidden="true" />
                  <span>{siteConfig.company.email}</span>
                </a>

                <a
                  href={`tel:${siteConfig.company.phone.replace(/\s+/g, "")}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 hover:text-[#ccff00] transition"
                >
                  <Phone className="h-4 w-4 text-[#ccff00] shrink-0" aria-hidden="true" />
                  <span>{siteConfig.company.displayPhone}</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 text-xs text-neutral-300 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="border-2 border-black bg-[#ccff00] px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-black">
                  Pathixo Event Portal
                </span>
                <span>© 2026 All rights reserved.</span>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs">
                <Link
                  href="/privacy"
                  className="inline-flex min-h-[44px] items-center px-2 text-neutral-200 hover:text-[#ccff00] transition"
                >
                  Privacy Policy
                </Link>
                <span aria-hidden="true" className="text-neutral-500">
                  •
                </span>
                <Link
                  href="/terms"
                  className="inline-flex min-h-[44px] items-center px-2 text-neutral-200 hover:text-[#ccff00] transition"
                >
                  Terms &amp; Conditions
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile Bottom Ergonomic Glassmorphic Dock (Sharp Neo-Brutalist Bar) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t-4 border-black bg-white/90 px-3 py-2.5 backdrop-blur-xl sm:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2.5">
          <Link
            href="/spin"
            className="flex min-h-[48px] flex-1 items-center justify-center gap-2 border-2 border-black bg-[#ccff00] px-4 font-mono text-xs font-bold uppercase text-black transition active:translate-y-0.5"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Spin &amp; Win</span>
          </Link>
          <button
            type="button"
            onClick={() => setIsInquiryOpen(true)}
            className="flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 border-2 border-black bg-black px-4 font-mono text-xs font-bold uppercase text-white transition active:translate-y-0.5"
          >
            <MessageSquare className="h-4 w-4 text-[#ccff00]" aria-hidden="true" />
            <span>Demo</span>
          </button>
        </div>
      </div>

      <InquiryModal isOpen={isInquiryOpen} onClose={() => setIsInquiryOpen(false)} />
    </div>
  );
}
