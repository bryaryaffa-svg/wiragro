import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Wiragro",
    short_name: "Wiragro",
    description: "Katalog produk dan layanan pertanian Wiragro.",
    start_url: "/",
    display: "standalone",
    background_color: "#fffdf8",
    theme_color: "#173d2c",
    lang: "id-ID",
    icons: [
      { src: "/brand/wiragro-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/wiragro-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
