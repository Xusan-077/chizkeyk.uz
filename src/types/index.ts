/**
 * Domain types. Shapes mirror a future Django REST backend
 * (e.g. django-modeltranslation fields map onto `Localized<T>`).
 */
import type { Locale, Localized } from "@/i18n/config";

export type { Locale, Localized };

export type CategorySlug = "chizkeyklar" | "tortlar" | "pishiriqlar" | "desertlar" | "ichimliklar";

export interface Category {
  id: number;
  slug: CategorySlug;
  name: Localized;
  image: string;
}

export type ProductTag = "hit" | "yangi";

export type WeightUnit = "g" | "kg" | "ml";

export interface ProductSize {
  id: string;
  label: Localized;
  /** Price in so'm (integer). */
  price: number;
  weight?: { amount: number; unit: WeightUnit };
}

export interface Product {
  id: number;
  slug: string;
  category: CategorySlug;
  name: Localized;
  shortDescription: Localized;
  description: Localized;
  ingredients: Localized[];
  images: string[];
  /** At least one size. Single-size products still use one entry. */
  sizes: ProductSize[];
  tags: ProductTag[];
  isBestseller?: boolean;
  /** No public price (not on Instagram) — UI shows "price on request" and a Telegram ask button. */
  priceOnRequest?: boolean;
  /** Instagram post this product info was taken from. */
  source?: string;
}

/**
 * Cart line. Only ids/prices are stored — names and size labels are
 * resolved from the catalogue in the active language at render time.
 */
export interface CartItem {
  /** Unique per product+size combination. */
  key: string;
  productId: number;
  slug: string;
  image: string;
  sizeId: string;
  price: number;
  quantity: number;
}

export type DeliveryType = "delivery" | "pickup";

export interface OrderCustomer {
  name: string;
  phone: string;
  deliveryType: DeliveryType;
  address?: string;
  time: string;
  comment?: string;
}

/** A cart line resolved to display text (what gets sent in an order). */
export interface OrderLine {
  name: string;
  sizeLabel: string;
  price: number;
  quantity: number;
}

export interface Order {
  locale: Locale;
  items: OrderLine[];
  customer: OrderCustomer;
  total: number;
}

export interface CustomCakeOrder {
  locale: Locale;
  name: string;
  phone: string;
  date: string;
  weight: string;
  flavor: string;
  designNote?: string;
  deliveryType: DeliveryType;
  address?: string;
  hasReferencePhoto?: boolean;
}

export interface Review {
  id: number;
  author: Localized;
  text: Localized;
  rating: number;
  product: Localized;
}
