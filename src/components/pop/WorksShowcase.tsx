import { LeadForm } from "./LeadForm";
import { PhoneRow } from "./PhoneRow";

export function WorksShowcase() {
  return (
    <section
      id="showcase"
      className="scroll-mt-16 overflow-hidden bg-pop-bg pt-30 font-pop text-pop-text"
    >
      <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-5 px-6 text-center">
        <h1 className="m-0 font-pop-display text-pop-display font-bold uppercase leading-[0.95] tracking-[-0.01em] text-pop-ink">
          Сайты по вашим меркам
        </h1>

        <div className="flex flex-col items-center gap-3">
          <p className="max-w-[560px] text-[19px] leading-snug text-pop-ink">
            Продуманный дизайн, понятная структура и нужные функции - всё под
            задачи вашего бизнеса.
          </p>
          <p className="max-w-[520px] text-pop-body text-pop-faint">
            Создаю сайты, которые отражают индивидуальность вашего проекта,
            помогают донести ценность продукта и делают взаимодействие
            с клиентами удобным.
          </p>
          <p className="text-pop-body font-semibold text-pop-ink">
            От идеи до готового сайта - с вниманием к каждой детали.
          </p>
        </div>

        <div className="mt-1 flex w-full flex-col items-center gap-3">
          <LeadForm button="Обсудить мой проект" source="works" />

          <p className="flex items-center gap-1.5 text-pop-caption text-pop-faint">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <path d="M3 9h18" />
            </svg>
            Сначала макет - потом код
          </p>
        </div>
      </div>

      <PhoneRow />
    </section>
  );
}