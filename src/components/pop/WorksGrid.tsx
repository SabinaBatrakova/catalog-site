import { works } from "@/lib/works";
import type { Work } from "@/lib/works";
import { PhoneFrame } from "./PhoneFrame";
import { homeRu } from "@/content/home";

const t = homeRu.works;

// одинаковые колонки у шапки таблицы и у строк
const COLS =
  "grid grid-cols-[64px_minmax(0,1fr)] gap-x-5 gap-y-2 md:grid-cols-[72px_minmax(0,2fr)_minmax(0,0.8fr)_minmax(0,0.8fr)_minmax(0,0.9fr)_40px] md:gap-x-6";

// пустые и незаполненные значения показываем прочерком
const show = (value?: string) =>
  !value || value.includes("TODO") ? "—" : value;

function Thumb({ work }: { work: Work }) {
  if (work.soon) {
    return (
      <div className="flex h-[110px] w-[56px] items-center justify-center rounded-[14px] border-4 border-[#d4d4d8] bg-paper">
        <span className="-rotate-12 rounded-[50%] border-[1.5px] border-accent px-1.5 py-0.5 font-display text-[7px] uppercase tracking-[0.04em] text-accent">
          {t.inProgress}
        </span>
      </div>
    );
  }
  return <PhoneFrame work={work} width={56} />;
}

function WorkRow({ work }: { work: Work }) {
  const price = work.priceFrom
    ? `${t.pricePrefix} ${work.priceFrom} €`
    : t.individual;

  const content = (
    <>
      <Thumb work={work} />

      <div className="self-center">
        <p className="font-display text-[11px] font-medium uppercase tracking-[0.08em] text-muted">
          {work.label} · {work.category}
        </p>
        <h3 className="mt-1 font-serif text-[22px] leading-tight">
          {work.title}
        </h3>
        <p className="mt-0.5 font-serif text-[14px] leading-snug text-ink/70">
          {work.soon ? (
            <span className="font-hand text-[20px]">{t.soonNote}</span>
          ) : (
            work.short
          )}
        </p>
      </div>

      {/* на телефоне — одна строка под названием, на десктопе — отдельные колонки */}
      <div className="col-start-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-serif text-[14px] md:contents md:text-[15px]">
        <span className="self-center">
          {show(work.time === "в процессе" ? "" : work.time)}
        </span>
        <span className="self-center">{show(work.languages)}</span>
        <span
          className={`self-center ${
            work.priceFrom ? "text-[17px] font-semibold text-accent" : ""
          }`}
        >
          {price}
        </span>
      </div>

      <span
        aria-hidden="true"
        className="hidden h-9 w-9 items-center justify-center self-center rounded-full border-[1.5px] border-ink transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-paper md:flex"
      >
        {work.soon ? "" : "↗"}
      </span>
    </>
  );

  const rowClass = `${COLS} border-b border-line py-4`;

  if (work.soon) {
    return <li className={rowClass}>{content}</li>;
  }

  return (
    <li>
      <a
        href={work.href}
        target={work.external ? "_blank" : undefined}
        rel={work.external ? "noreferrer" : undefined}
        className={`group ${rowClass} transition-colors hover:bg-ink/[0.03]`}
      >
        {content}
      </a>
    </li>
  );
}

export function WorksGrid() {
  return (
    <section
      id="works"
      className="scroll-mt-16 bg-pop-bg px-6 py-24 text-ink md:py-30"
    >
      <div className="mx-auto max-w-[1100px]">
        {/* заголовок блока */}
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="font-display text-xs font-medium uppercase tracking-[0.08em]">
            {t.eyebrow}
          </p>
          <h2 className="font-display text-[44px] font-semibold uppercase leading-[0.92] md:text-[64px]">
            {t.title}
          </h2>
          <p className="max-w-[520px] font-serif text-[15px] leading-[1.55] text-muted">
            {t.intro}
          </p>
        </div>

        {/* шапка таблицы — только на десктопе */}
        <div
          aria-hidden="true"
          className={`${COLS} mt-10 hidden border-b-[1.5px] border-ink pb-2.5 font-display text-[11px] font-medium uppercase tracking-[0.08em] text-muted md:grid`}
        >
          <span />
          <span>{t.columns.project}</span>
          <span>{t.columns.time}</span>
          <span>{t.columns.languages}</span>
          <span>{t.columns.price}</span>
          <span />
        </div>

        <ul className="mt-8 border-t-[1.5px] border-ink md:mt-0 md:border-t-0">
          {/* проекты «в работе» (soon: true) не показываем, пока не готовы */}
          {works
            .filter((work) => !work.soon)
            .map((work) => (
              <WorkRow key={work.id} work={work} />
            ))}

          {/* последняя строка — ваш проект */}
          <li>
            <a
              href="#showcase"
              className={`group ${COLS} border-b border-line py-4`}
            >
              <div className="flex h-[110px] w-[56px] items-center justify-center rounded-[14px] border-[1.5px] border-dashed border-steel font-display text-xl text-muted transition-colors group-hover:border-accent group-hover:text-accent">
                +
              </div>
              <div className="self-center">
                <p className="font-display text-[11px] font-medium uppercase tracking-[0.08em] text-muted">
                  {t.yourLabel}
                </p>
                <h3 className="mt-1 font-serif text-[22px] leading-tight">
                  {t.yourTitle}
                </h3>
                <p className="mt-0.5 font-serif text-[14px] leading-snug text-ink/70">
                  {t.yourText}
                </p>
              </div>
              <div className="col-start-2 flex flex-wrap items-center gap-x-4 font-serif text-[14px] md:contents md:text-[15px]">
                <span className="self-center">—</span>
                <span className="self-center">—</span>
                <span className="self-center">{t.individual}</span>
              </div>
              <span
                aria-hidden="true"
                className="hidden h-9 w-9 items-center justify-center self-center rounded-full border-[1.5px] border-ink transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-paper md:flex"
              >
                ↗
              </span>
            </a>
          </li>
        </ul>

        <p className="mt-6 text-center font-serif text-[13px] italic text-muted">
          {t.aiNote}
        </p>
      </div>
    </section>
  );
}
