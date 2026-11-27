import { CATEGORIES } from "@/data/categories";
import { IMG } from "@/lib/images";
import { getI18n } from "@/i18n/server";
import { localePath, tr } from "@/i18n/config";
import { CatalogRow, type CatalogItem } from "./CatalogRow";

/** "Katalog" strip right after the hero: round photo + name pills, scrollable with ←/→. */
export async function Catalog() {
  const { locale, t } = await getI18n();
  const items: CatalogItem[] = [
    ...CATEGORIES.map((c) => ({ key: c.slug, href: localePath(locale, `/menyu?k=${c.slug}`), name: tr(c.name, locale), image: c.image })),
    { key: "custom", href: localePath(locale, "/buyurtma-tort"), name: t.catalog.customCake, image: IMG.weddingCake },
  ];

  return (
    <section aria-labelledby="catalog-title" className="pt-4 sm:pt-6">
      <CatalogRow title={t.catalog.title} prevLabel={t.catalog.prev} nextLabel={t.catalog.next} items={items} />
    </section>
  );
}
