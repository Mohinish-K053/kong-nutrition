import { OrganizationJsonLd } from "@/components/seo/organization-json-ld";
import type { Metadata } from "next";

import "./globals.css";
import { Header } from "@/components/layout/header";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://kong-nutrition.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Kong Nutrition | Sports Nutrition & Supplements",
    template: "%s | Kong Nutrition",
  },

  description:
    "Shop Kong Nutrition sports supplements for strength, performance, recovery, and everyday training.",

  applicationName: "Kong Nutrition",

  keywords: [
    "Kong Nutrition",
    "sports nutrition",
    "protein",
    "whey protein",
    "mass gainer",
    "creatine",
    "amino acids",
    "sports supplements",
    "fitness supplements",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    siteName: "Kong Nutrition",
    title: "Kong Nutrition | Sports Nutrition & Supplements",
    description:
      "Shop Kong Nutrition sports supplements for strength, performance, recovery, and everyday training.",
    url: "/",
    locale: "en_IN",
  },

  twitter: {
    card: "summary_large_image",
    title: "Kong Nutrition | Sports Nutrition & Supplements",
    description:
      "Shop Kong Nutrition sports supplements for strength, performance, recovery, and everyday training.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body>
        <OrganizationJsonLd />
        <Header />
        {children}
      </body>
    </html>
  );
}
