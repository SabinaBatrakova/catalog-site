import { createContext, useContext } from "react";

// Языки сайта. Порядок = порядок кнопок в переключателе.
export const LANGS = ["ru", "en", "sr"] as const;
export type Lang = (typeof LANGS)[number];

// Type guard вместо `as`: проверяем, что строка это один из наших языков.
export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && LANGS.some((l) => l === value);
}

// Начало адреса для каждого языка: / — RU, /en — EN, /me — ME
const PREFIX: Record<Lang, string> = { ru: "", en: "/en", sr: "/me" };

// Код языка для <html lang> (сербский: латиница, Черногория)
export const HTML_LANG: Record<Lang, string> = {
  ru: "ru",
  en: "en",
  sr: "sr-Latn-ME",
};

// Код языка для ссылок между версиями (hreflang) — его читает Google
export const HREFLANG: Record<Lang, string> = {
  ru: "ru",
  en: "en",
  sr: "sr-ME",
};

// Адрес страницы на нужном языке: ("en", "/privacy") → "/en/privacy"
export function localePath(lang: Lang, path: string): string {
  return path === "/" ? PREFIX[lang] || "/" : `${PREFIX[lang]}${path}`;
}

// Язык из адреса. В шаблонах языка в адресе нет — возвращаем null.
export function langFromPath(pathname: string): Lang | null {
  const first = pathname.split("/")[1];
  if (first === "templates") return null;
  return LANGS.find((l) => PREFIX[l] === `/${first}`) ?? "ru";
}

// Адрес без языка: "/en/privacy" → "/privacy", "/me" → "/"
export function stripLang(pathname: string): string {
  return pathname.replace(/^\/(en|me)(?=\/|$)/, "").replace(/\/$/, "") || "/";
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