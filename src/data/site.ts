/** Business details taken from the brand's Instagram profile and posts (@chizkeyk.uz). */
export const SITE = {
  name: "Chizkeyk.uz",
  brandName: "Cheesecake Uz",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://chizkeyk.uz",
  hours: { open: "09:00", close: "23:00" },
  barHours: { open: "11:00", close: "23:00" },
  // Bio links
  telegramUsername: "chizkeykuz_admin",
  telegramUrl: "https://t.me/chizkeykuz_admin",
  telegramChannel: "chizkeykuz_kanal",
  telegramChannelUrl: "https://t.me/chizkeykuz_kanal",
  // Linked from the admin's Telegram profile
  telegramGroup: "chizkeyk_gruppa",
  telegramGroupUrl: "https://t.me/chizkeyk_gruppa",
  instagramHandle: "chizkeyk.uz",
  instagramUrl: "https://www.instagram.com/chizkeyk.uz/",
  instagramFollowers: "105K",
  customers: "100 000+",
  // "Buyurtma uchun 95 322 22 31" (Instagram post)
  phone: "+998 95 322 22 31",
  phoneHref: "tel:+998953222231",
  // "Manzil: Farobiy 358A" (latest Instagram posts)
  streetAddress: "Farobiy 358A",
  // Exact point from the Google Maps place "Chizkeyk Uz" (Фараби 358А)
  geo: { lat: 41.3486039, lng: 69.1978768 },
  // Yandex Maps widget (no API key), centred on the shop; the brand pin is drawn over the centre.
  mapEmbed: "https://yandex.uz/map-widget/v1/?ll=69.1978768%2C41.3486039&z=17&l=map",
  mapLink: "https://yandex.uz/maps/?pt=69.1978768%2C41.3486039&z=17&l=map",
} as const;
