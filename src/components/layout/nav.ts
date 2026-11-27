import type { Dictionary } from "@/i18n/dictionaries/uz";

export const NAV_LINKS: { path: string; key: keyof Pick<Dictionary["nav"], "menu" | "customCake" | "about" | "contact"> }[] = [
  { path: "/menyu", key: "menu" },
  { path: "/buyurtma-tort", key: "customCake" },
  { path: "/biz-haqimizda", key: "about" },
  { path: "/#aloqa", key: "contact" },
];
