import { useEffect, useState, type ReactNode } from "react";
import { LangContext, isLang, type Lang } from "./lang-context";

const STORAGE_KEY = "lang";

// что писать в <html lang>: для сербского — латиница, Черногория
const HTML_LANG: Record<Lang, string> = {
  ru: "ru",
  en: "en",
  sr: "sr-Latn-ME",
};

// Читаем выбранный язык из localStorage (в try/catch: может быть недоступен).
function readInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    // игнорируем: останется русский по умолчанию
  }
  return "ru";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readInitialLang);

  // Сохраняем выбор и обновляем <html lang="...">: важно для доступности и SEO.
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // игнорируем
    }
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}