import type { CategoryItem, ProductDetailPayload, ProductListPayload, ProductSummary } from "@/lib/api";

const CATEGORIES: CategoryItem[] = [
  { id: "1", name: "Pupuk", slug: "pupuk" },
  { id: "2", name: "Pestisida", slug: "pestisida" },
];

const PUPUK = CATEGORIES[0];
const PESTISIDA = CATEGORIES[1];

const CATALOG_PRODUCTS: ProductSummary[] = [
  {
    id: "4",
    sku: "SIDO-PST-TEBALLO-250SL",
    slug: "teballo-250-sl-400-ml",
    name: "Teballo 250 SL 400 ml",
    summary:
      "Insektisida sistemik berbahan aktif nitenpiram 250 g/l untuk membantu pengendalian wereng, kutu daun, kutu kebul, dan thrips pada berbagai tanaman.",
    product_type: "Pestisida",
    unit: "botol",
    weight_grams: "400",
    badges: { featured: false, new_arrival: false, best_seller: false },
    price: { amount: null, compare_at_amount: null, is_promo: false },
    availability: { state: "in_stock", label: "Hubungi tim", stock_qty: null },
    category: PESTISIDA,
    images: [{ id: "teballo-main", url: "/product-gallery/teballo-250-sl-400ml.png", alt_text: "Kemasan Teballo 250 SL 400 ml", is_primary: true }],
    videos: [],
  },
  {
    id: "5",
    sku: "SIDO-PST-GAMECTIN-30EC",
    slug: "gamectin-30-ec-500-ml",
    name: "Gamectin 30 EC 500 ml",
    summary:
      "Insektisida emamectin benzoat 30 g/l untuk membantu pengendalian ulat dan hama pengorok daun pada berbagai tanaman.",
    product_type: "Pestisida",
    unit: "botol",
    weight_grams: "500",
    badges: { featured: false, new_arrival: false, best_seller: false },
    price: { amount: null, compare_at_amount: null, is_promo: false },
    availability: { state: "in_stock", label: "Hubungi tim", stock_qty: null },
    category: PESTISIDA,
    images: [{ id: "gamectin-main", url: "/product-gallery/gamectin-30-ec-500ml.png", alt_text: "Kemasan Gamectin 30 EC 500 ml", is_primary: true }],
    videos: [],
  },
  {
    id: "6",
    sku: "SIDO-PST-V-PROTECT",
    slug: "v-protect-100-ml",
    name: "V-Protect 100 ml",
    summary:
      "Virus inhibitor untuk membantu menghambat perkembangan virus pada tanaman serta mengurangi gejala keriting dan kuning.",
    product_type: "Pestisida",
    unit: "botol",
    weight_grams: "100",
    badges: { featured: false, new_arrival: false, best_seller: false },
    price: { amount: null, compare_at_amount: null, is_promo: false },
    availability: { state: "in_stock", label: "Hubungi tim", stock_qty: null },
    category: PESTISIDA,
    images: [{ id: "v-protect-main", url: "/product-gallery/v-protect-100ml.png", alt_text: "Kemasan V-Protect 100 ml", is_primary: true }],
    videos: [],
  },
  {
    id: "7",
    sku: "SIDO-PUP-SUPER-KALIUM",
    slug: "super-kalium",
    name: "Super Kalium",
    summary:
      "Pupuk cair kalium nitrat dengan tambahan magnesium dan boron untuk membantu pembungaan, pembuahan, dan mutu hasil panen.",
    product_type: "Pupuk",
    unit: "botol",
    weight_grams: "500",
    badges: { featured: false, new_arrival: false, best_seller: false },
    price: { amount: null, compare_at_amount: null, is_promo: false },
    availability: { state: "in_stock", label: "Hubungi tim", stock_qty: null },
    category: PUPUK,
    images: [{ id: "super-kalium-main", url: "/product-gallery/super-kalium.png", alt_text: "Kemasan Super Kalium", is_primary: true }],
    videos: [],
  },
  {
    id: "8",
    sku: "SIDO-PUP-EXTRA-GROW",
    slug: "extra-grow-liquid-500-ml",
    name: "Extra Grow Liquid 500 ml",
    summary:
      "Pupuk cair mikro untuk menunjang pertumbuhan vegetatif tanaman dan membantu menjaga performa daun, batang, dan vigor tanaman.",
    product_type: "Pupuk",
    unit: "botol",
    weight_grams: "500",
    badges: { featured: false, new_arrival: false, best_seller: false },
    price: { amount: null, compare_at_amount: null, is_promo: false },
    availability: { state: "in_stock", label: "Hubungi tim", stock_qty: null },
    category: PUPUK,
    images: [{ id: "extra-grow-main", url: "/product-gallery/extra-grow-liquid-500ml.png", alt_text: "Kemasan Extra Grow Liquid 500 ml", is_primary: true }],
    videos: [],
  },
  {
    id: "9",
    sku: "SIDO-PST-DIMOCEL-400SL",
    slug: "dimocel-400-sl",
    name: "Dimocel 400 SL",
    summary:
      "Insektisida sistemik, kontak, dan lambung berbahan aktif dimehipo 400 g/l untuk membantu pengendalian wereng dan hama penghisap.",
    product_type: "Pestisida",
    unit: "botol",
    weight_grams: "500",
    badges: { featured: false, new_arrival: false, best_seller: false },
    price: { amount: null, compare_at_amount: null, is_promo: false },
    availability: { state: "in_stock", label: "Hubungi tim", stock_qty: null },
    category: PESTISIDA,
    images: [{ id: "dimocel-main", url: "/product-gallery/dimocel-400-sl.png", alt_text: "Kemasan Dimocel 400 SL", is_primary: true }],
    videos: [],
  },
  {
    id: "10",
    sku: "SIDO-PUP-SUPER-CALSIUM",
    slug: "super-calsium-liquid-500-ml",
    name: "Super Calsium Liquid 500 ml",
    summary:
      "Pupuk cair kalsium untuk membantu penguatan jaringan tanaman, mengurangi kerontokan, dan meningkatkan mutu buah.",
    product_type: "Pupuk",
    unit: "botol",
    weight_grams: "500",
    badges: { featured: false, new_arrival: false, best_seller: false },
    price: { amount: null, compare_at_amount: null, is_promo: false },
    availability: { state: "in_stock", label: "Hubungi tim", stock_qty: null },
    category: PUPUK,
    images: [{ id: "super-calsium-main", url: "/product-gallery/super-calsium-liquid-500ml.png", alt_text: "Kemasan Super Calsium Liquid 500 ml", is_primary: true }],
    videos: [],
  },
  {
    id: "11",
    sku: "SIDO-PST-FOSTIN-610EC",
    slug: "fostin-610-ec-400-ml",
    name: "Fostin 610 EC 400 ml",
    summary:
      "Insektisida berbahan aktif klorpirifos 550 g/l dan sipermetrin 60 g/l untuk membantu pengendalian ulat dan hama serangga pada tanaman.",
    product_type: "Pestisida",
    unit: "kaleng",
    weight_grams: "400",
    badges: { featured: false, new_arrival: false, best_seller: false },
    price: { amount: null, compare_at_amount: null, is_promo: false },
    availability: { state: "in_stock", label: "Hubungi tim", stock_qty: null },
    category: PESTISIDA,
    images: [{ id: "fostin-main", url: "/product-gallery/fostin-610-ec-400ml.png", alt_text: "Kemasan Fostin 610 EC 400 ml", is_primary: true }],
    videos: [],
  },
];

