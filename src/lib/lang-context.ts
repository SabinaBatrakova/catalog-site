import { createContext, useContext } from "react";

// Языки сайта. Порядок = порядок кнопок в переключателе.
export const LANGS = ["ru", "en", "sr"] as const;
export type Lang = (typeof LANGS)[number];

// Type guard вместо `as`: проверяем, что строка это один из наших языков.
export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && LANGS.some((l) => l === value);
}

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
};

export const LangContext = createContext<LangContextValue>({
  lang: "ru",
  setLang: () => {},
});

export function useLang() {
  return useContext(LangContext);
}