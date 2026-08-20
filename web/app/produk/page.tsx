import type { Metadata } from "next";
import Link from "next/link";

import { CatalogProductCard } from "@/components/catalog-product-card";
import {
  getCategories,
  getProducts,
} from "@/lib/api";
import { getFallbackCategories, getFallbackProductList } from "@/lib/catalog-fallback";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Katalog Produk Pertanian",
  description:
    "Jelajahi katalog produk pertanian Wiragro berdasarkan nama dan kategori, tanpa tampilan harga.",
  alternates: { canonical: "/produk" },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function getParam(params: Record<string, string | string[] | undefined>, key: string) {
  return typeof params[key] === "string" ? params[key] : undefined;
}

function buildCatalogHref(query: { kategori?: string; q?: string; sort?: string }) {
  const search = new URLSearchParams();
  if (query.q) search.set("q", query.q);
  if (query.kategori) search.set("kategori", query.kategori);
  if (query.sort && query.sort !== "latest") search.set("sort", query.sort);
  const value = search.toString();
  return value ? `/produk?${value}` : "/produk";
}

export default async function ProductsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const q = getParam(params, "q")?.trim();
  const category = getParam(params, "kategori");
  const sort = getParam(params, "sort") === "name_asc" ? "name_asc" : "latest";

  const [categoryResult, productResult] = await Promise.allSettled([
    getCategories(),
    getProducts({ q, category_slug: category, sort, page_size: 60 }),
  ]);

  const categories =
    categoryResult.status === "fulfilled" ? categoryResult.value : getFallbackCategories();
  const payload =
    productResult.status === "fulfilled"
      ? productResult.value
      : getFallbackProductList({ q, category_slug: category, sort, page_size: 60 });
  const activeCategory = categories.find((item) => item.slug === category);

  return (
    <div className="catalog-page catalog-page--inner">
      <section className="catalog-inner-hero catalog-container">
        <span className="catalog-kicker">Katalog Wiragro</span>
        <h1>Produk pertanian.</h1>
        <p>
          Cari berdasarkan nama atau kategori. Setiap produk ditampilkan sebagai informasi
          katalog tanpa harga dan tanpa proses belanja.
        </p>
      </section>

      <section className="catalog-container catalog-directory-layout">
        <aside className="catalog-filter-panel">
          <form action="/produk" className="catalog-search-form">
            {category ? <input name="kategori" type="hidden" value={category} /> : null}
            <label htmlFor="catalog-search">Cari produk</label>
            <div>
              <input defaultValue={q} id="catalog-search" name="q" placeholder="Nama atau SKU produk" />
              <button type="submit">Cari</button>
            </div>
          </form>

          <div className="catalog-filter-list">
            <span>Kategori</span>
            <Link className={!category ? "is-active" : undefined} href={buildCatalogHref({ q, sort })}>
              Semua produk
            </Link>
            {categories.map((item) => (
              <Link
                className={item.slug === category ? "is-active" : undefined}
                href={buildCatalogHref({ kategori: item.slug, q, sort })}
                key={item.id}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </aside>

        <div className="catalog-directory-results">
          <div className="catalog-results-toolbar">
            <div>
              <strong>{activeCategory?.name || (q ? `Hasil untuk “${q}”` : "Semua produk")}</strong>
              <span>{payload.pagination.count || payload.items.length} produk</span>
            </div>
            <div className="catalog-sort-links" aria-label="Urutan katalog">
              <Link
                className={sort === "latest" ? "is-active" : undefined}
                href={buildCatalogHref({ kategori: category, q })}
              >
                Terbaru
              </Link>
              <Link
                className={sort === "name_asc" ? "is-active" : undefined}
                href={buildCatalogHref({ kategori: category, q, sort: "name_asc" })}
              >
                A—Z
              </Link>
            </div>
          </div>

          {payload.items.length ? (
            <div className="catalog-product-grid">
              {payload.items.map((product) => (
                <CatalogProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="catalog-empty-panel">
              <strong>Produk belum ditemukan.</strong>
              <p>Coba kata kunci atau kategori lain, atau hubungi tim Wiragro.</p>
              <div className="catalog-actions catalog-actions--center">
                <Link className="catalog-button catalog-button--outline" href="/produk">
                  Tampilkan semua
                </Link>
                <Link className="catalog-button" href="/kontak">
                  Hubungi tim
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
