import { useEffect, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import {
  HTML_LANG,
  LangContext,
  isLang,
  langFromPath,
  type Lang,
} from "./lang-context";

const STORAGE_KEY = "lang";

// Читаем выбранный язык из localStorage (в try/catch: может быть недоступен).
function readSavedLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    // игнорируем: останется русский по умолчанию
  }
  return "ru";
}

// На главной и в политике язык берём из адреса: / — RU, /en — EN, /me — ME.
// В шаблонах (/templates/...) адрес один, поэтому там язык — сохранённый.
export function LangProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [saved, setSaved] = useState<Lang>(readSavedLang);

  const urlLang = langFromPath(pathname);
  const lang = urlLang ?? saved;

  // запоминаем язык страницы, чтобы шаблон открылся на нём же
  if (lang !== saved) setSaved(lang);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // игнорируем
    }
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang: setSaved }}>
      {children}
    </LangContext.Provider>
  );
}
