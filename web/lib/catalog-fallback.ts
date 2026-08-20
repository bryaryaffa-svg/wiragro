import type { CategoryItem, ProductDetailPayload, ProductListPayload, ProductSummary } from "@/lib/api";

const FALLBACK_CATEGORIES: CategoryItem[] = [
  { id: "fallback-nutrition", name: "Nutrisi Tanaman", slug: "nutrisi-tanaman" },
  { id: "fallback-protection", name: "Perlindungan Tanaman", slug: "perlindungan-tanaman" },
];

const FALLBACK_CATALOG_PRODUCTS: ProductSummary[] = [
  {
    id: "fallback-dimocel",
    sku: "-",
    slug: "dimocel-400-sl",
    name: "Dimocel 400 SL",
    summary: "Produk perlindungan tanaman dalam kemasan 400 ml. Hubungi tim untuk informasi penggunaan dan ketersediaan.",
    product_type: "Perlindungan tanaman",
    unit: "botol",
    weight_grams: "0",
    badges: { featured: false, new_arrival: false, best_seller: false },
    price: { amount: null, compare_at_amount: null, is_promo: false },
    availability: { state: "in_stock", label: "Hubungi tim", stock_qty: null },
    category: FALLBACK_CATEGORIES[1],
    images: [{ id: "dimocel-main", url: "/product-gallery/dimocel-400-sl.png", alt_text: "Kemasan Dimocel 400 SL", is_primary: true }],
    videos: [],
  },
  {
    id: "fallback-extra-grow",
    sku: "-",
    slug: "extra-grow-liquid-500ml",
    name: "Extra Grow Liquid 500 ml",
    summary: "Produk nutrisi tanaman dalam kemasan 500 ml. Hubungi tim untuk informasi penggunaan dan ketersediaan.",
    product_type: "Nutrisi tanaman",
    unit: "botol",
    weight_grams: "0",
    badges: { featured: false, new_arrival: false, best_seller: false },
    price: { amount: null, compare_at_amount: null, is_promo: false },
    availability: { state: "in_stock", label: "Hubungi tim", stock_qty: null },
    category: FALLBACK_CATEGORIES[0],
    images: [{ id: "extra-grow-main", url: "/product-gallery/extra-grow-liquid-500ml.png", alt_text: "Kemasan Extra Grow Liquid 500 ml", is_primary: true }],
    videos: [],
  },
  {
    id: "fallback-fostin",
    sku: "-",
    slug: "fostin-610-ec-400ml",
    name: "Fostin 610 EC 400 ml",
    summary: "Produk perlindungan tanaman dalam kemasan 400 ml. Hubungi tim untuk informasi penggunaan dan ketersediaan.",
    product_type: "Perlindungan tanaman",
    unit: "botol",
    weight_grams: "0",
    badges: { featured: false, new_arrival: false, best_seller: false },
    price: { amount: null, compare_at_amount: null, is_promo: false },
    availability: { state: "in_stock", label: "Hubungi tim", stock_qty: null },
    category: FALLBACK_CATEGORIES[1],
    images: [{ id: "fostin-main", url: "/product-gallery/fostin-610-ec-400ml.png", alt_text: "Kemasan Fostin 610 EC 400 ml", is_primary: true }],
    videos: [],
  },
  {
    id: "fallback-gamectin",
    sku: "-",
    slug: "gamectin-30-ec-500ml",
    name: "Gamectin 30 EC 500 ml",
    summary: "Produk perlindungan tanaman dalam kemasan 500 ml. Hubungi tim untuk informasi penggunaan dan ketersediaan.",
    product_type: "Perlindungan tanaman",
    unit: "botol",
    weight_grams: "0",
    badges: { featured: false, new_arrival: false, best_seller: false },
    price: { amount: null, compare_at_amount: null, is_promo: false },
    availability: { state: "in_stock", label: "Hubungi tim", stock_qty: null },
    category: FALLBACK_CATEGORIES[1],
    images: [{ id: "gamectin-main", url: "/product-gallery/gamectin-30-ec-500ml.png", alt_text: "Kemasan Gamectin 30 EC 500 ml", is_primary: true }],
    videos: [],
  },
  {
    id: "fallback-super-calsium",
    sku: "-",
    slug: "super-calsium-liquid-500ml",
    name: "Super Calsium Liquid 500 ml",
    summary: "Produk nutrisi tanaman dalam kemasan 500 ml. Hubungi tim untuk informasi penggunaan dan ketersediaan.",
    product_type: "Nutrisi tanaman",
    unit: "botol",
    weight_grams: "0",
    badges: { featured: false, new_arrival: false, best_seller: false },
    price: { amount: null, compare_at_amount: null, is_promo: false },
    availability: { state: "in_stock", label: "Hubungi tim", stock_qty: null },
    category: FALLBACK_CATEGORIES[0],
    images: [{ id: "super-calsium-main", url: "/product-gallery/super-calsium-liquid-500ml.png", alt_text: "Kemasan Super Calsium Liquid 500 ml", is_primary: true }],
    videos: [],
  },
  {
    id: "fallback-super-kalium",
    sku: "-",
    slug: "super-kalium",
    name: "Super Kalium",
    summary: "Produk nutrisi tanaman. Hubungi tim untuk informasi kemasan, penggunaan, dan ketersediaan.",
    product_type: "Nutrisi tanaman",
    unit: "kemasan",
    weight_grams: "0",
    badges: { featured: false, new_arrival: false, best_seller: false },
    price: { amount: null, compare_at_amount: null, is_promo: false },
    availability: { state: "in_stock", label: "Hubungi tim", stock_qty: null },
    category: FALLBACK_CATEGORIES[0],
    images: [{ id: "super-kalium-main", url: "/product-gallery/super-kalium.png", alt_text: "Kemasan Super Kalium", is_primary: true }],
    videos: [],
  },
  {
    id: "fallback-teballo",
    sku: "-",
    slug: "teballo-250-sl-400ml",
    name: "Teballo 250 SL 400 ml",
    summary: "Produk perlindungan tanaman dalam kemasan 400 ml. Hubungi tim untuk informasi penggunaan dan ketersediaan.",
    product_type: "Perlindungan tanaman",
    unit: "botol",
    weight_grams: "0",
    badges: { featured: false, new_arrival: false, best_seller: false },
    price: { amount: null, compare_at_amount: null, is_promo: false },
    availability: { state: "in_stock", label: "Hubungi tim", stock_qty: null },
    category: FALLBACK_CATEGORIES[1],
    images: [{ id: "teballo-main", url: "/product-gallery/teballo-250-sl-400ml.png", alt_text: "Kemasan Teballo 250 SL 400 ml", is_primary: true }],
    videos: [],
  },
  {
    id: "fallback-v-protect",
    sku: "-",
    slug: "v-protect-100ml",
    name: "V-Protect 100 ml",
    summary: "Produk perlindungan tanaman dalam kemasan 100 ml. Hubungi tim untuk informasi penggunaan dan ketersediaan.",
    product_type: "Perlindungan tanaman",
    unit: "botol",
    weight_grams: "0",
    badges: { featured: false, new_arrival: false, best_seller: false },
    price: { amount: null, compare_at_amount: null, is_promo: false },
    availability: { state: "in_stock", label: "Hubungi tim", stock_qty: null },
    category: FALLBACK_CATEGORIES[1],
    images: [{ id: "v-protect-main", url: "/product-gallery/v-protect-100ml.png", alt_text: "Kemasan V-Protect 100 ml", is_primary: true }],
    videos: [],
  },
];

