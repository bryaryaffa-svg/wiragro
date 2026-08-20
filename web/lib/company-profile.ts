export const COMPANY_PROFILE = {
  code: "SIDO-JATIM-ONLINE",
  name: "Wiragro",
  address:
    "RT 04 RW 13, Desa Panjerejo, Kecamatan Rejotangan, Kabupaten Tulungagung, Jawa Timur 66293",
  whatsapp_number: "6281234567890",
  operational_hours: "Senin - Sabtu, 08.00 - 17.00",
} as const;

export function getCompanyProfile() {
  return COMPANY_PROFILE;
}
