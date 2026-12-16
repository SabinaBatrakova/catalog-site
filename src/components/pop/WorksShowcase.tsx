import { Link } from "react-router-dom";
import { LeadForm } from "./LeadForm";
import { PhoneRow } from "./PhoneRow";
import { localePath, useLang } from "@/lib/lang-context";
import { useHome } from "@/lib/useContent";

// пунктирная стрелка «от руки»: смотрит влево или вправо
function HandArrow({ side }: { side: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 40"
      className={`h-8 w-12 shrink-0 ${side === "left" ? "-scale-x-100" : ""}`}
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
  );
}

function HelloNote({ className = "" }: { className?: string }) {
  const { hero } = useHome();
  return (
    <p
      className={`items-end gap-1 font-hand text-[34px] font-medium leading-none text-accent ${className}`}
    >
      {hero.hello}
      <span className="-mb-6">
        <HandArrow side="right" />
      </span>
    </p>
  );
}

// где стоят три рукописные заметки на широком экране (внутри полей по бокам текста)
type NotePlace = { place: string; arrow: "left" | "right" };

const NOTE_PLACES: NotePlace[] = [
  // справа, на уровне «От идеи — к цифровому решению»
  { place: "right-0 top-[47%] rotate-[5deg]", arrow: "left" },
  // слева, на уровне описания
  { place: "left-0 top-[58%] -rotate-[6deg]", arrow: "right" },
  // справа, на уровне формы
  { place: "right-0 top-[78%] rotate-[3deg]", arrow: "left" },
];

export function WorksShowcase() {
  const { hero, legal } = useHome();
  const { lang } = useLang();
  return (
    <section
      id="showcase"
      className="scroll-mt-16 overflow-hidden bg-pop-bg pt-30 font-serif text-ink"
    >
      <div className="relative mx-auto flex max-w-[1000px] flex-col items-center gap-5 px-6 text-center">
        {/* на компьютере (от 1024px) — три заметки «от руки» по бокам текста */}
        {hero.notes.map((note, i) => {
          const spot = NOTE_PLACES[i % NOTE_PLACES.length];
          return (
            <p
              key={note}
              aria-hidden="true"
              className={`absolute z-10 hidden items-center gap-1 font-hand text-[24px] font-medium leading-none text-accent lg:flex xl:text-[28px] ${spot.place}`}
            >
              {spot.arrow === "left" && <HandArrow side="left" />}
              <span className="max-w-[140px] text-left xl:max-w-[170px]">
                {note}
              </span>
              {spot.arrow === "right" && <HandArrow side="right" />}
            </p>
          );
        })}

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
          <p className="max-w-[580px] font-lead text-[20px] leading-snug md:text-[22px]">
            {hero.lead}
          </p>
          <p className="max-w-[540px] font-lead text-[16px] leading-[1.55] text-muted">
            {hero.text}
          </p>

          {/* на планшете и телефоне — те же заметки строкой под текстом */}
          <ul
            aria-hidden="true"
            className="mt-1 flex flex-wrap justify-center gap-x-5 gap-y-1 font-hand text-[24px] font-medium leading-tight text-accent lg:hidden"
          >
            {hero.notes.map((note, i) => (
              <li
                key={note}
                className={i % 2 === 0 ? "-rotate-[3deg]" : "rotate-[2deg]"}
              >
                {note}
              </li>
            ))}
          </ul>
          {/* для экранных дикторов — одной строкой */}
          <p className="sr-only">{hero.notes.join(". ")}</p>
        </div>

        <div className="mt-2 flex w-full flex-col items-center gap-4">
          <LeadForm button={hero.button} source="works" />

          <p className="font-lead text-[13px] text-muted">
            {hero.note} ·{" "}
            <Link
              to={localePath(lang, "/privacy")}
              className="border-b border-muted transition-colors hover:border-accent hover:text-accent"
            >
              {legal.privacy}
            </Link>
          </p>
        </div>
      </div>

      <PhoneRow />
    </section>
  );
}