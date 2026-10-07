import type { Metadata } from "next";
import Script from "next/script";
import {
  DM_Mono,
  Manrope,
  Space_Grotesk,
} from "next/font/google";

import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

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

const themeScript = `
(function () {
  try {
    var saved = localStorage.getItem("kong-theme");
    var theme =
      saved === "dark" || saved === "light"
        ? saved
        : "light";

    document.documentElement.dataset.theme = theme;
  } catch (error) {
    document.documentElement.dataset.theme = "light";
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <Script id="kong-theme-init" strategy="beforeInteractive">
          {themeScript}
        </Script>
      </head>

      <body>{children}</body>
    </html>
  );
}
