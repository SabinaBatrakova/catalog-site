import { useState } from "react";
import type { ReactNode } from "react";
import { services } from "@/lib/services";
import { getWork } from "@/lib/works";
import { LeadForm } from "./LeadForm";
import { TabletFrame } from "./TabletFrame";
import { homeRu } from "@/content/home";

// ---------- Ассистент: слой поверх сайта (рисуется на экране 1180px) ----------

function AssistantOverlay() {
  const bubble = "max-w-[85%] px-4 py-2.5 text-[16px] leading-[1.4]";
  const client = `${bubble} self-end rounded-[16px_16px_4px_16px] bg-ink text-paper`;
  const bot = `${bubble} self-start rounded-[16px_16px_16px_4px] bg-[#f3eee8]`;

  return (
    <div className="relative h-full w-full font-serif">
      <div className="absolute inset-0 bg-ink/10" />

      {/* уведомление в Telegram */}
      <div className="absolute left-10 top-28 w-[300px] rounded-[16px] bg-paper/95 px-5 py-4 text-[15px] leading-[1.45] shadow-xl">
        <p className="font-display text-xs font-medium uppercase tracking-[0.08em] text-accent">
          Telegram · новая заявка
        </p>
        Мастер-класс, суббота 11:00, 2 человека
      </div>

      {/* окно чата */}
      <div className="absolute bottom-10 right-10 w-[380px] overflow-hidden rounded-[20px] border border-line bg-paper shadow-2xl">
        <div className="flex items-center gap-2 bg-ink px-5 py-3.5 text-paper">
          <span className="h-2.5 w-2.5 rounded-full bg-[#4ade80]" />
          <span className="font-display text-sm font-medium uppercase tracking-[0.08em]">
            Ассистент Vela · онлайн
          </span>
        </div>
        <div className="flex flex-col gap-2.5 p-4">
          <p className={client}>Есть места на мастер-класс в субботу?</p>
          <p className={bot}>
            Да, в субботу в 11:00 осталось 3 места. Записать вас?
          </p>
          <p className={client}>Да, на двоих</p>
          <p className={bot}>
            Готово! Передала заявку бариста — он подтвердит запись.
          </p>
        </div>
        <div className="border-t border-line px-5 py-3.5 text-[15px] text-muted">
          Напишите сообщение…
        </div>
      </div>
    </div>
  );
}

// ---------- Дашборд: свой экран вместо сайта (рисуется на экране 1180px) ----------

const DAYS = [
  { day: "Пн", value: 40 },
  { day: "Вт", value: 55 },
  { day: "Ср", value: 35 },
  { day: "Чт", value: 70 },
  { day: "Пт", value: 62 },
  { day: "Сб", value: 100 },
  { day: "Вс", value: 80 },
];

const TILES = [
  { label: "Заявки за неделю", value: "24" },
  { label: "Продажи", value: "3 120 €" },
  { label: "Загрузка", value: "78%" },
];

