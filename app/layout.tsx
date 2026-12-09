import type { Metadata, Viewport } from "next";
import { Inter, Jost, JetBrains_Mono } from "next/font/google";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { MobileCta } from "@/components/site/mobile-cta";
import { JsonLd, orgSchema } from "@/lib/schema";
import { site } from "@/content/site";
import "./globals.css";

const jost = Jost({ subsets: ["latin"], weight: ["200", "300", "400", "500"], variable: "--font-jost", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-mono", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Rick Daluca — Allround DJ voor bruiloft, bedrijfsfeest & events", template: "%s" },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "nl_NL", siteName: site.name, url: site.url },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0a0a09", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${jost.variable} ${inter.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-gold-400 focus:px-4 focus:py-2 focus:text-ink-950">
          Naar de inhoud
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <MobileCta />
        <JsonLd data={orgSchema()} />
      </body>
    </html>
  );
}
