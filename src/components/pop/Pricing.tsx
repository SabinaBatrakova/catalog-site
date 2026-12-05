import { pricingRu } from "@/content/pricing";
import type { PriceItem } from "@/content/pricing";

const t = pricingRu;

function Price({ value }: { value: number }) {
  return (
    <p className="font-display text-[30px] font-semibold leading-none text-accent md:text-[36px]">
      <span className="mr-1.5 align-middle font-serif text-[14px] font-normal text-muted">
        {t.pricePrefix}
      </span>
      {value} {t.currency}
    </p>
  );
}

function Includes({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-1.5 font-serif text-[14px] leading-snug text-ink/80 xl:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span aria-hidden="true" className="text-accent">
            —
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function Note({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <p className="mt-3 font-serif text-[13px] italic leading-snug text-muted">
      {text}
    </p>
  );
}

// кружок «+», при открытии поворачивается в «×»
function PlusIcon({ small = false }: { small?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink font-display leading-none transition duration-300 group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-paper group-hover:border-accent group-hover:text-accent group-open:group-hover:text-paper ${small ? "h-7 w-7 text-[16px]" : "h-10 w-10 text-[22px]"}`}
    >
      +
    </span>
  );
}

const SUMMARY =
  "cursor-pointer list-none [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

// 01: основные продукты — строка, состав открывается по «+»
function MainRow({ item }: { item: PriceItem }) {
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
            <p className="mt-1.5 max-w-[460px] font-serif text-[14px] leading-snug text-muted">
              {item.audience}
            </p>
          </div>

          <div className="col-start-1 row-start-2 flex items-baseline gap-4 lg:col-start-auto lg:row-start-auto lg:block lg:text-right">
            <Price value={item.priceFrom} />
            {item.time && (
              <p className="font-serif text-[13px] text-muted lg:mt-2">
                {t.timeLabel}: {item.time}
              </p>
            )}
          </div>

          <div className="col-start-2 row-start-1 lg:col-start-auto lg:row-start-auto">
            <PlusIcon />
          </div>
        </summary>

        <div className="pb-8 lg:max-w-[720px]">
          <p className="mb-3 font-display text-[11px] uppercase tracking-[0.08em] text-muted">
            {t.includesLabel}
          </p>
          <Includes items={item.includes} />
          <Note text={item.note} />
        </div>
      </details>
    </li>
  );
}

// 02–04: дополнительные продукты — компактно, тоже по «+»
function SmallItem({ item }: { item: PriceItem }) {
  return (
    <details className="group border-t border-line">
      <summary className={`${SUMMARY} block pt-5 pb-1`}>
        <div className="flex items-start justify-between gap-4">
          <h4 className="font-display text-[18px] font-medium uppercase leading-tight transition-colors group-hover:text-accent">
            {item.name}
          </h4>
          <PlusIcon small />
        </div>
        <p className="mt-2 font-display text-[22px] font-semibold text-accent">
          <span className="mr-1 font-serif text-[12px] font-normal text-muted">
            {t.pricePrefix}
          </span>
          {item.priceFrom} {t.currency}
        </p>
        <p className="mt-1 font-serif text-[14px] leading-snug text-muted">
          {item.audience}
        </p>
      </summary>

      <div className="pt-3 pb-2">
        <ul className="grid gap-1.5 font-serif text-[14px] leading-snug text-ink/80">
          {item.includes.map((line) => (
            <li key={line} className="flex gap-2">
              <span aria-hidden="true" className="text-accent">
                —
              </span>
              {line}
            </li>
          ))}
        </ul>
        <Note text={item.note} />
      </div>
    </details>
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

export function Pricing() {
  const [main, ...extras] = t.categories;

  return (
    <section
      id="pricing"
      className="scroll-mt-16 bg-pop-bg px-6 py-24 text-ink md:py-30"
    >
      <div className="mx-auto max-w-[1100px]">
        {/* заголовок */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-xs font-medium uppercase tracking-[0.08em]">
              {t.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-[44px] font-semibold uppercase leading-[0.92] md:text-[64px]">
              {t.title}
            </h2>
            <p className="mt-4 max-w-[520px] font-serif text-[15px] leading-[1.55] text-muted">
              {t.intro}
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <DownloadLink />
            <p className="max-w-[260px] -rotate-2 font-hand text-[22px] leading-tight text-accent md:text-right">
              {t.hand}
            </p>
          </div>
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

        {/* 02–04 — дополнительные направления */}
        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          {extras.map((category) => (
            <div key={category.number}>
              <CategoryTitle {...category} />
              <div className="mt-6 grid gap-6">
                {category.items.map((item) => (
                  <SmallItem key={item.name} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* не входит в стоимость */}
        <div className="mt-16 rounded-2xl bg-[#f6f5f3] px-6 py-8 md:px-10">
          <h3 className="font-display text-[18px] font-medium uppercase tracking-[0.04em]">
            {t.excluded.title}
          </h3>
          <ul className="mt-4 grid gap-x-8 gap-y-2 font-serif text-[14px] text-ink/80 sm:grid-cols-2 lg:grid-cols-3">
            {t.excluded.items.map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden="true" className="text-muted">
                  ×
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 font-serif text-[13px] italic text-muted">
            {t.excluded.note}
          </p>
        </div>

        {/* призыв */}
        <div className="mt-14 flex flex-col items-center gap-6 text-center">
          <p className="max-w-[560px] font-serif text-[18px] leading-snug">
            {t.cta.title}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <a
              href="#showcase"
              className="rounded-full bg-accent px-7 py-3.5 font-display text-[14px] uppercase tracking-[0.08em] text-paper transition-colors hover:bg-ink"
            >
              {t.cta.button} →
            </a>
            <DownloadLink />
          </div>
        </div>
      </div>
    </section>
  );
}