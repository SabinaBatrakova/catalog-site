import { LeadForm } from "./LeadForm";
import { PhoneRow } from "./PhoneRow";

function HelloNote({ className = "" }: { className?: string }) {
  return (
    <p
      className={`items-end gap-1 font-hand text-[34px] font-medium leading-none text-accent ${className}`}
    >
      Привет, я Сабина!
      <svg
        aria-hidden="true"
        viewBox="0 0 60 40"
        className="-mb-6 h-9 w-[54px] shrink-0"
      >
        <path
          d="M4,6 C26,4 44,14 50,34"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray="4 5"
        />
        <path
          d="M43,28 L50,35 L54,26"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    </p>
  );
}

export function WorksShowcase() {
  return (
    <section
      id="showcase"
      className="scroll-mt-16 overflow-hidden bg-pop-bg pt-30 font-serif text-ink"
    >
      <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-5 px-6 text-center">
        <div className="relative">
          {/* на телефоне — над заголовком */}
          <HelloNote className="mb-4 flex -rotate-[4deg] justify-center lg:hidden" />
          {/* на десктопе — сбоку, со стрелкой к заголовку */}
          <HelloNote className="absolute -left-40 -top-12 hidden -rotate-[8deg] lg:flex" />

          <h1 className="m-0 font-pop-display text-pop-display font-bold uppercase leading-[0.95] tracking-[-0.01em] text-pop-ink">
            Сайты по вашим меркам
          </h1>
        </div>

        <div className="flex flex-col items-center gap-3">
          <p className="max-w-[580px] text-[20px] leading-snug md:text-[22px]">
            Продуманный дизайн, понятная структура и нужные функции — всё под
            задачи вашего бизнеса.
          </p>
          <p className="max-w-[520px] text-[15px] leading-[1.65] text-muted">
            Создаю сайты, которые отражают индивидуальность вашего проекта,
            помогают донести ценность продукта и делают взаимодействие
            с клиентами удобным.
          </p>
          <p className="mt-1 text-[17px] italic">
            От идеи до готового сайта — с вниманием к каждой детали.
          </p>
        </div>

        <div className="mt-2 flex w-full flex-col items-center gap-4">
          <LeadForm button="Обсудить мой проект" source="works" />

          <p className="text-[13px] text-muted">
            Шаблоны и реальные проекты · Сначала макет — потом код
          </p>
        </div>
      </div>

      <PhoneRow />
    </section>
  );
}