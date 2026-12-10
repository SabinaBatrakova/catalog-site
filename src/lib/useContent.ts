import { useLang } from "@/lib/lang-context";
import { home } from "@/content/home";
import { pricing } from "@/content/pricing";
import { privacy } from "@/content/privacy";

// тексты главной на текущем языке
export function useHome() {
  const { lang } = useLang();
  return home[lang];
}

// тексты блока «Стоимость» на текущем языке
export function usePricing() {
  const { lang } = useLang();
  return pricing[lang];
}

// тексты политики конфиденциальности на текущем языке
export function usePrivacy() {
  const { lang } = useLang();
  return privacy[lang];
}
