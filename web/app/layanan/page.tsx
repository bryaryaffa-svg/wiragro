import type { Metadata } from "next";
import Link from "next/link";

import { getFallbackStoreProfile, getStoreProfile } from "@/lib/api";
import { buildCompanyWhatsAppUrl } from "@/lib/company-contact";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Layanan",
  description:
    "Layanan informasi produk dan pengadaan kebutuhan pertanian dari Wiragro.",
  alternates: { canonical: "/layanan" },
};

const SERVICES = [
  {
    number: "01",
    title: "Informasi produk",
    description:
      "Tim Wiragro membantu menjelaskan identitas produk, kategori, satuan, dan informasi dasar yang tersedia di katalog.",
    points: ["Pencarian produk", "Informasi kategori", "Spesifikasi dasar"],
  },
  {
    number: "02",
    title: "Pengadaan kebutuhan pertanian",
    description:
      "Dukungan untuk kebutuhan produk pertanian sesuai daftar yang dibutuhkan petani, kelompok tani, kios, atau usaha.",
    points: ["Kebutuhan satuan", "Daftar produk", "Koordinasi pengadaan"],
  },
  {
    number: "03",
    title: "Kebutuhan usaha & volume",
    description:
      "Jalur komunikasi untuk kebutuhan rutin, jumlah besar, atau permintaan produk yang perlu dibahas langsung.",
    points: ["Kebutuhan berkala", "Permintaan volume", "Koordinasi langsung"],
  },
];

export default async function ServicesPage() {
  const store = await getStoreProfile().catch(() => getFallbackStoreProfile());
  const whatsappUrl = buildCompanyWhatsAppUrl(store);

  return (
    <div className="catalog-page catalog-page--inner">
      <section className="catalog-inner-hero catalog-container">
        <span className="catalog-kicker">Layanan Wiragro</span>
        <h1>Layanan yang sederhana dan berguna.</h1>
        <p>
          Fokus kami adalah membantu Anda menemukan informasi produk dan membahas kebutuhan
          pengadaan dengan tim yang dapat dihubungi langsung.
        </p>
      </section>

      <section className="catalog-container catalog-service-list">
        {SERVICES.map((service) => (
          <article key={service.number}>
            <span>{service.number}</span>
            <div>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </div>
            <ul>
              {service.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="catalog-container catalog-process">
        <div>
          <span className="catalog-kicker">Cara menghubungi kami</span>
          <h2>Tiga langkah, tanpa alur yang rumit.</h2>
        </div>
        <ol>
          <li>
            <span>1</span>
            <strong>Cari produk</strong>
            <p>Gunakan katalog dan catat nama atau SKU produk.</p>
          </li>
          <li>
            <span>2</span>
            <strong>Jelaskan kebutuhan</strong>
            <p>Sampaikan produk, jumlah, lokasi, atau jadwal kebutuhan.</p>
          </li>
          <li>
            <span>3</span>
            <strong>Hubungi tim</strong>
            <p>Tim Wiragro menindaklanjuti informasi yang diperlukan.</p>
          </li>
        </ol>
      </section>

      <section className="catalog-cta catalog-container">
        <div>
          <span className="catalog-kicker">Butuh bantuan?</span>
          <h2>Sampaikan kebutuhan Anda kepada tim Wiragro.</h2>
        </div>
        {whatsappUrl ? (
          <a className="catalog-button catalog-button--light" href={whatsappUrl} rel="noreferrer" target="_blank">
            Hubungi via WhatsApp
          </a>
        ) : (
          <Link className="catalog-button catalog-button--light" href="/kontak">
            Buka kontak
          </Link>
        )}
      </section>
    </div>
  );
}
