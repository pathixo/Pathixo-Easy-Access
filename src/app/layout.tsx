import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Mono, Ranchers } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-sans",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-mono",
});

const ranchers = Ranchers({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-ranchers",
});

export const metadata: Metadata = {
  title: "Pathixo — Intelligent Products & Custom Engineering",
  description:
    "Pathixo builds proprietary AI products like Vakxo and krocPDF and engineers custom software solutions for visionary businesses.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://expo.pathixo.com"),
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Pathixo — Intelligent Products & Custom Engineering",
    description:
      "Pathixo builds proprietary AI products like Vakxo and krocPDF and engineers custom software solutions for visionary businesses.",
    url: "https://pathixo.com",
    siteName: "Pathixo",
    images: [
      {
        url: "/assets/images/pathixo-logo.jpg",
        width: 640,
        height: 640,
        alt: "Pathixo Official Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pathixo — Intelligent Products & Custom Engineering",
    description:
      "Pathixo builds proprietary AI products like Vakxo and krocPDF and engineers custom software solutions for visionary businesses.",
    images: ["/assets/images/pathixo-logo.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#121212",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${plusJakarta.variable} ${spaceMono.variable} ${ranchers.variable}`}
    >
      <body className="min-h-screen bg-[#121212] font-sans text-white antialiased selection:bg-[#ccff00] selection:text-black">
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