const LEGACY_SLUGS: Record<string, string> = {
  "extra-grow-liquid-500ml": "extra-grow-liquid-500-ml",
  "fostin-610-ec-400ml": "fostin-610-ec-400-ml",
  "gamectin-30-ec-500ml": "gamectin-30-ec-500-ml",
  "super-calsium-liquid-500ml": "super-calsium-liquid-500-ml",
  "teballo-250-sl-400ml": "teballo-250-sl-400-ml",
  "v-protect-100ml": "v-protect-100-ml",
};

export function getFallbackCategories() {
  return CATEGORIES.map((category) => ({ ...category }));
}

export function getFallbackProduct(slug: string): ProductDetailPayload | null {
  const normalizedSlug = LEGACY_SLUGS[slug] ?? slug;
  const product = CATALOG_PRODUCTS.find((item) => item.slug === normalizedSlug);
  if (!product) return null;

  return {
    ...product,
    promotions: [],
    related_products: CATALOG_PRODUCTS.filter(
      (item) => item.category?.slug === product.category?.slug && item.slug !== product.slug,
    ).slice(0, 3),
    stock_badge: { state: "catalog", message: "Hubungi tim Wiragro" },
  };
}

export function getFallbackProductList(
  query?: Record<string, string | number | undefined | null>,
): ProductListPayload {
  const search = typeof query?.q === "string" ? query.q.trim().toLowerCase() : "";
  const categorySlug =
    typeof query?.category_slug === "string" ? query.category_slug : undefined;
  const sort = typeof query?.sort === "string" ? query.sort : "latest";
  const pageSize =
    typeof query?.page_size === "number" && query.page_size > 0 ? query.page_size : 20;

  let items = CATALOG_PRODUCTS.filter((product) => {
    const matchesCategory = !categorySlug || product.category?.slug === categorySlug;
    const haystack = `${product.name} ${product.sku} ${product.summary ?? ""} ${product.product_type}`.toLowerCase();
    return matchesCategory && (!search || haystack.includes(search));
  });

  if (sort === "name_asc") {
    items = [...items].sort((a, b) => a.name.localeCompare(b.name, "id-ID"));
  }

  const count = items.length;
  items = items.slice(0, pageSize);

  return {
    items,
    pagination: {
      page: 1,
      page_size: pageSize,
      count,
    },
    available_filters: {
      category_slug: categorySlug ?? null,
      sort,
    },
    seo: {
      title: categorySlug ? `Produk ${categorySlug}` : "Produk Pertanian",
      description: "Katalog produk pertanian Wiragro tanpa harga.",
    },
  };
}
