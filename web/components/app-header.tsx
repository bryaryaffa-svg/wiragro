import Link from "next/link";

import { WiragroLockup } from "@/components/wiragro-lockup";

const NAV_LINKS = [
  { href: "/produk", label: "Katalog" },
  { href: "/layanan", label: "Layanan" },
  { href: "/tentang-kami", label: "Perusahaan" },
  { href: "/kontak", label: "Kontak" },
];

export function AppHeader() {
  return (
    <header className="catalog-header">
      <div className="catalog-container catalog-header__inner">
        <Link aria-label="Wiragro - Beranda" className="catalog-header__brand" href="/">
          <WiragroLockup contextLabel="Produk & layanan pertanian" variant="header" />
        </Link>

        <nav aria-label="Navigasi utama" className="catalog-header__nav">
          {NAV_LINKS.map((link) => (
            <Link href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <Link className="catalog-button catalog-button--small" href="/kontak">
          Hubungi Wiragro
        </Link>

        <details className="catalog-header__menu">
          <summary aria-label="Buka menu">Menu</summary>
          <nav aria-label="Navigasi seluler">
            {NAV_LINKS.map((link) => (
              <Link href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
