import Link from "next/link";

import { WiragroLockup } from "@/components/wiragro-lockup";
import { getFallbackStoreProfile, getStoreProfile } from "@/lib/api";

const FOOTER_LINKS = [
  { href: "/produk", label: "Katalog" },
  { href: "/layanan", label: "Layanan" },
  { href: "/tentang-kami", label: "Tentang Wiragro" },
  { href: "/kontak", label: "Kontak" },
];

export async function SiteFooter() {
  const store = await getStoreProfile().catch(() => getFallbackStoreProfile());
  const year = new Date().getFullYear();

  return (
    <footer className="catalog-footer">
      <div className="catalog-container catalog-footer__grid">
        <div className="catalog-footer__brand">
          <WiragroLockup contextLabel="Produk & layanan pertanian" tone="light" variant="footer" />
          <p>
            Informasi produk dan layanan pertanian yang disajikan ringkas, jelas, dan mudah
            dihubungi.
          </p>
        </div>
        <nav aria-label="Navigasi footer" className="catalog-footer__links">
          <strong>Jelajahi</strong>
          {FOOTER_LINKS.map((link) => (
            <Link href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="catalog-footer__contact">
          <strong>Informasi perusahaan</strong>
          <p>{store.address || "Alamat layanan sedang diperbarui."}</p>
          <p>{store.operational_hours || "Senin - Sabtu, 08.00 - 17.00"}</p>
        </div>
      </div>
      <div className="catalog-container catalog-footer__bottom">
        <span>&copy; {year} Wiragro</span>
        <span>Katalog tanpa harga. Hubungi tim untuk informasi lebih lanjut.</span>
      </div>
    </footer>
  );
}
