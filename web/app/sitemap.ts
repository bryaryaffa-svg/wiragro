import type { MetadataRoute } from "next";

import { getProducts } from "@/lib/api";
import { getSiteUrl } from "@/lib/config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const now = new Date();
  const staticEntries: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/produk`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/layanan`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${siteUrl}/tentang-kami`, lastModified: now, changeFrequency: "monthly", priority: 0.65 },
    { url: `${siteUrl}/kontak`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];

  try {
    const products = await getProducts({ page_size: 100 });
    return [
      ...staticEntries,
      ...products.items.map((product) => ({
        url: `${siteUrl}/produk/${product.slug}`,
        lastModified: product.updated_at ? new Date(product.updated_at) : now,
        changeFrequency: "weekly" as const,
        priority: 0.72,
      })),
    ];
  } catch {
    return staticEntries;
  }
}
