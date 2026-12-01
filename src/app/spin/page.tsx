import type { Metadata } from "next";
import Link from "next/link";
import { SpinWheel } from "@/components/public/SpinWheel";
import { siteConfig } from "@/config/site";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Spin & Win Lucky Draw — Pathixo Showcase",
  description:
    "Participate in Pathixo's interactive lucky draw and claim Vakxo Pro licenses, krocPDF passes, and engineering vouchers.",
};

export default function SpinPage() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#121212] bg-vakxo-grid text-white">
      {/* Floating Glassmorphic Hover Header matching vakxo.pathixo.com */}
      <header className="sticky top-3 z-30 shrink-0 px-3 sm:px-6">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 border-4 border-black bg-white/90 px-3.5 py-2.5 text-black shadow-s4 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/95 sm:px-5 sm:shadow-sb">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 border-2 border-black bg-[#ccff00] px-4 font-mono text-xs font-bold uppercase tracking-wider text-black shadow-s4 transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Hub</span>
          </Link>

          <span className="border-2 border-black bg-black px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ccff00]">
            {siteConfig.expo.eventName}
          </span>
        </div>
      </header>

      {/* Centered Arena */}
      <main className="my-auto flex flex-1 items-center justify-center p-4 sm:p-6">
        <SpinWheel />
      </main>

      {/* Pure Black Footer */}
      <footer className="shrink-0 border-t-4 border-black bg-black px-4 py-4 text-center">
        <p className="font-mono text-xs text-neutral-300">
          © 2026 {siteConfig.company.legalName} • Server-Verified Lucky Draw
        </p>
      </footer>
    </div>
  );
}
