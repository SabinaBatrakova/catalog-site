import { LANGS, useLang, type Lang } from "@/lib/lang-context";
import { useHome } from "@/lib/useContent";

// Подписи на кнопках. Код языка остаётся "sr" (его же используют шаблоны),
// а показываем «ME» — так понятнее для Черногории.
const LABELS: Record<Lang, string> = { ru: "RU", en: "EN", sr: "ME" };

// Переключатель языка RU / EN / ME. Активный язык — тёмный, остальные — серые.
export function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  const { header } = useHome();

  return (
    <div
      role="group"
      aria-label={header.langLabel}
      className={`flex items-center gap-3 font-display text-xs font-medium uppercase tracking-[0.08em] ${className}`}
    >
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          lang={l === "sr" ? "sr-Latn-ME" : l}
          onClick={() => setLang(l)}
          aria-pressed={l === lang}
          className={`border-b-[1.5px] pb-0.5 uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
            l === lang
              ? "border-accent text-ink"
              : "border-transparent text-muted hover:text-accent"
          }`}
        >
          {LABELS[l]}
        </button>
      ))}
    </div>
  );
}