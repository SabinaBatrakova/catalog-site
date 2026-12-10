import { getWork, getWorkText } from "@/lib/works";
import { useLang } from "@/lib/lang-context";
import { useHome } from "@/lib/useContent";
import { PhoneFrame } from "./PhoneFrame";

// id телефона «Ваш проект» в ряду
const YOUR_ID = "your-project";

// Порядок и ширина телефонов: «горка», в центре — «Ваш проект»
const ROW = [
  { id: "rental-1", width: 170 },
  { id: "coffee-1", width: 200 },
  { id: YOUR_ID, width: 230 },
  { id: "tennis-1", width: 200 },
  { id: "ipodo-expert-lab", width: 170 },
];

// ссылка-телефон: подъём и увеличение при наведении
const LINK =
  "group relative block rounded-[32px] transition duration-500 ease-out hover:z-10 hover:-translate-y-3 hover:scale-[1.08] focus-visible:z-10 focus-visible:scale-[1.08] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-accent";

// карточка: на компьютере выплывает при наведении
const CARD =
  "pointer-events-none absolute inset-x-[-14px] bottom-8 hidden translate-y-4 scale-95 rounded-2xl bg-white/95 p-4 opacity-0 shadow-[0_20px_40px_rgba(40,41,41,0.18)] backdrop-blur transition duration-500 ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 lg:block";

// экран пятого телефона: «скелет» сайта и бордовая наклейка
function YourScreen() {
  const t = useHome().hero.phones;
  return (
    <div className="relative h-full w-full bg-white px-3 pt-4">
      <div className="h-2.5 w-3/5 rounded-sm bg-[#e7e7e7]" />
      <div className="mt-3 h-[30%] rounded-md bg-[#efefef]" />
      <div className="mt-3 h-2 w-[85%] rounded-sm bg-[#e7e7e7]" />
      <div className="mt-1.5 h-2 w-[70%] rounded-sm bg-[#e7e7e7]" />
      <div className="mt-3 grid grid-cols-2 gap-1.5">
        <div className="h-12 rounded bg-[#efefef]" />
        <div className="h-12 rounded bg-[#efefef]" />
      </div>

      <div className="absolute inset-x-2.5 bottom-[12%] -rotate-[4deg] rounded-xl bg-accent px-2 py-2.5 text-center text-paper">
        <p className="font-hand text-[24px] font-medium leading-none">
          {t.yourTitle}
        </p>
        <p className="mt-1 font-display text-[10px] uppercase tracking-[0.06em]">
          {t.yourAction} ↑
        </p>
      </div>
    </div>
  );
}

// телефон «Ваш проект»: ведёт к форме на первом экране
function YourPhone({ width }: { width: number }) {
  const t = useHome().hero.phones;
  return (
    <li className="shrink-0 snap-center">
      <a
        href="#showcase"
        aria-label={`${t.yourLabel} — ${t.yourAction}`}
        className={LINK}
      >
        <PhoneFrame width={width}>
          <YourScreen />
        </PhoneFrame>

        <div aria-hidden="true" className={CARD}>
          <span className="inline-block rounded-full bg-ink px-2.5 py-0.5 font-display text-[10px] uppercase tracking-[0.08em] text-white">
            {t.yourLabel}
          </span>
          <p className="mt-2 font-display text-[17px] uppercase leading-tight text-ink">
            {t.yourTitle}
          </p>
          <p className="mt-1 font-lead text-[13px] leading-snug text-muted">
            {t.yourText}
          </p>
          <p className="mt-2 font-display text-[12px] uppercase tracking-[0.06em] text-accent">
            {t.yourAction} ↑
          </p>
        </div>

        <div aria-hidden="true" className="mt-3 text-center lg:hidden">
          <span className="font-display text-[10px] uppercase tracking-[0.08em] text-ink">
            {t.yourLabel}
          </span>
          <p className="font-display text-[15px] uppercase text-ink">
            {t.yourTitle} ↑
          </p>
        </div>
      </a>
    </li>
  );
}

export function PhoneRow() {
  const { lang } = useLang();
  const t = useHome().hero.phones;

  return (
    <ul
      id="works"
      className="no-scrollbar scroll-mt-24 flex snap-x snap-mandatory items-center gap-5 overflow-x-auto px-6 pt-10 pb-14 lg:justify-center lg:overflow-visible lg:px-0 lg:pt-16"
    >
      {ROW.map(({ id, width }) => {
        if (id === YOUR_ID) return <YourPhone key={id} width={width} />;

        const work = getWork(id);
        if (!work || work.soon) return null;

        const text = getWorkText(work, lang);
        const isReal = work.kind === "client";
        const action = isReal ? t.openSite : t.openDemo;

        return (
          <li key={id} className="shrink-0 snap-center">
            <a
              href={work.href}
              target={work.external ? "_blank" : undefined}
              rel={work.external ? "noreferrer" : undefined}
              aria-label={`${text.title} — ${action}`}
              className={LINK}
            >
              <PhoneFrame work={work} width={width} />

              <div aria-hidden="true" className={CARD}>
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 font-display text-[10px] uppercase tracking-[0.08em] text-white ${isReal ? "bg-accent" : "bg-steel"}`}
                >
                  {isReal ? t.real : t.demo}
                </span>
                <p className="mt-2 font-display text-[17px] uppercase leading-tight text-ink">
                  {text.title}
                </p>
                <p className="mt-1 font-lead text-[13px] leading-snug text-muted">
                  {text.short}
                </p>
                <p className="mt-2 font-display text-[12px] uppercase tracking-[0.06em] text-accent">
                  {action} ↗
                </p>
              </div>

              {/* подпись: на телефоне и планшете всегда видна под телефоном */}
              <div aria-hidden="true" className="mt-3 text-center lg:hidden">
                <span
                  className={`font-display text-[10px] uppercase tracking-[0.08em] ${isReal ? "text-accent" : "text-steel"}`}
                >
                  {isReal ? t.real : t.demo}
                </span>
                <p className="font-display text-[15px] uppercase text-ink">
                  {text.title} ↗
                </p>
              </div>
            </a>
          </li>
        );
      })}
    </ul>
  );
}