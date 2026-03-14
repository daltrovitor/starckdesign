"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { Locale, translations } from "./translations";

type TranslationContextType = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: typeof translations.en;
};

const TranslationContext = createContext<TranslationContextType>({
  locale: "en",
  setLocale: () => {},
  t: translations.en,
});

export function TranslationProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
  }, []);

  const value = {
    locale,
    setLocale,
    t: translations[locale],
  };

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  return useContext(TranslationContext);
}
