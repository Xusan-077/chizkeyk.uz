export const LOCALES = ["uz", "ru", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "uz";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const LOCALE_META: Record<Locale, { label: string; short: string; htmlLang: string; ogLocale: string }> = {
  uz: { label: "O'zbekcha", short: "UZ", htmlLang: "uz", ogLocale: "uz_UZ" },
  ru: { label: "Русский", short: "RU", htmlLang: "ru", ogLocale: "ru_RU" },
  en: { label: "English", short: "EN", htmlLang: "en", ogLocale: "en_US" },
};

export function hasLocale(value: string | undefined | null): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

/** Text that exists in every supported language (used by data files). */
export type Localized<T = string> = Record<Locale, T>;

export function tr<T>(value: Localized<T>, locale: Locale): T {
  return value[locale] ?? value[DEFAULT_LOCALE];
}

/** Prefix an internal path with the locale: ("ru", "/menyu") -> "/ru/menyu". */
export function localePath(locale: Locale, path = "/"): string {
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (clean === "/") return `/${locale}`;
  if (clean.startsWith("/#") || clean.startsWith("/?")) return `/${locale}${clean.slice(1)}`;
  return `/${locale}${clean}`;
}

/** Replace the locale segment of a pathname: ("/uz/menyu", "en") -> "/en/menyu". */
export function switchLocalePath(pathname: string, next: Locale): string {
  const parts = pathname.split("/");
  if (hasLocale(parts[1])) parts[1] = next;
  else parts.splice(1, 0, next);
  return parts.join("/") || `/${next}`;
}

/** Minimal "{name}" interpolation. */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));
}
