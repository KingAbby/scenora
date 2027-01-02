import type { Metadata } from "next";
import { Suspense } from "react";
import { Manrope, Instrument_Serif } from "next/font/google";
import Header from "@/components/Header";
import HeaderFallback from "@/components/HeaderFallback";
import Footer from "@/components/Footer";
import ScrollTopFix from "@/components/ScrollTopFix";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  variable: "--font-instrument-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SCENORA - Film Discovery · Your Personal Cinema",
  description: "Stories worth discovering. A place for every kind of cinema.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${instrumentSerif.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col overflow-x-clip bg-background font-sans text-ivory">
        <Suspense fallback={<HeaderFallback />}>
          <Header />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollTopFix />
        {/* Cinematic atmosphere over the whole frame: grain + vignette. */}
        <div
          aria-hidden="true"
          className="vignette pointer-events-none fixed inset-0 z-[80]"
        />
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-[80]"
        />
      </body>
    </html>
  );
}
