import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { SITE } from "@/data/site";
import { LOCALES, localePath } from "@/i18n/config";

type Entry = MetadataRoute.Sitemap[number];

/** One entry per locale, each listing its language alternates. */
function localized(path: string, extra: Omit<Entry, "url" | "alternates">): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(LOCALES.map((l) => [l, `${SITE.url}${localePath(l, path)}`]));
  return LOCALES.map((l) => ({ url: `${SITE.url}${localePath(l, path)}`, alternates: { languages }, ...extra }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...localized("/", { changeFrequency: "weekly", priority: 1 }),
    ...localized("/menyu", { changeFrequency: "weekly", priority: 0.9 }),
    ...localized("/buyurtma-tort", { changeFrequency: "monthly", priority: 0.8 }),
    ...localized("/biz-haqimizda", { changeFrequency: "yearly", priority: 0.5 }),
    ...PRODUCTS.flatMap((p) => localized(`/menyu/${p.slug}`, { changeFrequency: "monthly", priority: 0.7, images: [p.images[0]] })),
  ];
}
