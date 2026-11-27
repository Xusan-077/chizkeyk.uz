import { SITE } from "@/data/site";
import { getI18n } from "@/i18n/server";

/** Serialises trusted, static data only (no user input). */
export function JsonLdScript({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export async function BakeryJsonLd() {
  const { locale, t } = await getI18n();
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@type": "Bakery",
        name: SITE.name,
        alternateName: SITE.brandName,
        description: t.meta.description,
        url: `${SITE.url}/${locale}`,
        image: `${SITE.url}/${locale}/opengraph-image`,
        telephone: SITE.phone,
        servesCuisine: ["Desserts", "Cheesecake", "Coffee"],
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: t.common.address,
          addressLocality: t.common.city,
          addressCountry: "UZ",
        },
        geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
        hasMap: SITE.mapLink,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: SITE.hours.open,
            closes: SITE.hours.close,
          },
        ],
        sameAs: [SITE.instagramUrl, SITE.telegramUrl, SITE.telegramChannelUrl],
        hasMenu: `${SITE.url}/${locale}/menyu`,
      }}
    />
  );
}
