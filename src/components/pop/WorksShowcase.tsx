import { LeadForm } from "./LeadForm";
import { PhoneRow } from "./PhoneRow";
import { homeRu } from "@/content/home";

const hero = homeRu.hero;

function HelloNote({ className = "" }: { className?: string }) {
  return (
    <p
      className={`items-end gap-1 font-hand text-[34px] font-medium leading-none text-accent ${className}`}
    >
      {hero.hello}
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
            {hero.title}
          </h1>
        </div>

        <div className="flex flex-col items-center gap-3">
          <p className="max-w-[580px] text-[20px] leading-snug md:text-[22px]">
            {hero.lead}
          </p>
          <p className="max-w-[520px] text-[15px] leading-[1.65] text-muted">
            {hero.text}
          </p>
          <p className="mt-1 text-[17px] italic">{hero.motto}</p>
        </div>

        <div className="mt-2 flex w-full flex-col items-center gap-4">
          <LeadForm button={hero.button} source="works" />

          <p className="text-[13px] text-muted">{hero.note}</p>
        </div>
      </div>

      <PhoneRow />
    </section>
  );
}