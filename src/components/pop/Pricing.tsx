import { useState } from "react";
import { Sticker } from "@/components/ui/Sticker";
import { usePricing } from "@/lib/useContent";
import type { PriceItem } from "@/content/pricing";
import { ServiceShowcase } from "./ServiceShowcase";

// нет цены → «Индивидуальный расчёт»
function Price({ value }: { value?: number }) {
  const t = usePricing();
  if (value === undefined) {
    return (
      <p className="font-display text-[18px] font-semibold uppercase leading-tight text-accent md:text-[20px]">
        {t.individualLabel}
      </p>
    );
  }

  return (
    <p className="whitespace-nowrap font-display text-[30px] font-semibold leading-none text-accent md:text-[36px]">
      <span className="mr-1.5 align-middle font-lead text-[15px] text-muted">
        {t.pricePrefix}
      </span>
      {value} {t.currency}
    </p>
  );
}

// галочка «от руки» — тонкая, в цвет акцента
function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="mt-[3px] h-3.5 w-3.5 shrink-0 text-accent"
    >
      <path
        d="M2.5 8.5 L6.5 12 L13.5 3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Includes({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-1.5 font-serif text-[14px] leading-snug text-ink/80 xl:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <CheckIcon />
          {item}
        </li>
      ))}
    </ul>
  );
}

// маленький заголовок внутри раскрытой карточки
const LABEL =
  "mb-3 font-display text-[11px] uppercase tracking-[0.08em] text-muted";

function Addons({ text }: { text?: string }) {
  const t = usePricing();
  if (!text) return null;
  return (
    <div className="mt-6">
      <p className={LABEL}>{t.addonsLabel}</p>
      <p className="font-serif text-[14px] leading-snug text-ink/80">{text}</p>
    </div>
  );
}

