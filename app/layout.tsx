import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Analytics from "@/components/Analytics";
import { site } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  keywords: ["minecraft enchantment order", "minecraft anvil calculator", "minecraft enchanting", "minecraft xp cost", "best enchantment order"],
  alternates: { canonical: "/" },
  openGraph: { title: `${site.name}: ${site.tagline}`, description: site.description, url: site.url, siteName: site.name, type: "website" },
  twitter: { card: "summary", title: site.name, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="container main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
