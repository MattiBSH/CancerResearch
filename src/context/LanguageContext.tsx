"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  getDictionary,
  isSupportedLocale,
  type SiteDictionary,
  type SupportedLocale,
} from "@/i18n";

const STORAGE_KEY = "mbc_atlas_lang_v1";

interface LanguageContextValue {
  locale: SupportedLocale;
  dict: SiteDictionary;
  hydrated: boolean;
  setLocale: (next: SupportedLocale) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<SupportedLocale>("en");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (isSupportedLocale(saved)) {
        setLocaleState(saved);
      }
    } catch {
      // Ignore storage failures.
    }
    setHydrated(true);
  }, []);

  const dict = getDictionary(locale);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.lang = dict.meta.code;
    document.documentElement.dir = dict.meta.dir;
  }, [dict.meta.code, dict.meta.dir, hydrated]);

  const setLocale = useCallback((next: SupportedLocale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures.
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ locale, dict, hydrated, setLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
