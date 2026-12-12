import type { Metadata } from "next";
import { Chakra_Petch, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CREATOR_PROFILE, SOCIAL_PLATFORMS } from "@/data/profile";

const chakra = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-chakra",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default: "Danish Ansari | DELHI DC VLOGS (@dc_vlogss) — Rider, Reviewer & Modifier",
    template: "%s | Danish Ansari — DELHI DC VLOGS",
  },
  description:
    "Official automotive creator hub of Danish Ansari (DELHI DC VLOGS / @dc_vlogss / Danish Journey). Explore custom bike builds, bike & EV reviews, riding gear, Delhi-NCR workshops, and brand collaborations.",
  keywords: [
    "Danish Ansari",
    "DELHI DC VLOGS",
    "dc_vlogss",
    "Danish Journey",
    "Hero Xtreme 125R Black Panther",
    "Bike Modifications Delhi",
    "Indian Moto Vlogger",
    "EV Two Wheeler Reviews India",
  ],
  openGraph: {
    title: "Danish Ansari | DELHI DC VLOGS (@dc_vlogss)",
    description:
      "634K+ community & 153M+ YouTube views. Custom motorcycle builds, EV & bike reviews, endurance rides, and brand collaborations.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/hero-black-panther.jpg",
        width: 1280,
        height: 720,
        alt: "Danish Ansari — DELHI DC VLOGS Black Panther Hero",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: CREATOR_PROFILE.fullName,
    alternateName: [
      CREATOR_PROFILE.brandName,
      CREATOR_PROFILE.secondaryBrand,
      CREATOR_PROFILE.primaryHandle,
    ],
    description: CREATOR_PROFILE.bioSummary,
    email: `mailto:${CREATOR_PROFILE.primaryEmail}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      addressCountry: "IN",
    },
    sameAs: SOCIAL_PLATFORMS.map((p) => p.url),
  };

  return (
    <html
      lang="en"
      className={`${chakra.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#090B0E] text-[#F8FAFC] selection:bg-[#FACC15] selection:text-[#090B0E]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