function Limits({ limits }: { limits?: PriceItem["limits"] }) {
  if (!limits) return null;
  return (
    <div className="mt-6">
      <p className={LABEL}>{limits.title}</p>
      <ul className="grid gap-y-1.5 font-serif text-[14px] leading-snug text-ink/80">
        {limits.items.map((item) => (
          <li key={item} className="flex gap-2">
            <span aria-hidden="true" className="text-muted">
              ×
            </span>
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-2 font-serif text-[13px] leading-snug text-muted">
        {limits.note}
      </p>
    </div>
  );
}

function Note({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <p className="mt-3 font-serif text-[13px] leading-snug text-muted">
      {text}
    </p>
  );
}

// кружок «+», при открытии поворачивается в «×»
function PlusIcon() {
  return (
    <span
      aria-hidden="true"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink font-display text-[22px] leading-none transition duration-300 group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-paper group-hover:border-accent group-hover:text-accent group-open:group-hover:text-paper"
    >
      +
    </span>
  );
}

const SUMMARY =
  "cursor-pointer list-none [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

// 01: основные продукты — строка, состав открывается по «+»
function MainRow({ item }: { item: PriceItem }) {
  const t = usePricing();
  return (
    <li className="border-t border-line">
      <details className="group">
        <summary
          className={`${SUMMARY} grid grid-cols-[minmax(0,1fr)_40px] gap-x-4 gap-y-3 py-6 lg:grid-cols-[minmax(0,1fr)_auto_40px] lg:items-center lg:gap-x-12`}
        >
          <div>
            <h4 className="font-display text-[22px] font-medium uppercase leading-tight transition-colors group-hover:text-accent md:text-[24px]">
              {item.name}
            </h4>
            <p className="mt-1.5 max-w-[460px] font-lead text-[16px] leading-snug text-muted">
              {item.audience}
            </p>
          </div>

          <div className="col-start-1 row-start-2 flex items-baseline gap-4 lg:col-start-auto lg:row-start-auto lg:block lg:text-right">
            <Price value={item.priceFrom} />
            {item.time && (
              <p className="font-lead text-[14px] text-muted lg:mt-2">
                {t.timeLabel}: {item.time}
              </p>
            )}
          </div>

          <div className="col-start-2 row-start-1 lg:col-start-auto lg:row-start-auto">
            <PlusIcon />
          </div>
        </summary>

        <div className="pb-8 lg:max-w-[720px]">
          <p className={LABEL}>{item.includesLabel ?? t.includesLabel}</p>
          <Includes items={item.includes} />
          <Addons text={item.addons} />
          <Limits limits={item.limits} />
          <Note text={item.note} />
        </div>
      </details>
    </li>
  );
}

function CategoryTitle({
  number,
  title,
  lead,
}: {
  number: string;
  title: string;
  lead: string;
}) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="font-display text-[14px] font-medium text-accent">
        {number}
      </span>
      <div>
        <h3 className="font-display text-[26px] font-semibold uppercase leading-none md:text-[32px]">
          {title}
        </h3>
        <p className="mt-1.5 font-hand text-[20px] text-steel">{lead}</p>
      </div>
    </div>
  );
}

function DownloadLink({ className = "" }: { className?: string }) {
  const t = usePricing();
  return (
    <a
      href={t.pdfHref}
      download
      className={`inline-flex items-center gap-2 border-b-[1.5px] border-ink pb-1 font-display text-[13px] uppercase tracking-[0.08em] transition-colors hover:border-accent hover:text-accent ${className}`}
    >
      {t.download}
      <span aria-hidden="true">↓</span>
    </a>
  );
}

// кнопка-наклейка, как «Обсудить проект» на первом экране
function CtaButton() {
  const t = usePricing();
  const [active, setActive] = useState(false);

  return (
    <a
      href="#showcase"
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <Sticker tone="accent" shape="a" tilt="-rotate-3" active={active}>
        {t.cta.button}
      </Sticker>
    </a>
  );
}

export function Pricing() {
  const t = usePricing();
  const [main, ...extras] = t.categories;

  return (
    <section
      id="pricing"
      className="scroll-mt-16 bg-pop-bg px-6 py-24 text-ink md:py-30"
    >
      <div className="mx-auto max-w-[1100px]">
        {/* заголовок — по центру, как в других блоках */}
        <div className="flex flex-col items-center text-center">
          <p className="font-display text-xs font-medium uppercase tracking-[0.08em]">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-[44px] font-semibold uppercase leading-[0.92] md:text-[64px]">
            {t.title}
          </h2>
          <p className="mt-4 max-w-[560px] font-lead text-[18px] leading-[1.45] text-muted">
            {t.intro}
          </p>
          <p className="mt-5 -rotate-2 font-hand text-[22px] leading-tight text-accent">
            {t.hand}
          </p>
          <DownloadLink className="mt-5" />
        </div>

        {/* 01 — разработка сайтов */}
        {main && (
          <div className="mt-16">
            <CategoryTitle {...main} />
            <ul className="mt-6 border-b border-line">
              {main.items.map((item) => (
                <MainRow key={item.name} item={item} />
              ))}
            </ul>
          </div>
        )}

        {/* 02–04 — планшет с карточками направлений */}
        <div className="mt-32 md:mt-44">
          <ServiceShowcase categories={extras} />
        </div>

        {/* общие условия — для всех сайтов, не дублируются в карточках */}
        <div className="mt-16 rounded-2xl bg-[#f6f5f3] px-6 py-8 md:px-10">
          <h3 className="font-display text-[18px] font-medium uppercase tracking-[0.04em]">
            {t.terms.title}
          </h3>
          <div className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {t.terms.groups.map((group) => (
              <div key={group.title}>
                <p className="mb-2 font-display text-[13px] font-medium uppercase tracking-[0.06em] text-accent">
                  {group.title}
                </p>
                <ul className="grid gap-y-1.5 font-serif text-[14px] leading-snug text-ink/80">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {/* оплата и доступы — перед итоговой строкой условий */}
          <div className="mt-7 border-t border-line pt-5">
            <p className="mb-2 font-display text-[13px] font-medium uppercase tracking-[0.06em] text-accent">
              {t.payment.title}
            </p>
            <p className="font-serif text-[14px] leading-snug text-ink/80">
              {t.payment.text}
            </p>
          </div>

          {t.terms.note && (
            <p className="mt-7 font-serif text-[13px] text-muted">
              {t.terms.note}
            </p>
          )}
        </div>

        {/* призыв */}
        <div className="mt-14 flex flex-col items-center gap-6 text-center">
          <p className="max-w-[560px] -rotate-1 font-hand text-[26px] font-medium leading-tight text-steel">
            {t.cta.title}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <CtaButton />
            <DownloadLink />
          </div>
        </div>
      </div>
    </section>
  );
}