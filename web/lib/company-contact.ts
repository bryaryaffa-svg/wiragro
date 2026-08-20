import type { StoreProfile } from "@/lib/api";

export function buildCompanyWhatsAppUrl(
  store: Pick<StoreProfile, "name" | "whatsapp_number">,
  message = "Halo Wiragro, saya ingin meminta informasi produk dan layanan.",
) {
  const phone = (store.whatsapp_number ?? "").replace(/\D/g, "");

  if (!phone) {
    return null;
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
