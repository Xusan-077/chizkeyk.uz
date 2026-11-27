import type { CartItem, CustomCakeOrder, Order, OrderLine, Product, ProductSize } from "@/types";
import { fmt, tr, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/uz";
import { getProductById } from "@/data/products";
import { SITE } from "@/data/site";

/* ---------- numbers & prices ---------- */

const CURRENCY: Record<Locale, string> = { uz: "so'm", ru: "сум", en: "UZS" };
const GROUP_SEP: Record<Locale, string> = { uz: " ", ru: " ", en: "," };

export function formatNumber(value: number, locale: Locale = "uz"): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, GROUP_SEP[locale]);
}

/** uz: "85 000 so'm" · ru: "85 000 сум" · en: "85,000 UZS" */
export function formatPrice(value: number, locale: Locale = "uz"): string {
  return `${formatNumber(value, locale)} ${CURRENCY[locale]}`;
}

const UNITS: Record<Locale, Record<"g" | "kg" | "ml", string>> = {
  uz: { g: "g", kg: "kg", ml: "ml" },
  ru: { g: "г", kg: "кг", ml: "мл" },
  en: { g: "g", kg: "kg", ml: "ml" },
};

export function formatWeight(weight: NonNullable<ProductSize["weight"]>, locale: Locale): string {
  const amount = locale === "ru" ? String(weight.amount).replace(".", ",") : String(weight.amount);
  return `${amount} ${UNITS[locale][weight.unit]}`;
}

/** "2026-12-03" -> "03.12.2026" */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d}.${m}.${y}` : iso;
}

/* ---------- cart ---------- */

export function cartTotal(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.price * i.quantity, 0);
}

export function cartCount(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.quantity, 0);
}

/** Resolve a stored cart line to display text in the given language. */
export function resolveCartItem(item: CartItem, locale: Locale): OrderLine {
  const product = getProductById(item.productId);
  const size = product?.sizes.find((s) => s.id === item.sizeId);
  return {
    name: product ? tr(product.name, locale) : item.slug,
    sizeLabel: size ? tr(size.label, locale) : item.sizeId,
    price: item.price,
    quantity: item.quantity,
  };
}

/** "38 000 so'm", "38 000 so'mdan" (several sizes) or "Narxi so'rov bo'yicha". */
export function productPriceLabel(product: Product, locale: Locale, t: Dictionary): string {
  if (product.priceOnRequest) return t.product.priceOnRequest;
  const price = formatPrice(Math.min(...product.sizes.map((s) => s.price)), locale);
  return product.sizes.length > 1 ? fmt(t.common.priceFrom, { price }) : price;
}

/** Telegram deep link asking the admin for a product's price. */
export function askPriceLink(name: string, t: Dictionary): string {
  return telegramLink(fmt(t.telegram.askPrice, { name }));
}

/* ---------- Telegram ---------- */

export function telegramLink(text?: string): string {
  const base = `https://t.me/${SITE.telegramUsername}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function buildOrderMessage(order: Order, t: Dictionary["telegram"]): string {
  const { items, customer, total, locale } = order;
  const lines: string[] = [fmt(t.newOrder, { site: SITE.name }), ""];

  items.forEach((item, idx) => {
    lines.push(
      `${idx + 1}. ${item.name} (${item.sizeLabel}) × ${item.quantity} — ${formatPrice(item.price * item.quantity, locale)}`,
    );
  });
  lines.push("", fmt(t.total, { total: formatPrice(total, locale) }), "");
  lines.push(fmt(t.name, { v: customer.name }));
  lines.push(fmt(t.phone, { v: customer.phone }));
  lines.push(customer.deliveryType === "delivery" ? fmt(t.delivery, { v: customer.address ?? "-" }) : t.pickup);
  lines.push(fmt(t.time, { v: customer.time }));
  if (customer.comment?.trim()) lines.push(fmt(t.comment, { v: customer.comment.trim() }));

  return lines.join("\n");
}

export function buildCustomCakeMessage(order: CustomCakeOrder, t: Dictionary["telegram"]): string {
  const lines: string[] = [
    fmt(t.cakeOrder, { site: SITE.name }),
    "",
    fmt(t.name, { v: order.name }),
    fmt(t.phone, { v: order.phone }),
    fmt(t.date, { v: formatDate(order.date) }),
    fmt(t.weight, { v: order.weight }),
    fmt(t.flavor, { v: order.flavor }),
  ];
  if (order.designNote?.trim()) lines.push(fmt(t.design, { v: order.designNote.trim() }));
  lines.push(order.deliveryType === "delivery" ? fmt(t.delivery, { v: order.address ?? "-" }) : t.pickup);
  if (order.hasReferencePhoto) lines.push("", t.photo);
  return lines.join("\n");
}

/**
 * Opens Telegram in a new tab. Returns false when a popup blocker
 * (common in Instagram's in-app browser) prevented it, so the UI can
 * show a manual link instead.
 */
export function openTelegram(url: string): boolean {
  if (typeof window === "undefined") return false;
  const win = window.open(url, "_blank", "noopener,noreferrer");
  return win !== null;
}
