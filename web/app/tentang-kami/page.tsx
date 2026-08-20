import type { Metadata } from "next";
import Link from "next/link";

import { getFallbackStoreProfile, getStoreProfile } from "@/lib/api";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tentang Wiragro",
  description:
    "Informasi perusahaan Wiragro, fokus layanan, alamat, dan jam operasional.",
  alternates: { canonical: "/tentang-kami" },
};

export default async function AboutPage() {
  const store = await getStoreProfile().catch(() => getFallbackStoreProfile());

  return (
    <div className="catalog-page catalog-page--inner">
      <section className="catalog-inner-hero catalog-inner-hero--company catalog-container">
        <span className="catalog-kicker">Tentang Wiragro</span>
        <h1>Perusahaan pertanian yang mudah dipahami dan dihubungi.</h1>
        <p>
          Wiragro berfokus pada penyajian informasi produk dan dukungan pengadaan kebutuhan
          pertanian. Kami menjaga website tetap sederhana agar pengunjung dapat langsung menemukan
          produk, layanan, dan informasi perusahaan.
        </p>
      </section>

      <section className="catalog-container catalog-company-story">
        <div>
          <span className="catalog-kicker">Fokus perusahaan</span>
          <h2>Katalog yang jelas. Layanan yang nyata.</h2>
        </div>
        <div className="catalog-company-story__copy">
          <p>
            Wiragro melayani kebutuhan informasi dan pengadaan produk pertanian untuk pelaku
            lapangan dan usaha. Informasi produk disusun untuk membantu pencarian awal sebelum
            kebutuhan dibahas bersama tim.
          </p>
          <p>
            Kami tidak menampilkan harga di katalog. Informasi ketersediaan, kebutuhan volume, dan
            detail lebih lanjut disampaikan melalui kanal resmi Wiragro.
          </p>
        </div>
      </section>

      <section className="catalog-section catalog-section--muted">
        <div className="catalog-container catalog-principles">
          <article>
            <span>01</span>
            <h3>Jelas</h3>
            <p>Informasi dibuat ringkas dan tidak dipenuhi fitur yang tidak diperlukan.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Relevan</h3>
            <p>Isi website hanya berhubungan dengan produk, layanan, dan perusahaan.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Mudah dihubungi</h3>
            <p>Kebutuhan lanjutan diarahkan langsung ke kanal komunikasi resmi.</p>
          </article>
        </div>
      </section>

      <section className="catalog-container catalog-company-facts">
        <div>
          <span className="catalog-kicker">Informasi resmi</span>
          <h2>{store.name || "Wiragro"}</h2>
        </div>
        <dl>
          <div>
            <dt>Alamat layanan</dt>
            <dd>{store.address || "Sedang diperbarui"}</dd>
          </div>
          <div>
            <dt>Jam operasional</dt>
            <dd>{store.operational_hours || "Senin - Sabtu, 08.00 - 17.00"}</dd>
          </div>
        </dl>
        <Link className="catalog-button" href="/kontak">
          Hubungi perusahaan
        </Link>
      </section>
    </div>
  );
}
