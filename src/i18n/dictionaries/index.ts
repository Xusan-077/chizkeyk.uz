import type { Locale } from "../config";
import uz, { type Dictionary } from "./uz";
import ru from "./ru";
import en from "./en";

const DICTIONARIES: Record<Locale, Dictionary> = { uz, ru, en };

export function getDictionarySync(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}

export type { Dictionary };
