import type { Metadata } from "next";

import { getFallbackStoreProfile, getStoreProfile } from "@/lib/api";
import { buildCompanyWhatsAppUrl } from "@/lib/company-contact";
import { buildGoogleMapsStoreSearchUrl } from "@/lib/maps";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Alamat, jam layanan, dan kanal komunikasi resmi Wiragro.",
  alternates: { canonical: "/kontak" },
};

export default async function ContactPage() {
  const store = await getStoreProfile().catch(() => getFallbackStoreProfile());
  const whatsappUrl = buildCompanyWhatsAppUrl(store);
  const mapsUrl = store.address ? buildGoogleMapsStoreSearchUrl(store.name, store.address) : null;

  return (
    <div className="catalog-page catalog-page--inner">
      <section className="catalog-inner-hero catalog-container">
        <span className="catalog-kicker">Kontak Wiragro</span>
        <h1>Hubungi tim kami.</h1>
        <p>
          Sampaikan nama produk, SKU, atau kebutuhan pengadaan agar tim Wiragro dapat menindaklanjuti
          dengan lebih jelas.
        </p>
      </section>

      <section className="catalog-container catalog-contact-layout">
        <div className="catalog-contact-card catalog-contact-card--primary">
          <span>01</span>
          <h2>WhatsApp</h2>
          <p>Untuk informasi produk, ketersediaan, dan pembahasan kebutuhan.</p>
          {whatsappUrl ? (
            <a className="catalog-button catalog-button--light" href={whatsappUrl} rel="noreferrer" target="_blank">
              Buka WhatsApp
            </a>
          ) : (
            <strong>Nomor sedang diperbarui</strong>
          )}
        </div>

        <div className="catalog-contact-card">
          <span>02</span>
          <h2>Lokasi layanan</h2>
          <p>{store.address || "Alamat layanan sedang diperbarui."}</p>
          {mapsUrl ? (
            <a className="catalog-text-link" href={mapsUrl} rel="noreferrer" target="_blank">
              Buka di Google Maps <span aria-hidden="true">→</span>
            </a>
          ) : null}
        </div>

        <div className="catalog-contact-card">
          <span>03</span>
          <h2>Jam layanan</h2>
          <p>{store.operational_hours || "Senin - Sabtu, 08.00 - 17.00"}</p>
          <small>Pesan di luar jam layanan akan ditindaklanjuti pada waktu operasional berikutnya.</small>
        </div>
      </section>

      <section className="catalog-container catalog-contact-note">
        <strong>Agar kami dapat membantu lebih cepat</strong>
        <p>Sertakan nama atau SKU produk, jumlah kebutuhan, lokasi, dan waktu kebutuhan jika sudah tersedia.</p>
      </section>
    </div>
  );
}