export function getFallbackCategories() {
  return FALLBACK_CATEGORIES.map((category) => ({ ...category }));
}

export function getFallbackProduct(slug: string): ProductDetailPayload | null {
  const product = FALLBACK_CATALOG_PRODUCTS.find((item) => item.slug === slug);
  if (!product) return null;

  return {
    ...product,
    promotions: [],
    related_products: FALLBACK_CATALOG_PRODUCTS.filter(
      (item) => item.category?.slug === product.category?.slug && item.slug !== slug,
    ).slice(0, 3),
    stock_badge: { state: "catalog", message: "Hubungi tim Wiragro" },
  };
}

export function getFallbackProductList(
  query?: Record<string, string | number | undefined | null>,
): ProductListPayload {
  const search = typeof query?.q === "string" ? query.q : undefined;
  const categorySlug =
    typeof query?.category_slug === "string" ? query.category_slug : undefined;
  const sort = typeof query?.sort === "string" ? query.sort : "latest";

  let items = FALLBACK_CATALOG_PRODUCTS.filter((product) => {
    const matchesCategory = !categorySlug || product.category?.slug === categorySlug;
    const haystack = `${product.name} ${product.summary ?? ""} ${product.product_type}`.toLowerCase();
    const matchesSearch = !search || haystack.includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (sort === "name_asc") {
    items = [...items].sort((a, b) => a.name.localeCompare(b.name, "id-ID"));
  }

  return {
    items,
    pagination: {
      page: 1,
      page_size: 20,
      count: items.length,
    },
    available_filters: {
      category_slug: categorySlug ?? null,
      sort,
    },
    seo: {
      title: categorySlug ? `Produk ${categorySlug}` : "Produk Pertanian",
      description: search
        ? `Hasil pencarian "${search}" sedang dimuat ulang.`
        : "Daftar produk sedang dimuat ulang. Silakan coba lagi beberapa saat lagi.",
    },
  };
}
