import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/header";


export const metadata: Metadata = {
  title: "Kong Nutrition",
  description: "Premium sports nutrition for performance and results.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}