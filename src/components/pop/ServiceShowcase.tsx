import { useState } from "react";
import { Sticker } from "@/components/ui/Sticker";
import type { StickerShape, StickerTone } from "@/components/ui/Sticker";
import { usePricing } from "@/lib/useContent";
import type { PriceCategory } from "@/content/pricing";
import {
  DashboardPreview,
  DeployPreview,
  MediaPreview,
} from "./ServicePreviews";
import { TabletFrame } from "./TabletFrame";

// ширина «сцены» для превью на экране планшета
const PREVIEW_VIEWPORT = 520;

// оформление карточек — как в блоке «Как я работаю»
type CardStyle = {
  tilt: string;
  tone: StickerTone;
  shape: StickerShape;
  stickerTilt: string;
};

const STYLES: CardStyle[] = [
  {
    tilt: "-rotate-2",
    tone: "steel",
    shape: "c",
    stickerTilt: "-rotate-[8deg]",
  },
  {
    tilt: "rotate-[1.5deg]",
    tone: "line",
    shape: "b",
    stickerTilt: "rotate-[5deg]",
  },
  { tilt: "-rotate-1", tone: "accent", shape: "a", stickerTilt: "-rotate-6" },
];

// какой экран показать в планшете для каждой категории
function Screen({ number }: { number: string }) {
  if (number === "03") return <MediaPreview />;
  if (number === "04") return <DeployPreview />;
  return <DashboardPreview />;
}

type CardProps = {
  category: PriceCategory;
  look: CardStyle;
  active: boolean;
  onSelect: () => void;
};

// карточка направления: наведение или нажатие меняет экран планшета
function CategoryCard({ category, look, active, onSelect }: CardProps) {
  const t = usePricing();
  const { items } = category;
  // минимальная цена — только среди позиций, где цена указана
  const prices = items.flatMap((item) =>
    item.priceFrom === undefined ? [] : [item.priceFrom],
  );
  const minPrice = prices.length > 0 ? Math.min(...prices) : undefined;
  const single = items.length === 1 ? items[0] : undefined;

  return (
    <article
      onMouseEnter={onSelect}
      className={`relative flex flex-col gap-2.5 border-[1.5px] border-ink bg-paper p-5 pt-6 transition-all duration-300 ease-out ${
        active ? "-translate-y-1.5 rotate-0" : look.tilt
      }`}
    >
      {category.sticker && (
        <div className="absolute -left-3 -top-4 z-10">
          <Sticker
            tone={look.tone}
            shape={look.shape}
            tilt={look.stickerTilt}
            active={active}
          >
            {category.sticker}
          </Sticker>
        </div>
      )}

      <button
        type="button"
        aria-pressed={active}
        onClick={onSelect}
        className="text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <span className="block font-display text-[20px] font-semibold uppercase leading-none">
          <span className={active ? "text-accent" : "text-muted"}>
            {category.number}
          </span>{" "}
          {category.title}
        </span>
        <span className="mt-2 block font-display text-[22px] font-semibold text-accent">
          {minPrice === undefined ? (
            t.individualLabel
          ) : (
            <>
              <span className="mr-1 font-lead text-[13px] text-muted">
                {t.pricePrefix}
              </span>
              {minPrice} {t.currency}
            </>
          )}
        </span>
      </button>

      {single ? (
        <p className="font-lead text-[17px] leading-[1.45]">
          {single.audience}
        </p>
      ) : (
        <ul className="grid gap-1 font-lead text-[17px] leading-[1.45]">
          {items.map((item) => (
            <li key={item.name} className="flex justify-between gap-3">
              <span>{item.name}</span>
              <span className="whitespace-nowrap text-accent">
                {item.priceFrom === undefined
                  ? t.individualLabel
                  : `${t.pricePrefix} ${item.priceFrom} ${t.currency}`}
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
                <p className="mt-2 font-serif text-[12px] leading-snug text-muted">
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
  const t = usePricing();
  const [first, ...rest] = categories;
  const [activeNumber, setActiveNumber] = useState(first?.number ?? "");
  if (!first) return null;

  const active =
    categories.find((category) => category.number === activeNumber) ?? first;

  const card = (category: PriceCategory, i: number) => (
    <CategoryCard
      key={category.number}
      category={category}
      look={STYLES[i % STYLES.length]}
      active={active.number === category.number}
      onSelect={() => setActiveNumber(category.number)}
    />
  );

  return (
    <div id="services" className="scroll-mt-24 xl:-mx-[70px]">
      {/* заголовок — как в других блоках */}
      <div className="text-center">
        <p className="font-display text-xs font-medium uppercase tracking-[0.08em]">
          {t.extras.eyebrow}
        </p>
        <h2 className="mt-3 font-display text-[44px] font-semibold uppercase leading-[0.92] md:text-[64px]">
          {t.extras.title}
        </h2>
        <p className="mx-auto mt-4 max-w-[480px] font-lead text-[18px] leading-[1.45] text-muted">
          {t.extras.intro}
        </p>
      </div>

      <div className="mt-16 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-8">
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

        <div className="lg:order-1">{card(first, 0)}</div>

        <div className="flex flex-col gap-10 lg:order-3">
          {rest.map((category, i) => card(category, i + 1))}
        </div>
      </div>
    </div>
  );
}