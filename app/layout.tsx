import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { GoldRateBar } from "@/components/layout/GoldRateBar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/whatsapp/FloatingWhatsApp";
import { VisitListProvider } from "@/components/visit-list/VisitListContext";
import { VisitListDrawer } from "@/components/visit-list/VisitListDrawer";
import { LanguageProvider } from "@/components/i18n/LanguageContext";
import { BRAND_CONFIG } from "@/data/brand";
import { SHOWROOM_INFO } from "@/data/showroom";
import { SITE_URL } from "@/lib/config";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${BRAND_CONFIG.name} — ${BRAND_CONFIG.tagline}`,
    template: `%s | ${BRAND_CONFIG.name}`,
  },
  description: BRAND_CONFIG.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    name: SHOWROOM_INFO.brandName,
    url: SITE_URL,
    telephone: SHOWROOM_INFO.contactNumber,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SHOWROOM_INFO.addressLine1}, ${SHOWROOM_INFO.addressLine2}`,
      addressLocality: SHOWROOM_INFO.city,
      addressRegion: SHOWROOM_INFO.state,
      postalCode: SHOWROOM_INFO.postalCode,
      addressCountry: SHOWROOM_INFO.country,
    },
    openingHours: "Mo-Su 09:30-20:30",
    sameAs: [SHOWROOM_INFO.googleMapsUrl],
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${devanagari.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-obsidian text-ivory">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <VisitListProvider>
            <GoldRateBar />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <VisitListDrawer />
            <FloatingWhatsApp />
          </VisitListProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
