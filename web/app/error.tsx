"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="catalog-state catalog-container">
      <span className="catalog-kicker">Informasi belum dapat dimuat</span>
      <h1>Silakan coba kembali.</h1>
      <p>Jika kendala berlanjut, hubungi tim Wiragro melalui halaman kontak.</p>
      <div className="catalog-actions">
        <button className="catalog-button" onClick={reset} type="button">Coba lagi</button>
        <Link className="catalog-button catalog-button--outline" href="/kontak">Buka kontak</Link>
      </div>
    </section>
  );
}