function DashboardScreen() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#f7f5f2] px-14 py-12 font-serif text-ink">
      <div className="flex items-baseline justify-between">
        <p className="text-[34px]">
          <b>Vela</b> · обзор недели
        </p>
        <p className="text-[15px] text-muted">демо-данные</p>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-5">
        {TILES.map((tile) => (
          <div
            key={tile.label}
            className="rounded-[18px] border border-line bg-paper p-6"
          >
            <p className="font-display text-sm font-medium uppercase tracking-[0.08em] text-muted">
              {tile.label}
            </p>
            <p className="mt-2 text-[48px] leading-none">{tile.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-1 flex-col rounded-[18px] border border-line bg-paper p-6">
        <p className="font-display text-sm font-medium uppercase tracking-[0.08em] text-muted">
          Заявки по дням
        </p>
        <div className="mt-5 flex flex-1 items-end gap-6">
          {DAYS.map(({ day, value }) => (
            <div
              key={day}
              className={`flex-1 rounded-t-md ${value === 100 ? "bg-accent" : "bg-line"}`}
              style={{ height: `${value}%` }}
            />
          ))}
        </div>
        <div className="mt-2 flex gap-6 text-center font-display text-sm text-muted">
          {DAYS.map(({ day }) => (
            <span key={day} className="flex-1">
              {day}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
// что показывать в планшете для каждой услуги
const SCREEN: Record<string, { overlay?: ReactNode; children?: ReactNode }> = {
  assistant: { overlay: <AssistantOverlay /> },
  dashboard: { children: <DashboardScreen /> },
};

const t = homeRu.services;

// сайт под слоями — кофейня из витрины
const DEMO_WORK_ID = "coffee-1";

export function ServiceShowcase() {
  const [activeId, setActiveId] = useState(services[0]?.id);
  if (services.length === 0) return null;

  const active = services.find((s) => s.id === activeId) ?? services[0];
  const isSoon = active.status === "soon";
  const work = getWork(active.demoWorkId ?? DEMO_WORK_ID);
  const screen = SCREEN[active.id] ?? {};

  return (
    <section
      id="services"
      className="scroll-mt-16 bg-pop-bg px-6 py-24 text-ink md:py-30"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* заголовок блока */}
        <div className="text-center">
          <p className="font-display text-xs font-medium uppercase tracking-[0.08em]">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-[44px] font-semibold uppercase leading-[0.92] md:text-[64px]">
            {t.title}
          </h2>
        </div>

        {/* переключатель на матовом стекле */}
        <div className="mt-10 flex justify-center">
          <div
            role="group"
            aria-label={t.groupLabel}
            className="flex max-w-full gap-1 overflow-x-auto rounded-full border-[1.5px] border-white/80 bg-white/55 p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl"
          >
            {services.map((service) => {
              const isActive = service.id === active.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveId(service.id)}
                  className={`flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-4 font-display text-[13px] font-medium uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:px-5 ${
                    isActive
                      ? "bg-ink text-paper"
                      : "text-ink hover:bg-white/70"
                  }`}
                >
                  <span className={isActive ? "text-paper/60" : "text-muted"}>
                    {service.number}
                  </span>
                  {service.tab}
                  {service.status === "soon" && (
                    <span
                      className={`rounded-full border px-2 py-0.5 font-serif text-[11px] normal-case tracking-normal ${
                        isActive ? "border-paper/40" : "border-ink/25"
                      }`}
                    >
                      {t.soon}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* текст слева, планшет справа */}
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* описание выбранной услуги */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <p className="font-display text-xs font-medium uppercase tracking-[0.08em] text-accent">
              {active.number} · {active.title}
              {active.priceFrom !== undefined &&
                ` · ${t.pricePrefix} ${active.priceFrom} €`}
              {isSoon && ` · ${t.soon}`}
            </p>

            <h3 className="mt-3 font-serif text-[30px] leading-[1.15] tracking-tight md:text-[36px]">
              {active.tagline}
            </h3>

            <div className="mt-4 max-w-[520px] space-y-3 font-serif text-[16px] leading-[1.65] text-ink/80">
              {active.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-1 font-serif text-[14px] lg:justify-start">
              {active.features.map((feature) => (
                <li key={feature}>
                  <span aria-hidden="true" className="text-accent">
                    ✳{" "}
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            {active.note && (
              <p className="mt-2 font-serif text-[13px] italic text-muted">
                {active.note}
              </p>
            )}

            <div className="mt-7 w-full max-w-[480px]">
              <LeadForm
                key={active.id}
                button={active.button}
                source={isSoon ? `${active.id}-waitlist` : active.id}
              />
            </div>

            {!isSoon && work && (
              <a
                href={work.href}
                className="mt-5 border-b border-ink pb-0.5 font-display text-xs font-medium uppercase tracking-[0.08em] transition-colors hover:border-accent hover:text-accent"
              >
                {t.demo}: {work.title} ↗
              </a>
            )}
          </div>

          {/* планшет: сайт, сайт + чат, или дашборд */}
          <div className="order-first flex justify-center lg:order-none">
            <TabletFrame work={work} overlay={screen.overlay} width={720}>
              {screen.children}
            </TabletFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
