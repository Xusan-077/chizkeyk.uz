import type { Category, CategorySlug } from "@/types";
import { IMG } from "@/lib/images";

export const CATEGORIES: Category[] = [
  { id: 1, slug: "chizkeyklar", image: IMG.nyCheesecake, name: { uz: "Chizkeyklar", ru: "Чизкейки", en: "Cheesecakes" } },
  { id: 2, slug: "tortlar", image: IMG.chocolateCake, name: { uz: "Tortlar", ru: "Торты", en: "Cakes" } },
  { id: 3, slug: "pishiriqlar", image: IMG.brownies, name: { uz: "Pishiriqlar", ru: "Выпечка", en: "Bakery" } },
  { id: 4, slug: "desertlar", image: IMG.strawberryMousse, name: { uz: "Desertlar", ru: "Десерты", en: "Desserts" } },
  { id: 5, slug: "ichimliklar", image: IMG.coffeeCups, name: { uz: "Ichimliklar", ru: "Напитки", en: "Drinks" } },
];

export function getCategory(slug: CategorySlug): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
