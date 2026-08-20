import Link from "next/link";

import { CatalogProductCard } from "@/components/catalog-product-card";
import {
  getCategories,
  getFallbackStoreProfile,
  getProducts,
  getStoreProfile,
} from "@/lib/api";
import { getFallbackCategories, getFallbackProductList } from "@/lib/catalog-fallback";

export const dynamic = "force-dynamic";

const SERVICES = [
  {
    number: "01",
    title: "Informasi produk",
    description:
      "Bantu mengenali kategori, fungsi, satuan, dan spesifikasi produk sebelum menentukan kebutuhan.",
  },
  {
    number: "02",
    title: "Pengadaan pertanian",
    description:
      "Dukungan kebutuhan produk untuk petani, kelompok tani, kios, dan usaha pertanian.",
  },
  {
    number: "03",
    title: "Kebutuhan volume",
    description:
      "Pembahasan kebutuhan berkala atau dalam jumlah besar langsung bersama tim Wiragro.",
  },
];

export default async function HomePage() {
  const [productResult, categoryResult, storeResult] = await Promise.allSettled([
    getProducts({ page_size: 6, sort: "latest" }),
    getCategories(),
    getStoreProfile(),
  ]);

  const products =
    productResult.status === "fulfilled"
      ? productResult.value.items.slice(0, 6)
      : getFallbackProductList({ page_size: 6 }).items;
  const categories =
    categoryResult.status === "fulfilled"
      ? categoryResult.value.slice(0, 8)
      : getFallbackCategories();
  const store = storeResult.status === "fulfilled" ? storeResult.value : getFallbackStoreProfile();

  return (
    <div className="catalog-page">
      <section className="catalog-hero catalog-container">
        <div className="catalog-hero__copy">
          <span className="catalog-kicker">Katalog produk pertanian</span>
          <h1>Produk yang dicari. Informasi yang dibutuhkan.</h1>
          <p>
            Wiragro menyajikan katalog produk pertanian tanpa harga dan tanpa distraksi. Temukan
            produknya, pahami informasinya, lalu hubungi tim kami saat Anda membutuhkan bantuan.
          </p>
          <div className="catalog-actions">
            <Link className="catalog-button" href="/produk">
              Lihat katalog
            </Link>
            <Link className="catalog-button catalog-button--outline" href="/layanan">
              Pelajari layanan
            </Link>
          </div>
        </div>
        <aside className="catalog-hero__directory" aria-label="Kategori produk">
          <div className="catalog-hero__directory-heading">
            <span>Kategori utama</span>
            <strong>{categories.length || "—"}</strong>
          </div>
          <div className="catalog-hero__category-list">
            {categories.length ? (
              categories.map((category, index) => (
                <Link href={`/produk?kategori=${category.slug}`} key={category.id}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{category.name}</strong>
                  <span aria-hidden="true">→</span>
                </Link>
              ))
            ) : (
              <p>Kategori sedang disinkronkan. Katalog lengkap tetap dapat dibuka.</p>
            )}
          </div>
        </aside>
      </section>

      <section className="catalog-note-bar">
        <div className="catalog-container">
          <span>Katalog informatif</span>
          <span>Tanpa harga</span>
          <span>Hubungi tim untuk kebutuhan</span>
        </div>
      </section>

      <section className="catalog-section catalog-container">
        <div className="catalog-section__heading">
          <div>
            <span className="catalog-kicker">Pilihan katalog</span>
            <h2>Produk terbaru</h2>
          </div>
          <Link className="catalog-text-link" href="/produk">
            Lihat semua produk <span aria-hidden="true">→</span>
          </Link>
        </div>

        {products.length ? (
          <div className="catalog-product-grid">
            {products.map((product) => (
              <CatalogProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="catalog-empty-panel">
            <strong>Katalog sedang diperbarui.</strong>
            <p>Hubungi tim Wiragro untuk informasi produk yang Anda butuhkan.</p>
            <Link className="catalog-text-link" href="/kontak">
              Buka kontak
            </Link>
          </div>
        )}
      </section>

      <section className="catalog-section catalog-section--muted">
        <div className="catalog-container">
          <div className="catalog-section__heading catalog-section__heading--wide">
            <div>
              <span className="catalog-kicker">Layanan Wiragro</span>
              <h2>Dukungan yang langsung ke kebutuhan.</h2>
            </div>
            <p>
              Kami memusatkan layanan pada informasi produk, pengadaan, dan komunikasi dengan
              tim—tanpa fitur yang tidak diperlukan.
            </p>
          </div>
          <div className="catalog-service-grid">
            {SERVICES.map((service) => (
              <article className="catalog-service-card" key={service.number}>
                <span>{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
          <Link className="catalog-text-link" href="/layanan">
            Selengkapnya tentang layanan <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="catalog-company-band catalog-container">
        <div>
          <span className="catalog-kicker">Informasi perusahaan</span>
          <h2>Wiragro</h2>
          <p>Mitra informasi dan pengadaan produk pertanian untuk kebutuhan lapangan dan usaha.</p>
        </div>
        <dl>
          <div>
            <dt>Alamat</dt>
            <dd>{store.address || "Sedang diperbarui"}</dd>
          </div>
          <div>
            <dt>Jam layanan</dt>
            <dd>{store.operational_hours || "Senin - Sabtu, 08.00 - 17.00"}</dd>
          </div>
        </dl>
        <Link className="catalog-button catalog-button--light" href="/tentang-kami">
          Tentang perusahaan
        </Link>
      </section>
    </div>
  );
}
