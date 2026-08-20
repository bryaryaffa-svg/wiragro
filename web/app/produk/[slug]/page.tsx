import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";

import { CatalogProductCard } from "@/components/catalog-product-card";
import {
  getFallbackStoreProfile,
  getProduct,
  getStoreProfile,
  type ProductDetailPayload,
} from "@/lib/api";
import { getFallbackProduct } from "@/lib/catalog-fallback";
import { buildCompanyWhatsAppUrl } from "@/lib/company-contact";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;
const getProductCached = cache(getProduct);

function getPrimaryImage(product: ProductDetailPayload) {
  return product.images.find((image) => image.is_primary) ?? product.images[0] ?? null;
}

function formatWeight(weightGrams: string) {
  const grams = Number(weightGrams);
  if (!Number.isFinite(grams) || grams <= 0) return "-";
  return grams >= 1000 ? `${(grams / 1000).toLocaleString("id-ID")} kg` : `${grams} g`;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;

  try {
    const product = await getProductCached(slug).catch(() => getFallbackProduct(slug));
    if (!product) throw new Error("Produk tidak ditemukan");
    const image = getPrimaryImage(product);
    return {
      title: product.name,
      description:
        product.summary || product.description || `Informasi katalog ${product.name} dari Wiragro.`,
      alternates: { canonical: `/produk/${product.slug}` },
      openGraph: image ? { images: [{ url: image.url, alt: image.alt_text || product.name }] } : undefined,
    };
  } catch {
    return { title: "Produk tidak ditemukan", robots: { index: false, follow: true } };
  }
}

export default async function ProductDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await getProductCached(slug).catch(() => getFallbackProduct(slug));

  if (!product) notFound();

  const store = await getStoreProfile().catch(() => getFallbackStoreProfile());
  const primaryImage = getPrimaryImage(product);
  const whatsappUrl = buildCompanyWhatsAppUrl(
    store,
    `Halo Wiragro, saya ingin meminta informasi tentang ${product.name} (SKU: ${product.sku}).`,
  );
  const relatedProducts = product.related_products.filter((item) => item.slug !== product.slug).slice(0, 3);

  return (
    <div className="catalog-page catalog-page--inner">
      <div className="catalog-container catalog-breadcrumbs">
        <Link href="/">Beranda</Link>
        <span>/</span>
        <Link href="/produk">Katalog</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <section className="catalog-detail catalog-container">
        <div className="catalog-detail__gallery">
          <div className="catalog-detail__main-image">
            {primaryImage ? (
              <img alt={primaryImage.alt_text || product.name} src={primaryImage.url} />
            ) : (
              <span aria-hidden="true">{product.name.slice(0, 2).toUpperCase()}</span>
            )}
          </div>
          {product.images.length > 1 ? (
            <div className="catalog-detail__thumbs">
              {product.images.slice(0, 4).map((image) => (
                <div key={image.id}>
                  <img alt={image.alt_text || product.name} src={image.url} />
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="catalog-detail__content">
          <span className="catalog-kicker">
            {product.category?.name || product.product_type || "Produk pertanian"}
          </span>
          <h1>{product.name}</h1>
          <p className="catalog-detail__summary">
            {product.description || product.summary || "Informasi produk pertanian Wiragro."}
          </p>

          <dl className="catalog-detail__specs">
            <div>
              <dt>SKU</dt>
              <dd>{product.sku || "-"}</dd>
            </div>
            <div>
              <dt>Kategori</dt>
              <dd>{product.category?.name || product.product_type || "-"}</dd>
            </div>
            <div>
              <dt>Satuan</dt>
              <dd>{product.unit || "-"}</dd>
            </div>
            <div>
              <dt>Berat</dt>
              <dd>{formatWeight(product.weight_grams)}</dd>
            </div>
          </dl>

          <div className="catalog-detail__notice">
            <strong>Informasi katalog</strong>
            <p>
              Harga tidak ditampilkan di website. Hubungi tim Wiragro untuk ketersediaan,
              spesifikasi tambahan, dan kebutuhan pengadaan.
            </p>
          </div>

          <div className="catalog-actions">
            {whatsappUrl ? (
              <a className="catalog-button" href={whatsappUrl} rel="noreferrer" target="_blank">
                Tanyakan produk
              </a>
            ) : (
              <Link className="catalog-button" href="/kontak">
                Tanyakan produk
              </Link>
            )}
            <Link className="catalog-button catalog-button--outline" href="/produk">
              Kembali ke katalog
            </Link>
          </div>
        </div>
      </section>

      {relatedProducts.length ? (
        <section className="catalog-section catalog-container catalog-section--related">
          <div className="catalog-section__heading">
            <div>
              <span className="catalog-kicker">Produk terkait</span>
              <h2>Lihat produk lainnya.</h2>
            </div>
          </div>
          <div className="catalog-product-grid">
            {relatedProducts.map((item) => (
              <CatalogProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
