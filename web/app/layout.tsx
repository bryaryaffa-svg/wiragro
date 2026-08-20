import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { RuntimeConfigScript } from "@/components/runtime-config-script";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "@/app/catalog-site.css";
import { getSiteUrl } from "@/lib/config";

const siteUrl = getSiteUrl();

const bodyFont = localFont({
  src: "./fonts/manrope/Manrope-VF.ttf",
  variable: "--font-body",
  display: "swap",
  fallback: ["Segoe UI", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Wiragro | Katalog Produk Pertanian",
    template: "%s | Wiragro",
  },
  description:
    "Katalog produk, layanan pengadaan, dan informasi resmi Wiragro untuk kebutuhan pertanian.",
  applicationName: "Wiragro",
  alternates: { canonical: "/" },
  keywords: [
    "Wiragro",
    "katalog produk pertanian",
    "pupuk",
    "benih",
    "perlindungan tanaman",
    "alat pertanian",
  ],
  openGraph: {
    title: "Wiragro | Katalog Produk Pertanian",
    description: "Katalog produk, layanan pengadaan, dan informasi resmi Wiragro.",
    url: siteUrl,
    siteName: "Wiragro",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Wiragro | Katalog Produk Pertanian",
    description: "Katalog produk, layanan pengadaan, dan informasi resmi Wiragro.",
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/brand/wiragro-icon-192.png",
    apple: "/brand/apple-touch-icon.png",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#173d2c",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html data-scroll-behavior="smooth" lang="id">
      <body className={bodyFont.variable}>
        <RuntimeConfigScript />
        <div className="catalog-app-shell">
          <SiteHeader />
          <main className="catalog-main">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
