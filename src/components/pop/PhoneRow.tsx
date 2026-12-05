import { getWork } from "@/lib/works";
import { homeRu } from "@/content/home";
import { PhoneFrame } from "./PhoneFrame";

const t = homeRu.hero.phones;

// Порядок и ширина телефонов
const ROW = [
  { id: "rental-1", width: 180 },
  { id: "coffee-1", width: 215 },
  { id: "tennis-1", width: 215 },
  { id: "ipodo-expert-lab", width: 180 },
];

export function PhoneRow() {
  return (
    <ul
      id="works"
      className="no-scrollbar scroll-mt-24 flex snap-x snap-mandatory items-center gap-5 overflow-x-auto px-6 pt-10 pb-14 lg:justify-center lg:overflow-visible lg:px-0 lg:pt-16"
    >
      {ROW.map(({ id, width }) => {
        const work = getWork(id);
        if (!work || work.soon) return null;

        const isReal = work.kind === "client";
        const action = isReal ? t.openSite : t.openDemo;

        return (
          <li key={id} className="shrink-0 snap-center">
            <a
              href={work.href}
              target={work.external ? "_blank" : undefined}
              rel={work.external ? "noreferrer" : undefined}
              aria-label={`${work.title} — ${action}`}
              className="group relative block rounded-[32px] transition duration-500 ease-out hover:z-10 hover:-translate-y-3 hover:scale-[1.08] focus-visible:z-10 focus-visible:scale-[1.08] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-accent"
            >
              <PhoneFrame work={work} width={width} />

              {/* карточка: на компьютере выплывает при наведении */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[-14px] bottom-8 hidden translate-y-4 scale-95 rounded-2xl bg-white/95 p-4 opacity-0 shadow-[0_20px_40px_rgba(40,41,41,0.18)] backdrop-blur transition duration-500 ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 lg:block"
              >
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 font-display text-[10px] uppercase tracking-[0.08em] text-white ${isReal ? "bg-accent" : "bg-steel"}`}
                >
                  {isReal ? t.real : t.demo}
                </span>
                <p className="mt-2 font-display text-[17px] uppercase leading-tight text-ink">
                  {work.title}
                </p>
                <p className="mt-1 font-serif text-[12px] leading-snug text-muted">
                  {work.short}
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
                  {work.title} ↗
                </p>
              </div>
            </a>
          </li>
        );
      })}
    </ul>
  );
}