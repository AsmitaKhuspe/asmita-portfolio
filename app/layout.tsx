import type { Metadata, Viewport } from "next";
import { Baloo_2, Hanken_Grotesk, Rozha_One } from "next/font/google";
import { Providers } from "@/components/providers";
import { site } from "@/data/site";
import "./globals.css";

const rozha = Rozha_One({ weight: "400", subsets: ["latin", "devanagari"], variable: "--font-rozha" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });
const baloo = Baloo_2({ subsets: ["latin", "devanagari"], variable: "--font-baloo", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  authors: [{ name: site.name }],
  openGraph: { type: "profile", url: "/", siteName: site.name, title: site.title, description: site.description, locale: "en_IN" },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = { themeColor: "#1c0a16" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${rozha.variable} ${hanken.variable} ${baloo.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
