import { NextResponse, type NextRequest } from "next/server";

const CANONICAL_HOSTNAME = "wiragro.id";

const RETIRED_TO_CATALOG = [
  "/belanja",
  "/cari",
  "/keranjang",
  "/wishlist",
  "/checkout",
  "/shop",
  "/product",
  "/product-category",
];

const RETIRED_TO_SERVICES = [
  "/ai-chat",
  "/b2b",
  "/lacak-pesanan",
  "/pengiriman-pembayaran",
  "/garansi-retur",
];

const RETIRED_TO_HOME = [
  "/artikel",
  "/belajar",
  "/edukasi",
  "/solusi",
  "/komoditas",
  "/kampanye",
  "/faq",
  "/akun",
  "/login",
  "/masuk",
  "/migrasi-situs",
  "/halaman",
  "/kebijakan-privasi",
  "/syarat-dan-ketentuan",
  "/blog",
  "/category",
  "/tag",
  "/author",
  "/feed",
];

const LEGACY_WORDPRESS = [
  "/wp-admin",
  "/wp-content",
  "/wp-includes",
  "/wp-json",
  "/wp-login.php",
  "/xmlrpc.php",
];

function matchesPrefix(pathname: string, prefixes: string[]) {
  return prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

function redirect(request: NextRequest, pathname: string, status: 301 | 308 = 308) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  url.search = "";
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "")
    .split(",")[0]
    .trim();
  if (host === CANONICAL_HOSTNAME || host === `www.${CANONICAL_HOSTNAME}`) {
    url.protocol = "https:";
    url.hostname = CANONICAL_HOSTNAME;
    url.port = "";
  }
  return NextResponse.redirect(url, status);
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "")
    .split(",")[0]
    .trim();
  const proto = (request.headers.get("x-forwarded-proto") ?? "https").split(",")[0].trim();

  if (host === `www.${CANONICAL_HOSTNAME}` || (host === CANONICAL_HOSTNAME && proto === "http")) {
    return redirect(request, pathname);
  }

  if (pathname !== "/" && pathname.endsWith("/") && !/\.[a-z0-9]+$/i.test(pathname)) {
    return redirect(request, pathname.replace(/\/+$/, ""));
  }

  if (matchesPrefix(pathname, RETIRED_TO_CATALOG)) return redirect(request, "/produk", 301);
  if (matchesPrefix(pathname, RETIRED_TO_SERVICES)) return redirect(request, "/layanan", 301);
  if (matchesPrefix(pathname, RETIRED_TO_HOME) || matchesPrefix(pathname, LEGACY_WORDPRESS)) {
    return redirect(request, "/", 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|robots.txt|sitemap.xml|manifest.webmanifest).*)"],
};
