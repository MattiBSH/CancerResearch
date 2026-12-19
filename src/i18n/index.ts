import { AR_DICT } from "./ar";
import { EN_DICT } from "./en";
import { ES_DICT } from "./es";
import { FR_DICT } from "./fr";
import { HI_DICT } from "./hi";
import { IT_DICT } from "./it";
import { ZH_DICT } from "./zh";
import type { SiteDictionary, SupportedLocale } from "./types";

export const LOCALE_ORDER: SupportedLocale[] = [
  "en",
  "zh",
  "hi",
  "es",
  "ar",
  "fr",
  "it",
];

export const DICTIONARIES: Record<SupportedLocale, SiteDictionary> = {
  en: EN_DICT,
  zh: ZH_DICT,
  hi: HI_DICT,
  es: ES_DICT,
  ar: AR_DICT,
  fr: FR_DICT,
  it: IT_DICT,
};

export function isSupportedLocale(value: unknown): value is SupportedLocale {
  return (
    typeof value === "string" &&
    (LOCALE_ORDER as readonly string[]).includes(value)
  );
}

export function getDictionary(locale: SupportedLocale): SiteDictionary {
  return DICTIONARIES[locale] ?? EN_DICT;
}

export type { PageHeaderCopy, SiteDictionary, SupportedLocale } from "./types";
