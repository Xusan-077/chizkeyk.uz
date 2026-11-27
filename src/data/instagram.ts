import { IMG } from "@/lib/images";
import type { Localized } from "@/i18n/config";

export const INSTAGRAM_POSTS: { id: number; image: string; alt: Localized }[] = [
  { id: 1, image: IMG.strawberryLayer, alt: { uz: "Qulupnayli tort bo'lagi", ru: "Кусочек клубничного торта", en: "Slice of strawberry cake" } },
  { id: 2, image: IMG.coffeeCups, alt: { uz: "Kofe bar", ru: "Кофе-бар", en: "Coffee bar" } },
  { id: 3, image: IMG.berryCake, alt: { uz: "Rezavorli tort", ru: "Ягодный торт", en: "Berry cake" } },
  { id: 4, image: IMG.redVelvetCupcake, alt: { uz: "Kiyevskiy morojenniy tort", ru: "Киевский мороженый торт", en: "Kyiv ice-cream cake" } },
  { id: 5, image: IMG.blueberryCheesecake, alt: { uz: "Chernikali chizkeyk", ru: "Черничный чизкейк", en: "Blueberry cheesecake" } },
  { id: 6, image: IMG.pinkDrip, alt: { uz: "Pushti drip tort", ru: "Розовый дрип-торт", en: "Pink drip cake" } },
];
