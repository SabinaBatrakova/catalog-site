import { useState } from "react";
import { services } from "@/lib/services";
import type { Service } from "@/lib/services";
import { getWork } from "@/lib/works";
import { contacts } from "@/lib/contacts";
import { homeRu } from "@/content/home";
import { ChatPreview, DashboardPreview } from "./ServicePreviews";
import { TabletFrame } from "./TabletFrame";

const t = homeRu.services;

// первая услуга — главная (витрина), остальные — дополнения к сайту
const [main, ...extras] = services;
const demo = getWork(main?.demoWorkId ?? "coffee-1");

const label = "font-display text-xs font-medium uppercase tracking-[0.08em]";

// ширина «сцены» для превью ассистента и дашборда (сайт кофейни — 1180)
const PREVIEW_VIEWPORT = 520;

type CardProps = {
  service: Service;
  active: boolean;
  onSelect: () => void;
  showButton?: boolean;
};

// карточка услуги: наведение или нажатие на название меняет экран планшета
function ServiceCard({ service, active, onSelect, showButton }: CardProps) {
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
        className="flex items-baseline justify-between gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <span className="font-display text-[22px] font-semibold uppercase leading-none">
          <span className={active ? "text-accent" : "text-muted"}>
            {service.number}
          </span>{" "}
          {service.tab}
        </span>
        <span className="whitespace-nowrap font-serif text-[15px] text-accent">
          {service.priceFrom !== undefined
            ? `${t.pricePrefix} ${service.priceFrom} €`
            : t.onRequest}
        </span>
      </button>
      <p className="font-serif text-[16px] leading-snug">{service.tagline}</p>
      <p className="font-serif text-[14px] leading-snug text-muted">
        {service.features.slice(0, 3).join(" · ")}
      </p>
      {showButton && (
        <a
          href={contacts[0].href}
          target="_blank"
          rel="noreferrer"
          className="mt-1 self-start rounded-full bg-accent px-5 py-3 font-display text-[13px] font-medium uppercase tracking-[0.06em] text-paper transition-colors hover:bg-ink"
        >
          {service.button}
        </a>
      )}
    </article>
  );
}

export function ServiceShowcase() {
  const [activeId, setActiveId] = useState(main?.id ?? "");
  if (!main) return null;

  const isMain = activeId === main.id;

  // экран планшета: у витрины — живой сайт кофейни, у остальных — превью
  const screen =
    activeId === "assistant" ? (
      <ChatPreview />
    ) : activeId === "dashboard" ? (
      <DashboardPreview />
    ) : undefined;

  return (
    <section
      id="services"
      className="scroll-mt-16 bg-pop-bg px-6 py-24 text-ink md:py-30"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* заголовок */}
        <div className="text-center">
          <p className={label}>{t.eyebrow}</p>
          <h2 className="mt-3 font-display text-[44px] font-semibold uppercase leading-[0.92] md:text-[64px]">
            {t.title}
          </h2>
        </div>

        {/* слева витрина · в центре планшет · справа дополнения */}
        <div className="mt-14 grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-8">
          <div className="lg:order-2">
            <TabletFrame
              work={isMain ? demo : undefined}
              viewport={isMain ? undefined : PREVIEW_VIEWPORT}
              width={640}
              className="mx-auto"
            >
              {screen}
            </TabletFrame>
            {/* под планшетом: ссылка на демо или подпись «пример» */}
            <p className="mt-4 text-center">
              {isMain ? (
                <a
                  href={demo?.href ?? "#works"}
                  className={`${label} border-b-[1.5px] border-ink pb-0.5 transition-colors hover:border-accent hover:text-accent`}
                >
                  {t.demo}: {demo?.title ?? "Vela"} ↗
                </a>
              ) : (
                <span className="font-hand text-[22px] font-medium text-steel">
                  {t.example}
                </span>
              )}
            </p>
          </div>

          <div className="lg:order-1">
            <ServiceCard
              service={main}
              active={isMain}
              onSelect={() => setActiveId(main.id)}
              showButton
            />
          </div>

          <div className="flex flex-col gap-4 lg:order-3">
            {extras.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                active={service.id === activeId}
                onSelect={() => setActiveId(service.id)}
              />
            ))}
          </div>
        </div>

        {/* внизу: «и другие» + ссылка */}
        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <p className="font-hand text-[26px] font-medium leading-none text-steel">
            {t.extrasMore}
          </p>
          <a
            href={contacts[0].href}
            target="_blank"
            rel="noreferrer"
            className={`${label} border-b-[1.5px] border-ink pb-0.5 transition-colors hover:border-accent hover:text-accent`}
          >
            {t.extrasCta} →
          </a>
        </div>
      </div>
    </section>
  );
}