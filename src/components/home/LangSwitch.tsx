import { Link, useLocation } from "react-router-dom";
import {
  HREFLANG,
  HTML_LANG,
  LANGS,
  localePath,
  stripLang,
  useLang,
  type Lang,
} from "@/lib/lang-context";
import { useHome } from "@/lib/useContent";

// Подписи на кнопках. Код языка остаётся "sr" (его же используют шаблоны),
// а показываем «ME» — так понятнее для Черногории.
const LABELS: Record<Lang, string> = { ru: "RU", en: "EN", sr: "ME" };

// Переключатель языка RU / EN / ME — обычные ссылки: / , /en , /me,
// поэтому поисковики находят все версии. Активный язык — тёмный, остальные — серые.
export function LangSwitch({ className = "" }: { className?: string }) {
  const { lang } = useLang();
  const { pathname } = useLocation();
  const { header } = useHome();

  return (
    <div
      role="group"
      aria-label={header.langLabel}
      className={`flex items-center gap-3 font-display text-xs font-medium uppercase tracking-[0.08em] ${className}`}
    >
      {LANGS.map((l) => (
        <Link
          key={l}
          to={localePath(l, stripLang(pathname))}
          lang={HTML_LANG[l]}
          hrefLang={HREFLANG[l]}
          aria-current={l === lang ? "true" : undefined}
          className={`border-b-[1.5px] pb-0.5 uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
            l === lang
              ? "border-accent text-ink"
              : "border-transparent text-muted hover:text-accent"
          }`}
        >
          {LABELS[l]}
        </Link>
      ))}
    </div>
  );
}