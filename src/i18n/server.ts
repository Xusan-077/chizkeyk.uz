import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";
import { getDictionarySync } from "./dictionaries";

/** Active locale from the `[lang]` root segment. Server Components only. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}

/** Dictionary + locale for the current request. Server Components only. */
export async function getI18n() {
  const locale = await getLocale();
  return { locale, t: getDictionarySync(locale) };
}
