import { useState } from "react";
import { pricingRu } from "@/content/pricing";
import type { PriceCategory } from "@/content/pricing";
import {
  DashboardPreview,
  DeployPreview,
  MediaPreview,
} from "./ServicePreviews";
import { TabletFrame } from "./TabletFrame";

const t = pricingRu;

// ширина «сцены» для превью на экране планшета
const PREVIEW_VIEWPORT = 520;

// какой экран показать в планшете для каждой категории
function Screen({ number }: { number: string }) {
  if (number === "03") return <MediaPreview />;
  if (number === "04") return <DeployPreview />;
  return <DashboardPreview />;
}

type CardProps = {
  category: PriceCategory;
  active: boolean;
  onSelect: () => void;
};

// карточка направления: наведение или нажатие меняет экран планшета
function CategoryCard({ category, active, onSelect }: CardProps) {
  const { items } = category;
  const minPrice = Math.min(...items.map((item) => item.priceFrom));
  const single = items.length === 1 ? items[0] : undefined;

  return (
    <article
      onMouseEnter={onSelect}
      className={`flex flex-col gap-2.5 rounded-[18px] border bg-paper p-5 transition-colors duration-300 ${
        active ? "border-ink" : "border-line"
      }`}
    >
      <button
        type="button"
        aria-pressed={active}
        onClick={onSelect}
        className="text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <span className="block font-display text-[22px] font-semibold uppercase leading-none">
          <span className={active ? "text-accent" : "text-muted"}>
            {category.number}
          </span>{" "}
          {category.title}
        </span>
        <span className="mt-2 block font-display text-[22px] font-semibold text-accent">
          <span className="mr-1 font-serif text-[12px] font-normal text-muted">
            {t.pricePrefix}
          </span>
          {minPrice} {t.currency}
        </span>
      </button>

      {single ? (
        <p className="font-serif text-[14px] leading-snug text-muted">
          {single.audience}
        </p>
      ) : (
        <ul className="grid gap-1 font-serif text-[14px] leading-snug text-muted">
          {items.map((item) => (
            <li key={item.name} className="flex justify-between gap-3">
              <span>{item.name}</span>
              <span className="whitespace-nowrap text-ink">
                {t.pricePrefix} {item.priceFrom} {t.currency}
              </span>
            </li>
          ))}
        </ul>
      )}

      {/* состав работ — по «+» */}
      <details className="group/inc">
        <summary className="inline-flex cursor-pointer list-none items-center gap-2 font-display text-[12px] uppercase tracking-[0.08em] transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
          {t.includesLabel}
          <span
            aria-hidden="true"
            className="flex h-5 w-5 items-center justify-center rounded-full border-[1.5px] border-current text-[13px] leading-none transition-transform duration-300 group-open/inc:rotate-45"
          >
            +
          </span>
        </summary>
        <div className="mt-3 grid gap-4">
          {items.map((item) => (
            <div key={item.name}>
              {!single && (
                <p className="mb-1.5 font-display text-[13px] uppercase">
                  {item.name}
                </p>
              )}
              <ul className="grid gap-1 font-serif text-[13px] leading-snug text-ink/80">
                {item.includes.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span aria-hidden="true" className="text-accent">
                      —
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
              {item.note && (
                <p className="mt-2 font-serif text-[12px] italic leading-snug text-muted">
                  {item.note}
                </p>
              )}
            </div>
          ))}
        </div>
      </details>
    </article>
  );
}

// 02–04: планшет в центре, карточки направлений вокруг
export function ServiceShowcase({
  categories,
}: {
  categories: PriceCategory[];
}) {
  const [first, ...rest] = categories;
  const [activeNumber, setActiveNumber] = useState(first?.number ?? "");
  if (!first) return null;

  const active =
    categories.find((category) => category.number === activeNumber) ?? first;

  return (
    <div id="services" className="scroll-mt-24 xl:-mx-[70px]">
      <div className="text-center">
        <h3 className="font-display text-[36px] font-semibold uppercase leading-none md:text-[48px]">
          {t.extras.title}
        </h3>
        <p className="mt-2 font-hand text-[24px] text-steel">{t.extras.lead}</p>
      </div>

      <div className="mt-12 grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-8">
        <div className="lg:order-2">
          <TabletFrame
            viewport={PREVIEW_VIEWPORT}
            width={640}
            className="mx-auto"
          >
            <Screen number={active.number} />
          </TabletFrame>
          {active.example && (
            <p className="mt-4 text-center font-hand text-[22px] font-medium text-steel">
              {active.example}
            </p>
          )}
        </div>

        <div className="lg:order-1">
          <CategoryCard
            category={first}
            active={active.number === first.number}
            onSelect={() => setActiveNumber(first.number)}
          />
        </div>

        <div className="flex flex-col gap-4 lg:order-3">
          {rest.map((category) => (
            <CategoryCard
              key={category.number}
              category={category}
              active={active.number === category.number}
              onSelect={() => setActiveNumber(category.number)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}