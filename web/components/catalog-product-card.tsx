import Link from "next/link";

import type { ProductSummary } from "@/lib/api";

function getProductImage(product: ProductSummary) {
  return product.images.find((image) => image.is_primary) ?? product.images[0] ?? null;
}

export function CatalogProductCard({ product }: { product: ProductSummary }) {
  const image = getProductImage(product);

  return (
    <article className="catalog-product-card">
      <Link className="catalog-product-card__media" href={`/produk/${product.slug}`}>
        {image ? (
          <img alt={image.alt_text || product.name} loading="lazy" src={image.url} />
        ) : (
          <span aria-hidden="true">{product.name.slice(0, 2).toUpperCase()}</span>
        )}
      </Link>
      <div className="catalog-product-card__body">
        <span className="catalog-product-card__category">
          {product.category?.name || product.product_type || "Produk pertanian"}
        </span>
        <h3>
          <Link href={`/produk/${product.slug}`}>{product.name}</Link>
        </h3>
        <p>{product.summary || product.description || "Informasi produk pertanian Wiragro."}</p>
        <dl className="catalog-product-card__meta">
          <div>
            <dt>SKU</dt>
            <dd>{product.sku || "-"}</dd>
          </div>
          <div>
            <dt>Satuan</dt>
            <dd>{product.unit || "-"}</dd>
          </div>
        </dl>
        <Link className="catalog-text-link" href={`/produk/${product.slug}`}>
          Lihat detail <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
