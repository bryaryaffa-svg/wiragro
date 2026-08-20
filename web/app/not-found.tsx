import Link from "next/link";

export default function NotFound() {
  return (
    <section className="catalog-state catalog-container">
      <span className="catalog-kicker">404</span>
      <h1>Halaman tidak ditemukan.</h1>
      <p>Website Wiragro kini berfokus pada katalog, layanan, dan informasi perusahaan.</p>
      <div className="catalog-actions">
        <Link className="catalog-button" href="/produk">Buka katalog</Link>
        <Link className="catalog-button catalog-button--outline" href="/">Kembali ke beranda</Link>
      </div>
    </section>
  );
}
